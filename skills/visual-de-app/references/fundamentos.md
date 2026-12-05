# Fundamentos: o design system do app

Design system é o conjunto de decisões que se repete em todas as telas: cores, fontes, espaços, cantos,
sombras, movimento e os componentes feitos com eles. Decidido uma vez, cada tela nova sai rápida e com cara
de produto. Sem ele, cada tela vira um site diferente.

## Índice
1. Tokens (as variáveis)
2. Tipografia de app
3. Cor e cores de estado
4. Modo escuro
5. Densidade e espaço
6. Componentes base
7. Bibliotecas: quando e quais
8. Checklist

## 1. Tokens (as variáveis)
Nomes por **função**, não por aparência. Um arquivo só (`src/estilos/tokens.css` ou o tema do Tailwind).
```css
:root{
  /* superfícies e texto */
  --fundo:#f7f8fa; --superficie:#ffffff; --superficie-2:#eef1f5;
  --texto:#14171c; --texto-fraco:#5b6472; --borda:#dde2e8;
  /* marca e ação */
  --destaque:#1f9d6b; --destaque-texto:#ffffff; --destaque-suave:#e3f5ed;
  /* estados (sempre com ícone ou texto junto) */
  --sucesso:#1f9d6b; --alerta:#b7791f; --perigo:#d64545; --info:#2b6cb0;
  /* tipografia */
  --fonte-titulo:"Bricolage Grotesque", system-ui, sans-serif;
  --fonte-texto:"Inter", system-ui, sans-serif;
  /* espaço (múltiplos de 4) */
  --e-1:4px; --e-2:8px; --e-3:12px; --e-4:16px; --e-5:24px; --e-6:32px; --e-7:48px;
  /* cantos e sombras */
  --raio-p:8px; --raio-m:12px; --raio-g:20px; --raio-total:999px;
  --sombra-1:0 1px 2px rgb(0 0 0 / .06), 0 1px 1px rgb(0 0 0 / .04);
  --sombra-2:0 8px 24px rgb(0 0 0 / .10);
  /* movimento */
  --rapido:150ms; --medio:250ms; --lento:400ms;
  --curva-entra:cubic-bezier(.16,1,.3,1); --curva-sai:cubic-bezier(.7,0,.84,0);
}
```
- O componente usa só tokens (`background: var(--superficie)`), nunca cor solta. Achou `#3b82f6` no meio do
  código? Vire token ou troque pelo existente.
- Tokens de 3 níveis só se o projeto crescer muito (cor crua → função → componente). Para app pequeno, um
  nível de função basta.

## 2. Tipografia de app
App lê em tamanho menor e mais denso que site de vendas: os títulos gigantes ficam na página de vendas.
| Papel | Tamanho (celular → computador) | Peso |
|---|---|---|
| Título da tela | 22–28 px | 700 |
| Título de seção/cartão | 17–20 px | 600 |
| Texto | 15–16 px (nunca menos de 15 no celular) | 400 |
| Apoio, rótulos | 13–14 px | 500 |
| Número de destaque (placar, total) | 28–40 px, `tabular-nums` | 700 |
- Duas famílias no máximo; muitas vezes uma só (Inter, Manrope, DM Sans) com pesos diferentes basta.
- `font-variant-numeric: tabular-nums` em tabelas, placares, cronômetros e valores (os números não "dançam").
- Altura de linha 1,4–1,5 no texto; 1,15–1,25 nos títulos. Texto de leitura com no máximo ~70 caracteres
  por linha no computador.
- Fontes hospedadas no próprio app (Fontsource no npm), só os pesos usados, subconjunto `latin` (já tem
  á, ã, ç, é). Detalhe em `qualidade-web`, `sites-com-build.md`.

## 3. Cor e cores de estado
- **60/30/10**: 60% superfícies neutras, 30% apoio (cartões, faixas), 10% destaque (ação principal, item
  ativo). Em app, o neutro domina ainda mais: a cor vira sinal.
- **Cores de estado** separadas da marca: sucesso, alerta, perigo, informação. Se a marca for verde, o
  sucesso pode ser o mesmo verde, mas o perigo nunca é a cor da marca.
- **Nunca só a cor:** status com ícone e palavra ("✓ Treinado", "Fora da faixa"). Cerca de 8% dos homens
  têm alguma dificuldade para distinguir cores.
- **Cores de dados** (gráficos, categorias): 5 a 7 cores distinguíveis entre si, testadas no claro e no
  escuro; uma sequência do claro ao escuro para intensidade (ex.: músculo pouco → muito treinado).
- Contraste: texto 4,5:1, texto grande e ícones 3:1, bordas de campo 3:1 (skill `qualidade-web`).

## 4. Modo escuro
Não é inverter as cores. Regras:
- Fundo quase preto azulado ou acinzentado (`#0f1216`), não `#000` puro (cansa e "vaza" no OLED ao rolar).
- **Elevação por luz, não por sombra:** quanto mais alto o elemento, mais clara a superfície
  (`--superficie:#171b21`, `--superficie-2:#1e232b`). Sombras quase não aparecem no escuro.
