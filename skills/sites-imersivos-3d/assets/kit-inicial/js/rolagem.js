import { ESTADO } from './estado.js';

/* =====================================================================
   ROTEIRO DA ROLAGEM: UMA linha do tempo, presa à página inteira.
   Posições e durações em vh, casadas com as alturas das seções no CSS:
     #s-abertura   150vh →   0 a 150
     #s-transforma 250vh → 150 a 400
     #s-conteudo   200vh → 400 a 600
     #s-final      200vh → 600 a 700 (a última tela não rola)
   Ao criar uma seção: some as alturas e ajuste FIM_DA_ROLAGEM.
   ===================================================================== */
const FIM_DA_ROLAGEM = 700;

export function iniciarRolagem() {
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (window.Lenis && !ESTADO.reduzMovimento) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // letras escondidas abaixo da linha (150%, não 110%: acentos vazam)
  gsap.set('#frase-transforma .linha > span, #frase-final .linha > span', { yPercent: 150 });
  const fundo = (id) => document.getElementById(id).dataset.fundo;

  gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '#conteudo', start: 'top top', end: 'bottom bottom', scrub: 0.8 }
  })
    // --- abertura → transformação ---
    .to('#frase-abertura .linha > span', { yPercent: -150, duration: 40, stagger: 8, ease: 'power2.in' }, 95)
    .to('#bg', { backgroundColor: fundo('s-transforma'), duration: 70 }, 110)
    .to(ESTADO, { progCamera: 1, duration: 200, ease: 'power1.inOut' }, 60)
    .to(ESTADO, { deforma: 1, duration: 220 }, 160)
    .to(ESTADO, { cor: 1, duration: 180 }, 200)
    .to('#frase-transforma .linha > span', { yPercent: 0, duration: 45, stagger: 12, ease: 'power2.out' }, 170)
    .to('#frase-transforma .linha > span', { yPercent: -150, duration: 40, stagger: 8, ease: 'power2.in' }, 370)
    // --- conteúdo: câmera para, painel abre e fecha ---
    .to('#bg', { backgroundColor: fundo('s-conteudo'), duration: 60 }, 380)
    .to(ESTADO, { progCamera: 2, duration: 90, ease: 'power1.inOut' }, 380)
    .to(ESTADO, { deforma: 0.3, duration: 70 }, 400)
    .to(ESTADO, { painel: 1, duration: 50 }, 470)
    .to(ESTADO, { painel: 0, duration: 25 }, 570)
    // --- final ---
    .to('#bg', { backgroundColor: fundo('s-final'), duration: 60 }, 580)
    .to(ESTADO, { progCamera: 3, duration: 100, ease: 'power1.inOut' }, 590)
    .to(ESTADO, { cor: 0.4, duration: 80 }, 600)
    .to('#frase-final .linha > span', { yPercent: 0, duration: 45, stagger: 12, ease: 'power2.out' }, 620)
    .set({}, {}, FIM_DA_ROLAGEM);   // fixa o tamanho total da linha do tempo

  return lenis;
}

// Entrada: roda quando a cortina do preloader sobe
export function animarEntrada() {
  gsap.timeline()
    .from('#frase-abertura .linha > span', { yPercent: 150, duration: 1.4, stagger: 0.12, ease: 'expo.out' })
    .to(ESTADO, { entrada: 1, duration: 2.2, ease: 'expo.out' }, 0.1)
    .from('.legenda, nav', { opacity: 0, y: 16, duration: 1, stagger: 0.08 }, 0.5);
}
