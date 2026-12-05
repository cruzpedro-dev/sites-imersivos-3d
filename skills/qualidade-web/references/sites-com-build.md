# Sites com build e apps (React, Next.js, Astro, Vite): rápidos e acessíveis

Framework não deixa o site lento sozinho; o que deixa é mandar JavaScript demais, buscar dados em cascata e
re-desenhar a tela à toa. Este guia completa `desempenho.md` e `acessibilidade.md` para projetos com
`package.json` e `npm run build`: sites de vendas feitos em framework, painéis, áreas do cliente e PWAs.

## Índice
1. Medir do jeito certo
2. Escolher como a página é gerada
3. Orçamento de JavaScript
4. Dividir o código
5. Imagens e fontes no framework
6. Dados: não deixar a tela esperando
7. Resposta ao toque (INP) em React
8. Nada pulando (CLS) em app
9. Cache e entrega
10. A API também conta
11. Acessibilidade em app de uma página só
12. Medir sempre (CI e usuários reais)
13. Checklist

## 1. Medir do jeito certo
- **Nunca medir no `npm run dev`**: o modo de desenvolvimento é lento de propósito (sem compactar, com
  ferramentas de depuração). Medir em `npm run build` + `npm run preview` (Vite) ou `next build` +
  `next start`, e depois no site publicado (PageSpeed Insights).
- Lighthouse no modo Celular, na tela pública mais importante **e** nas telas de app mais usadas (com login
  de demonstração).
- Anotar o "antes" e mostrar o "depois" em números simples ao usuário.

## 2. Escolher como a página é gerada
| Tipo de página | Como gerar | Por quê |
|---|---|---|
| Página pública que precisa aparecer no Google e abrir rápido (vendas, blog, cardápio, página do app) | **HTML pronto**: gerado no build (Astro, Next com geração estática) ou no servidor | O conteúdo aparece antes do JavaScript; o Google e as IAs leem tudo |
| Tela de app atrás de login (painel, diário, treino) | **App de uma página** (React + Vite) | Não precisa de Google; depois de aberto, troca de tela é instantânea |
| Mistura (site + app) | Página pública estática **separada** do app, ou framework que faz os dois | A página de vendas não carrega o peso do app |
- Erro comum: página de vendas feita como app de uma página, com tela branca até o JavaScript carregar.
  Para quem vende o site, isso custa posição no Google e clientes.

## 3. Orçamento de JavaScript
| Página | JS da primeira tela (compactado) |
|---|---|
| Página pública de vendas | até ~150–200 KB |
| Tela inicial de app | até ~250–300 KB; o resto carregado por tela |
| Biblioteca 3D, gráficos, editor, mapa | fora da primeira tela, carregada só onde usa |
- Conferir o tamanho no relatório do build (o Vite lista cada arquivo com o tamanho compactado).
- Ver **o que** pesa: `npx vite-bundle-visualizer` (Vite) ou `@next/bundle-analyzer` (Next). Os vilões de
  sempre: biblioteca de datas inteira, coleção inteira de ícones, gráfico ou 3D na tela inicial, polyfills
  que ninguém precisa.

## 4. Dividir o código
- Cada tela num arquivo separado: `lazy(() => import("./TelaX"))` com `Suspense` e esqueleto; no Next e no
  Astro isso já acontece por página.
- Bibliotecas pesadas por `import()` dinâmico na hora do uso (exportar PDF, 3D, editor de texto).
- Importar só a parte usada (ícone por ícone; função por função).
- Pré-carregar a próxima tela provável quando o dedo encosta no link ou com o app parado.

## 5. Imagens e fontes no framework
- Usar o componente de imagem do framework (`<Image>` do Astro e do Next) ou converter no build: gera
  AVIF/WebP, vários tamanhos (`srcset`) e reserva o espaço. Imagem principal marcada como prioritária
  (no HTML, `fetchpriority="high"`); o resto com carregamento preguiçoso.
- Fontes **dentro do site** (Fontsource no npm, `next/font` no Next), só os pesos usados, subconjunto `latin`
  (tem os acentos do português), `font-display: swap` e fonte reserva com tamanho ajustado (`size-adjust`)
  para o texto não pular quando a fonte chega.
- Ícones em SVG como componente; nada de fonte de ícones inteira.

## 6. Dados: não deixar a tela esperando
- Biblioteca de dados com cache (TanStack Query, SWR ou a do framework): mostra o que já tem na hora e
  atualiza por trás; não busca de novo o que acabou de buscar.
