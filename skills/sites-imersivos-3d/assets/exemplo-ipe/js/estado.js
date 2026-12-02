// Estado compartilhado: a rolagem ESCREVE aqui e o 3D LÊ a cada quadro.
// Assim as duas partes não dependem uma da outra.
export const ESTADO = {
  entrada: 0,      // 0 → 1 na abertura (depois do preloader)
  progCamera: 0,   // posição na lista de pontos de câmera:
                   //   0 semente · 1 início do tronco · 2 tronco inteiro · 3–7 galhos 1–5 · 8 visão geral
  semente: 1,      // 1 = semente visível e brilhando, 0 = sumiu (virou árvore)
  crescer: 0,      // 0 → 1: crescimento das raízes e do tronco
  // os cinco galhos principais: crescer (0 → 1), luz (0 apagado, 1 aceso)
  // e painel (0 fechado → 1 aberto: as folhas voam e viram o gráfico)
  galhos: [0, 1, 2, 3, 4].map(() => ({ crescer: 0, luz: 0, painel: 0 })),
  visaoGeral: 0,   // 0 → 1 no fim: câmera longe e todos os nomes visíveis
  mouseX: 0,       // -1 a 1
  mouseY: 0,       // -1 a 1
  celular: false,
  reduzMovimento: matchMedia('(prefers-reduced-motion: reduce)').matches
};
