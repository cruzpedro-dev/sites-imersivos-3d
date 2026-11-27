import { ESTADO } from './estado.js';

/* =====================================================================
   O ROTEIRO DA ROLAGEM.
   Uma linha do tempo só, presa à rolagem da página inteira.
   A "duração" de cada parte é medida em vh (altura da tela) e precisa
   bater com as alturas das seções no CSS:
     #s-semente   150vh  → rolagem de    0 a  150
     #s-tronco    300vh  → rolagem de  150 a  450
     #s-galho-1…5 200vh cada → galho N começa em 450 + (N-1)·200
     #s-copa      200vh  → 1450 a 1550 (a última tela não rola)
   ===================================================================== */
const INICIO_GALHOS = 450, TAM_GALHO = 200;
const INICIO_COPA = INICIO_GALHOS + 5 * TAM_GALHO;   // 1450
const FIM_DA_ROLAGEM = INICIO_COPA + 100;            // 1550

export function iniciarRolagem() {
  gsap.registerPlugin(ScrollTrigger);

  // Rolagem suave (Lenis), menos para quem pediu "reduzir movimento".
  let lenis = null;
  if (window.Lenis && !ESTADO.reduzMovimento) {
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // A frase do tronco começa escondida (as letras sobem quando chega a hora).
  // (150% e não 110%: com menos, os acentos — o Í de RAÍZES — apareciam na borda)
  gsap.set('#frase-tronco .linha > span, .frase-galho .linha > span, #frase-copa .linha > span', { yPercent: 150 });

  const bg = document.getElementById('bg');
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: '#conteudo', start: 'top top', end: 'bottom bottom', scrub: 0.8 }
  })
    // --- Seção 1: a semente ---
    .to('#frase-semente', { opacity: 0, yPercent: -18, duration: 50, ease: 'power1.in' }, 95)
    .to(ESTADO, { progCamera: 1, duration: 140, ease: 'power1.inOut' }, 60)
    .to(bg, { backgroundColor: '#ecf4e4', duration: 80 }, 110)   // verde bem claro
    // --- Seção 2: o tronco cresce ---
    .to(ESTADO, { semente: 0, duration: 70 }, 140)
    .to(ESTADO, { crescer: 1, duration: 280 }, 150)
    .to('#frase-tronco .linha > span', { yPercent: 0, duration: 45, stagger: 15, ease: 'power2.out' }, 170)
    .to(ESTADO, { progCamera: 2, duration: 230, ease: 'power1.inOut' }, 200)
    .to('#frase-tronco .linha > span', { yPercent: -150, duration: 40, stagger: 8, ease: 'power2.in' }, 420);

  // --- Seções 3–7: um galho por vez ---
  // cresce → a câmera chega → acende → nome aparece → PAINEL abre (folhas viram gráfico)
  // → painel fecha (folhas voltam) → apaga e sai. A câmera fica parada de S+80 a S+160.
  document.querySelectorAll('.secao-galho').forEach((secao, k) => {
    const S = INICIO_GALHOS + k * TAM_GALHO;
    const g = ESTADO.galhos[k];
    const frase = `#frase-galho-${k + 1}`, letras = `${frase} .linha > span`;
    tl.to(bg, { backgroundColor: secao.dataset.fundo, duration: 70 }, S - 30)
      .to(ESTADO, { progCamera: 3 + k, duration: 120, ease: 'power1.inOut' }, S - 40)
      .to(g, { crescer: 1, duration: 130, ease: 'power1.out' }, S - 10)
      .to(letras, { yPercent: 0, duration: 45, ease: 'power2.out' }, S + 20)
      .to(g, { luz: 1, duration: 40 }, S + 70)
      .to(g, { painel: 1, duration: 50 }, S + 82)
      .to(frase, { opacity: 0.22, duration: 30 }, S + 85)   // o nome gigante recua para o painel ser lido
      .to(g, { painel: 0, duration: 25 }, S + 150)
      .to(g, { luz: 0, duration: 40 }, S + 170)
      .to(letras, { yPercent: -150, duration: 40, ease: 'power2.in' }, S + 160);
  });

  // --- Seção 8: a copa, vista de longe, com todos os galhos acesos ---
  tl.to(bg, { backgroundColor: '#e9f3df', duration: 70 }, INICIO_COPA - 30)
    .to(ESTADO, { progCamera: 8, duration: 110, ease: 'power1.inOut' }, INICIO_COPA - 30)
    .to(ESTADO, { visaoGeral: 1, duration: 60 }, INICIO_COPA + 20)
    .to(ESTADO.galhos, { luz: 0.55, duration: 60 }, INICIO_COPA + 20)
    .to('#frase-copa .linha > span', { yPercent: 0, duration: 45, stagger: 12, ease: 'power2.out' }, INICIO_COPA + 10)
    // marca o fim, para a linha do tempo ter exatamente o tamanho da rolagem
    .set({}, {}, FIM_DA_ROLAGEM);

  // Menu: cada link leva ao momento em que o painel daquele galho está aberto.
  const vh = () => innerHeight / 100;
  const links = [...document.querySelectorAll('.menu a')];
  links.forEach((a, k) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const y = (INICIO_GALHOS + k * TAM_GALHO + 135) * vh();
    if (lenis) lenis.scrollTo(y, { duration: 2.2 }); else scrollTo({ top: y, behavior: 'smooth' });
  }));
  // destaca no menu o galho que está na tela
  ScrollTrigger.create({
    trigger: '#conteudo', start: 'top top', end: 'bottom bottom',
    onUpdate: (st) => {
      const pos = st.scroll() / vh();
      const atual = Math.floor((pos - INICIO_GALHOS + 40) / TAM_GALHO);
      links.forEach((a, k) => a.classList.toggle('ativo', k === atual && pos < INICIO_COPA - 40));
    }
  });

  return lenis;
}

// Abertura: depois que a cortina do preloader sobe.
export function animarEntrada() {
  gsap.timeline()
    .from('#frase-semente .linha > span', { yPercent: 150, duration: 1.4, stagger: 0.12, ease: 'expo.out' })
    .to(ESTADO, { entrada: 1, duration: 2.2, ease: 'expo.out' }, 0.1)
    .from('.legenda-inicial, .dica-rolar, nav, .selo', { opacity: 0, y: 16, duration: 1, stagger: 0.08, ease: 'power2.out' }, 0.5);
}