- **Sem cascata:** buscar em paralelo o que a tela precisa (não "busca o perfil, depois o plano, depois o
  diário"); melhor ainda, uma rota da API que já devolve o resumo da tela.
- Atualização otimista nas ações do dia a dia (o toque muda a tela na hora).
- Paginação ou "carregar mais" em listas; busca com espera de ~200 ms enquanto digita.

## 7. Resposta ao toque (INP) em React
Meta: **menos de 200 ms** entre o toque e a tela mudar.
- Estado perto de quem usa; um estado global que muda toda hora re-desenha o app inteiro.
- React Compiler (se o projeto usar) evita re-desenhos sozinho; sem ele, `memo` só onde o Profiler mostrar
  custo.
- Listas grandes virtualizadas (TanStack Virtual); filtro pesado com `useDeferredValue` ou
  `useTransition`.
- Cálculo pesado (relatório, exportação) fora da tela principal (Web Worker) ou no servidor.
- Medir: DevTools → Performance → gravar o toque; React DevTools → Profiler.

## 8. Nada pulando (CLS) em app
- Esqueleto do **mesmo tamanho** do conteúdo que vai chegar.
- Imagens e o canvas do 3D com altura reservada no CSS.
- Avisos, faixas e banners por cima do conteúdo (sobrepostos) ou com espaço já reservado, nunca empurrando
  a tela depois de aberta.
- Fonte com reserva ajustada (seção 5).

## 9. Cache e entrega
- Arquivos do build têm um código no nome (`index-3f9a2c.js`): cache de 1 ano
  (`Cache-Control: public, max-age=31536000, immutable`). O `index.html` sem cache longo (sempre busca a
  versão nova). As hospedagens boas já fazem; conferir nos cabeçalhos.
- Compressão Brotli ou gzip (a hospedagem faz); HTTP/2 ou HTTP/3.
- API em outro domínio: `<link rel="preconnect" href="https://api…">` no `index.html`.
- PWA: o service worker guarda a casca do app (abre instantâneo na segunda vez); não guardar arquivos
  enormes no pré-cache (3D, vídeos) — esses entram no cache só quando usados.

## 10. A API também conta
A tela só é rápida se a resposta for rápida. Metas para as rotas das telas principais: **menos de 200–300 ms**
no servidor.
- Consultas com índice nas colunas de filtro e ordenação; nada de uma consulta por item dentro de um laço
  (N+1); só as colunas que a tela usa.
- Paginação no servidor; resposta compactada; cache do que muda pouco (catálogos, tabelas).
- Tarefas demoradas (e-mail, PDF, processar imagem) numa fila, fora do clique.
- Servidor que "dorme" sem uso (planos grátis, contêiner que desliga): a primeira abertura demora. Mostrar
  a casca do app e o esqueleto na hora, e avisar se passar de alguns segundos ("acordando o servidor…").
- Resposta de IA em streaming (aparece aos poucos).

## 11. Acessibilidade em app de uma página só
Além de tudo de `acessibilidade.md`:
- Trocar de tela muda o `document.title` e leva o foco ao título da tela nova.
- Diálogos e menus com componentes acessíveis prontos (Radix, React Aria): foco preso, Esc, volta do foco.
- Avisos rápidos numa região `aria-live`.
- Lint com regras de acessibilidade (`jsx-a11y` no ESLint ou no oxlint) e teste automático com axe
  (`@axe-core/playwright`). Receita pronta na skill `visual-de-app`, `react-na-pratica.md`.

## 12. Medir sempre (CI e usuários reais)
- **Lighthouse CI** no GitHub Actions (`@lhci/cli`) com limites: o PR que estoura o orçamento de JS ou a
  nota de acessibilidade falha.
- **Usuários reais:** a biblioteca `web-vitals` mede LCP, INP e CLS de quem usa e manda para o analytics sem
  cookies (Cloudflare Web Analytics já mostra os Web Vitals).
- Relatório do build guardado a cada versão: dá para ver quando o peso subiu.

## 13. Checklist
- [ ] Medido no build de produção, no celular, nas telas públicas e nas de app mais usadas
- [ ] Página pública com HTML pronto (não tela branca esperando JavaScript)
- [ ] JS da primeira tela dentro do orçamento; 3D, gráficos e editores fora dela
- [ ] Telas carregadas sob demanda, com esqueleto do mesmo tamanho
- [ ] Imagens pelo componente do framework ou convertidas no build; fontes dentro do site com reserva ajustada
- [ ] Dados com cache, sem cascata, com atualização otimista
- [ ] INP < 200 ms nas ações principais; listas grandes virtualizadas
- [ ] Arquivos com código no nome em cache longo; `index.html` sem cache longo
- [ ] Rotas principais da API < 300 ms; sem N+1; índices nos filtros
- [ ] Foco e título ao trocar de tela; axe sem erros; Lighthouse CI no PR
