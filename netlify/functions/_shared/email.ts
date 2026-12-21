import { escapeHtml } from './security';
import type { ValidatedAttachment } from './files';

export interface LeadEmailPayload {
  name: string;
  phone: string;
  email: string;
  company?: string;
  city: string;
  state: string;
  service: string;
  description: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  attachments: ValidatedAttachment[];
}

export async function sendLeadEmail(lead: LeadEmailPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;

  if (!apiKey || !to || !from) {
    console.error('contact_error: missing_resend_config');
    return false;
  }

  const rows = [
    ['Nome', lead.name],
    ['Telefone / WhatsApp', lead.phone],
    ['E-mail', lead.email],
    ['Empresa', lead.company || 'Não informada'],
    ['Cidade / UF', `${lead.city} / ${lead.state}`],
    ['Serviço', lead.service],
    ['Origem (UTM)', [lead.utmSource, lead.utmMedium, lead.utmCampaign].filter(Boolean).join(' / ') || 'Direto'],
  ];

  const tableRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:6px 10px;font-weight:bold;border:1px solid #d9dde2;">${escapeHtml(label)}</td><td style="padding:6px 10px;border:1px solid #d9dde2;">${escapeHtml(val)}</td></tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Arial,sans-serif;color:#091B33;">
      <h2 style="margin:0 0 12px;">Nova solicitação de orçamento — Site ADETAILS ENGINEER</h2>
      <table style="border-collapse:collapse;width:100%;max-width:640px;">${tableRows}</table>
      <h3 style="margin:16px 0 6px;">Descrição da necessidade</h3>
      <p style="white-space:pre-wrap;background:#f3f5f8;padding:12px;border-radius:6px;">${escapeHtml(lead.description)}</p>
    </div>
  `;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.email,
        subject: `Orçamento: ${lead.service} — ${lead.city}/${lead.state}`,
        html,
        attachments: lead.attachments,
      }),
    });

    if (!res.ok) {
      console.error(`contact_error: resend_status_${res.status}`);
      return false;
    }
    return true;
  } catch {
    console.error('contact_error: resend_network');
    return false;
  }
}
