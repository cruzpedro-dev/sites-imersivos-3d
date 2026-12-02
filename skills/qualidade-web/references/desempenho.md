# Desempenho (site rápido em qualquer celular)

Site bonito que demora para abrir perde o cliente antes da primeira tela. Ler no acabamento e antes de
publicar. Site com 3D: ver também `desempenho-3d.md` da skill `sites-imersivos-3d` (3D que se adapta ao
aparelho, iPhone/Safari, falhas de WebGL).

## Índice
1. Metas
2. Carregar rápido
3. Medir

## 1. Metas (Core Web Vitals, celular no 4G)
| Medida | O que é | Meta |
|---|---|---|
| LCP | tempo até aparecer o maior elemento da primeira tela | < 2,5 s |
| CLS | quanto a página "pula" enquanto carrega | < 0,1 |
| INP | tempo de resposta a um toque/clique | < 200 ms |
| Peso total da primeira tela | HTML + CSS + JS + fontes + imagens | < 1,5 MB (3D carregado depois) |
| Quadro | tempo por quadro (site com 3D ou animação contínua) | < 16,7 ms (60 fps); celular fraco: < 33 ms |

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
- Bibliotecas por CDN sempre com versão fixa; para produção, considerar baixar os arquivos
  para dentro do site (não depende de CDN de terceiros).

## 3. Medir
- **Lighthouse** (Edge: F12 → Lighthouse → Celular): Desempenho ≥ 80 (site 3D), ≥ 90 (site sem 3D pesado);
  Acessibilidade ≥ 95; Boas práticas ≥ 95; SEO 100.
- **PageSpeed Insights** (pagespeed.web.dev) depois de publicado: mostra dados de celular real.
- Aba Performance do DevTools com "CPU 4× mais lenta" + "4G rápido" simula um celular comum.
- Site com 3D: tempo por quadro com `window.__medirQuadro()` (skill `sites-imersivos-3d`, `qualidade-e-testes.md`).
