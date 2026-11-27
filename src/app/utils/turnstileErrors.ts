/** Libellés français des codes renvoyés par Cloudflare siteverify */
const CODE_LABELS: Record<string, string> = {
  'timeout-or-duplicate': 'Jeton expiré ou déjà utilisé',
  'invalid-input-response': 'Jeton invalide ou absent',
  'invalid-input-secret': 'Clé secrète serveur incorrecte',
  'missing-input-response': 'Jeton non envoyé',
  'missing-input-secret': 'Clé secrète absente (Vercel)',
  'siteverify-http-error': 'Cloudflare injoignable',
  unknown: 'Cause non précisée',
};

export function formatTurnstileRejection(codesRaw: string): {
  userMessage: string;
  codeLine: string;
  isConfig: boolean;
} {
  const parts = codesRaw
    ? codesRaw.split(',').map((c) => c.trim()).filter(Boolean)
    : ['unknown'];
  const isConfig = parts.some((c) =>
    ['invalid-input-secret', 'missing-input-secret', 'invalid-input-response'].includes(c),
  );
  const codeLine = parts.join(', ');
  const hint = parts.map((c) => CODE_LABELS[c] ?? c).join(' · ');

  const userMessage = isConfig
    ? 'Contrôle anti-robot mal configuré sur le serveur. Utilisez le téléphone ou WhatsApp en attendant la correction.'
    : 'Le contrôle anti-robot a expiré ou a déjà été utilisé. Après photo et RGPD : cochez à nouveau Cloudflare, attendez « Succès », puis « Envoyer » tout de suite.';

  return {
    userMessage,
    codeLine: `${codeLine} — ${hint}`,
    isConfig,
  };
}