# Desempenho do 3D (funciona em qualquer aparelho, sem travar)

O site premiado que trava no celular do cliente é um site ruim. Ler na camada 4. As metas gerais de
velocidade (tempo de abertura, imagens, fontes, Lighthouse) e a acessibilidade completa ficam na skill
`qualidade-web`.

## Índice
1. 3D que se adapta ao aparelho
2. Celular, iPhone e Safari
3. Quando algo dá errado
4. Acessível sem perder o 3D

## 1. 3D que se adapta ao aparelho
- **Nível do aparelho** na largada (barato e suficiente):
  ```js
  const fraco = navigator.hardwareConcurrency <= 4 || (navigator.deviceMemory || 8) <= 4
              || matchMedia('(max-width: 767px)').matches;
  const NIVEL = fraco ? 'baixo' : 'alto';     // ou usar a lib detect-gpu (pmndrs) para mais precisão
  ```
  No nível baixo: `pixelRatio` 1, metade das partículas/instâncias, sem sombras, sem antialias, modelo mais leve.
- **Qualidade que se ajusta sozinha**: medir a média de tempo por quadro nos primeiros 2 s; se passar de
  20 ms, baixar o `pixelRatio` (1,5 → 1,25 → 1) e as partículas. Nunca subir de volta no meio da rolagem.
- **Não desenhar à toa**:
  - aba escondida (`document.hidden`) → parar o loop (`renderer.setAnimationLoop(null)`);
  - canvas fora da tela (IntersectionObserver) → parar;
  - nada mudou (rolagem parada e sem animação contínua) → pode pular o desenho.
- Geometria e materiais criados uma vez (regra 5 da skill); trocar de cena → `geometry.dispose()`,
  `material.dispose()`, `texture.dispose()`.
- Shaders compilados antes de aparecer (`renderer.compile(cena, camera)` durante o preloader): evita o
  "engasgo" na primeira vez que algo surge.

## 2. Celular, iPhone e Safari
- Altura da tela: usar `100svh` (menor) para a primeira tela e `100lvh`/`dvh` com cuidado; `100vh` no celular
  inclui a barra do navegador e corta conteúdo.
- A barra de endereço que some/aparece muda a altura: o ScrollTrigger já ignora (`ignoreMobileResize`, padrão
  desde a 3.10); não recalcular a cena 3D nesse caso, só quando a **largura** mudar.
- `ScrollTrigger.normalizeScroll(true)` resolve "pulos" de rolagem no iPhone com animações presas; testar,
  porque pode brigar com o Lenis (no celular, preferir Lenis com `syncTouch: false`, o padrão).
- Medidas depois que as fontes carregam: `document.fonts.ready.then(() => ScrollTrigger.refresh())`.
- Girar o aparelho (orientação): refazer medidas e câmera (`resize` com `debounce` de ~200 ms).
- Toque: sem efeitos que dependem de `hover`; usar `@media (hover: hover)` para cursor e botão magnético.
- iPhone com "Modo de Pouca Energia" limita a 30 fps: o site precisa ficar bom a 30 fps também.
- Testar no aparelho real (não só no simulador do navegador) antes de entregar a um cliente.

## 3. Quando algo dá errado
- **Sem WebGL** (aparelho antigo, bloqueado pela empresa): detectar e mostrar a versão simples (receita 18).
  ```js
  const temWebGL = (() => { try { const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
  ```
- **Contexto WebGL perdido** (celular libera memória, troca de aba longa):
  ```js
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); pararLoop(); });
  canvas.addEventListener('webglcontextrestored', () => { recriarCena(); iniciarLoop(); });
  ```
  Se não der para recriar, cair na versão simples; nunca deixar tela preta.
- **CDN fora do ar ou sem internet**: `try/catch` no `import()`; esconder o preloader e mostrar o conteúdo.
- **Erro de JavaScript**: `window.addEventListener('error', …)` → esconder o preloader. Nada de ficar preso
  em "carregando".
- Navegadores-alvo: Chrome/Edge, Safari (iPhone), Samsung Internet, Firefox; versões dos últimos 2 anos.

## 4. Acessível sem perder o 3D (o mínimo)
- O canvas é enfeite: `<canvas aria-hidden="true">`. Todo o conteúdo (frases, números dos painéis, textos
  dos gráficos) existe também como **texto HTML**: leitor de tela, Google e IAs não leem o canvas.
- Frase gigante dividida em `<span>` por letra: o texto inteiro num `aria-label` do elemento-pai e
  `aria-hidden="true"` nos `<span>` (o leitor de tela lê "CRESCER", não "C R E S C E R").
- `prefers-reduced-motion: reduce` (já lido em `ESTADO.reduzMovimento`, receita 1) → sem rolagem suave,
  sem partículas/vento, sem giro contínuo, sem rolagem horizontal; as transições viram cortes ou fade curto.
  O conteúdo continua todo lá.
- Cursor próprio e botão magnético são enfeite: só com mouse (`@media (hover: hover)`), e o teclado
  continua funcionando por baixo.
- O resto (teclado, foco, contraste, formulários, como testar): skill `qualidade-web`.
