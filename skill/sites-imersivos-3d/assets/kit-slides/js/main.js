import * as THREE from 'three';
import { ESTADO } from './estado.js';
import { criarObjeto } from './objeto.js';
import { criarCamera, posicionarCamera } from './camera.js';
import { criarParticulas, iniciarPreloader, iniciarCursor, iniciarBotaoMagnetico } from './efeitos.js';
import { criarPainel, atualizarPainel } from './painel.js';
import { iniciarSlides, mostrarInicial, irPara } from './slides.js';

/* =====================================================================
   LIGA TUDO (modo apresentação): 3D, painel, slides, preloader, cursor.
   O 3D é o mesmo do kit de site; só a "direção" muda: em vez da rolagem,
   quem anda com o ESTADO é a troca de slide (js/slides.js).
   ===================================================================== */
const COR_1 = new THREE.Color('#7a5cf0'), COR_2 = new THREE.Color('#ff7a45');

function iniciar3D() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, alpha: true });
  } catch (erro) {
    document.body.classList.add('sem-webgl');
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const cena = new THREE.Scene();
  const camera = criarCamera();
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
window.__ABRIU = true;
window.__ESTADO = ESTADO;   // só para testes
window.__irPara = irPara;   // só para testes

if (window.gsap) {
  iniciarSlides();
  iniciarPreloader(document.fonts ? document.fonts.ready : Promise.resolve(), () => {
    document.body.classList.remove('carregando');
    gsap.to(ESTADO, { entrada: 1, duration: 2.2, ease: 'expo.out' });
    gsap.from('nav, .controles', { opacity: 0, y: 12, duration: 1, delay: 0.4 });
    mostrarInicial();
  });
  iniciarCursor(ESTADO.reduzMovimento);
  iniciarBotaoMagnetico(document.getElementById('btn-inicio'), () => irPara(0));
} else {
  document.getElementById('preloader')?.remove();
  document.body.classList.remove('carregando');
  document.body.classList.add('sem-animacao');
}
