import * as THREE from 'three';
import { ESTADO } from './estado.js';
import { criarObjeto } from './objeto.js';
import { criarCamera, posicionarCamera } from './camera.js';
import { criarParticulas, iniciarPreloader, iniciarCursor, iniciarBotaoMagnetico } from './efeitos.js';
import { criarPainel, atualizarPainel } from './painel.js';
import { iniciarRolagem, animarEntrada } from './rolagem.js';

/* =====================================================================
   LIGA TUDO: 3D, painel, rolagem, preloader, cursor, botão.
   ===================================================================== */
const COR_1 = new THREE.Color('#7a5cf0'), COR_2 = new THREE.Color('#ff7a45');

function iniciar3D() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, alpha: true });
  } catch (erro) {
    document.body.classList.add('sem-webgl');   // sem 3D: mostra a versão simples
    return;
  }
  renderer.setClearColor(0x000000, 0);          // transparente: as frases aparecem ATRÁS do 3D
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const cena = new THREE.Scene();
  const camera = criarCamera();
  // luz de dia: céu claro, sol quente, contraluz colorida
  cena.add(new THREE.HemisphereLight('#ffffff', '#d9cfe8', 1.6));
  const sol = new THREE.DirectionalLight('#fff1dc', 2.6); sol.position.set(4, 6, 5);
  const contraluz = new THREE.DirectionalLight('#b9a6ff', 2.2); contraluz.position.set(-5, 2, -4);
  cena.add(sol, contraluz);

  const objeto = criarObjeto();
  const particulas = criarParticulas();
  cena.add(objeto.malha, particulas.pontos);

  function redimensionar() {
    ESTADO.celular = innerWidth < 760;
    renderer.setPixelRatio(Math.min(devicePixelRatio, ESTADO.celular ? 1.5 : 2));
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    particulas.uniformes.uPixel.value = renderer.getPixelRatio() * innerHeight / 900;
  }
  addEventListener('resize', redimensionar);
  redimensionar();

  const relogio = new THREE.Clock();
  function quadro() {
    const t = ESTADO.reduzMovimento ? 0 : relogio.getElapsedTime();
    objeto.uniformes.uTempo.value = t;
    objeto.uniformes.uDeforma.value = ESTADO.deforma;
    objeto.material.color.lerpColors(COR_1, COR_2, ESTADO.cor);
    objeto.malha.scale.setScalar(Math.max(ESTADO.entrada, 0.001));
    objeto.malha.rotation.y = t * 0.15 + ESTADO.progCamera * 0.4;
    particulas.uniformes.uTempo.value = t;
    particulas.uniformes.uOpacidade.value = ESTADO.entrada * 0.85;
    posicionarCamera(camera);
    atualizarPainel();
    renderer.render(cena, camera);
  }
  // só para testes: tempo médio de um quadro (ms). Limite para 60 fps: 16,7 ms
  window.__medirQuadro = (n = 60) => {
    const gl = renderer.getContext(), t0 = performance.now();
    for (let i = 0; i < n; i++) quadro();
    gl.finish();
    return +((performance.now() - t0) / n).toFixed(2);
  };
  renderer.setAnimationLoop(quadro);
}

addEventListener('mousemove', (e) => {
  ESTADO.mouseX = (e.clientX / innerWidth - 0.5) * 2;
  ESTADO.mouseY = -(e.clientY / innerHeight - 0.5) * 2;
});

criarPainel();
iniciar3D();
window.__ABRIU = true;      // avisa a trava de segurança do index.html
window.__ESTADO = ESTADO;   // só para testes (leia campo a campo; o objeto inteiro não vira JSON)

if (window.gsap && window.ScrollTrigger) {
  const lenis = iniciarRolagem();
  window.__lenis = lenis;   // só para testes
  if (lenis) lenis.stop();
  iniciarPreloader(document.fonts ? document.fonts.ready : Promise.resolve(), () => {
    document.body.classList.remove('carregando');
    if (lenis) lenis.start();
    ScrollTrigger.refresh();
    animarEntrada();
  });
  iniciarCursor(ESTADO.reduzMovimento);
  iniciarBotaoMagnetico(document.getElementById('btn-denovo'), () => {
    if (lenis) lenis.scrollTo(0, { duration: 4 }); else scrollTo({ top: 0, behavior: 'smooth' });
  });
} else {
  document.getElementById('preloader')?.remove();
  document.body.classList.remove('carregando');
  document.body.classList.add('sem-animacao');
}
