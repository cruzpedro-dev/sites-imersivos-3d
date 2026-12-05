---
name: visual-de-app
description: Visual de apps e sistemas web — telas de app, PWA, painel do dono, área do cliente, dashboard, SaaS — em React, Next.js, Vite ou outro framework: design system (tokens, modo escuro), componentes acessíveis, navegação no celular e no computador, os estados de cada tela (vazio, carregando com esqueleto, erro, sem internet), formulários, números e datas em pt-BR, gráficos, textos de interface, onboarding, microinterações e transições, PWA (instalar, notificações, offline) e dados sensíveis na tela. Use esta skill SEMPRE que o pedido for a parte visual de um app ou de um site com login ou painel, ou quando o usuário falar em "telas do app", "redesenho", "o app está feio", "cara de app", design system, componentes, Tailwind, shadcn/ui, modo escuro, dashboard, gráfico, tela vazia, carregando, navegação, PWA, "instalar no celular", notificação, onboarding. Página de vendas: junto a sites-para-negocios; 3D no app: sites-imersivos-3d; velocidade: qualidade-web; login e dados: seguranca-web.
---

# Visual de apps (telas que dão vontade de usar todo dia)

Site de vendas é lido uma vez; app é usado todo dia. Por isso o visual de app tem outro foco: a pessoa
precisa **fazer a tarefa rápido, sem pensar**, em qualquer tela, com internet boa ou ruim, de dia ou à
noite. Um app bonito no print e confuso no uso é um app abandonado. E quem vende sistemas para clientes
vende confiança: tela de erro bem feita, carregando sem tela branca e números certos passam a impressão de
produto sério.

O usuário típico não é programador: mostre as telas no navegador (prints no celular e no computador),
explique as escolhas em português simples e faça você mesmo o que der.

## Quando entra
- Criar ou redesenhar as telas de um app, painel, área do cliente ou sistema → fluxo abaixo inteiro.
- Montar ou arrumar o design system (cores, fontes, componentes, modo escuro) → `references/fundamentos.md`.
- Uma tela específica (lista, detalhe, formulário, dashboard, gráfico) → `references/telas-e-estados.md`.
- Celular, PWA, instalar, notificações, offline → `references/celular-e-pwa.md`.
- Microinterações, transições, animação → `references/movimento.md`.
- Código em React (estrutura, CSS, bibliotecas, desempenho das telas, testes visuais) →
  `references/react-na-pratica.md`.

## Fluxo (siga nesta ordem)
1. **Entender o app antes de desenhar.** Leia o `PLANEJAMENTO.md`, o README e o código que existe (rotas,
   API, telas atuais). Liste: quem usa, as **3 a 5 tarefas mais frequentes** (ex.: registrar uma refeição,
   marcar um treino feito) e todas as telas. As tarefas frequentes ganham o caminho mais curto (1 toque a
   partir da tela inicial).
2. **Mapa de telas e navegação.** Escreva no `PLANEJAMENTO.md` a árvore de telas, o que fica na barra de
   navegação e o que é folha, diálogo ou tela cheia. Mostre ao usuário e espere o ok.
3. **Direção visual.** Proponha 2 ou 3 direções curtas (paleta, par de fontes, raio dos cantos, densidade,
   um print de uma tela-chave em cada) e deixe o usuário escolher. Sem identidade definida, use as
   decisões padrão abaixo.
4. **Design system primeiro, telas depois.** Variáveis de cor, tipografia, espaço, raio, sombra e movimento,
   claro e escuro; depois os componentes base (botão, campo, cartão, lista, folha, diálogo, aviso, abas,
   navegação, esqueleto, estado vazio). Uma página interna `/componentes` (só em desenvolvimento) mostra
   todos, para revisar de uma vez.
5. **Telas, uma tarefa por vez**, começando pela mais frequente. Cada tela com **todos os estados**
   (carregando, vazio, erro, sem internet, sucesso, dado longo, dado nenhum). Prints no celular e no
   computador, claro e escuro, e ok do usuário antes da próxima.
6. **Celular e PWA:** área de toque, teclado, bordas do aparelho, instalar, notificações, offline.
7. **Movimento com intenção:** microinterações e transições entre telas, desligadas com "reduzir
   movimento".
