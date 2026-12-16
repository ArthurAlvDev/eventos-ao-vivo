import { useEffect, useRef } from 'react';

// Gancho no fim de cada página, lembrete de favoritos e faixa de redes sociais (public/olac-gancho.js).
// O script só entra depois da montagem: antes disso ele mexeria no HTML que o React ainda vai hidratar.
export function OlacGancho() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const run = () => window.OlacGancho && window.OlacGancho.mount(el);
    if (window.OlacGancho) {
      run();
      return;
    }
    let s = document.getElementById('olac-gancho-js');
    if (!s) {
      s = document.createElement('script');
      s.id = 'olac-gancho-js';
      s.src = '/olac-gancho.js';
      s.defer = true;
      document.body.appendChild(s);
    }
    s.addEventListener('load', run);
    return () => s.removeEventListener('load', run);
  }, []);

  return (
    <div className="container" style={{ padding: '0 1rem' }}>
      <div
        ref={ref}
        data-olac-gancho
        data-hook-href="/"
        data-social="youtube=https://www.youtube.com/@OlacDevBR instagram=https://www.instagram.com/olacdevbr tiktok=https://www.tiktok.com/@olacdevbr x=https://x.com/olacdevbr github=https://github.com/ArthurAlvDev linkedin=https://www.linkedin.com/in/arthur-alves-bb8b66238"
      />
    </div>
  );
}
