// Estado compartilhado: a rolagem ESCREVE estes números (quase todos de 0 a 1)
// e o 3D e o painel LEEM a cada quadro. Por isso rolar para trás desfaz tudo sozinho.
export const ESTADO = {
  entrada: 0,      // 0 → 1 na abertura (depois do preloader)
  progCamera: 0,   // índice na lista de pontos de câmera (js/camera.js)
  deforma: 0,      // 0 = esfera calma → 1 = forma líquida agitada
  cor: 0,          // 0 = cor 1 do objeto → 1 = cor 2
  painel: 0,       // 0 fechado → 1 aberto (número conta, gráfico cresce)
  mouseX: 0, mouseY: 0,
  celular: false,
  reduzMovimento: matchMedia('(prefers-reduced-motion: reduce)').matches
};
