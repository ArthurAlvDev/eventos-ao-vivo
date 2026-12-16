/* OlacDev: gancho de retenção + lembrete de favoritos + redes sociais, para todos os sites do OlacDev.
   Mesmo esquema do olac-eco.js: um arquivo só, copiado para o public/ (ou a raiz) de cada site.
   Sem rede externa, sem cookie, sem backend. Textos em pt/en/es pelo lang do <html> ou data-lang.

   Uso, em qualquer site:
     <div data-olac-gancho></div>
     <script src="/olac-gancho.js" defer></script>

   Opcional (senão usa o texto genérico):
     data-lang="pt|en|es"
     data-hook-title="Jogue o próximo desafio"      titulo do gancho
     data-hook-text="..."                            frase do gancho
     data-hook-href="/hub/"                          botão do gancho
     data-hook-cta="Ver agora"                        texto do botão
     data-social="youtube=https://... github=https://..."   redes (separadas por espaço)
     data-social-label="Siga o OlacDev"              titulo da faixa de redes
     data-fav="off"                                  desliga só o lembrete de favoritos
     data-hook="off"                                 desliga só o gancho (saída do site)

   Banner da home (pede para seguir as redes, salvar nos favoritos e voltar todo dia):
     <div data-olac-apoio></div>   (opcionais: data-lang, data-title, data-text, data-fav-text, data-social, style="--og-hi:#cor")
   Com o banner na tela, a faixa de redes e o lembrete de favoritos do fim da página não se repetem.
   Fica no fluxo da página, sem cobrir nada. Fechar no X esconde por 30 dias.

   O lembrete de favoritos aparece depois de engajamento (2ª visita, rolagem longa ou 90 s),
   no máximo uma vez por sessão, e some quando a pessoa dispensa (7 dias) ou diz que já salvou (1 ano). */
