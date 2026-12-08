# Changelog — Radar da Bola (radar.olacdev.com)

Formato: `## V X.XXX.YYY — Agente (IA, contexto, código) — data`, seguido do que mudou.
A versão publicada aparece no rodapé do site.

## V 1.001.008 — Claude (Projeto Claude, 008) — 2026-12-08

- Botões de compartilhar acima da versão no rodapé: WhatsApp, Telegram, X, Facebook, LinkedIn, e-mail e copiar link. No celular aparece "Instagram e outros apps…", que abre o menu do aparelho (o Instagram não tem link de compartilhar na web). `site/src/components/ShareBar.jsx` e `site/src/styles/olac-share.css`, sem script de terceiros.
- SEO: imagem de compartilhamento 1200x630 (og-image.jpg) com og:image, twitter:image e cartão grande, para o link aparecer com imagem no WhatsApp, X, Facebook e LinkedIn.
- `AGENTES.md`: linhas dos códigos 007 e 008.

## V 1.000.002 — Claude (Sincronia OlacDev, 002) — 2026-12-02
- Início do controle de versão: versão no rodapé (`site/src/version.js`), `AGENTES.md` com a tabela de agentes, este CHANGELOG e a diretiva de versionamento no README.
