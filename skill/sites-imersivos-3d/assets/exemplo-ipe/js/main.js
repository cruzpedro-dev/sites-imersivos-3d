import * as THREE from 'three';
import { ESTADO } from './estado.js';
import { criarArvore, criarSemente, criarSombra } from './arvore.js';
import { criarCamera, posicionarCamera, definirPontosDosGalhos } from './camera.js';
import { criarParticulas, iniciarPreloader, iniciarCursor, iniciarBotaoMagnetico } from './efeitos.js';
import { criarFolhas, atualizarFolhas, criarFolhagem } from './folhas.js';
import { criarPaineis, atualizarPaineis } from './paineis.js';
import { iniciarRolagem, animarEntrada } from './rolagem.js';

/* =====================================================================
   Liga tudo: cria o 3D, a rolagem e o preloader.
   ===================================================================== */

function iniciar3D() {
  const canvas = document.getElementById('gl');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (erro) {
    document.body.classList.add('sem-webgl');   // sem 3D: o resto da página continua
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const cena = new THREE.Scene();
  const camera = criarCamera();

  // Luz de dia: céu claro, chão esverdeado, sol quente na frente e contraluz dourada suave (contorno).
  cena.add(new THREE.HemisphereLight('#ffffff', '#b8cf9a', 1.7));
  const sol = new THREE.DirectionalLight('#fff1dc', 2.9);
  sol.position.set(4, 7, 5);
  const contraluz = new THREE.DirectionalLight('#ffe2a0', 1.6);
  contraluz.position.set(-5, 3, -5);
  cena.add(sol, contraluz);

  const arvore = criarArvore();
  const semente = criarSemente();
  const particulas = criarParticulas();
  const folhas = criarFolhas(arvore.galhos);
  const folhagem = criarFolhagem(arvore.galhos, arvore.uniformes);
  cena.add(arvore.malha, semente.grupo, criarSombra(), particulas.pontos, folhagem, folhas.malha);
  definirPontosDosGalhos(arvore.galhos);

  // Rótulos com o nome de cada galho: seguem a ponta do galho na tela.
  const rotulos = [...document.querySelectorAll('.rotulo')];
  const _tela = new THREE.Vector3();
  let largurasRotulos = [];   // medidas uma vez (medir a cada quadro deixa a página lenta)
  function moverRotulos() {
    arvore.galhos.forEach((g, k) => {
      const el = rotulos[k];
      // some um pouco enquanto o painel do galho está aberto (o painel já diz o nome)
      const op = Math.max(ESTADO.galhos[k].luz, ESTADO.visaoGeral) * Math.min(1, ESTADO.galhos[k].crescer * 1.5)
        * (1 - 0.75 * ESTADO.galhos[k].painel);
      _tela.copy(g.ponta).project(camera);
      if (op < 0.01 || _tela.z > 1) { el.style.opacity = 0; return; }
      // posição na tela, presa dentro das bordas (o rótulo nunca sai da tela)
      if (!largurasRotulos[k]) largurasRotulos[k] = el.offsetWidth;
      const largura = largurasRotulos[k] || 120;
      const x = THREE.MathUtils.clamp((_tela.x * 0.5 + 0.5) * innerWidth, 20, innerWidth - largura - 8);
      const y = THREE.MathUtils.clamp((-_tela.y * 0.5 + 0.5) * innerHeight, 70, innerHeight - 70);
      el.style.opacity = op.toFixed(3);
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
  }

  function redimensionar() {
    ESTADO.celular = innerWidth < 760;
    // celular: menos pixels por ponto (a tela já é densa; poupa bateria e mantém a fluidez)
    renderer.setPixelRatio(Math.min(devicePixelRatio, ESTADO.celular ? 1.5 : 2));
    renderer.setSize(innerWidth, innerHeight, false);
    largurasRotulos = [];
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    particulas.uniformes.uPixel.value = renderer.getPixelRatio() * innerHeight / 900;
  }
  addEventListener('resize', redimensionar);
  redimensionar();

  const relogio = new THREE.Clock();
  // usado só nos testes: medir quanto tempo um quadro leva
  window.__medirQuadro = (n = 60) => {
    const gl = renderer.getContext(), t0 = performance.now();
    for (let i = 0; i < n; i++) quadro();
    gl.finish();
    return +((performance.now() - t0) / n).toFixed(2);
  };
  renderer.setAnimationLoop(quadro);
  function quadro() {
    const t = relogio.getElapsedTime();
    // crescimento e luz: posição 0 = tronco e raízes, 1–5 = galhos
    const cresc = arvore.uniformes.uCrescer.value, luz = arvore.uniformes.uLuz.value;
    cresc[0] = ESTADO.crescer;
    ESTADO.galhos.forEach((g, k) => { cresc[k + 1] = g.crescer; luz[k + 1] = g.luz; });
    arvore.uniformes.uTempo.value = ESTADO.reduzMovimento ? 0 : t;

    // semente: aparece na entrada, pulsa, e encolhe quando o tronco nasce
    const s = ESTADO.semente * ESTADO.entrada;
    semente.grupo.visible = s > 0.001;
    semente.grupo.scale.setScalar(Math.max(s, 0.001));
    semente.grupo.rotation.y = t * 0.3;
    const pulso = 0.55 + 0.35 * Math.sin(t * 2.2);
    semente.corpo.material.emissiveIntensity = pulso * (0.35 + 0.65 * ESTADO.semente);
    semente.luz.intensity = 2.5 * pulso * s;

    particulas.uniformes.uTempo.value = ESTADO.reduzMovimento ? 0 : t;
    particulas.uniformes.uOpacidade.value = ESTADO.entrada * 0.9;

    posicionarCamera(camera);
    camera.updateMatrixWorld();
    atualizarPaineis();                     // primeiro o painel (as folhas pousam nele)
    atualizarFolhas(folhas, camera, t);
    moverRotulos();
    renderer.render(cena, camera);
  }
}

addEventListener('mousemove', (e) => {
  ESTADO.mouseX = (e.clientX / innerWidth - 0.5) * 2;
  ESTADO.mouseY = -(e.clientY / innerHeight - 0.5) * 2;
});

criarPaineis();
iniciar3D();
window.__ABRIU = true;     // avisa a "trava de segurança" do index.html que o código rodou
window.__ESTADO = ESTADO;   // usado só nos testes

if (window.gsap && window.ScrollTrigger) {
  const lenis = iniciarRolagem();
  window.__lenis = lenis;   // usado só nos testes
  if (lenis) lenis.stop();
  iniciarPreloader(document.fonts ? document.fonts.ready : Promise.resolve(), () => {
    document.body.classList.remove('carregando');
    if (lenis) lenis.start();
    ScrollTrigger.refresh();
    animarEntrada();
  });
  iniciarCursor(ESTADO.reduzMovimento);
  // fim: "ver crescer de novo" volta ao topo devagar, e a árvore "descresce" até virar semente
  iniciarBotaoMagnetico(document.getElementById('btn-denovo'), () => {
    if (lenis) lenis.scrollTo(0, { duration: 5, easing: (x) => 1 - Math.pow(1 - x, 3) });
    else scrollTo({ top: 0, behavior: 'smooth' });
  });
} else {
  // Sem as bibliotecas de animação (sem internet): mostra a árvore pronta.
  Object.assign(ESTADO, { entrada: 1, semente: 0, crescer: 1, progCamera: 8, visaoGeral: 1 });
  ESTADO.galhos.forEach((g) => { g.crescer = 1; });
  document.getElementById('preloader')?.remove();
  document.body.classList.remove('carregando');
  document.body.classList.add('sem-animacao');
}
