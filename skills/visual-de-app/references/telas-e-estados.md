# Telas e estados (cada tela pronta para o mundo real)

Uma tela não é um print bonito com dados perfeitos: ela precisa funcionar vazia, carregando, com erro, sem
internet e com um nome de 40 letras. É isso que separa app amador de produto que dá para vender.

## Índice
1. Navegação
2. Padrões de tela
3. Os estados de cada tela
4. Formulários de app
5. Números, datas e unidades
6. Gráficos
7. Textos de interface
8. Primeiro acesso (onboarding)
9. Dados sensíveis na tela
10. Checklist por tela

## 1. Navegação
- **Celular:** barra inferior com 3 a 5 destinos principais (ícone + nome curto), sempre visível nas telas
  de topo; some nas telas internas, que ganham "voltar" no alto à esquerda.
- **Computador (≥ 1024 px):** barra lateral com os mesmos destinos; conteúdo com largura máxima.
- O que não cabe na barra vai para "Mais" ou para o perfil, não para um menu hambúrguer escondido.
- Cada tela tem endereço próprio (rota): voltar do navegador funciona, link compartilhado abre a tela
  certa, a notificação leva direto ao lugar.
- A tarefa mais frequente a **1 toque** da tela inicial (botão principal flutuante ou cartão no topo).
- Título da aba e título da tela mudam juntos ("Treino de hoje · App").

## 2. Padrões de tela
| Padrão | Quando | Cuidados |
|---|---|---|
| **Início / resumo do dia** | Tela de abertura | O que fazer agora em primeiro lugar; no máximo 4 a 6 cartões; cada cartão leva a uma tarefa |
| **Lista → detalhe** | Histórico, itens, clientes, pedidos | Busca e filtro no topo; no computador, lista e detalhe lado a lado |
| **Registro rápido** | Ação repetida todo dia (copo de água, série feita) | 1 toque, retorno imediato, "Desfazer" no aviso |
| **Formulário em passos** | Cadastro longo, primeiro acesso | 3 a 5 passos, barra de progresso, voltar sem perder o que digitou |
| **Painel (dashboard)** | Números e tendências | 3 a 5 números principais no topo, gráfico da tendência, o resto em "ver mais" |
| **Calendário** | Hábitos, agenda | Marcação por cor **e** símbolo; toque no dia abre o detalhe |
| **Configurações** | Preferências | Agrupadas; mudança vale na hora, sem botão "Salvar" para alternadores |

## 3. Os estados de cada tela
Para cada tela, desenhe e teste todos:
| Estado | Como fica |
|---|---|
| **Carregando** | Esqueleto do formato do conteúdo (não tela branca, não rodinha no meio). Até ~300 ms, nem o esqueleto aparece (evita piscar) |
| **Vazio (primeira vez)** | Ícone ou ilustração simples + o que vai aparecer aqui + botão do primeiro passo ("Registrar primeira refeição") |
| **Vazio (busca/filtro)** | "Nada encontrado para 'frango grelhado'" + limpar filtro |
| **Erro** | O que aconteceu em uma frase, sem código técnico + "Tentar de novo"; o que já estava na tela continua |
| **Sem internet** | Faixa discreta "Sem internet: mostrando os dados salvos"; o que dá para fazer offline continua funcionando |
| **Parcial** | Parte carregou, parte falhou: mostra o que tem e o erro só no bloco que falhou |
| **Sucesso** | Aviso rápido (toast) ou mudança visível no próprio item; nada de diálogo "Salvo com sucesso!" que precisa fechar |
| **Sem permissão / sessão expirada** | Explica e leva ao login, voltando depois para a mesma tela |
| **Dados extremos** | Nome comprido (quebra ou reticências com o texto inteiro acessível), lista com 300 itens, número muito grande, zero, negativo |

## 4. Formulários de app
- Rótulo sempre visível acima do campo; placeholder só como exemplo ("ex.: 72,5").
- Teclado certo no celular: `inputmode="decimal"` (peso, dinheiro), `inputmode="numeric"` (repetições),
  `type="email"`, `type="tel"`; `autocomplete` certo (`name`, `email`, `current-password`,
  `new-password`, `one-time-code`).