- Cores de destaque e de estado um pouco menos saturadas e mais claras, para não "vibrar".
- Texto principal `#e8ebf0` (não branco puro); texto fraco ainda com 4,5:1.
- Imagens e ilustrações claras demais: leve redução de brilho (`filter: brightness(.9)`).
- Implementação: os mesmos tokens com outros valores.
  ```css
  :root{ color-scheme: light dark; }
  @media (prefers-color-scheme: dark){ :root:not([data-tema="claro"]){ /* valores escuros */ } }
  :root[data-tema="escuro"]{ /* valores escuros */ }
  ```
  A escolha do usuário (Sistema, Claro, Escuro) fica salva no aparelho e é aplicada **antes** do React
  desenhar (um script pequeno no `<head>`), para não piscar branco ao abrir.
- `<meta name="theme-color">` com as duas cores (`media="(prefers-color-scheme: dark)"`), para a barra do
  navegador e do app instalado acompanharem.

## 5. Densidade e espaço
- Espaçamentos em múltiplos de 4 (4, 8, 12, 16, 24, 32, 48). Dentro do cartão 16; entre cartões 12–16; entre
  seções 24–32.
- Altura mínima de item tocável: 44–48 px (linha de lista, botão, campo).
- Margem lateral no celular: 16 px; conteúdo do computador com largura máxima (ex.: 1200 px) e coluna de
  leitura menor (~720 px) para formulários.
- Densidade: app de uso diário pode ser mais denso que site de vendas, mas cada grupo precisa de respiro;
  proximidade explica o que é de quem.

## 6. Componentes base
Faça (ou adote) estes antes das telas. Cada um com estados: normal, passar o mouse, foco (visível!),
pressionado, desabilitado, carregando, erro.
| Componente | Cuidados |
|---|---|
| Botão (principal, secundário, discreto, perigo) | Texto com verbo; carregando mostra rodinha **dentro** e trava o clique duplo |
| Campo de texto, número, data | Rótulo sempre visível (não só placeholder); ajuda e erro embaixo; ver `telas-e-estados.md` |
| Seleção, alternador (switch), caixa de marcar, botões segmentados | Alternador só para ligar/desligar com efeito imediato |
| Cartão | Uma ideia por cartão; cartão inteiro clicável quando leva a um detalhe |
| Linha de lista | Ícone/foto, título, apoio, valor ou seta; 48 px no mínimo |
| Folha inferior (bottom sheet) | Ações rápidas e formulários curtos no celular; vira diálogo no computador |
| Diálogo | Foco preso dentro, fecha com Esc, volta o foco para quem abriu |
| Aviso rápido (toast) | Confirmação e "Desfazer"; some sozinho em 4–6 s; anunciado ao leitor de tela |
| Abas e barra de navegação | Item ativo com cor **e** forma (fundo, traço, ícone cheio) |
| Selo (badge), barra de progresso, anel de progresso | Com o número em texto ao lado ou acessível |
| Esqueleto (skeleton) | Mesmo formato do conteúdo; brilho suave desligado com "reduzir movimento" |
| Estado vazio | Ilustração ou ícone simples + uma frase + o botão do primeiro passo |

## 7. Bibliotecas: quando e quais
- **Primitivos acessíveis sem estilo** (você aplica os tokens): Radix UI ou React Aria. Resolvem foco,
  teclado e leitor de tela de diálogos, menus, abas, seleções, dicas. Fazer isso na mão é onde mais se erra.
- **shadcn/ui** (Radix + Tailwind, o código fica dentro do projeto): bom ponto de partida em projeto com
  Tailwind; troque as cores e cantos pelos tokens para não ficar com cara de "mais um app shadcn".
- **Coleções de efeitos** (Magic UI, Skiper UI, Cult UI, Aceternity): ideias de microinteração e destaque.
  Use pouco (uma ou duas peças que contam algo), confira a licença e o peso de cada uma, e prefira as que
  respeitam "reduzir movimento".
- **Ícones:** Lucide (importar ícone por ícone, para não levar a coleção inteira).
- **Gráficos:** ver `telas-e-estados.md`, seção 6.
- Antes de instalar qualquer pacote: ele é mantido? quanto pesa (bundlephobia.com)? a licença permite uso
  comercial? já existe algo no projeto que faz o mesmo?

## 8. Checklist
- [ ] Nenhuma cor, tamanho ou sombra solta no código: tudo vem dos tokens
- [ ] Claro e escuro com os mesmos tokens; sem piscar branco ao abrir no escuro
- [ ] Status com cor **e** ícone/texto; contraste conferido nos dois temas
- [ ] Números com `tabular-nums` onde mudam ou se comparam
- [ ] Componentes base com todos os estados, inclusive foco visível e carregando
- [ ] Página `/componentes` (só em desenvolvimento) mostrando tudo
