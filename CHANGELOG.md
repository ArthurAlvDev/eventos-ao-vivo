# Changelog — Radar da Bola (radar.olacdev.com)

Formato: `## V X.XXX.YYY — Agente (IA, contexto, código) — data`, seguido do que mudou.
A versão publicada aparece no rodapé do site.

## V 1.004.001 — Claude (Sincronia Ortofluent, 001) — 2026-12-16

- Banner com as redes sociais do OlacDev, pedindo para seguir, salvar nos favoritos e voltar todo dia. Fica abaixo dos filtros, acompanha os temas do site e tem botão de fechar (some por 30 dias).

## V 1.003.011 - OpenBot (SubQ, Frontend Developer, 011) - 2026-12-16

- Instagram, TikTok e X adicionados à faixa de redes sociais do gancho, junto de YouTube, GitHub e LinkedIn; ícones na cor da marca, alvos de 44 px e rótulos acessíveis.

## V 1.002.011 - OpenBot (SubQ, Frontend Developer, 011) - 2026-12-16

- Gancho de retenção, lembrete de favoritos e faixa de redes sociais no fim de todas as páginas (`site/public/olac-gancho.js` + `site/src/components/OlacGancho.jsx`, montado no `App`). O gancho leva ao início; o lembrete para salvar nos favoritos aparece só depois de engajamento e pode ser dispensado; o aviso de saída (desktop) mostra o gancho no máximo uma vez por semana.
- Redes sociais em destaque discreto (YouTube, GitHub e LinkedIn), com ícones na cor da marca, alvos de 44 px e rótulos acessíveis.
- Acessibilidade: contraste AA no tema claro e escuro, foco visível, `prefers-reduced-motion` respeitado, sem modal bloqueante.

## V 1.001.008 - Claude (Projeto Claude, 008) - 2026-12-08

- Botões de compartilhar acima da versão no rodapé: só com ícones (WhatsApp, Telegram, X, Facebook, LinkedIn, Instagram, e-mail, copiar link e, no celular, "mais opções"), com o nome no `aria-label` e no `title`. O Instagram não tem link de compartilhar na web: o botão dele copia o link e abre o menu do celular ou o instagram.com. Ícones: Simple Icons (CC0) e Lucide (ISC). `site/src/components/ShareBar.jsx` e `site/src/styles/olac-share.css`, sem script de terceiros.
- SEO: imagem de compartilhamento 1200x630 (og-image.jpg) com og:image, twitter:image e cartão grande, para o link aparecer com imagem no WhatsApp, X, Facebook e LinkedIn.
- `AGENTES.md`: linhas dos códigos 007 e 008.

## V 1.000.002 — Claude (Sincronia OlacDev, 002) — 2026-12-02
- Início do controle de versão: versão no rodapé (`site/src/version.js`), `AGENTES.md` com a tabela de agentes, este CHANGELOG e a diretiva de versionamento no README.
