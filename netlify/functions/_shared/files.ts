export interface ValidatedAttachment {
  filename: string;
  content: string; // base64
}

const ALLOWED_EXTENSIONS = new Set(['pdf', 'png', 'jpg', 'jpeg', 'dwg', 'dxf', 'step', 'stp']);
const MAX_FILES = 3;
const MAX_TOTAL_BYTES = 4 * 1024 * 1024; // 4 MB

export function sanitizeFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() || 'arquivo';
  return base.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 100);
}

function getExtension(filename: string): string {
  const parts = filename.toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() || '' : '';
}

function hasMagicBytes(ext: string, bytes: Uint8Array): boolean {
  if (bytes.length < 4) return false;

  if (ext === 'pdf') {
    return bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46; // %PDF
  }
  if (ext === 'png') {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47; // PNG
  }
  if (ext === 'jpg' || ext === 'jpeg') {
    return bytes[0] === 0xff && bytes[1] === 0xd8; // FFD8
  }
  if (ext === 'dwg') {
    // AC10xx
    return bytes[0] === 0x41 && bytes[1] === 0x43 && bytes[2] === 0x31 && bytes[3] === 0x30;
  }
  if (ext === 'step' || ext === 'stp') {
    const head = new TextDecoder('ascii', { fatal: false }).decode(bytes.slice(0, 64));
    return head.includes('ISO-10303-21');
  }
  if (ext === 'dxf') {
    // DXF texto ASCII: deve conter marcadores SECTION / ENTITIES / EOF e não conter bytes nulos
    for (let i = 0; i < Math.min(bytes.length, 4096); i++) {
      if (bytes[i] === 0x00) return false;
    }
    const sample = new TextDecoder('utf-8', { fatal: false }).decode(bytes.slice(0, 4096));
    return /\bSECTION\b|\bHEADER\b|\bENTITIES\b/i.test(sample);
  }
  return false;
}

export async function validateAttachments(files: File[]): Promise<{
  ok: boolean;
  attachments?: ValidatedAttachment[];
  error?: string;
}> {
  if (files.length > MAX_FILES) {
    return { ok: false, error: 'Limite máximo de 3 anexos.' };
  }

  let totalBytes = 0;
  const attachments: ValidatedAttachment[] = [];

  for (const file of files) {
    if (file.size === 0) continue;
    totalBytes += file.size;
    if (totalBytes > MAX_TOTAL_BYTES) {
      return { ok: false, error: 'Os anexos ultrapassam o limite total de 4 MB.' };
    }

    const safeName = sanitizeFilename(file.name);
    const ext = getExtension(safeName);
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return { ok: false, error: 'Formato de arquivo não permitido.' };
    }

    const buffer = new Uint8Array(await file.arrayBuffer());
    if (!hasMagicBytes(ext, buffer)) {
      return { ok: false, error: 'Arquivo inválido ou corrompido.' };
    }

    attachments.push({
      filename: safeName,
      content: Buffer.from(buffer).toString('base64'),
    });
  }

  return { ok: true, attachments };
}
