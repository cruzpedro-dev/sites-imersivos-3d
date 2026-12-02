# Efeitos dos sites premiados (receitas curtas)

Referências que aparecem em listas de "melhores sites" (reels, Awwwards). Conferido em 02/12/2026:
**igloo.inc** usa Three.js (pacote Vite, loader longo); **landonorris.com** é Webflow + animações Rive.
O resto vem de técnicas públicas desses estúdios: trate como guia, não como cópia. Nunca copie o
visual, os textos ou os modelos de um site: use a técnica com a identidade do cliente.

| Efeito (onde aparece) | Como fazer | Biblioteca | Quando usar |
|---|---|---|---|
| Gelo / vidro que refrata (igloo.inc) | `MeshPhysicalMaterial` com `transmission: 1`, `thickness`, `roughness` baixo + HDRI de ambiente; partículas de neve com `Points` | Three.js | produto "premium", tecnologia |
| Loader que vira a abertura (igloo.inc) | contador 0–100% ligado ao `LoadingManager`; a barra se transforma no 1º objeto da cena | Three.js + GSAP | sempre que houver modelo `.glb` pesado |
| Objeto que gira com a rolagem e troca de pintura (landonorris.com, capacete) | modelo `.glb` + `rotation.y` ligado à rolagem; troca de cor/textura por seção com `lerp` | Three.js + ScrollTrigger | produto com variações (cores, modelos) |
| Ícones e mascotes animados leves (landonorris.com) | animação Rive (`.riv`) com estados (hover, clique); bem mais leve que vídeo | Rive (runtime web) | botões, mascotes, ícones vivos |
| Galeria com troca de imagem no hover (landonorris.com) | duas imagens empilhadas; a de cima aparece com `clip-path` no hover | só CSS | portfólio, catálogo |
| Selo de texto girando em círculo (synchronized.studio) | texto em `<textPath>` num círculo SVG + `animation: rotate` infinita | SVG + CSS | botão "ver vídeo", "agende" |
| Seção que rola na horizontal (synchronized.studio) | seção fixa (`pin`) + `translateX` ligado à rolagem vertical | GSAP ScrollTrigger | cases, etapas de um serviço |
| Grade que se arrasta com o mouse (metalab.com) | grade grande com `pointerdown/move` aplicando `translate` com inércia | JS puro ou GSAP Draggable | portfólio com muitas fotos |
| Elemento que "derrete" (joshpuckett.me) | filtro SVG `feTurbulence` + `feDisplacementMap`, animando `scale` | SVG + CSS | transição divertida, hover |
| Menu que "brota" (joshpuckett.me, "Bloom") | `scale` + `border-radius` com mola a partir do botão | CSS + Motion | menu no celular |
| Animação ligada à rolagem sem JS (jhey.dev) | `animation-timeline: view()` / `scroll()` no CSS | CSS puro (Chrome/Edge) | aparecer de textos e cartões; versão simples |
| Troca de página suave (jhey.dev) | View Transitions API (`document.startViewTransition`) | nativo | sites com várias páginas |
| Uma cena por capítulo (shopify.com/editions) | cada cena 3D carrega só quando chega perto (IntersectionObserver) | Three.js | páginas longas, evento, lançamento |
| Site pessoal simples e com humor (joelcalifa.com) | sem 3D: linha do tempo em texto, foto pequena, frases bem-humoradas | HTML puro | lembrar que personalidade também conta |

## Regras ao usar
- Uma técnica de destaque por site. Somar cinco efeitos vira bagunça.
- Tudo que é pesado (vidro, HDRI, `.glb`) precisa de versão simples no celular fraco (ver `qualidade-e-testes.md`).
- Respeitar `prefers-reduced-motion`: desligar giro, derretimento e rolagem horizontal.
