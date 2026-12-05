---
name: sites-imersivos-3d
description: Cria sites imersivos de rolagem com 3D e animação no nível dos sites premiados (Lusion, Awwwards) — objeto 3D central que cresce ou se transforma com a rolagem, frases gigantes ATRÁS do objeto, fundo que muda de cor, câmera que viaja, gráficos que "nascem" do 3D, preloader, rolagem suave — e APRESENTAÇÕES/SLIDES 3D no navegador. Também o 3D dentro de projetos React, Next.js ou Vite e de apps (React Three Fiber): corpo 3D, vitrine de produto, objeto numa tela de painel ou PWA. Use esta skill SEMPRE que o usuário pedir site, landing page, portfólio, página de produto ou apresentação "animada", "em 3D", "imersiva", "estilo Lusion/Apple", "scroll storytelling", "igual àquele reel", mandar referências ou vídeos de sites, ou mencionar Three.js, WebGL, GSAP, ScrollTrigger, Lenis ou React Three Fiber — mesmo sem dizer "3D"; e slides "com efeito uau" que não pareçam PowerPoint. Também para continuar, ajustar ou revisar um projeto desses.
---

# Sites imersivos em 3D (rolagem que conta uma história)

Esta skill ensina a fazer sites no estilo dos estúdios premiados: a pessoa rola a página e um objeto 3D
conta a história. Ela nasceu de um projeto real (hoje o exemplo do ipê, em `assets/exemplo-ipe/`) e
traz o caminho que funcionou, as ferramentas certas e os erros que já foram cometidos e corrigidos.

O usuário típico não é programador: explique em português simples, mostre o resultado no navegador,
e não peça para ele fazer o que você mesmo consegue fazer.

## Os 3 pilares do estilo

1. **Um objeto-herói.** Uma coisa só no centro (uma semente que vira árvore, um pacote de café, um cartão)
   que muda a cada etapa: cresce, gira, se abre, viaja pela página. Sem herói, vira "site com animações".
2. **Narrativa pela rolagem.** Cada parte da página é um capítulo: fundo de cor própria, uma frase gigante
   em letra grossa ATRÁS do objeto (o objeto cobre parte das letras — isso dá profundidade), e o objeto
   faz algo novo. Tudo é ligado à rolagem: rolar para trás desfaz.
3. **Acabamento.** Rolagem suave, transições lentas ("expo"), preloader, cursor próprio, botão magnético,
   nada travando, e funcionando bem no celular.

**Dois modos, a mesma técnica:** *site* (a rolagem dirige a história) e *apresentação* (a troca de slide
dirige: setas, clique, passador; tela cheia no navegador). O 3D, as camadas da tela e o estado são iguais;
muda só quem anima o estado (`rolagem.js` × `slides.js`). Para slides, leia `references/apresentacoes.md`
e comece de `assets/kit-slides/`.

O site também precisa **servir para algo**: o 3D guia, mas o conteúdo (textos, números, botões) tem que
ser legível e útil — a lição do site da Caixa (ver `references/estilos-de-referencia.md`).

**Dois caminhos de código:** o padrão é Three.js puro por CDN, sem instalar nada (os kits e o exemplo desta
skill). Se o projeto **já é React** (Vite, Next.js) ou o 3D é **uma parte de um app** (uma tela de painel,
um PWA), siga `references/3d-em-react.md` (React Three Fiber): os pilares e as regras de ouro são os mesmos.

**Esta skill cuida só do visual 3D.** Use junto as outras skills da coleção: site de cliente ou negócio →
`sites-para-negocios`; telas de app em volta do 3D → `visual-de-app`; acessibilidade e velocidade →
`qualidade-web`; antes de publicar, ou com formulário ou login → `seguranca-web`.

## Fluxo de trabalho (siga nesta ordem)

