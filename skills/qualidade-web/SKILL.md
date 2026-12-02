---
name: qualidade-web
description: Deixa qualquer site ou app web acessível e rápido — acessibilidade no nível WCAG 2.2 AA (estrutura, teclado, foco visível, contraste, leitor de tela, reduzir movimento, formulários, imagens; Lei Brasileira de Inclusão) e desempenho (Core Web Vitals LCP, CLS e INP, peso da página, imagens AVIF/WebP, fontes, scripts, abrir rápido no celular 4G, Lighthouse e PageSpeed). Use esta skill SEMPRE no acabamento de um site, landing page, portfólio ou app web e antes de publicar, e sempre que o usuário falar em acessibilidade, leitor de tela, contraste, navegar pelo teclado, WCAG, site lento, travando no celular, demora para abrir, nota do Lighthouse ou PageSpeed, Core Web Vitals, otimizar imagens ou fontes — mesmo sem esses termos técnicos (ex.: "meu site demora para abrir", "minha avó não consegue ler", "o Google diz que o site é lento"). Para o 3D (WebGL travando, iPhone, qualidade por aparelho), use junto a skill sites-imersivos-3d.
---

# Qualidade web: acessível e rápido

Um site que só funciona para quem tem celular bom, enxerga bem e usa mouse perde clientes. Além disso, no
Brasil a Lei Brasileira de Inclusão (Lei 13.146/2015, art. 63) pede sites acessíveis. E o que é acessível
e leve também ranqueia melhor no Google e é lido melhor pelas IAs.

Metas: **WCAG 2.2 nível AA** e **Core Web Vitals no verde, no celular com 4G**.

O usuário típico não é programador: mostre o antes e o depois em números simples ("abria em 4,1 s, agora
em 1,9 s") e faça você mesmo os ajustes.

## Quando entra
- No acabamento de qualquer site ou app web (no site 3D: camada 4) e antes de publicar.
- Quando alguém reclamar de lentidão, de travamento, da nota do Lighthouse, ou de não conseguir usar o site.

## Como trabalhar
1. **Meça antes de mexer:** Lighthouse do Edge no modo Celular (`references/desempenho.md`, seção 3).
2. **Acessibilidade:** percorra `references/acessibilidade.md` na ordem (estrutura → teclado → contraste →
   movimento → formulários → imagens) e faça o teste rápido da seção 7.
3. **Velocidade:** metas e técnicas de `references/desempenho.md`. A primeira tela não espera o 3D; imagens
   AVIF/WebP com largura e altura fixas; só os pesos de fonte usados; scripts sem travar a página.
4. **Meça de novo** e mostre ao usuário o que mudou.

## Metas de entrega
- Lighthouse no celular: Desempenho ≥ 80 (site com 3D) ou ≥ 90 (sem 3D pesado); Acessibilidade ≥ 95;
  Boas práticas ≥ 95; SEO 100.
- LCP < 2,5 s · CLS < 0,1 · INP < 200 ms · primeira tela < 1,5 MB.
- O site inteiro funciona só com o teclado; texto com contraste 4,5:1; funciona com "reduzir movimento";
  zoom de 200% sem cortar texto.

## Mapa desta skill
| Arquivo | Quando ler |
|---|---|
| `references/acessibilidade.md` | Estrutura, teclado, contraste, movimento, formulários, imagens e mídia, como testar |
| `references/desempenho.md` | Metas (Core Web Vitals), carregar rápido (imagens, fontes, scripts), medir (Lighthouse, PageSpeed, DevTools) |

Site com 3D: `references/desempenho-3d.md` da skill `sites-imersivos-3d` (nível do aparelho, iPhone/Safari,
WebGL perdido). Texto e design: skill `sites-para-negocios`. Formulários seguros: skill `seguranca-web`.
