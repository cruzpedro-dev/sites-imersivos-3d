# React na prática (o visual bem organizado no código)

O visual de um app vive no código: se cada tela inventa o próprio estilo e busca os próprios dados de um
jeito, o app fica inconsistente e lento. Este guia vale para React com Vite ou Next.js; em outro framework
(Vue, Svelte, Angular) as ideias são as mesmas.

**Regra número um: siga o que o projeto já usa** (roteador, CSS, biblioteca de dados). Trocar a base no meio
do caminho custa caro e quebra o que funciona. As sugestões abaixo são para o que ainda não existe.

## Índice
1. Organização das pastas
2. CSS: variáveis, módulos ou Tailwind
3. Rotas e carregamento por tela
4. Dados: cache, carregando e atualização otimista
5. Formulários
6. Desempenho das telas
7. Acessibilidade em app de uma página só
8. Página de componentes
9. Testes visuais e de acessibilidade
10. Checklist

## 1. Organização das pastas
```
src/
  estilos/tokens.css        variáveis de design (claro e escuro)
  estilos/base.css          reset, tipografia, foco visível, reduzir movimento
  componentes/              peças reutilizáveis (Botao, Campo, Cartao, Folha, Aviso, Esqueleto…)
  telas/Treino/             cada tela com as partes que só ela usa
  telas/Treino/TelaTreino.tsx
  telas/Treino/CartaoSerie.tsx
  dados/                    chamadas à API e tipos
  utilidades/formato.ts     Intl em pt-BR (número, moeda, data)
```
- Componente base não sabe nada de regra de negócio (o `Botao` não sabe o que é treino).
- Arquivo grande demais (mais de ~300 linhas) é sinal de separar em partes.

## 2. CSS: variáveis, módulos ou Tailwind
- **Variáveis CSS** (`tokens.css`) funcionam com qualquer opção abaixo e são a base do modo escuro.
- **CSS Modules** (`Botao.module.css`): CSS normal com nomes que não vazam para outros componentes. Bom para
  quem já escreve CSS próprio.
- **Tailwind** (v4: tokens no CSS com `@theme`): rápido para montar telas e casa com shadcn/ui. Defina os
  tokens do projeto no tema e use só eles, nada de cor solta no `className`.
  ```css
  @import "tailwindcss";
  @theme { --color-superficie: var(--superficie); --color-destaque: var(--destaque); --radius-m: 12px; }
  ```
- Um CSS gigante único (`index.css` com milhares de linhas) é difícil de manter: ao redesenhar, quebre em
  tokens + base + um arquivo por componente ou tela.

## 3. Rotas e carregamento por tela
- Cada tela com endereço próprio (React Router, TanStack Router ou o roteador do Next). Se o projeto já tem
  um roteador próprio simples, mantenha e só garanta voltar, links e título por tela.
- Tela pesada (gráficos, 3D, editor) carregada só quando aberta:
  ```tsx
  const TelaCorpo = lazy(() => import("./telas/Corpo/TelaCorpo"));
  <Suspense fallback={<EsqueletoCorpo />}><TelaCorpo /></Suspense>
  ```
- Pré-carregar a tela provável seguinte quando o dedo encosta no link ou o app fica parado.

## 4. Dados: cache, carregando e atualização otimista
- Uma biblioteca de dados (TanStack Query, SWR ou a do framework) cuida de cache, recarregar ao voltar para
  o app, tentar de novo e estados de carregando/erro, sem cadeia de `useEffect`.
- **Atualização otimista** nas ações do dia a dia (marcar série, registrar água): a tela muda na hora; se o
  servidor recusar, volta e avisa.
- Mostrar o dado em cache na hora e atualizar em segundo plano (a tela nunca começa vazia de novo).
- Esqueleto pelo `Suspense` ou pelo estado `isPending`; erro por bloco, não da tela inteira.

## 5. Formulários
- React Hook Form (ou o do framework) + validação por esquema (Zod, Valibot). Com API em TypeScript, o mesmo
  esquema valida no navegador e no servidor; com API em outra linguagem, o servidor valida de novo sempre.
- Regras de UX dos campos em `telas-e-estados.md`, seção 4.

## 6. Desempenho das telas
- **React Compiler** (se o projeto usar) memoriza sozinho; sem ele, `memo`/`useMemo` só onde a medição
  mostrar re-desenho caro (React DevTools → Profiler → "Highlight updates").
- Estado perto de quem usa: um estado global que muda a cada segundo re-desenha o app inteiro.
- Listas longas (mais de ~100 itens visíveis em sequência): virtualizar (TanStack Virtual).
- Busca e filtro enquanto digita: `useDeferredValue` ou espera de ~200 ms antes de buscar.
- Imagens com tamanho reservado; ícones importados um por um.
- Metas e medição: skill `qualidade-web`, `sites-com-build.md` (sempre no build de produção, não no `dev`).

## 7. Acessibilidade em app de uma página só
- Ao trocar de tela: mudar o `document.title` e levar o foco para o título da tela nova (`tabIndex={-1}` e
  `.focus()`), para o leitor de tela anunciar.
- Diálogos e folhas com foco preso, Esc fecha, foco volta para quem abriu (Radix e React Aria fazem isso).
- Avisos rápidos numa região `aria-live="polite"`.
- Ícone sozinho como botão sempre com `aria-label`.
- Regras de acessibilidade no lint (`jsx-a11y` no ESLint ou no oxlint) pegam boa parte dos erros cedo.

## 8. Página de componentes
Uma rota `/componentes`, ligada só em desenvolvimento, com todos os componentes base em todos os estados,
nos dois temas. Serve para revisar o design system de uma vez e para os testes visuais. (Storybook faz o
mesmo, mas é mais uma ferramenta para manter: só vale em projeto grande.)

## 9. Testes visuais e de acessibilidade
Com Playwright, prints automáticos das telas principais nos quatro tamanhos e nos dois temas:
```ts
// testes/visual.spec.ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const tamanhos = { celular: [375, 812], tablet: [768, 1024], notebook: [1280, 800], computador: [1440, 900] } as const;
const telas = ["/", "/treino", "/alimentacao"];

for (const rota of telas)
  for (const [nome, [width, height]] of Object.entries(tamanhos))
    for (const tema of ["light", "dark"] as const)
      test(`${rota} ${nome} ${tema}`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.emulateMedia({ colorScheme: tema, reducedMotion: "reduce" });
        await page.goto(rota);
        await expect(page).toHaveScreenshot({ fullPage: true });   // compara com o print aprovado
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations).toEqual([]);                            // nenhum erro de acessibilidade
      });
```
- Rodar contra o build de produção (`npm run build` + `npm run preview`) e com dados de demonstração.
- No CI (GitHub Actions), o mesmo teste avisa quando uma mudança estraga uma tela que não era o alvo.
- No dia a dia, o navegador do Claude (`preview_start` com o `.claude/launch.json`) serve para olhar e
  conferir; o Playwright guarda os prints aprovados para comparar depois.

## 10. Checklist
- [ ] Tokens + base + componentes separados; nenhuma cor solta nas telas
- [ ] Cada tela com rota e título; telas pesadas carregadas só quando abertas
- [ ] Dados com cache, atualização otimista nas ações do dia a dia e erro por bloco
- [ ] Foco e título mudam ao trocar de tela; diálogos acessíveis
- [ ] Página `/componentes` em desenvolvimento
- [ ] Prints e acessibilidade automáticos nas telas principais (quatro tamanhos, dois temas)
