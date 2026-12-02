# Sites imersivos 3D: skill e agente para o Claude Code

🇧🇷 [Português](#português) · 🇺🇸 [English](#english)

---

## Português

Uma **skill** e um **agente** para o [Claude Code](https://claude.com/claude-code) que ensinam e executam a
construção de **sites imersivos de rolagem em 3D**: um objeto 3D central que cresce ou se transforma enquanto a
pessoa rola a página, frases gigantes atrás do objeto, fundo que muda de cor por seção, câmera que viaja e
gráficos que "nascem" do 3D. Também cria **apresentações (slides) em 3D** que abrem no navegador.

O próprio agente construiu a primeira versão do meu portfólio: [cruzpedro-dev.github.io](https://cruzpedro-dev.github.io).

### O que tem aqui
| Pasta | O que é |
|---|---|
| `skill/sites-imersivos-3d/SKILL.md` | O manual principal: fluxo de trabalho, regras e erros que já foram corrigidos |
| `skill/sites-imersivos-3d/references/` | Tutorial, estilos de referência, ferramentas, receitas de código, testes de qualidade, apresentações, design e texto, acessibilidade, desempenho, publicação, segurança, negócio local, modelos 3D |
| `skill/sites-imersivos-3d/assets/kit-inicial/` | Ponto de partida de um site (Three.js + GSAP + Lenis) |
| `skill/sites-imersivos-3d/assets/kit-slides/` | Ponto de partida de uma apresentação 3D |
| `skill/sites-imersivos-3d/assets/exemplo-ipe/` | Exemplo completo: um ipê cresce com a rolagem e as flores viram gráficos (empresa e dados **fictícios**) |
| `agente/criador-de-sites-imersivos.md` | Agente que faz o site sozinho, de ponta a ponta, e entrega um relatório |

### Ver o exemplo
Abra `skill/sites-imersivos-3d/assets/exemplo-ipe/site-ipe.html` com dois cliques (Edge ou Chrome, com internet).

### Instalar no Claude Code
```bash
git clone https://github.com/cruzpedro-dev/sites-imersivos-3d.git
```
Depois copie as pastas para a sua configuração do Claude Code:

- **Windows (PowerShell)**
  ```powershell
  Copy-Item -Recurse .\sites-imersivos-3d\skill\sites-imersivos-3d "$env:USERPROFILE\.claude\skills\"
  Copy-Item .\sites-imersivos-3d\agente\criador-de-sites-imersivos.md "$env:USERPROFILE\.claude\agents\"
  ```
- **macOS / Linux**
  ```bash
  mkdir -p ~/.claude/skills ~/.claude/agents
  cp -r sites-imersivos-3d/skill/sites-imersivos-3d ~/.claude/skills/
  cp sites-imersivos-3d/agente/criador-de-sites-imersivos.md ~/.claude/agents/
  ```

### Como usar
- **Criar junto, aprovando camada por camada:** peça no Claude Code algo como *"quero um site 3D de rolagem
  para minha cafeteria"*. A skill entra sozinha.
- **Delegar:** *"usa o agente criador de sites para fazer um rascunho de landing page 3D para X"*.

### Tecnologias
Three.js (3D), GSAP + ScrollTrigger (animação ligada à rolagem), Lenis (rolagem suave), HTML/CSS/JS sem build.

---

## English

A **skill** and an **agent** for [Claude Code](https://claude.com/claude-code) that teach and carry out the
building of **immersive 3D scroll websites**: a central 3D object that grows or transforms as you scroll, giant
headlines behind the object, a background that changes color per section, a traveling camera and charts that
"grow" out of the 3D scene. It also builds **3D slide decks** that run in the browser.

The agent itself built the first version of my portfolio: [cruzpedro-dev.github.io](https://cruzpedro-dev.github.io).

### What's inside
| Folder | What it is |
|---|---|
| `skill/sites-imersivos-3d/SKILL.md` | Main manual: workflow, rules and lessons learned |
| `skill/sites-imersivos-3d/references/` | Tutorial, reference styles, tools, code recipes, quality checks, presentations, design and copy, accessibility, performance, publishing, security, local business, 3D models |
| `skill/sites-imersivos-3d/assets/kit-inicial/` | Starter kit for a website (Three.js + GSAP + Lenis) |
| `skill/sites-imersivos-3d/assets/kit-slides/` | Starter kit for a 3D presentation |
| `skill/sites-imersivos-3d/assets/exemplo-ipe/` | Full example: an ipê tree grows as you scroll and its flowers become charts (**fictitious** company and data) |
| `agente/criador-de-sites-imersivos.md` | Agent that builds the whole site on its own and reports back |

The manuals are written in Brazilian Portuguese; Claude reads them fine and answers in your language.

### See the example
Double-click `skill/sites-imersivos-3d/assets/exemplo-ipe/site-ipe.html` (Edge or Chrome, online).

### Install in Claude Code
Clone the repo and copy the two folders as shown above (Windows or macOS/Linux).

### Usage
- **Build together, approving layer by layer:** ask Claude Code something like *"I want a 3D scroll site for my coffee shop"*. The skill kicks in automatically.
- **Delegate:** *"use the site creator agent to draft a 3D landing page for X"*.

### Stack
Three.js, GSAP + ScrollTrigger, Lenis, plain HTML/CSS/JS (no build step).

---

Licença / License: [MIT](LICENSE)
