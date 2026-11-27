/** Libellés français des codes renvoyés par Cloudflare siteverify */
const CODE_LABELS: Record<string, string> = {
  'timeout-or-duplicate': 'Jeton expiré ou déjà utilisé',
  'invalid-input-response': 'Jeton invalide ou absent',
  'invalid-input-secret': 'Clé secrète serveur incorrecte',
  'missing-input-response': 'Jeton non envoyé',
  'missing-input-secret': 'Clé secrète absente (Vercel)',
  'siteverify-http-error': 'Réponse HTTP inattendue de Cloudflare',
  'siteverify-network-error': 'Réseau vers Cloudflare coupé (réessayez)',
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
  const isConfig = parts.some((c) => c === 'invalid-input-secret' || c === 'missing-input-secret');
  const codeLine = parts.join(', ');
  const hint = parts
    .map((c) => {
      if (c.startsWith('siteverify-http-')) {
        return `Réponse Cloudflare HTTP ${c.replace('siteverify-http-', '')}`;
      }
      return CODE_LABELS[c] ?? c;
    })
    .join(' · ');

  const userMessage = isConfig
    ? 'Contrôle anti-robot mal configuré sur le serveur. Utilisez le téléphone ou WhatsApp en attendant la correction.'
    : 'Le contrôle anti-robot a expiré ou a déjà été utilisé. Après photo et RGPD : cochez à nouveau Cloudflare, attendez « Succès », puis « Envoyer » tout de suite.';

  return {
    userMessage,
    codeLine: `${codeLine} — ${hint}`,
    isConfig,
  };
}