### 0. Entender a referência
Se o usuário mandar vídeo do Instagram/TikTok, você consegue vê-lo: abra no navegador do app, feche o aviso
de login e controle o `<video>` por JavaScript para capturar quadros (receita em
`references/qualidade-e-testes.md`, seção "Ver vídeos de referência"). Leia também a legenda: muitas vezes
o nome do site ou das ferramentas está lá. Se mandarem o link do site, abra e role você mesmo.
Descreva ao usuário o que viu (objeto, transições, cores, tipografia) antes de propor.

### 1. Roteiro + "prompt do projeto"
Antes de qualquer código, escreva um `PLANEJAMENTO.md` na pasta do site com um **PROMPT DO PROJETO**
completo (modelo pronto em `references/tutorial.md`): a ideia, o roteiro seção por seção (o que o objeto
faz, cor do fundo, frase gigante), as camadas da tela, a técnica do objeto, a organização dos arquivos,
as regras de qualidade e o jeito de trabalhar. Isso vira o contrato do projeto e o "prompt de retomada"
quando a conversa mudar. Mostre o plano ao usuário e espere o ok.

### 2. Base do projeto
- Copie `assets/kit-inicial/` para a pasta do site. É um site mínimo que já funciona (camadas, preloader,
  rolagem suave, linha do tempo, câmera por pontos, objeto 3D, versão única). Construa em cima dele.
- Crie um **servidor de teste** (`.claude/launch.json` + `preview_start`) — sem ele o navegador do app
  mostra a página parada e você não vê as animações.
- `git init` na pasta e um commit por camada: o usuário pode voltar a qualquer ponto.

### 3. Construir em camadas, uma por vez
| Camada | O que entra | Pronto quando |
|---|---|---|
| 1 | Objeto-herói básico + rolagem + fundo e frases das primeiras seções | o objeto reage à rolagem e "desfaz" ao voltar |
| 2 | As transformações do objeto (crescer, abrir, girar) + câmera passando por pontos | cada seção tem seu momento, sem saltos |
| 3 | Conteúdo: painéis, números, gráficos, botões (de preferência saindo do 3D) | dá para ler e entender o conteúdo; um botão principal claro |
| 4 | Acabamento: detalhes do objeto, celular, cursor, botão magnético, versão sem 3D, desempenho e acessibilidade do 3D | checklist de `references/qualidade-e-testes.md` ok; `references/desempenho-3d.md` aplicado |

Ao fim de cada camada: teste no navegador (prints em várias posições da rolagem, notebook e celular,
console sem erros), corrija, gere a versão única, abra para o usuário, faça o commit, atualize o
PLANEJAMENTO e **espere o ok antes da próxima camada**.

Publicar, só quando o usuário pedir (é ação externa: confirme antes), com as skills `sites-para-negocios` e
`seguranca-web`.

## Decisões padrão (use, a menos que haja motivo)

- **Ferramentas:** Three.js (3D) + GSAP com ScrollTrigger (animação presa à rolagem) + Lenis (rolagem
  suave), tudo por CDN com versão fixa, sem instalar nada. Detalhes, versões e alternativas
  (Spline, modelos .glb, Theatre.js) em `references/ferramentas.md`. Projeto React/Next ou 3D dentro de app:
  React Three Fiber + drei, instalados pelo npm, carregados só na tela que usa (`references/3d-em-react.md`).
- **Arquivos separados + versão única:** desenvolva em `index.html` + `css/` + `js/` (módulos) e gere um
  HTML único com `gerar_versao_unica.py` para abrir com dois cliques, sem servidor.
- **Objeto por código (procedural) quando ele precisa crescer ou se transformar.** Um modelo baixado
  já vem pronto e não cresce. Use modelo `.glb` quando o objeto for um produto específico e rígido.
- **Paleta clara e viva por padrão**, com as cores da marca só em textos, destaques e dados. Fundo escuro
  só se a referência pedir — usuários reclamam de "cores mortas".
- **Dados de exemplo** num arquivo só (`js/dados-exemplo.js`), com o selo "dados de exemplo" na tela.
  Dados pessoais reais (clientes, pacientes, funcionários) nunca vão para o site.

