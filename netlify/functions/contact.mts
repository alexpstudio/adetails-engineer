import type { Config, Context } from '@netlify/functions';
import { getStore } from '@netlify/blobs';
import { z } from 'zod';
import { countUrls, getClientIp, isOriginAllowed, jsonResponse } from './_shared/security';
import { verifyTurnstile } from './_shared/turnstile';
import { checkRateLimit } from './_shared/ratelimit';
import { validateAttachments } from './_shared/files';
import { sendLeadEmail } from './_shared/email';

export const config: Config = {
  path: '/api/contact',
};

const MAX_BODY_BYTES = 5 * 1024 * 1024;
const ALLOWED_SERVICES = new Set([
  'projetos-mecanicos',
  'desenho-tecnico-2d-3d',
  'engenharia-de-processos',
  'seguranca-do-trabalho-nr-12',
  'art-responsabilidade-tecnica',
  'outro',
]);

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z
    .string()
    .trim()
    .refine((val) => {
      const digits = val.replace(/\D/g, '');
      return digits.length >= 10 && digits.length <= 11;
    }),
  email: z.email().trim().max(160),
  company: z.string().trim().max(120).optional().default(''),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().length(2),
  service: z.string().trim().refine((s) => ALLOWED_SERVICES.has(s)),
  description: z
    .string()
    .trim()
    .min(10)
    .max(3000)
    .refine((txt) => countUrls(txt) <= 3),
  consent: z.literal('true'),
  utmSource: z.string().trim().max(80).optional().default(''),
  utmMedium: z.string().trim().max(80).optional().default(''),
  utmCampaign: z.string().trim().max(80).optional().default(''),
});

export default async function handler(req: Request, context: Context): Promise<Response> {
  // 1. Só POST e Origin permitido
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Método não permitido.' }, 405);
  }
  if (!isOriginAllowed(req)) {
    return jsonResponse({ error: 'Origem não autorizada.' }, 403);
  }

  // 2. Content-Length > 5 MB -> 413
  const contentLength = Number(req.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'Requisição excede o limite de tamanho.' }, 413);
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return jsonResponse({ error: 'Dados inválidos.' }, 400);
  }

  // 3. Honeypot e tempo mínimo (< 3 s) -> 200 falso
  const honeypot = String(formData.get('website') || '').trim();
  const startedAt = Number(formData.get('startedAt') || '0');
  const elapsedMs = Date.now() - startedAt;
  if (honeypot.length > 0 || !startedAt || elapsedMs < 3000) {
    return jsonResponse({ ok: true }, 200);
  }

  // 4. Turnstile
  const clientIp = getClientIp(req, context.ip);
  const turnstileToken = String(formData.get('cf-turnstile-response') || '').trim();
  const turnstileOk = await verifyTurnstile(turnstileToken, clientIp);
  if (!turnstileOk) {
    return jsonResponse({ error: 'Falha na verificação de segurança.' }, 400);
  }

  // 5. Rate limit por IP: 5 por hora -> 429
  const rate = await checkRateLimit('contact', clientIp, 5, 60 * 60 * 1000);
  if (!rate.allowed) {
    return jsonResponse({ error: 'Muitas solicitações. Tente novamente mais tarde.' }, 429);
  }

  // 6. Validação zod
  const parsed = contactSchema.safeParse({
    name: formData.get('name'),
    phone: formData.get('phone'),
    email: formData.get('email'),
    company: formData.get('company') || '',
    city: formData.get('city'),
    state: String(formData.get('state') || '').toUpperCase(),
    service: formData.get('service'),
    description: formData.get('description'),
    consent: formData.get('consent'),
    utmSource: formData.get('utmSource') || '',
    utmMedium: formData.get('utmMedium') || '',
    utmCampaign: formData.get('utmCampaign') || '',
  });

  if (!parsed.success) {
    return jsonResponse({ error: 'Verifique os campos obrigatórios e tente novamente.' }, 400);
  }

  // 7. Anexos
  const rawFiles = formData
    .getAll('attachments')
    .filter((item): item is File => item instanceof File && item.size > 0);
  const filesCheck = await validateAttachments(rawFiles);
  if (!filesCheck.ok) {
    return jsonResponse({ error: filesCheck.error || 'Anexo inválido.' }, 400);
  }

  // 8. Resend (sem autorresposta que ecoe o usuário)
  const sent = await sendLeadEmail({
    ...parsed.data,
    attachments: filesCheck.attachments || [],
  });

  if (!sent) {
    return jsonResponse(
      { error: 'Não foi possível enviar no momento. Utilize o WhatsApp ou e-mail direto.' },
      502
    );
  }

  // 10. Backup mínimo no Blobs se LEADS_BACKUP=true
  if (process.env.LEADS_BACKUP === 'true') {
    try {
      const store = getStore('leads');
      const id = `${new Date().toISOString().slice(0, 10)}_${crypto.randomUUID()}`;
      await store.setJSON(id, {
        createdAt: new Date().toISOString(),
        service: parsed.data.service,
        city: parsed.data.city,
        state: parsed.data.state,
        hasCompany: Boolean(parsed.data.company),
        attachmentsCount: (filesCheck.attachments || []).length,
      });
    } catch {
      console.error('contact_error: leads_backup_failed');
    }
  }

  return jsonResponse({ ok: true }, 200);
}
