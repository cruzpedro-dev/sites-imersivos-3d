# Movimento (microinterações e transições que explicam)

Em app, movimento serve para três coisas: **confirmar** (o toque funcionou), **orientar** (de onde veio e
para onde foi esta tela) e **comemorar** (bateu a meta). Se não faz nenhuma das três, é enfeite que atrasa.

## Índice
1. Durações e curvas
2. Catálogo de microinterações
3. Transições entre telas
4. Comemorações
5. Reduzir movimento
6. Ferramentas
7. Checklist

## 1. Durações e curvas
| O quê | Duração |
|---|---|
| Resposta ao toque, troca de cor, alternador | 100–150 ms |
| Aparecer ou sumir um elemento pequeno (aviso, menu) | 150–250 ms |
| Folha inferior, diálogo, trocar de tela | 250–350 ms |
| Comemoração, número contando | 600–1000 ms |
- Entrar desacelerando (`cubic-bezier(.16,1,.3,1)`), sair acelerando e mais rápido do que entrou.
- Animar só `transform` e `opacity` (a placa de vídeo faz sem travar). Nunca animar `width`, `height`,
  `top` ou `margin` em lista longa.
- Nada que bloqueie: a pessoa pode tocar no próximo botão enquanto a animação ainda termina.

## 2. Catálogo de microinterações
| Momento | Efeito |
|---|---|
| Tocar num botão | Escala 0,97 + leve escurecimento enquanto pressiona |
| Marcar algo feito (série, copo de água, hábito) | O ícone enche, um "✓" desenha o traço, o contador sobe; o item vai para "feito" sem pular |
| Enviar | Texto do botão vira rodinha; ao terminar, "✓ Salvo" por 1 s e volta |
| Apagar | Item desliza e some, a lista fecha o buraco suavemente; aviso com "Desfazer" |
| Erro no campo | Borda e mensagem aparecem; um leve tremor horizontal só se o erro for ao enviar |
| Copiar (código de convite, PIX) | Ícone vira "✓ Copiado" por 1,5 s |
| Puxar para atualizar | Indicador acompanha o dedo; solta e roda até chegar o dado |
| Progresso da meta | Barra ou anel preenche do valor antigo para o novo ao abrir a tela |
| Número que mudou | Conta do antigo para o novo (`tabular-nums`, para não tremer) |
| Item novo na lista | Entra com fade e desliza 8 px; destaque suave por 1 s |

## 3. Transições entre telas
- **Indo mais fundo** (lista → detalhe): a tela nova entra pela direita (ou o cartão cresce até virar a
  tela); voltando, o contrário. **Entre abas da barra**: troca com fade curto, sem deslizar.
- **View Transitions** (do próprio navegador): `document.startViewTransition(() => trocarTela())` anima a
  troca e permite que um elemento "voe" de uma tela para a outra (`view-transition-name` igual nas duas).
  Chrome, Edge e Safari já suportam; onde não houver, a troca acontece sem animação, sem quebrar nada. Em
  React, fazer a troca de estado dentro do callback (com `flushSync` quando precisar que o React desenhe
  na hora).
- Folha inferior e diálogo: entram de baixo / com escala 0,96 → 1 e fundo escurecendo; saem mais rápido.
- Entrada de elemento que estava `display: none`: `@starting-style` no CSS resolve sem JavaScript.

## 4. Comemorações
- Conquista, recorde, meta da semana: animação maior (selo que cresce, brilho, confete leve como
  `canvas-confetti`), **uma vez** e com texto que diz o que foi conquistado.
- Nunca em todo registro: comemoração demais perde o valor e cansa.

## 5. Reduzir movimento
Quem ativa "reduzir movimento" no sistema (enjoo, labirintite, distração) recebe:
- trocas instantâneas ou só fade curto, sem deslizar, girar ou dar zoom;
- esqueleto sem brilho passando; confete desligado; nada se mexendo sozinho.
```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{ animation-duration:1ms !important; animation-iteration-count:1 !important;
    transition-duration:1ms !important; scroll-behavior:auto !important; }
}
```
Com a biblioteca Motion: `<MotionConfig reducedMotion="user">` em volta do app.

## 6. Ferramentas
- **CSS primeiro:** transições, `@keyframes`, `@starting-style` e View Transitions resolvem a maior parte,
  sem peso extra.
- **Motion** (`motion/react`, o antigo Framer Motion) para React: saída de elementos (`AnimatePresence`),
  animação de layout (a lista fecha o buraco sozinha), gestos de arrastar.
- **GSAP** para sequências longas e animação presa à rolagem (páginas de vendas; ver skill
  `sites-imersivos-3d`).
- **Lottie** ou **Rive** para ilustrações animadas feitas por designer (estado vazio, comemoração).
- Coleções de efeitos (Magic UI, Skiper UI, Cult UI): ideias; use poucas peças e confira licença e peso.

## 7. Checklist
- [ ] Todo toque tem resposta visual imediata
- [ ] Só `transform` e `opacity` animados; nada trava a rolagem nem o próximo toque
- [ ] Transições contam de onde veio e para onde foi; abas trocam sem deslizar
- [ ] Comemoração só em conquista de verdade
- [ ] "Reduzir movimento" testado (DevTools → Rendering → `prefers-reduced-motion: reduce`)