8. **Acabamento** com a skill `qualidade-web` (acessibilidade e velocidade, `sites-com-build.md`) e a
   `seguranca-web` (dados na tela, notificações, `apps.md`). Teste em quatro tamanhos: celular (375×812),
   tablet (768×1024), notebook (1280×800) e computador (1440×900).

## Decisões padrão (use, a menos que haja motivo)
- **Respeite a pilha do projeto.** Não troque de framework nem de jeito de escrever CSS no meio do caminho.
  Projeto com Tailwind: tokens no tema do Tailwind. Projeto com CSS próprio: variáveis CSS em `:root`.
- **Variáveis de design (tokens) num lugar só**, com nomes por função (`--superficie`, `--texto-fraco`,
  `--destaque`, `--perigo`), nunca por cor (`--azul`). Assim o modo escuro e a troca de marca viram troca de
  valores.
- **Celular primeiro.** Navegação por barra inferior com 3 a 5 destinos no celular; barra lateral no
  computador. A ação principal de cada tela ao alcance do polegar.
- **Componentes acessíveis prontos** em vez de inventar: Radix UI ou React Aria (sem estilo, você veste com
  os tokens); shadcn/ui se o projeto usa Tailwind. Ícones de uma família só (Lucide).
- **Esqueleto (skeleton) no lugar de tela branca ou rodinha girando**; erro sempre com o que fazer
  ("Tentar de novo"); estado vazio que ensina o primeiro passo.
- **Números e datas pelo `Intl` em pt-BR** (`1.234,5 kg`, `R$ 49,90`, "há 2 dias"), com algarismos de largura
  fixa em tabelas e placares.
- **Modo escuro de verdade** (não é inverter cores) seguindo o sistema, com opção de escolher no app.
- **Paleta clara e viva por padrão**, cor da marca só no destaque e na ação principal; cores de estado
  (sucesso, alerta, erro) separadas da marca e sempre com ícone ou texto junto (nunca só a cor).
- **Dados sensíveis** (saúde, dinheiro, documentos): nada deles em notificação, título da aba ou print de
  divulgação; aviso claro quando o app não substitui um profissional.

## Regras de ouro
1. **A tela responde em até 100 ms a todo toque** (mudança visual imediata), mesmo que o servidor demore:
   botão pressionado, item marcado na hora (atualização otimista), esqueleto onde o dado vai chegar.
2. **Nada pula na tela.** Esqueleto do mesmo tamanho do conteúdo, imagens com tamanho reservado.
3. **Um botão principal por tela**, na mesma cor e no mesmo lugar em todas.
4. **Desfazer é melhor que confirmar.** Apagar um item → some com "Desfazer" por alguns segundos; diálogo de
   confirmação só para o que não volta (apagar a conta).
5. **Texto de interface curto e com verbo**: "Salvar treino", não "OK"; erro que diz o que fazer, sem culpar.
6. **Teste com dados de verdade**: nome comprido, lista vazia, 300 itens, número negativo, sem internet.
7. **Nada de cópia:** bibliotecas e galerias (Magic UI, Skiper UI, Cult UI, Dribbble, Mobbin) ensinam
   padrões; a identidade é a do projeto, e todo código usado precisa ter licença que permita.

## Mapa desta skill
| Arquivo | Quando ler |
|---|---|
| `references/fundamentos.md` | Design system: tokens, tipografia de app, cor e cores de estado, modo escuro, densidade, componentes base, bibliotecas |
| `references/telas-e-estados.md` | Navegação, padrões de tela, os estados de cada tela, formulários, números e datas, gráficos, textos de interface, primeiro acesso, dados sensíveis |
| `references/celular-e-pwa.md` | Toque e polegar, bordas do aparelho, teclado, PWA (manifesto, instalar, ícones, notificações, offline, atualização) |
| `references/movimento.md` | Microinterações, transições entre telas, durações e curvas, reduzir movimento, bibliotecas de animação |
| `references/react-na-pratica.md` | Organização das telas e componentes, CSS (variáveis, módulos ou Tailwind), bibliotecas, desempenho das telas, página de componentes, testes visuais com Playwright |

Outras skills da coleção que entram junto: `sites-para-negocios` (página de vendas e texto que vende,
`design-e-texto.md`; escolha da tecnologia, `escolher-a-tecnologia.md`), `sites-imersivos-3d` (3D dentro do
app, `3d-em-react.md`), `qualidade-web` (acessibilidade e velocidade) e `seguranca-web` (login, dados, API).
