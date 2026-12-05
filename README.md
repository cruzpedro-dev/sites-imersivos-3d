# Skills para IA: minha coleção de skills e agentes para o Claude Code

🇧🇷 [Português](#português) · 🇺🇸 [English](#english)

---

## Português

Uma coleção de **skills** (manuais que o Claude lê sozinho quando o assunto aparece) e **agentes**
(ajudantes que fazem uma tarefa inteira em segundo plano) para o [Claude Code](https://claude.com/claude-code).
Cada skill cuida de **um tema**. Quando um pedido envolve vários temas, várias skills entram juntas.
Vale do site simples ao sistema: página de apresentação sem build, site em Astro ou Next.js, painel com
login e banco, e app (PWA) em React com API.

### Skills
| Skill | O que faz | Quando entra |
|---|---|---|
| [`sites-imersivos-3d`](skills/sites-imersivos-3d/SKILL.md) | Sites e apresentações com 3D que muda com a rolagem (Three.js + GSAP + Lenis): objeto 3D que cresce ou se transforma, frases gigantes atrás dele, câmera que viaja, gráficos que "nascem" do 3D. Traz kits prontos e um exemplo completo. Também 3D dentro de projeto React ou de app (React Three Fiber) | Pedido de site, landing page, portfólio ou slides "em 3D", "imersivo", "animado", "estilo Lusion/Apple"; 3D numa tela de app |
| [`sites-para-negocios`](skills/sites-para-negocios/SKILL.md) | Briefing, escolha da tecnologia por nível (apresentação, conteúdo, sistema, app) e o que muda no preço e no contrato, texto que vende, design, negócio local (WhatsApp, preço, painel do dono, aparecer no Google e nas IAs), SEO, LGPD, hospedagem, domínio, entrega ao cliente | Site ou sistema para cliente, empresa ou negócio local, com ou sem 3D; "qual tecnologia usar"; publicar e entregar |
| [`visual-de-app`](skills/visual-de-app/SKILL.md) | Telas de app e de área logada: design system (tokens, modo escuro, componentes acessíveis), navegação, os estados de cada tela (carregando, vazio, erro, sem internet), formulários, gráficos, textos de interface, PWA (instalar, notificações, offline), microinterações, React na prática e testes visuais | Telas de app, painel, área do cliente, dashboard, PWA, "redesenho", "o app está feio" |
| [`qualidade-web`](skills/qualidade-web/SKILL.md) | Acessibilidade (WCAG 2.2 AA) e velocidade (Core Web Vitals, imagens, fontes, Lighthouse); em projeto com build, orçamento de JavaScript, dividir o código, cache, resposta ao toque em React, API rápida, Lighthouse CI | Acabamento de qualquer site ou app e antes de publicar; "está lento", "tela branca", "nota baixa no Lighthouse" |
| [`seguranca-web`](skills/seguranca-web/SKILL.md) | Contas com 2FA, chaves fora do código, cabeçalhos/CSP, formulários, os 7 ataques de envio de arquivo, domínio e e-mail; em sites com build, apps e APIs: variáveis públicas do build, login e sessão, cada um só vê o que é seu, limite de tentativas, CORS, GitHub Actions, logs, backup, dados sensíveis e LGPD, pagamentos; o que fazer se invadirem | Antes de publicar ou vender; sempre que houver formulário, envio de arquivo, login, API, banco, pagamento ou chave de API |
| [`recados-entre-pcs`](skills/recados-entre-pcs/SKILL.md) | Canal de recados entre o PC do trabalho e o de casa, por um repositório privado: manda, lê e marca como lido, sem deixar passar nada do trabalho | *"manda isso pro PC de casa"*, *"tem recado?"* |

### Agentes
| Agente | O que faz | Quando entra |
|---|---|---|
| [`criador-de-sites-imersivos`](agentes/criador-de-sites-imersivos.md) | Faz um site ou apresentação 3D sozinho, de ponta a ponta, e entrega um relatório. Sem build (Three.js) ou dentro de projeto React (React Three Fiber) | *"usa o agente criador de sites imersivos para fazer um rascunho de X"* |
| [`criador-de-sites-para-negocios`](agentes/criador-de-sites-para-negocios.md) | Faz sozinho o site que vende para um negócio, escolhendo a tecnologia pelo tamanho: sem build, Astro ou Next.js com painel (dados de exemplo e banco pronto para ligar). Texto, WhatsApp, preços, Google, LGPD. Deixa marcadores no que o cliente precisa mandar | *"usa o agente criador de sites para negócios para fazer um rascunho para a barbearia X"* |
| [`revisor-de-sites`](agentes/revisor-de-sites.md) | Confere um site ou app pronto antes de publicar, do HTML simples ao projeto com build e API (roda build, lint, testes e auditorias): acessibilidade, velocidade, pixels e cookies, SEO, rastros de IA, licenças, segurança e LGPD; em app com login ou pagamento, a lista completa de requisitos para não ser processado. Entrega a lista do que corrigir e só corrige se você pedir | *"usa o agente revisor de sites na pasta X"*, *"revisa e já corrige o que for simples"* |

O próprio agente construiu a primeira versão do meu portfólio: [cruzpedro-dev.github.io](https://cruzpedro-dev.github.io).

### Skills e agentes: quem faz o quê
- **Skill é conhecimento.** Entra sozinha em quem estiver trabalhando quando o assunto aparece, e várias
  entram juntas. É ela que deixa o trabalho coeso: a mesma conversa usa visual, 3D, qualidade e segurança
  ao mesmo tempo.
- **Agente é um ajudante separado.** Começa do zero, não vê a conversa, não pode perguntar nada no meio e
  devolve um relatório. Serve para tarefa fechada: revisar, fazer um rascunho, gerar versões para escolher.
  Um agente não chama outro.
- **Projeto grande (sistema, app):** a conversa principal coordena, com você aprovando cada etapa; as
  skills entram sozinhas; os agentes são chamados para tarefas fechadas (o revisor ao fim de cada fase e
  antes de publicar). Um `PLANEJAMENTO.md` e um `CLAUDE.md` no projeto dizem a ordem das fases e que skill
  vale em cada parte.

### Do site simples ao app: o que entra em cada nível
| Nível | Exemplo | Tecnologia padrão | Skills | Agentes |
|---|---|---|---|---|
| 1. Apresentação | Barbearia, lava-jato | HTML/CSS/JS sem build | `sites-para-negocios`, `qualidade-web`, `seguranca-web` (+ `sites-imersivos-3d`) | criador de sites para negócios (ou imersivos), revisor |
| 2. Conteúdo | Clínica com muitas páginas, blog | Astro | as mesmas + `sites-com-build.md` | criador de sites para negócios, revisor |
| 3. Com sistema | Painel do dono, área do cliente, agenda com banco | Next.js + Supabase | + `visual-de-app` nas telas logadas, `apps.md` na segurança | criador de sites para negócios (site + painel com dados de exemplo), revisor |
| 4. App | App de saúde, de treinos, sistema interno | React + Vite (PWA) + API | `visual-de-app`, `sites-imersivos-3d` (`3d-em-react.md`), `qualidade-web`, `seguranca-web` (`apps.md`) | conversa principal; revisor ao fim de cada fase |

Como decidir o nível: `skills/sites-para-negocios/references/escolher-a-tecnologia.md`.

### Instalar
```bash
git clone https://github.com/cruzpedro-dev/skills-para-ia.git
cd skills-para-ia
```
- **Windows (PowerShell):** `powershell -ExecutionPolicy Bypass -File .\instalar.ps1`
- **macOS, Linux ou Git Bash:** `bash instalar.sh`

O instalador copia todas as skills para `~/.claude/skills` e todos os agentes para `~/.claude/agents`.
Para **atualizar**, rode `git pull` e o instalador de novo. Depois, abra uma conversa nova no Claude Code.

### Configurar um PC novo (é só pedir ao Claude)
No PC novo, diga ao Claude Code: *"configura este PC pelo README do cruzpedro-dev/skills-para-ia"*.
Os passos que ele segue (no Windows, `~` é `%USERPROFILE%`, ex.: `C:\Users\<nome>`):
1. Baixar esta coleção em `~/skills-para-ia`, com
   `git clone https://github.com/cruzpedro-dev/skills-para-ia.git`. Se a pasta já existir, só `git pull`.
2. Instalar: `instalar.ps1` no Windows (`powershell -ExecutionPolicy Bypass -File .\instalar.ps1`) ou
   `bash instalar.sh` no macOS/Linux.
3. Baixar o canal de recados, que é **privado**, em `~/recados`, com
   `git clone https://github.com/cruzpedro-dev/recados.git`. Se a pasta já existir, só `git pull`.
   O GitHub pode pedir login: quem entra é o dono do PC, nunca o Claude.
4. Se o Git deste PC não tiver nome e e-mail, configurar nos dois repositórios (`git config user.name` e
   `git config user.email`): o nome e o e-mail **pessoal** do dono, nunca um e-mail de trabalho.
5. Perguntar se este é o PC de casa ou o do trabalho e gravar `pc-casa` ou `pc-trabalho` no arquivo
   `~/recados/.este-pc`. Esse arquivo fica fora do Git.
6. Mostrar os recados pendentes para este PC, seguindo `skills/recados-entre-pcs/SKILL.md`, e lembrar o dono
   de abrir uma conversa nova para as skills carregarem.

### Como usar
- **Criar junto, aprovando etapa por etapa:** peça algo como *"quero um site 3D de rolagem para a minha
  cafeteria"*. As skills certas entram sozinhas.
- **Delegar:** *"usa o agente criador de sites imersivos para fazer um rascunho de landing page 3D para X"*.
- **Revisar antes de publicar:** *"usa o agente revisor de sites na pasta do site X"*.

#### Pedido bom para um agente: a fórmula ODAF
O agente trabalha sozinho e **não pode fazer perguntas no meio do caminho**: o que faltar no pedido ele
assume e avisa no fim. Quanto mais completo o pedido, menos suposição. Diga quatro coisas:
- **O**bjetivo: o que entregar (rascunho para mostrar ao cliente, site completo, revisão antes de publicar).
- **D**ados: de onde tirar (a pasta, as fotos, o briefing, os preços, o telefone).
- **A**ção: o que fazer e o que não fazer (ex.: "só a página inicial", "sem formulário", "só revisar").
- **F**ormato: onde salvar e como entregar (ex.: "na pasta Desktop\barbearia", "relatório curto").

Exemplos:
> *Usa o agente criador de sites para negócios. **Objetivo:** rascunho de site para mostrar à Barbearia
> Exemplo, com agendamento pelo WhatsApp. **Dados:** fotos e preços na pasta `Desktop\barbearia\material`;
> fica em Betim, abre de terça a sábado. **Ação:** só a página inicial e a de Privacidade, sem formulário.
> **Formato:** salvar em `Desktop\barbearia` e me mandar o relatório.*

> *Usa o agente revisor de sites. **Objetivo:** vou entregar o site do lava-jato amanhã. **Dados:** a pasta
> `Desktop\lava-jato\site`. **Ação:** revisa e já corrige o que for simples. **Formato:** relatório com o
> que falta, do mais grave ao mais leve.*
- **Ver o exemplo 3D:** abra `skills/sites-imersivos-3d/assets/exemplo-ipe/site-ipe.html` com dois cliques
  (Edge ou Chrome, com internet).

### Organização
| Pasta ou arquivo | O que é |
|---|---|
| `skills/<nome>/` | Uma skill: `SKILL.md` (o manual), `references/` (guias por assunto) e, se precisar, `assets/` (kits e modelos para copiar) |
| `agentes/` | Os agentes |
| `modelo-de-skill/` | Pasta-modelo para criar uma skill nova |
| [`COMO-ADICIONAR-SKILL.md`](COMO-ADICIONAR-SKILL.md) | Passo a passo para acrescentar uma skill |
| `instalar.ps1` / `instalar.sh` | Instaladores (Windows / macOS, Linux e Git Bash) |

---

## English

A collection of **skills** (manuals Claude reads on its own when the topic comes up) and **agents**
(helpers that carry out a whole task in the background) for [Claude Code](https://claude.com/claude-code).
One skill per topic; several can work together on the same request. It covers everything from a simple
no-build page to Astro and Next.js sites, dashboards with login and a database, and React PWAs with an API.

| Skill | What it does |
|---|---|
| `sites-imersivos-3d` | Immersive 3D scroll websites and 3D slide decks (Three.js + GSAP + Lenis), with starter kits and a full example (a **fictitious** company); also 3D inside React projects and apps (React Three Fiber) |
| `sites-para-negocios` | Client and local-business websites: briefing, picking the stack by project size (and what it means for pricing and maintenance), copy that sells, design, WhatsApp booking, SEO, privacy (LGPD), hosting, domain, handover |
| `visual-de-app` | App and dashboard UI: design system and dark mode, accessible components, navigation, every screen state (loading, empty, error, offline), forms, charts, UX writing, PWA (install, notifications, offline), motion, React in practice, visual tests |
| `qualidade-web` | Accessibility (WCAG 2.2 AA) and performance (Core Web Vitals, images, fonts, Lighthouse); for build-based projects, JS budgets, code splitting, caching, React responsiveness, fast APIs, Lighthouse CI |
| `seguranca-web` | Web security from small sites to apps and APIs: 2FA, secrets (including public build variables), headers/CSP, forms, file-upload attacks, domain and email, sessions, authorization, rate limiting, CORS, CI pipelines, logs, backups, sensitive data and LGPD, payments, incident response |
| `recados-entre-pcs` | A private Git "mailbox" between my work PC and my home PC: send, read and archive notes |
| agent `criador-de-sites-imersivos` | Builds a whole 3D site on its own and reports back, without a build step or inside a React project |
| agent `criador-de-sites-para-negocios` | Builds a small-business website on its own, picking the stack by size (no build, Astro, or Next.js with a dashboard on sample data), with placeholders for the client's real data |
| agent `revisor-de-sites` | Reviews a finished site or web app before launch, including build-based projects and APIs (runs build, lint, tests and package audits): accessibility, speed, tracking pixels and cookies, SEO, leftover AI/draft traces, licenses, security, privacy; for apps with login or payments, a full legal and security checklist. Reports what to fix; fixes only when asked |

Skills are knowledge that loads wherever the work happens; agents are separate helpers for self-contained
tasks (review, drafts). On big projects the main conversation coordinates, the skills load on their own, and
the reviewer agent is called at the end of each phase.

Agents can't ask questions mid-task, so give them the four parts of a good request: **O**bjective, **D**ata,
**A**ction and **F**ormat (the "ODAF" formula, explained in Portuguese above).

The manuals are written in Brazilian Portuguese; Claude reads them fine and answers in your language.

**Install:** clone the repo, then run `bash instalar.sh` (macOS, Linux, Git Bash) or
`powershell -ExecutionPolicy Bypass -File .\instalar.ps1` (Windows). Run it again after each `git pull`.
To add a skill, copy `modelo-de-skill/` into `skills/` (see `COMO-ADICIONAR-SKILL.md`).

---

Licença / License: [MIT](LICENSE)
