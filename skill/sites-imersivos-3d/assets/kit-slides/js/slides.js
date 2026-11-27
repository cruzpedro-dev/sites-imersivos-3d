import { ESTADO } from './estado.js';

/* =====================================================================
   MODO APRESENTAÇÃO
   Cada slide é um MOMENTO: os números do ESTADO e a cor do fundo naquele
   slide. Uma linha do tempo PAUSADA tem um trecho de 1 unidade entre cada
   par de momentos; avançar = "tocar" a linha até o número do slide.
   Por isso voltar, pular e ir direto a um slide funcionam sozinhos.
   Para criar um slide: um MOMENTO novo + uma .frase e (opcional) um
   .slide-texto com o mesmo data-slide no index.html.
   ===================================================================== */
const MOMENTOS = [
  { progCamera: 0, deforma: 0, cor: 0, painel: 0, fundo: '#f8f3ea' },     // 0 abertura
  { progCamera: 1, deforma: 1, cor: 1, painel: 0, fundo: '#efe8ff' },     // 1 transformação
  { progCamera: 2, deforma: 0.3, cor: 1, painel: 1, fundo: '#fff0e4' },   // 2 dados (painel aberto)
  { progCamera: 3, deforma: 0.3, cor: 0.4, painel: 0, fundo: '#e9f3df' }  // 3 fim
];

let slideAtual = 0, linhaSlides = null, viagem = null;
const doisDigitos = (n) => String(n).padStart(2, '0');
const soNumeros = (m) => { const { fundo, ...resto } = m; return resto; };

export function iniciarSlides() {
  const bg = document.getElementById('bg');
  Object.assign(ESTADO, soNumeros(MOMENTOS[0]));
  bg.style.backgroundColor = MOMENTOS[0].fundo;
  linhaSlides = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
  MOMENTOS.forEach((m, i) => {
    if (i === 0) return;
    linhaSlides.to(ESTADO, { ...soNumeros(m), duration: 1 }, i - 1)
               .to(bg, { backgroundColor: m.fundo, duration: 1 }, i - 1);
  });
  // tudo escondido no começo; a entrada mostra o primeiro slide
  gsap.set('.frase[data-slide] .linha > span', { yPercent: 150 });
  gsap.set('.slide-texto', { autoAlpha: 0 });
  document.getElementById('n-total').textContent = doisDigitos(MOMENTOS.length);

  // teclado (o passador de slides USB envia PageDown/PageUp)
  addEventListener('keydown', (e) => {
    const k = e.key;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); irPara(slideAtual + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); irPara(slideAtual - 1); }
    else if (k === 'Home') irPara(0);
    else if (k === 'End') irPara(MOMENTOS.length - 1);
    else if (k.toLowerCase() === 'f') telaCheia();
  });
  // clique: canto esquerdo volta, o resto avança (botões e links não contam)
  addEventListener('click', (e) => {
    if (e.target.closest('a, button')) return;
    irPara(slideAtual + (e.clientX < innerWidth * 0.25 ? -1 : 1));
  });
  // celular/tablet: arrastar para o lado
  let x0 = null;
  addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) irPara(slideAtual + (dx < 0 ? 1 : -1));
  });
}

// Primeira exibição (depois do preloader): vai direto ao slide do endereço (#3) ou ao primeiro
export function mostrarInicial() {
  const doEndereco = parseInt(location.hash.replace('#', ''), 10);
  slideAtual = Number.isFinite(doEndereco) ? Math.min(Math.max(doEndereco - 1, 0), MOMENTOS.length - 1) : 0;
  linhaSlides.seek(slideAtual);
  mostrarTextos(slideAtual, 1, 0.1);
  atualizarControles();
}

export function irPara(n) {
  n = Math.min(Math.max(n, 0), MOMENTOS.length - 1);
  if (n === slideAtual) return;
  const anterior = slideAtual, sentido = n > anterior ? 1 : -1;
  slideAtual = n;
  const duracao = Math.min(2.4, 1.3 + Math.abs(n - anterior) * 0.3);
  if (viagem) viagem.kill();
  viagem = linhaSlides.tweenTo(n, { duration: duracao, ease: 'power2.inOut' });
  // sai o texto do slide anterior (para cima ao avançar, para baixo ao voltar).
  // killTweensOf: cancela uma ENTRADA ainda pendente desse slide (senão, trocando rápido,
  // a entrada atrasada traz o texto de volta e duas frases se sobrepõem)
  const saiFrase = `.frase[data-slide="${anterior}"] .linha > span`, saiTexto = `.slide-texto[data-slide="${anterior}"]`;
  gsap.killTweensOf([saiFrase, saiTexto]);
  gsap.to(saiFrase, { yPercent: -150 * sentido, duration: 0.6, stagger: 0.05, ease: 'power2.in' });
  gsap.to(saiTexto, { autoAlpha: 0, y: -10, duration: 0.4 });
  mostrarTextos(n, sentido, duracao * 0.45);
  atualizarControles();
}

function mostrarTextos(n, sentido, atraso) {
  const frase = `.frase[data-slide="${n}"] .linha > span`, texto = `.slide-texto[data-slide="${n}"]`;
  gsap.killTweensOf([frase, texto]);
  gsap.fromTo(frase, { yPercent: 150 * sentido }, { yPercent: 0, duration: 1.1, delay: atraso, stagger: 0.08, ease: 'expo.out' });
  gsap.fromTo(texto, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8, delay: atraso + 0.2 });
}

function atualizarControles() {
  document.getElementById('n-atual').textContent = doisDigitos(slideAtual + 1);
  document.getElementById('progresso').style.transform = `scaleX(${(slideAtual + 1) / MOMENTOS.length})`;
  history.replaceState(null, '', `#${slideAtual + 1}`);
}

function telaCheia() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.();
}
