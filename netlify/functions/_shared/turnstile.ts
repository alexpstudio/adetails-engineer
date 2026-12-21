import { getAllowedOrigins } from './security';

interface TurnstileResult {
  success: boolean;
  hostname?: string;
}

export async function verifyTurnstile(token: string, remoteIp: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !token) return false;

  const body = new URLSearchParams({
    secret,
    response: token,
    remoteip: remoteIp,
  });

  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });
    if (!res.ok) return false;

    const data = (await res.json()) as TurnstileResult;
    if (!data.success) return false;

    // Chaves de teste do Cloudflare retornam hostname "example.com" ou "localhost"
    if (secret.startsWith('1x00000000000000000000')) {
      return true;
    }

    if (!data.hostname) return false;
    const allowedHosts = getAllowedOrigins().map((o) => {
      try {
        return new URL(o).hostname;
      } catch {
        return '';
      }
    });
    return allowedHosts.includes(data.hostname);
  } catch {
    return false;
  }
}
