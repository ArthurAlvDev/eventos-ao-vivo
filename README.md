# ⚽ Buscador de Futebol Ao Vivo - Infraestrutura CI/CD

Pipeline DevOps 100% automatizado no GitHub Actions para catalogar transmissões de futebol ao vivo e atualizar o arquivo `partidas.json` no repositório `main`.

---

## ⏰ Agendamento Automático (Horário de Brasília)

O workflow [`.github/workflows/buscador.yml`](.github/workflows/buscador.yml) executa nos três horários programados:

| Horário Brasília (BRT) | Horário UTC | Expressão Cron |
| :--- | :--- | :--- |
| **08:00** | 11:00 UTC | `0 11 * * *` |
| **14:00** | 17:00 UTC | `0 17 * * *` |
| **19:00** | 22:00 UTC | `0 22 * * *` |

> Configuração combinada no Actions: `0 11,17,22 * * *`

---

## 🚀 Como Operar 100% pelo GitHub (Sem Abrir Código)

### 1. Forçar Atualização Imediata (Manual)
1. Acesse seu repositório no GitHub.
2. Vá até a aba **Actions**.
3. Na lista à esquerda, clique em **Buscador de Futebol Ao Vivo**.
4. Clique no botão **Run workflow** à direita e confirme.
5. Em cerca de 1 a 2 minutos, o script terminará e o arquivo `partidas.json` estará atualizado na branch `main`.

### 2. Bloquear Canal Fake Persistente
1. No repositório, abra o arquivo [`blocklist.txt`](blocklist.txt).
2. Clique no ícone de **Lápis ✏️ (Edit this file)** no canto superior direito.
3. Adicione o ID do canal fake em uma nova linha (ex: `UC_x5XG1OV2P6uZZ5FSM9Ttw`).
4. Clique em **Commit changes...** e confirme na branch `main`.
5. A partir desse momento, o scraper nunca mais listará transmissões desse canal.

---

## ⚙️ Permissões Necessárias no Repositório

Para o GitHub Actions conseguir salvar o `partidas.json` automaticamente:
1. No repositório, vá em **Settings** > **Actions** > **General**.
2. Role até **Workflow permissions** e marque:
   - ✅ **Read and write permissions**.
   - ✅ **Allow GitHub Actions to create and approve pull requests**.
3. Clique em **Save**.

## Versionamento (obrigatório para qualquer agente de IA)

Este site mostra a versão no rodapé, no formato `V X.XXX.YYY`:
- **X**: versão maior. Fixa em `1` até o dono decidir mudar.
- **XXX**: sequência deste site. Sobe 1 a cada publicação e nunca repete nem diminui.
- **YYY**: código do agente que fez a mudança. Tabela completa em [AGENTES.md](AGENTES.md).

Ao mexer neste repositório (Radar da Bola, radar.olacdev.com), todo agente deve, no mesmo trabalho:
1. Subir a versão em `site/src/version.js`: XXX + 1, com o seu YYY. A versão nova é sempre maior que a atual.
2. Registrar a mudança no topo do `CHANGELOG.md`: versão, agente (IA, contexto, código), data e o que mudou.
3. Fazer commit e push na branch principal: a Vercel publica sozinha. Conferir a versão no rodapé do site no ar.
4. Atualizar a própria memória com a versão publicada.
5. Se o seu YYY não estiver em `AGENTES.md`: procurar a sua IA e o seu contexto no `AGENTES.md`, no `CHANGELOG.md`
   e no `README.md` de **todos** os repositórios (lista no AGENTES.md). Se já houver um código para você, use esse.
   Se não houver, criar o próximo código livre e adicioná-lo ao `AGENTES.md` de todos os repositórios da lista.

Exemplo de registro no CHANGELOG:

```
## V 1.001.002 — Claude (Sincronia OlacDev, 002) — 2026-12-03
- Mudou tal coisa.
- Corrigiu tal outra.
```
