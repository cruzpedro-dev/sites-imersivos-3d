# Robustez e desempenho (funciona em qualquer aparelho, sem travar)

O site premiado que trava no celular do cliente é um site ruim. Ler na camada 4 e antes de publicar.

## Índice
1. Metas
2. Carregar rápido
3. 3D que se adapta ao aparelho
4. Celular, iPhone e Safari
5. Quando algo dá errado
6. Medir

## 1. Metas (Core Web Vitals, celular no 4G)
| Medida | O que é | Meta |
|---|---|---|
| LCP | tempo até aparecer o maior elemento da primeira tela | < 2,5 s |
| CLS | quanto a página "pula" enquanto carrega | < 0,1 |
| INP | tempo de resposta a um toque/clique | < 200 ms |
| Peso total da primeira tela | HTML + CSS + JS + fontes + imagens | < 1,5 MB (3D carregado depois) |
| Quadro | tempo por quadro do 3D | < 16,7 ms (60 fps); celular fraco: < 33 ms |

## 2. Carregar rápido
- **A primeira tela aparece sem esperar o 3D**: título, subtítulo e botão em HTML/CSS; o canvas entra com
  fade quando estiver pronto. O preloader só cobre a tela se o 3D for a abertura, e nunca passa de ~3 s
  (depois disso, mostrar o conteúdo mesmo assim).
- Scripts no fim do `body` ou com `defer`/`type="module"`. Bibliotecas pesadas (Three.js, modelos) só
  quando necessárias: `import()` dinâmico.
- Fontes: só os pesos usados, `display=swap`, `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`.
  Para fonte da marca hospedada no site: `.woff2` + `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
- Imagens:
  - formato **AVIF ou WebP** (Squoosh.app converte); foto de 1600 px no máximo; ~100–200 KB cada;
  - `width` e `height` sempre no `<img>` (evita a página pular);
  - `loading="lazy"` em tudo abaixo da primeira tela; a imagem principal com `fetchpriority="high"`;
  - `srcset` + `sizes` para mandar a imagem menor ao celular.
- Seções longas fora da tela: `content-visibility: auto` com `contain-intrinsic-size`.
- Versões fixas das bibliotecas na CDN (já é regra da skill); para produção, considerar baixar os arquivos
  para dentro do site (não depende de CDN de terceiros).

## 3. 3D que se adapta ao aparelho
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

## 4. Celular, iPhone e Safari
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

## 5. Quando algo dá errado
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

## 6. Medir
- **Lighthouse** (Edge: F12 → Lighthouse → Celular): Desempenho ≥ 80 (site 3D), ≥ 90 (site sem 3D pesado);
  Acessibilidade ≥ 95; Boas práticas ≥ 95; SEO 100.
- **PageSpeed Insights** (pagespeed.web.dev) depois de publicado: mostra dados de celular real.
- Aba Performance do DevTools com "CPU 4× mais lenta" + "4G rápido" simula um celular comum.
- Tempo por quadro: `window.__medirQuadro()` (ver `qualidade-e-testes.md`).
