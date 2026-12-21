import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Config, Context } from '@netlify/functions';
import { z } from 'zod';
import { buildChatSystemPrompt } from './_shared/chat-prompt';
import { checkDailyCap, checkRateLimit } from './_shared/ratelimit';
import { getClientIp, isOriginAllowed, jsonResponse } from './_shared/security';
import { verifyTurnstile } from './_shared/turnstile';

export const config: Config = {
  path: '/api/chat',
};

const COOKIE_NAME = 'adetails_chat_sid';
const SESSION_TTL_SEC = 30 * 60;

const messageSchema = z.object({
  role: z.enum(['user', 'assistant']),
  content: z.string().trim().min(1).max(1000),
});

const chatBodySchema = z.object({
  messages: z.array(messageSchema).min(1).max(10),
  turnstileToken: z.string().trim().optional().default(''),
});

function getSessionSecret(): string {
  return process.env.CHAT_SESSION_SECRET || 'local-dev-chat-secret-change-in-prod';
}

function signSession(exp: number): string {
  const payload = String(exp);
  const sig = createHmac('sha256', getSessionSecret()).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

function verifySessionCookie(cookieHeader: string | null): boolean {
  if (!cookieHeader) return false;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]+)`));
  if (!match) return false;
  const [payload, sig] = match[1].split('.');
  if (!payload || !sig) return false;

  const exp = Number(payload);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;

  const expected = createHmac('sha256', getSessionSecret()).update(payload).digest('hex');
  try {
    return timingSafeEqual(Buffer.from(sig, 'hex'), Buffer.from(expected, 'hex'));
  } catch {
    return false;
  }
}

export default async function handler(req: Request, context: Context): Promise<Response> {
  if (process.env.CHAT_ENABLED !== 'true') {
    return jsonResponse({ error: 'Assistente virtual desativado.' }, 404);
  }
  if (req.method !== 'POST') {
    return jsonResponse({ error: 'Método não permitido.' }, 405);
  }
  if (!isOriginAllowed(req)) {
    return jsonResponse({ error: 'Origem não autorizada.' }, 403);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonResponse({ error: 'Requisição inválida.' }, 400);
  }

  const parsed = chatBodySchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ error: 'Mensagem inválida ou acima de 1.000 caracteres.' }, 400);
  }

  const clientIp = getClientIp(req, context.ip);
  const hasValidSession = verifySessionCookie(req.headers.get('cookie'));

  if (!hasValidSession) {
    const turnstileOk = await verifyTurnstile(parsed.data.turnstileToken, clientIp);
    if (!turnstileOk) {
      return jsonResponse({ error: 'Verificação de segurança necessária para iniciar o chat.' }, 401);
    }
  }

  // Rate limit: 20 mensagens / 10 min por IP + teto diário global
  const rate = await checkRateLimit('chat', clientIp, 20, 10 * 60 * 1000);
  if (!rate.allowed) {
    return jsonResponse({ error: 'Muitas mensagens em sequência. Aguarde alguns minutos.' }, 429);
  }

  const dailyCap = Number(process.env.CHAT_DAILY_CAP || '500');
  const underCap = await checkDailyCap('chat_daily', dailyCap);
  if (!underCap) {
    return jsonResponse({ error: 'Assistente indisponível no momento. Fale pelo WhatsApp.' }, 503);
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return jsonResponse(
      {
        error: 'Assistente em manutenção. Utilize a página de contato ou o WhatsApp para atendimento.',
      },
      503
    );
  }

  const model = process.env.ANTHROPIC_MODEL || 'claude-haiku-4-5';
  const systemPrompt = buildChatSystemPrompt();

  let reply = '';
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model,
        max_tokens: 500,
        system: systemPrompt,
        messages: parsed.data.messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      }),
    });

    if (!res.ok) {
      console.error(`chat_error: anthropic_status_${res.status}`);
      return jsonResponse({ error: 'Não foi possível responder agora. Tente o WhatsApp.' }, 502);
    }

    const data = (await res.json()) as {
      content?: Array<{ type: string; text?: string }>;
    };
    reply =
      data.content
        ?.filter((c) => c.type === 'text' && c.text)
        .map((c) => c.text)
        .join('\n')
        .trim() || '';
  } catch {
    console.error('chat_error: anthropic_network');
    return jsonResponse({ error: 'Falha de conexão com o assistente.' }, 502);
  }

  if (!reply) {
    return jsonResponse({ error: 'Sem resposta no momento.' }, 502);
  }

  const headers = new Headers();
  if (!hasValidSession) {
    const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SEC;
    const isHttps = req.url.startsWith('https://');
    const cookieParts = [
      `${COOKIE_NAME}=${signSession(exp)}`,
      'Path=/api/chat',
      `Max-Age=${SESSION_TTL_SEC}`,
      'HttpOnly',
      'SameSite=Strict',
    ];
    if (isHttps) cookieParts.push('Secure');
    headers.set('Set-Cookie', cookieParts.join('; '));
  }

  return jsonResponse({ reply }, 200, headers);
}