(function () {
  'use strict';
  var V = '1.1.0';
  var STORE = 'olac-gancho:v1';

  var SVG = {
    star: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
    hook: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v10.5a4.5 4.5 0 0 0 9 0"/><path d="M17.5 11.5L21 13.5l1-4"/><circle cx="12" cy="3" r="1.4" fill="currentColor" stroke="none"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4L15.8 12z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.8.1-1.1.1-1.5.2-1.7.3-.4.2-.7.3-.9.6-.3.3-.5.5-.6.9-.1.2-.2.6-.3 1.7-.1 1.3-.1 1.7-.1 4.8s0 3.5.1 4.8c.1 1.1.2 1.5.3 1.7.2.4.3.7.6.9.3.3.5.5.9.6.2.1.6.2 1.7.3 1.3.1 1.7.1 4.8.1s3.5 0 4.8-.1c1.1-.1 1.5-.2 1.7-.3.4-.2.7-.3.9-.6.3-.3.5-.5.6-.9.1-.2.2-.6.3-1.7.1-1.3.1-1.7.1-4.8s0-3.5-.1-4.8c-.1-1.1-.2-1.5-.3-1.7a2.4 2.4 0 0 0-.6-.9 2.4 2.4 0 0 0-.9-.6c-.2-.1-.6-.2-1.7-.3-1.3-.1-1.7-.1-4.8-.1zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2zm5.2-2.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6a11.5 11.5 0 0 0 7.9-10.9A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.2V9h3.4v1.6h.1c.5-.9 1.7-1.9 3.4-1.9 3.7 0 4.4 2.4 4.4 5.6v6.1zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.4H3.5V9h3.6v11.4zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 1 .8 1.7 1.8 1.7h20.4c1 0 1.8-.7 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 1.2h3.7l-8.1 9.2L24 22.8h-7.5l-5.8-7.6-6.7 7.6H.3l8.7-9.9L0 1.2h7.7l5.3 6.9 5.9-6.9zm-1.3 19.4h2L6.5 3.3H4.4l13.2 17.3z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.6 6.7a5.6 5.6 0 0 1-3.3-1.1 5.7 5.7 0 0 1-2.1-2.9h-3.4v13.1a3 3 0 1 1-2.1-2.9V9.4a6.5 6.5 0 1 0 5.5 6.4V8.9a9 9 0 0 0 5.4 1.8V6.7z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.5 14.4c-.3-.1-1.7-.9-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>'
  };

  var SOCIAL_NAMES = { youtube: 'YouTube', instagram: 'Instagram', github: 'GitHub', linkedin: 'LinkedIn', x: 'X', tiktok: 'TikTok', whatsapp: 'WhatsApp' };
  var SOCIAL_COLORS = { youtube: '#FF0033', instagram: '#E1306C', github: '#E7E7EA', linkedin: '#0A66C2', x: '#E7E7EA', tiktok: '#25F4EE', whatsapp: '#25D366' };
  var SOCIAL_COLORS_LIGHT = { youtube: '#C4001D', instagram: '#B22C64', github: '#18181B', linkedin: '#0A66C2', x: '#18181B', tiktok: '#0B7F86', whatsapp: '#117A3F' };

  // Redes do OlacDev. Handles confirmados pelo dono em 2026-12-16.
  var DEFAULT_SOCIAL = 'youtube=https://www.youtube.com/@OlacDevBR instagram=https://www.instagram.com/olacdevbr tiktok=https://www.tiktok.com/@olacdevbr x=https://x.com/olacdevbr github=https://github.com/ArthurAlvDev linkedin=https://www.linkedin.com/in/arthur-alves-bb8b66238';

  var TXT = {
    pt: {
      apoioTitle: 'Aqui é tudo grátis. Ajude seguindo a gente!', apoioText: 'Cada seguidor ajuda o OlacDev a continuar criando.', apoioFav: 'Salve nos favoritos e volte todo dia.', apoioHow: 'Como salvar', apoioClose: 'Fechar este aviso',
      hookKicker: 'Ainda tem mais', hookTitle: 'Não pare por aqui', hookText: 'Tem mais conteúdo grátis esperando por você.', hookCta: 'Continuar',
      favTitle: 'Gostou? Salve nos favoritos', favText: 'Assim você volta em um clique e não perde o que viu.',
      favHow: 'No computador: aperte Ctrl + D (no Mac: Cmd + D) e confirme. No celular: abra o menu do navegador e toque em "Adicionar aos favoritos" (no iPhone: Compartilhar, depois "Adicionar aos Favoritos").',
      favSaved: 'Já salvei', favLater: 'Agora não', favHint: 'Dica: o atalho é Ctrl + D', favHowBtn: 'Como favoritar', favHowClose: 'Entendi',
      socialLabel: 'Siga o OlacDev',
      toastTitle: 'Antes de sair', toastClose: 'Fechar', opens: ' (abre em nova aba)'
    },
    en: {
      apoioTitle: 'Everything here is free. Help us by following!', apoioText: 'Every follower helps OlacDev keep creating.', apoioFav: 'Bookmark this site and come back every day.', apoioHow: 'How to save', apoioClose: 'Close this notice',
      hookKicker: 'There is more', hookTitle: 'Do not stop here', hookText: 'More free content is waiting for you.', hookCta: 'Continue',
      favTitle: 'Liked it? Bookmark this site', favText: 'Then you come back in one click and keep what you found.',
      favHow: 'On a computer: press Ctrl + D (Mac: Cmd + D) and confirm. On a phone: open the browser menu and tap "Add to favorites" (iPhone: Share, then "Add to Favorites").',
      favSaved: 'Saved it', favLater: 'Not now', favHint: 'Tip: the shortcut is Ctrl + D', favHowBtn: 'How to bookmark', favHowClose: 'Got it',
      socialLabel: 'Follow OlacDev',
      toastTitle: 'Before you go', toastClose: 'Close', opens: ' (opens in a new tab)'
    },
    es: {
      apoioTitle: 'Aquí todo es gratis. ¡Ayúdanos siguiéndonos!', apoioText: 'Cada seguidor ayuda a OlacDev a seguir creando.', apoioFav: 'Guarda el sitio en favoritos y vuelve todos los días.', apoioHow: 'Cómo guardar', apoioClose: 'Cerrar este aviso',
      hookKicker: 'Todavía hay más', hookTitle: 'No pares aquí', hookText: 'Hay más contenido gratis esperando por ti.', hookCta: 'Continuar',
      favTitle: '¿Te gustó? Guarda el sitio en favoritos', favText: 'Así vuelves en un clic y no pierdes lo que viste.',
      favHow: 'En la computadora: pulsa Ctrl + D (Mac: Cmd + D) y confirma. En el celular: abre el menú del navegador y toca "Añadir a favoritos" (iPhone: Compartir y luego "Añadir a Favoritos").',
      favSaved: 'Ya lo guardé', favLater: 'Ahora no', favHint: 'Consejo: el atajo es Ctrl + D', favHowBtn: 'Cómo guardar', favHowClose: 'Entendido',
      socialLabel: 'Sigue a OlacDev',
      toastTitle: 'Antes de salir', toastClose: 'Cerrar', opens: ' (se abre en una pestaña nueva)'
    }
  };

  var CSS = '.olac-gancho{--og-ink:#F2F3EC;--og-sub:#C9CEC6;--og-line:rgba(255,255,255,.12);--og-hi:#C6F04F;margin:32px auto;max-width:1100px;font-family:inherit;box-sizing:border-box;color:var(--og-ink)}' +
    '.olac-gancho *,.olac-gancho-toast *{box-sizing:border-box}' +
    '.olac-gancho-card{display:grid;gap:14px;grid-template-columns:1fr;border:1px solid var(--og-line);border-radius:18px;padding:18px;background:linear-gradient(160deg,rgba(255,255,255,.05),rgba(255,255,255,.01))}' +
    '@media (min-width:820px){.olac-gancho-card{grid-template-columns:1.25fr .95fr}}' +
    '.olac-gancho-hook{display:flex;flex-direction:column;gap:6px;min-width:0}' +
    '.olac-gancho-kicker{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--og-hi)}' +
    '.olac-gancho-kicker svg{width:16px;height:16px}' +
    '.olac-gancho-title{font-size:clamp(20px,2.6vw,26px);font-weight:800;line-height:1.2;margin:0}' +
    '.olac-gancho-text{font-size:15px;line-height:1.5;margin:0;color:var(--og-sub)}' +
    '.olac-gancho-cta{display:inline-flex;align-items:center;gap:10px;align-self:flex-start;margin-top:6px;min-height:44px;padding:10px 18px;border-radius:999px;background:var(--og-hi);color:#0B0B0C;font-weight:700;text-decoration:none;transition:transform .15s,filter .15s}' +
    '.olac-gancho-cta:hover{transform:translateY(-1px);filter:brightness(1.06)}' +
    '.olac-gancho-cta svg{width:18px;height:18px}' +
    '.olac-gancho-fav{border:1px dashed var(--og-line);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:8px;min-width:0}' +
    '.olac-gancho-fav[hidden]{display:none}' +
    '.olac-gancho-fav-head{display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px;line-height:1.3;margin:0}' +
    '.olac-gancho-fav-head svg{width:20px;height:20px;flex-shrink:0;color:var(--og-hi)}' +
    '.olac-gancho-fav p{font-size:13.5px;line-height:1.45;margin:0;color:var(--og-sub)}' +
    '.olac-gancho-fav-how{display:none;border-left:3px solid var(--og-hi);padding-left:10px}' +
    '.olac-gancho-fav-how[data-open="1"]{display:block}' +
    '.olac-gancho-fav-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:2px}' +
    '.olac-gancho-fav-actions button{min-height:44px;padding:6px 12px;border-radius:10px;border:1px solid var(--og-line);background:transparent;color:var(--og-ink);font:inherit;font-size:13px;font-weight:600;cursor:pointer}' +
    '.olac-gancho-fav-actions button:hover{border-color:var(--og-hi)}' +
    '.olac-gancho-fav-actions .olac-gancho-yes{background:var(--og-hi);color:#0B0B0C;border-color:transparent}' +
    '.olac-gancho-social{grid-column:1/-1;display:flex;align-items:center;gap:12px;flex-wrap:wrap;border-top:1px solid var(--og-line);padding-top:12px;margin-top:2px}' +
    '.olac-gancho-social-label{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--og-sub)}' +
    '.olac-gancho-social ul{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}' +
    '.olac-gancho-social a{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;border:1px solid var(--og-line);color:var(--og-ink);background:rgba(255,255,255,.03);transition:transform .15s,border-color .15s,color .15s}' +
    '.olac-gancho-social a:hover{transform:translateY(-2px);border-color:var(--og-social);color:var(--og-social)}' +
    '.olac-gancho-social a:focus-visible,.olac-gancho-cta:focus-visible,.olac-gancho-fav-actions button:focus-visible,.olac-gancho-toast button:focus-visible{outline:3px solid var(--og-hi);outline-offset:3px}' +
    '.olac-gancho-social svg{width:22px;height:22px}' +
    '.olac-gancho-toast{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:520px;margin:0 auto;display:none;gap:12px;align-items:flex-start;border:1px solid var(--og-line);border-radius:16px;padding:14px;background:#121216;color:#F2F3EC;box-shadow:0 20px 50px -20px rgba(0,0,0,.7);font-family:inherit}' +
    '@media (min-width:820px){.olac-gancho-toast{left:auto;right:20px;bottom:20px;margin:0}}' +
    '.olac-gancho-toast[data-open="1"]{display:flex}' +
    '.olac-gancho-toast-txt{flex:1;min-width:0}' +
    '.olac-gancho-toast-k{display:block;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#C6F04F;margin-bottom:4px}' +
    '.olac-gancho-toast-t{display:block;font-size:15px;font-weight:700;line-height:1.3}' +
    '.olac-gancho-toast a{display:inline-flex;align-items:center;gap:6px;margin-top:8px;min-height:44px;color:#C6F04F;font-weight:700;font-size:14px}' +
    '.olac-gancho-toast a svg{width:16px;height:16px}' +
    '.olac-gancho-toast-close{flex-shrink:0;width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;border:1px solid rgba(255,255,255,.16);background:transparent;color:#F2F3EC;cursor:pointer}' +
    '.olac-gancho-toast-close svg{width:18px;height:18px}' +
    '@media (prefers-reduced-motion:reduce){.olac-gancho-cta,.olac-gancho-social a{transition:none}.olac-gancho-cta:hover,.olac-gancho-social a:hover{transform:none}}';
  // A regra do usuário para alto contraste: cores passam de 4.5:1 no fundo escuro e no claro.
  // O bloco usa fundo próprio translúcido; em tema claro, o texto continua legível pelo contraste do cinza.
  CSS += '@media (prefers-contrast:more){.olac-gancho-card{border-width:2px}.olac-gancho-fav{border-style:solid}}';
  // Tema claro do site: texto escuro e destaque escuro, para manter o contraste (WCAG AA).
  CSS += '.olac-gancho.olac-gancho-light{--og-ink:#18181B;--og-sub:#3F3F46;--og-line:rgba(0,0,0,.18);--og-hi:#3F6100}' +
    '.olac-gancho-light .olac-gancho-card{background:linear-gradient(160deg,rgba(0,0,0,.045),rgba(0,0,0,.015))}' +
    '.olac-gancho-light .olac-gancho-cta,.olac-gancho-light .olac-gancho-fav-actions .olac-gancho-yes{color:#fff}' +
    '.olac-gancho-light .olac-gancho-social a{background:rgba(0,0,0,.03)}' +
    '.olac-gancho-light .olac-gancho-social a:hover{border-color:var(--og-social-light);color:var(--og-social-light)}';

  // Banner da home.
  CSS += '.olac-gancho.olac-apoio{margin:24px auto;text-align:left}.olac-apoio[hidden]{display:none}' +
    '.olac-apoio-card{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;border:1px solid var(--og-hi);border-radius:16px;padding:16px 60px 16px 18px;background:rgba(255,255,255,.04)}' +
    '.olac-gancho-light .olac-apoio-card{background:rgba(0,0,0,.03)}' +
    '.olac-apoio-txt{flex:1 1 280px;min-width:0}' +
    '.olac-apoio .olac-apoio-title{margin:0;font-size:18px;font-weight:800;line-height:1.3;color:var(--og-ink)}' +
    '.olac-apoio-txt p{margin:4px 0 0;font-size:15px;line-height:1.45;color:var(--og-sub)}' +
    '.olac-apoio .olac-gancho-social{border:0;padding:0;margin:0}' +
    '.olac-apoio-fav{flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;font-size:15px;font-weight:700;line-height:1.4;color:var(--og-ink)}' +
    '.olac-apoio-fav svg{width:20px;height:20px;flex-shrink:0;color:var(--og-hi)}.olac-apoio-fav>span{flex:0 1 auto;min-width:0;max-width:calc(100% - 30px)}' +
    '.olac-apoio button{font:inherit;cursor:pointer;color:var(--og-ink);background:transparent;min-height:44px;min-width:44px}' +
    '.olac-apoio-how{border:0;padding:0 6px;font-size:15px;font-weight:700;text-decoration:underline;text-underline-offset:3px}' +
    '.olac-apoio-steps{flex:1 1 100%;margin:0;font-size:14px;font-weight:400;line-height:1.5;color:var(--og-sub)}.olac-apoio-steps[hidden]{display:none}' +
    '.olac-apoio-close{position:absolute;top:8px;right:8px;border:0;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;padding:0}' +
    '.olac-apoio-close svg{width:18px;height:18px}' +
    '.olac-apoio button:focus-visible{outline:3px solid var(--og-hi);outline-offset:2px}' +
    '@media (max-width:559px){.olac-apoio-card{padding:14px}.olac-apoio .olac-apoio-title{padding-right:40px}.olac-apoio .olac-gancho-social ul{gap:6px}.olac-apoio-fav>span{flex:1 1 0}}';

  CSS += 'body:has(.olac-apoio:not([hidden])) .olac-gancho:not(.olac-apoio) :is(.olac-gancho-social,.olac-gancho-fav){display:none}' +
    'body:has(.olac-apoio:not([hidden])) .olac-gancho-card:not(:has(.olac-gancho-hook)){display:none}';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  function safeHref(h) {
    h = String(h || '').trim();
    if (/^(https?:\/\/|\/|\.\/|\.\.\/|#|mailto:)/i.test(h)) return h;
    return '#';
  }
  function lang(el) {
    var l = (el.getAttribute('data-lang') || document.documentElement.lang || 'pt').slice(0, 2).toLowerCase();
    return TXT[l] ? l : 'pt';
  }
  function parseSocial(str) {
    var out = [], used = {};
    String(str || '').trim().split(/\s+/).forEach(function (pair) {
      var i = pair.indexOf('=');
      if (i < 1) return;
      var id = pair.slice(0, i).toLowerCase(), href = pair.slice(i + 1);
      if (!SVG[id] || used[id] || !href) return;
      used[id] = 1;
      out.push({ id: id, href: href });
    });
    return out;
  }
  function readStore() {
    try { return JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { return {}; }
  }
  function writeStore(s) {
    try { s.updated = Date.now(); localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) { /* modo privado: segue sem salvar */ }
  }
  function sessionOnce(key) {
    try { if (sessionStorage.getItem(key)) return false; sessionStorage.setItem(key, '1'); } catch (e) { /* sem sessionStorage */ }
    return true;
  }
  function isStandalone() {
    try {
      return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    } catch (e) { return false; }
  }
  function channel(v) { v = v / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function pageIsLight(el) {
    try {
      var read = function (node) {
        var m = getComputedStyle(node).backgroundColor.match(/rgba?\(([^)]+)\)/);
        return m ? m[1].split(',').map(Number) : null;
      };
      var p = null, node = (el && el.parentElement) || document.body;
      for (; node; node = node.parentElement) {
        p = read(node);
        if (p && !(p.length > 3 && p[3] < 0.5)) break;
        p = null;
      }
      if (!p) return false;
      var L = 0.2126 * channel(p[0]) + 0.7152 * channel(p[1]) + 0.0722 * channel(p[2]);
      return L > 0.45;
    } catch (e) { return false; }
  }

  // Em tela de toque não há Ctrl + D: o botão abre o passo a passo em vez de citar o atalho.
  function favHint(T) {
    try { return window.matchMedia('(pointer: coarse)').matches ? T.favHowBtn : T.favHint; } catch (e) { return T.favHint; }
  }

  var toastEl = null, lastFocused = null;

  function mountToast(T, hook, siteName) {
    if (toastEl) return toastEl;
    toastEl = document.createElement('div');
    toastEl.className = 'olac-gancho-toast';
    toastEl.setAttribute('role', 'region');
    toastEl.setAttribute('aria-label', T.toastTitle);
    toastEl.innerHTML = '<div class="olac-gancho-toast-txt"><span class="olac-gancho-toast-k">' + esc(T.toastTitle) + '</span>' +
      '<span class="olac-gancho-toast-t">' + esc(hook.title) + '</span>' +
      '<a href="' + esc(safeHref(hook.href)) + '">' + esc(hook.cta || T.hookCta) + SVG.arrow + '</a></div>' +
      '<button type="button" class="olac-gancho-toast-close" aria-label="' + esc(T.toastClose) + '">' + SVG.close + '</button>';
    toastEl.querySelector('.olac-gancho-toast-close').addEventListener('click', function () {
      toastEl.setAttribute('data-open', '0');
      if (lastFocused && lastFocused.focus) lastFocused.focus();
    });
    document.body.appendChild(toastEl);
    return toastEl;
  }
  function showToast(el) {
    if (!el || el.getAttribute('data-open') === '1') return;
    lastFocused = document.activeElement;
    el.setAttribute('data-open', '1');
  }
  function hideToast(el) {
    if (el) el.setAttribute('data-open', '0');
  }

  function render(el) {
    if (el.getAttribute('data-olac-gancho-done')) return;
    el.setAttribute('data-olac-gancho-done', V);
    var T = TXT[lang(el)];
    var hookOff = el.getAttribute('data-hook') === 'off';
    var favOff = el.getAttribute('data-fav') === 'off';
    var hook = {
      title: el.getAttribute('data-hook-title') || T.hookTitle,
      text: el.getAttribute('data-hook-text') || T.hookText,
      href: safeHref(el.getAttribute('data-hook-href') || 'https://olacdev.com/'),
      cta: el.getAttribute('data-hook-cta') || T.hookCta
    };
    var social = parseSocial(el.getAttribute('data-social') || DEFAULT_SOCIAL);
    var socialLabel = el.getAttribute('data-social-label') || T.socialLabel;

    var st = readStore();
    var today = Date.now();
    var favAllowed = function () {
      var s = readStore();
      return !favOff && !isStandalone() && !document.querySelector('.olac-apoio:not([hidden])') &&
        !(s.favDismissedUntil && s.favDismissedUntil > Date.now()) &&
        ((s.visits || 0) >= 2 || (s.engagedAt && Date.now() - s.engagedAt < 1000 * 60 * 60 * 24 * 180));
    };

    var cards = socialItems(social, T);

    el.classList.add('olac-gancho');
    if (pageIsLight(el)) el.classList.add('olac-gancho-light');
    el.setAttribute('role', 'complementary');
    el.setAttribute('aria-label', socialLabel);
    el.innerHTML =
      '<div class="olac-gancho-card">' +
        (hookOff ? '' :
          '<div class="olac-gancho-hook">' +
            '<span class="olac-gancho-kicker">' + SVG.hook + esc(T.hookKicker) + '</span>' +
            '<h2 class="olac-gancho-title">' + esc(hook.title) + '</h2>' +
            '<p class="olac-gancho-text">' + esc(hook.text) + '</p>' +
            '<a class="olac-gancho-cta" href="' + esc(hook.href) + '">' + esc(hook.cta) + SVG.arrow + '</a>' +
          '</div>') +
        (favOff ? '' :
          '<div class="olac-gancho-fav" hidden>' +
            '<p class="olac-gancho-fav-head">' + SVG.star + esc(T.favTitle) + '</p>' +
            '<p>' + esc(T.favText) + '</p>' +
            '<p class="olac-gancho-fav-how" id="olac-gancho-how">' + esc(T.favHow) + '</p>' +
            '<div class="olac-gancho-fav-actions">' +
              '<button type="button" class="olac-gancho-yes">' + esc(T.favSaved) + '</button>' +
              '<button type="button" class="olac-gancho-how-btn" aria-expanded="false" aria-controls="olac-gancho-how">' + esc(favHint(T)) + '</button>' +
              '<button type="button" class="olac-gancho-later">' + esc(T.favLater) + '</button>' +
            '</div>' +
          '</div>') +
        (social.length ?
          '<div class="olac-gancho-social"><span class="olac-gancho-social-label">' + esc(socialLabel) + '</span><ul>' + cards + '</ul></div>' : '') +
      '</div>';

    var fav = el.querySelector('.olac-gancho-fav');
    var bindFav = function () {
      fav.querySelector('.olac-gancho-yes').addEventListener('click', function () {
        var s = readStore(); s.favDismissedUntil = Date.now() + 1000 * 60 * 60 * 24 * 365; writeStore(s); fav.hidden = true;
      });
      fav.querySelector('.olac-gancho-later').addEventListener('click', function () {
        var s = readStore(); s.favDismissedUntil = Date.now() + 1000 * 60 * 60 * 24 * 7; writeStore(s); fav.hidden = true;
      });
      var howBtn = fav.querySelector('.olac-gancho-how-btn'), how = fav.querySelector('.olac-gancho-fav-how');
      howBtn.addEventListener('click', function () {
        var open = how.getAttribute('data-open') === '1';
        how.setAttribute('data-open', open ? '0' : '1');
        howBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
        howBtn.textContent = open ? favHint(T) : T.favHowClose;
      });
    };
    var revealFav = function () {
      if (!fav || !fav.hidden) return;
      if (!favAllowed() || !sessionOnce('olac-gancho:fav')) return;
      fav.hidden = false;
      bindFav();
    };
    revealFav();
    if (fav) document.addEventListener('olac-gancho:engaged', revealFav);

    if (!hookOff) {
      var toast = mountToast(T, hook);
      // Intenção de saída: o ponteiro sobe para a barra do navegador (só desktop, uma vez por sessão, depois de 20 s).
      if (!st.hookSeen || st.hookSeen < today - 1000 * 60 * 60 * 24 * 7) {
        var seen = false;
        var armed = false;
        setTimeout(function () { armed = true; }, 20000);
        document.addEventListener('mouseout', function (e) {
          if (seen || !armed || e.relatedTarget || e.clientY > 12) return;
          seen = true;
          st.hookSeen = today; writeStore(st);
          showToast(toast);
        });
      }
    }
  }

  function socialItems(social, T) {
    return social.map(function (s) {
      var name = SOCIAL_NAMES[s.id] || s.id;
      return '<li><a href="' + esc(s.href) + '" target="_blank" rel="noopener" aria-label="' + esc(name + T.opens) +
        '" title="' + esc(name) + '" style="--og-social:' + (SOCIAL_COLORS[s.id] || '#C6F04F') + ';--og-social-light:' + (SOCIAL_COLORS_LIGHT[s.id] || '#3F6100') + '">' + SVG[s.id] + '</a></li>';
    }).join('');
  }

  var apoioSeq = 0;
  function renderApoio(el) {
    if (el.getAttribute('data-olac-apoio-done')) return;
    el.setAttribute('data-olac-apoio-done', V);
    var st = readStore();
    if (st.apoioHiddenUntil && st.apoioHiddenUntil > Date.now()) { el.hidden = true; return; }
    var T = TXT[lang(el)], id = 'olac-apoio-steps-' + (++apoioSeq);
    el.classList.add('olac-gancho', 'olac-apoio');
    if (pageIsLight(el)) el.classList.add('olac-gancho-light');
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', T.socialLabel);
    el.innerHTML =
      '<div class="olac-apoio-card">' +
        '<div class="olac-apoio-txt"><p class="olac-apoio-title">' + esc(el.getAttribute('data-title') || T.apoioTitle) + '</p><p>' + esc(el.getAttribute('data-text') || T.apoioText) + '</p></div>' +
        '<div class="olac-gancho-social"><ul>' + socialItems(parseSocial(el.getAttribute('data-social') || DEFAULT_SOCIAL), T) + '</ul></div>' +
        (isStandalone() ? '' :
          '<div class="olac-apoio-fav">' + SVG.star + '<span>' + esc(el.getAttribute('data-fav-text') || T.apoioFav) + '</span>' +
            '<button type="button" class="olac-apoio-how" aria-expanded="false" aria-controls="' + id + '">' + esc(T.apoioHow) + '</button>' +
            '<p class="olac-apoio-steps" id="' + id + '" hidden>' + esc(T.favHow) + '</p></div>') +
        '<button type="button" class="olac-apoio-close" aria-label="' + esc(T.apoioClose) + '">' + SVG.close + '</button>' +
      '</div>';
    var how = el.querySelector('.olac-apoio-how');
    if (how) how.addEventListener('click', function () {
      var p = el.querySelector('.olac-apoio-steps');
      p.hidden = !p.hidden;
      how.setAttribute('aria-expanded', p.hidden ? 'false' : 'true');
      how.textContent = p.hidden ? T.apoioHow : T.favHowClose;
    });
    el.querySelector('.olac-apoio-close').addEventListener('click', function () {
      var s = readStore(); s.apoioHiddenUntil = Date.now() + 1000 * 60 * 60 * 24 * 30; writeStore(s);
      el.hidden = true;
    });
  }

  function mountAll(root) {
    if (!document.getElementById('olac-gancho-css')) {
      var st = document.createElement('style');
      st.id = 'olac-gancho-css';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    var ap = (root || document).querySelectorAll('[data-olac-apoio]');
    for (var j = 0; j < ap.length; j++) renderApoio(ap[j]);
    var els = (root || document).querySelectorAll('[data-olac-gancho]');
    for (var i = 0; i < els.length; i++) render(els[i]);
  }

  // Uma visita por sessão, para o lembrete de favoritos não aparecer de novo a cada página.
  (function countVisit() {
    try {
      if (!sessionStorage.getItem('olac-gancho:visit')) {
        sessionStorage.setItem('olac-gancho:visit', '1');
        var s = readStore();
        s.visits = (s.visits || 0) + 1;
        s.lastVisit = Date.now();
        writeStore(s);
      }
    } catch (e) { /* sem storage */ }
    // Engajamento: rolagem de 60% ou 90 s na página marca a visita como "valeu a pena".
    var marked = false;
    function mark() {
      if (marked) return;
      marked = true;
      var s = readStore();
      if (!s.engagedAt || Date.now() - s.engagedAt > 1000 * 60 * 60 * 24 * 30) { s.engagedAt = Date.now(); writeStore(s); }
      try { document.dispatchEvent(new CustomEvent('olac-gancho:engaged')); } catch (e) { /* navegador antigo */ }
    }
    setTimeout(mark, 90000);
    window.addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0 && window.scrollY / h > 0.6) mark();
    }, { passive: true });
  })();

  window.OlacGancho = {
    mount: function (el) {
      mountAll();
      if (el) { el.setAttribute('data-olac-gancho', el.getAttribute('data-olac-gancho') || ''); render(el); }
    },
    mountAll: mountAll,
    hideToast: function () { hideToast(toastEl); },
    version: V
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mountAll(); });
  else mountAll();
  // Apps em React montam o elemento depois: observa a página e desenha os que aparecerem.
  if ('MutationObserver' in window) {
    new MutationObserver(function () {
      if (document.querySelector('[data-olac-gancho]:not([data-olac-gancho-done]),[data-olac-apoio]:not([data-olac-apoio-done])')) mountAll();
    }).observe(document.documentElement, { childList: true, subtree: true });
    // Tema claro/escuro trocado sem recarregar: reavalia o contraste do bloco.
    var syncTheme = function () {
      var els = document.querySelectorAll('.olac-gancho');
      for (var i = 0; i < els.length; i++) els[i].classList.toggle('olac-gancho-light', pageIsLight(els[i]));
    };
    // Segunda leitura depois da transição de cor do site.
    var themeChanged = function () { syncTheme(); setTimeout(syncTheme, 500); };
    new MutationObserver(themeChanged).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    new MutationObserver(themeChanged).observe(document.body, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
  }
})();