- Vírgula decimal: aceite `72,5` e `72.5`; mostre sempre `72,5`.
- Validar ao sair do campo e ao enviar, não a cada letra; mensagem específica embaixo do campo ("Digite um
  peso entre 30 e 300 kg") e foco no primeiro campo com erro.
- Valores padrão inteligentes (o último usado, a data de hoje); salvar rascunho de formulário longo.
- Botão de enviar sempre habilitado (desabilitado não explica o que falta); ao enviar, carregando no botão
  e bloqueio de clique duplo.
- Escolhas curtas (2 a 5 opções) com botões segmentados ou cartões, não com lista suspensa.
- Desfazer em vez de "Tem certeza?" (ver regras de ouro no `SKILL.md`).

## 5. Números, datas e unidades
Sempre pelo `Intl`, em `pt-BR`:
```ts
const numero = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });   // 1.234,5
const real   = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }); // R$ 49,90
const pct    = new Intl.NumberFormat("pt-BR", { style: "percent", maximumFractionDigits: 0 }); // 85%
const data   = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }); // 04 de dez.
const rel    = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });          // ontem, há 2 dias
```
- Unidade junto do número, com espaço fino ou normal: `72,5 kg`, `2,1 L`, `1.850 kcal`.
- Datas próximas em linguagem natural ("hoje", "ontem", "sexta"); datas longe com dia e mês.
- Fuso: guardar em UTC no servidor e mostrar no fuso de quem usa (no Brasil, cuidado com virada do dia).
- Arredondar para o que importa: ninguém precisa de `1.847,2361 kcal`.

## 6. Gráficos
- **Escolha pelo que a pessoa quer saber:** tendência no tempo → linha; comparar poucos itens → barras;
  parte de um todo → barra empilhada ou anel com no máximo 3 a 4 partes; progresso para uma meta → barra ou
  anel de progresso com o número no centro.
- Um gráfico, uma mensagem. Título que diz a conclusão ("Seu peso caiu 1,8 kg em 4 semanas"), não só
  "Peso".
- Rótulo direto na linha ou na barra em vez de legenda longe; eixo com poucos valores; linha de meta
  tracejada.
- No celular, o gráfico cabe na largura sem rolar; toque mostra o valor do ponto.
- **Acessível:** resumo em texto ao lado (o título-conclusão já ajuda) e a tabela dos valores disponível
  ("Ver dados").
- Bibliotecas: SVG feito à mão para 1 ou 2 gráficos simples (leve e no seu estilo); Recharts ou visx para
  vários gráficos em React; carregar a biblioteca só na tela que usa.

## 7. Textos de interface
- Verbo no botão: "Salvar treino", "Registrar água", "Convidar"; nunca "OK", "Enviar" solto ou "Clique aqui".
- Mesma palavra para a mesma coisa no app inteiro (não alternar "treino", "sessão" e "workout").
- Erro que explica e orienta, sem culpar: "Não conseguimos salvar. Confira a internet e tente de novo."
- Tom de quem ajuda, frases curtas, "você". Comemorar conquistas de verdade, sem infantilizar.
- Nada de texto genérico de IA ("Desbloqueie seu potencial", "Sua jornada começa aqui") no lugar de dizer o
  que a tela faz.

## 8. Primeiro acesso (onboarding)
- Mostrar valor antes de pedir esforço: o que o app faz, em 1 tela (ou nenhuma, se a tela inicial já
  explica).
- Pedir só o necessário para começar; o resto aos poucos, quando fizer sentido ("Quer metas de água? Diga
  seu peso").
- Perguntas em passos curtos, com progresso visível e opção "pular" quando possível.
- Permissões (notificação, localização) só quando a pessoa entender o porquê (ver `celular-e-pwa.md`).
- Estados vazios da primeira vez fazem parte do onboarding: cada um ensina o primeiro passo.
- Conta de demonstração (dados fictícios marcados como tal) para quem quer só olhar.

## 9. Dados sensíveis na tela
Saúde, dinheiro, documentos e dados de outras pessoas:
- Notificação sem o dado ("Hora do seu check-in", não "Seu colesterol está alto").
- Nada sensível no título da aba, no endereço (URL) ou em prints de divulgação e da loja.
- Opção de esconder valores (ex.: saldo, peso) com um toque quando faz sentido.
- Avisos de limite claros e fixos onde importam ("Não substitui médico, nutricionista ou educador físico";
  "valor muito fora da faixa: procure atendimento").
- Valor fora do normal com cor **e** texto, e sem alarmismo: o que significa e o próximo passo.
- Exportar e apagar os dados acessíveis no perfil (LGPD; detalhes na skill `seguranca-web`, `apps.md`).

## 10. Checklist por tela
- [ ] Carregando, vazio, erro, sem internet, sucesso e dados extremos desenhados e testados
- [ ] Ação principal clara e ao alcance do polegar; tarefa frequente em 1 toque
- [ ] Teclado certo e `autocomplete` em cada campo; erro embaixo do campo com o que fazer
- [ ] Números, datas e moeda pelo `Intl` em pt-BR
- [ ] Gráfico com título-conclusão e dados acessíveis
- [ ] Textos com verbo, mesma palavra para a mesma coisa
- [ ] Nada sensível em notificação, aba ou URL
- [ ] Prints em celular, tablet, notebook e computador, claro e escuro
