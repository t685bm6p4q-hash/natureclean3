/**
 * Vérification Cloudflare Turnstile (siteverify).
 * Utilisée par send-quote.ts et forward-quote.ts.
 *
 * Env : TURNSTILE_SECRET_KEY (Vercel uniquement, jamais préfixée VITE_)
 */

export async function verifyTurnstileToken(
  token: string,
  ip: string,
): Promise<{ ok: boolean; skipped: boolean; errorCodes?: string[] }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    console.warn('[turnstile] TURNSTILE_SECRET_KEY absente — jeton non vérifié.');
    return { ok: true, skipped: true };
  }

  const responseToken = token.trim();
  if (!responseToken || responseToken.length > 2048) {
    return { ok: false, skipped: false, errorCodes: ['missing-input-response'] };
  }

  const body = new URLSearchParams();
  body.set('secret', secret);
  body.set('response', responseToken);
  if (ip && ip !== 'unknown') body.set('remoteip', ip);

  let verifyRes: Response;
  try {
    verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal: AbortSignal.timeout(12_000),
    });
  } catch (err) {
    console.error('[turnstile] siteverify réseau', err);
    return { ok: false, skipped: false, errorCodes: ['siteverify-network-error'] };
  }

  const raw = await verifyRes.text().catch(() => '');
  let data: { success?: boolean; 'error-codes'?: string[] } = {};
  try {
    data = JSON.parse(raw) as { success?: boolean; 'error-codes'?: string[] };
  } catch {
    console.error('[turnstile] siteverify réponse non-JSON', verifyRes.status, raw.slice(0, 300));
    return {
      ok: false,
      skipped: false,
      errorCodes: [`siteverify-http-${verifyRes.status || 'error'}`],
    };
  }

  const codes = data['error-codes'] ?? [];
  if (data.success === true) {
    return { ok: true, skipped: false };
  }

  if (codes.length) {
    console.warn('[turnstile] rejeté', verifyRes.status, codes);
    return { ok: false, skipped: false, errorCodes: codes };
  }

  console.warn('[turnstile] échec sans code', verifyRes.status, raw.slice(0, 200));
  return {
    ok: false,
    skipped: false,
    errorCodes: [`siteverify-http-${verifyRes.status}`],
  };
}
