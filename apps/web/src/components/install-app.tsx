'use client';

import { useEffect, useState } from 'react';

export function InstallApp({ className = '' }: { className?: string }) {
  const [platform, setPlatform] = useState<'ios' | 'android' | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const navigatorWithStandalone = navigator as Navigator & { standalone?: boolean };
    if (window.matchMedia('(display-mode: standalone)').matches || navigatorWithStandalone.standalone) return;
    if (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
      setPlatform('ios');
    } else if (/Android/i.test(navigator.userAgent)) {
      setPlatform('android');
    }
  }, []);

  if (!platform) return null;

  return (
    <div className={className}>
      <button type="button" className="text-sm font-semibold text-inherit underline" aria-expanded={open} onClick={() => setOpen(!open)}>
        Instalar aplicativo
      </button>
      {open && (
        <p className="mt-2 text-sm leading-5">
          {platform === 'ios'
            ? 'No Safari, toque em Compartilhar e depois em Adicionar à Tela de Início.'
            : 'No Chrome, abra o menu ⋮ e escolha Instalar aplicativo ou Adicionar à tela inicial.'}
          {' '}O aplicativo precisa de internet.
        </p>
      )}
    </div>
  );
}
