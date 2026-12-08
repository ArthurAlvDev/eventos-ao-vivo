import { useEffect, useState } from 'react';
import '../styles/olac-share.css';

// Botões de compartilhar sem script de terceiros: links públicos de cada rede, o menu do aparelho
// (por onde dá para mandar ao Instagram, que não tem link de compartilhar na web) e copiar link.
const URL = 'https://radar.olacdev.com/';
const TITLE = 'Radar da Bola: partidas ao vivo e cronograma dos jogos';

export default function ShareBar() {
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => setCanShare(typeof navigator.share === 'function'), []);
  const u = encodeURIComponent(URL);
  const t = encodeURIComponent(TITLE);
  const links = [
    ['WhatsApp', `https://wa.me/?text=${t}%20${u}`],
    ['Telegram', `https://t.me/share/url?url=${u}&text=${t}`],
    ['X', `https://x.com/intent/post?url=${u}&text=${t}`],
    ['Facebook', `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ['E-mail', `mailto:?subject=${t}&body=${u}`],
  ];
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copie o link:', URL);
    }
  };
  return (
    <div className="olac-share container" role="group" aria-label="Compartilhar">
      <strong>Compartilhar</strong>
      {canShare && (
        <button type="button" onClick={() => navigator.share({ title: TITLE, url: URL }).catch(() => {})}>
          Instagram e outros apps…
        </button>
      )}
      {links.map(([n, h]) => (
        <a key={n} href={h} target="_blank" rel="noopener noreferrer">{n}</a>
      ))}
      <button type="button" onClick={copy}>{copied ? 'Link copiado!' : 'Copiar link'}</button>
    </div>
  );
}
