import * as THREE from 'three';

/* =====================================================================
   EFEITOS: partículas, preloader, cursor e botão magnético.
   ===================================================================== */

// Partículas subindo devagar (em fundo claro: NormalBlending; a aditiva some no claro)
export function criarParticulas(qtd = 220) {
  const pos = new Float32Array(qtd * 3), vel = new Float32Array(qtd), fase = new Float32Array(qtd);
  for (let i = 0; i < qtd; i++) {
    const a = Math.random() * 6.283, r = 1.8 + Math.random() * 3.5;
    pos.set([Math.cos(a) * r, Math.random() * 6 - 3, Math.sin(a) * r], i * 3);
    vel[i] = 0.1 + Math.random() * 0.25; fase[i] = Math.random() * 6.283;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aVel', new THREE.BufferAttribute(vel, 1));
  g.setAttribute('aFase', new THREE.BufferAttribute(fase, 1));
  const uniformes = { uTempo: { value: 0 }, uOpacidade: { value: 0 }, uPixel: { value: 1 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: uniformes, transparent: true, depthWrite: false, blending: THREE.NormalBlending,
    vertexShader: `attribute float aVel; attribute float aFase; uniform float uTempo; uniform float uPixel; varying float vA; varying float vF;
      void main(){ vec3 p = position; p.y = mod(position.y + 3.0 + uTempo * aVel, 6.0) - 3.0;
        p.x += sin(uTempo * .5 + aFase) * .2;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = uPixel * 30.0 / -mv.z; vA = 1.0 - smoothstep(1.8, 3.0, abs(p.y)); vF = aFase; }`,
    fragmentShader: `uniform float uOpacidade; varying float vA; varying float vF;
      void main(){ float a = smoothstep(.5, 0., length(gl_PointCoord - .5));
        vec3 c = mix(vec3(1., .62, .3), vec3(.48, .36, .94), step(3.6, vF));
        gl_FragColor = vec4(c, a * vA * uOpacidade); }`
  });
  const pontos = new THREE.Points(g, mat);
  pontos.frustumCulled = false;
  return { pontos, uniformes };
}

// Preloader: conta até ~86% enquanto carrega, completa e a cortina sobe
export function iniciarPreloader(pronto, aoAbrir) {
  const el = document.getElementById('preloader');
  if (!el) { aoAbrir(); return; }
  const num = el.querySelector('.pl-num'), cont = { v: 0 };
  const mostrar = () => { num.textContent = Math.round(cont.v); };
  gsap.to(cont, { v: 86, duration: 1.4, ease: 'power2.out', onUpdate: mostrar });
  const minimo = new Promise((r) => setTimeout(r, 1400));
  const limite = new Promise((r) => setTimeout(r, 4000));
  Promise.all([Promise.race([pronto, limite]), minimo]).then(() => {
    gsap.timeline()
      .to(cont, { v: 100, duration: 0.45, onUpdate: mostrar, overwrite: true })
      .to(el, { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, '+=0.1')
      .add(aoAbrir, '-=0.6')
      .add(() => el.remove());
  });
}

// Cursor próprio: só com mouse e sem "reduzir movimento"
export function iniciarCursor(reduzMovimento) {
  if (reduzMovimento || !matchMedia('(pointer: fine)').matches) return;
  const c = document.createElement('div');
  c.className = 'cursor'; c.innerHTML = '<i></i>';
  document.body.appendChild(c); document.body.classList.add('com-cursor');
  let x = -100, y = -100, cx = x, cy = y;
  addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; });
  document.addEventListener('mouseover', (e) => c.classList.toggle('sobre-link', !!e.target.closest('a, button')));
  gsap.ticker.add(() => { cx += (x - cx) * 0.2; cy += (y - cy) * 0.2; c.style.transform = `translate(${cx}px, ${cy}px)`; });
}

// Botão magnético: puxado pelo mouse, volta com elástico
export function iniciarBotaoMagnetico(botao, aoClicar) {
  if (!botao) return;
  botao.addEventListener('click', aoClicar);
  if (!matchMedia('(pointer: fine)').matches) return;
  botao.addEventListener('mousemove', (e) => {
    const r = botao.getBoundingClientRect();
    gsap.to(botao, { x: (e.clientX - r.left - r.width / 2) * 0.35, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
  });
  botao.addEventListener('mouseleave', () => gsap.to(botao, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }));
}