## Regras de ouro (aprendidas no projeto real — o porquê está em `references/receitas.md`)

1. **Um estado compartilhado** (`js/estado.js`): a rolagem só escreve números de 0 a 1; o 3D e os painéis
   só leem. Tudo vira função desses números → rolar para trás desfaz sozinho, sem código extra.
2. **Uma linha do tempo só**, presa à página inteira, medida em vh e casada com a altura das seções no CSS.
   Ao criar uma seção, some as alturas e ajuste `FIM_DA_ROLAGEM`.
3. **Texto atrás, 3D na frente:** as frases são HTML num elemento fixo ATRÁS de um canvas transparente.
   Nada de truque de recorte.
4. **Câmera por pontos** (posição + alvo) numa curva Catmull-Rom "centripetal"; pontos calculados a partir
   do próprio objeto; uma lista separada para o celular (lá o conteúdo fica embaixo).
5. **Crie a geometria uma vez; anime no shader** (crescimento por atributo `aDist`, vento, cores).
   Nunca crie objetos dentro do loop de desenho.
6. **Do 3D para a tela e de volta:** para algo "voar" do objeto até um painel HTML, projete o ponto da tela
   para o mundo a uma distância fixa da câmera (receita "Folhas que viram gráfico").
7. **Sem bloom em fundo claro** (lava a imagem e quebra o texto atrás do canvas transparente).
8. **Fonte Syne:** não use `-webkit-text-stroke` (mostra linhas internas); use cor cheia no destaque.
   Letras escondidas para revelar: `yPercent: 150` (com 110 os acentos aparecem na borda).
9. **Teste de verdade:** prints em cada seção, notebook (1440×900) e celular (375×812), console limpo,
   e meça o tempo por quadro com `window.__medirQuadro()` (a contagem de fps não vale com o painel do
   navegador escondido).
10. **Não copie marcas reais.** As referências (Pilão, Caixa…) ensinam técnica; o site usa a identidade
    do usuário. Nada de logo, nome ou layout de terceiros.

## Mapa desta skill

| Arquivo | Quando ler |
|---|---|
| `references/tutorial.md` | Início de todo projeto: passo a passo completo + modelo do PROMPT DO PROJETO |
| `references/ferramentas.md` | Escolher bibliotecas, versões de CDN, alternativas, onde achar modelos 3D e inspiração, onde publicar |
| `references/receitas.md` | Ao escrever código: cada efeito com o código que funciona (crescimento no shader, frase atrás, câmera, folhas que viram gráfico, painel, rótulo, preloader, cursor, botão magnético…) |
| `references/estilos-de-referencia.md` | Ao analisar ou propor um estilo: os padrões dos sites de referência e como fazer cada um |
| `references/qualidade-e-testes.md` | Ao testar e entregar: checklist, scripts de teste, ver vídeos de referência, armadilhas |
| `references/apresentacoes.md` | Quando o pedido for slides/apresentação: como funciona, controles, levar para PowerPoint/PDF/vídeo |
| `references/desempenho-3d.md` | Na camada 4: 3D que se adapta ao aparelho, iPhone/Safari, WebGL perdido, o mínimo de acessibilidade do 3D |
| `references/modelos-3d.md` | Quando precisar de um modelo 3D: foto → 3D com IA, bibliotecas, escaneamento, deixar leve |
| `references/efeitos-premiados.md` | Ao escolher um efeito de destaque: receitas curtas dos sites premiados |
| `references/3d-em-react.md` | Projeto React/Next/Vite ou 3D dentro de app: React Three Fiber, carregar sem travar, estado sem re-desenhar o React, desempenho, acessibilidade, exemplo do corpo que acende os músculos, Next.js |
| `assets/kit-inicial/` | Copiar para começar um site novo |
| `assets/kit-slides/` | Copiar para começar uma apresentação (mesmo 3D, navegação por slides) |
| `assets/exemplo-ipe/` | Exemplo completo (4 camadas, empresa fictícia "Viveiro Exemplo") para consultar como algo foi feito |
