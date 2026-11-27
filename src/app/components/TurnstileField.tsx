import { useEffect, useRef, useState } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';

/** Clé publique Turnstile, exposée au navigateur via Vite. */
export const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY ?? '';

type WidgetSize = 'normal' | 'compact';

type TurnstileFieldProps = {
  /** Reçoit le jeton, ou une chaîne vide s'il expire ou échoue. */
  onToken: (token: string) => void;
  /** Incrémenter pour forcer un nouveau défi (jeton à usage unique). */
  resetKey?: number;
};

/**
 * Widget Cloudflare Turnstile.
 * Le format normal exige 300 px de large. En dessous, on passe en compact
 * sans transformation CSS : un scale ou un overflow caché empêche l'iframe de s'afficher.
 */
export function TurnstileField({ onToken, resetKey = 0 }: TurnstileFieldProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<WidgetSize | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [sessionExpired, setSessionExpired] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const apply = () => {
      const available = el.clientWidth;
      if (!available) return;
      const next: WidgetSize = available < 300 ? 'compact' : 'normal';
      // Verrouille la taille au 1er calcul : évite un remount du widget (jeton invalidé).
      setSize((current) => current ?? next);
    };

    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setSessionExpired(false);
    setErrorCode(null);
    onToken('');
  }, [resetKey, onToken]);

  if (!TURNSTILE_SITE_KEY) {
    if (import.meta.env.DEV) {
      return (
        <p
          className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2"
          role="status"
        >
          Anti-robot inactif : ajoutez VITE_TURNSTILE_SITE_KEY dans .env.local, puis redémarrez Vite.
        </p>
      );
    }
    return null;
  }

  return (
    <div ref={wrapRef} className="w-full min-w-0 min-h-[65px]">
      {size && (
        <Turnstile
          key={String(resetKey)}
          siteKey={TURNSTILE_SITE_KEY}
          options={{
            theme: 'light',
            size,
            language: 'fr',
            appearance: 'always',
            refreshExpired: 'auto',
            retry: 'auto',
          }}
          onSuccess={(token) => {
            setErrorCode(null);
            setSessionExpired(false);
            onToken(token);
          }}
          onExpire={() => {
            onToken('');
            setSessionExpired(true);
          }}
          onError={(code) => {
            onToken('');
            setErrorCode(String(code ?? ''));
          }}
        />
      )}
      {sessionExpired && (
        <p className="mt-2 text-xs text-amber-800" role="status">
          Le défi a expiré — validez à nouveau le contrôle ci-dessus, puis renvoyez le formulaire.
        </p>
      )}
      {errorCode && (
        <p className="mt-2 text-xs text-red-600" role="alert">
          {errorCode === '400020' || errorCode === '110100' || errorCode === '110110'
            ? 'Cloudflare refuse la Site Key. Copiez à nouveau la clé publique du widget (pas la Secret Key) dans .env.local, puis redémarrez Vite.'
            : errorCode === '110200'
              ? 'Ce domaine n’est pas autorisé. Ajoutez localhost et natureclean.fr dans Cloudflare Turnstile, puis rechargez.'
              : 'Le contrôle anti-robot ne s’affiche pas. Rechargez la page.'}
          <span className="block mt-1 font-mono text-[11px] text-red-500">Code widget : {errorCode}</span>
        </p>
      )}
    </div>
  );
}
