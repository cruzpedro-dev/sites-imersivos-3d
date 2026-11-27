import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/* =====================================================================
   O IPÊ, gerado por código.
   Camada 1: raízes + tronco. (Camada 2 acrescenta os galhos aqui.)

   Cada vértice guarda:
     aDist  → "quando" aquele ponto nasce (0 a 1). A rolagem move uCrescer
              de 0 a 1 e só aparece o que já nasceu.
     aEixo  → o centro do tubo naquele ponto. Perto da frente de crescimento
              o anel afina até o eixo, formando a ponta que cresce.
     aGalho → a qual galho pertence (0 = tronco/raízes, 1–5 = galhos).
     aCasca → coordenada da casca (volta, comprimento), para os sulcos.
   ===================================================================== */

// Gerador aleatório com semente fixa: a árvore sai sempre igual.
export function aleatorioFixo(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const v3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Monta um tubo (tronco, raiz ou galho) ao longo de uma curva, com raio variável.
function montarTubo(curva, raioEm, o) {
  const segs = o.segs ?? 80, lados = o.lados ?? 18;
  const rugas = o.rugas ?? 0.05, fase = o.fase ?? 0, comp = o.comprimento ?? 1;
  const quadros = curva.computeFrenetFrames(segs, false);
  const pos = [], nor = [], casca = [], dist = [], galho = [], eixo = [], idx = [];
  const p = new THREE.Vector3(), n = new THREE.Vector3();

  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    curva.getPointAt(t, p);
    const N = quadros.normals[i], B = quadros.binormals[i];
    const r = raioEm(t);
    const d = o.distIni + (o.distFim - o.distIni) * t;
    for (let j = 0; j <= lados; j++) {
      const a = (j / lados) * Math.PI * 2;
      const c = Math.cos(a), s = Math.sin(a);
      n.set(c * N.x + s * B.x, c * N.y + s * B.y, c * N.z + s * B.z);
      // relevo da casca: sulcos que torcem um pouco ao longo do tronco
      const relevo = 1 + rugas * (Math.sin(a * 7 + t * 11 + fase) * 0.6 + Math.sin(a * 13 - t * 27 + fase) * 0.4);
      pos.push(p.x + n.x * r * relevo, p.y + n.y * r * relevo, p.z + n.z * r * relevo);
      nor.push(n.x, n.y, n.z);
      casca.push(j / lados, t * comp);
      dist.push(d);
      galho.push(o.galho ?? 0);
      eixo.push(p.x, p.y, p.z);
    }
  }
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < lados; j++) {
      const a = i * (lados + 1) + j, b = a + lados + 1;
      idx.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('aCasca', new THREE.Float32BufferAttribute(casca, 2));
  g.setAttribute('aDist', new THREE.Float32BufferAttribute(dist, 1));
  g.setAttribute('aGalho', new THREE.Float32BufferAttribute(galho, 1));
  g.setAttribute('aEixo', new THREE.Float32BufferAttribute(eixo, 3));
  g.setIndex(idx);
  return g;
}

// Material da madeira: o MeshStandardMaterial normal (luz de verdade)
// + crescimento, sulcos da casca e brilho na ponta que cresce.
function criarMaterialMadeira(uniformes) {
  const mat = new THREE.MeshStandardMaterial({ color: '#9a6b47', roughness: 0.82, metalness: 0, side: THREE.DoubleSide });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniformes);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float aDist; attribute vec3 aEixo; attribute float aGalho; attribute vec2 aCasca;
        uniform float uCrescer[6];   // 0 = tronco e raízes, 1–5 = galhos principais
        varying float vDist; varying float vY; varying vec2 vCasca; varying float vGalho;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        // Ponta que cresce: perto da frente o anel afina até o eixo.
        // O que ainda não nasceu fica "dobrado" no eixo (invisível).
        // (x 1.12: com o crescimento em 1, até a última ponta fica com a grossura certa)
        float jaNasceu = uCrescer[int(aGalho + 0.5)] * 1.12 - aDist;
        transformed = mix(aEixo, transformed, smoothstep(0.0, 0.09, jaNasceu));
        vDist = aDist; vCasca = aCasca; vGalho = aGalho;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vY = (modelMatrix * vec4(transformed, 1.0)).y;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform float uCrescer[6]; uniform float uLuz[6]; uniform float uTempo; uniform vec3 uCorBrilho;
        varying float vDist; varying float vY; varying vec2 vCasca; varying float vGalho;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        int galhoN = int(vGalho + 0.5);
        float crescBruto = uCrescer[galhoN];
        float cresc = crescBruto * 1.12;
        if (vDist > cresc + 0.0005 || vY < -0.01) discard;   // não nasceu ou está debaixo da terra
        // sulcos verticais da casca, levemente ondulados
        float sulco = sin(vCasca.x * 6.2832 * 9.0 + sin(vCasca.y * 5.0) * 1.2);
        diffuseColor.rgb *= 0.72 + 0.28 * smoothstep(-0.3, 0.8, sulco);
        // a base escurece um pouco (terra)
        diffuseColor.rgb *= mix(0.72, 1.0, smoothstep(0.0, 0.6, vY));`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        // brilho laranja na ponta que está crescendo (some quando termina de crescer)
        float pertoDaPonta = 1.0 - smoothstep(0.0, 0.06, cresc - vDist);
        totalEmissiveRadiance += uCorBrilho * pertoDaPonta * 1.8 * (1.0 - step(0.999, crescBruto));
        // galho aceso: pulsos de luz correndo da base para as pontas ("os dados circulando")
        float onda = 0.5 + 0.5 * sin(vDist * 26.0 - uTempo * 3.2);
        totalEmissiveRadiance += uCorBrilho * uLuz[galhoN] * (0.06 + 0.5 * pow(onda, 6.0));`);
  };
  return mat;
}

// ---------- Camada 1: raízes + tronco ----------
export function criarArvore() {
  const rnd = aleatorioFixo(2026);   // semente fixa: a árvore sai sempre igual
  const partes = [];

  // Tronco: grosso e curto, base alargada, leve inclinação.
  // Termina arredondado na altura onde os galhos vão nascer (camada 2).
  const curvaTronco = new THREE.CatmullRomCurve3([
    v3(0, -0.3, 0), v3(0.03, 0.9, 0.02), v3(-0.06, 1.9, 0.05),
    v3(0.04, 2.9, -0.03), v3(0.0, 3.6, 0.04)
  ]);
  partes.push(montarTubo(curvaTronco, (t) => {
    const raio = 0.5 * (1 - 0.32 * t) + 0.42 * Math.exp(-t * 7);    // base alargada, tronco firme
    const fecha = Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, (t - 0.94) / 0.06), 2))); // topo arredondado
    return raio * fecha + 0.002;
  }, { segs: 140, lados: 32, distIni: 0.06, distFim: 1, galho: 0, rugas: 0.06, fase: 0, comprimento: 3.9 }));

  // Raízes: saem da base e entram na terra (o que fica abaixo do chão é cortado).
  const qtdRaizes = 7;
  for (let k = 0; k < qtdRaizes; k++) {
    const ang = (k / qtdRaizes) * Math.PI * 2 + (rnd() - 0.5) * 0.5;
    const L = 1.3 + rnd() * 0.9;
    const dx = Math.cos(ang), dz = Math.sin(ang);
    const desvio = (rnd() - 0.5) * 0.4;
    const curva = new THREE.CatmullRomCurve3([
      v3(dx * 0.15, 0.4, dz * 0.15),
      v3(dx * 0.55, 0.12, dz * 0.55),
      v3(dx * L * 0.6 + dz * desvio, 0.03, dz * L * 0.6 - dx * desvio),
      v3(dx * L, -0.2, dz * L)
    ]);
    partes.push(montarTubo(curva, (t) => 0.24 * Math.pow(1 - t, 1.3) + 0.004,
      { segs: 40, lados: 12, distIni: 0.0, distFim: 0.28, galho: 0, rugas: 0.08, fase: k, comprimento: L }));
  }

  // ---------- Camada 2: os cinco galhos principais ----------
  // Ângulos crescentes: a câmera dá a volta na árvore, galho a galho.
  // O 5º sai do alto e sobe mais: é o "líder" da copa.
  const DEF_GALHOS = [
    { ang: 0.35, altura: 2.35, comp: 3.2, subida: 0.85 },   // 1 · Mudas
    { ang: 1.62, altura: 2.75, comp: 3.0, subida: 1.05 },   // 2 · Áreas
    { ang: 2.88, altura: 3.05, comp: 3.1, subida: 0.95 },   // 3 · Saúde
    { ang: 4.15, altura: 3.3, comp: 2.9, subida: 1.2 },     // 4 · Avaliações
    { ang: 5.4, altura: 3.5, comp: 2.5, subida: 1.9 }       // 5 · Voluntários
  ];
  const sobe = v3(0, 1, 0);
  const galhos = DEF_GALHOS.map((d, i) => {
    const base = curvaTronco.getPointAt(THREE.MathUtils.clamp((d.altura + 0.3) / 3.95, 0, 0.97));
    const dir = v3(Math.cos(d.ang), 0, Math.sin(d.ang));
    const tremido = () => v3(rnd() - 0.5, (rnd() - 0.5) * 0.6, rnd() - 0.5).multiplyScalar(0.35);
    const curva = new THREE.CatmullRomCurve3([
      base.clone(),
      base.clone().addScaledVector(dir, d.comp * 0.18).addScaledVector(sobe, d.subida * 0.3),
      base.clone().addScaledVector(dir, d.comp * 0.45).addScaledVector(sobe, d.subida * 0.6).add(tremido()),
      base.clone().addScaledVector(dir, d.comp * 0.75).addScaledVector(sobe, d.subida * 0.85).add(tremido()),
      base.clone().addScaledVector(dir, d.comp).addScaledVector(sobe, d.subida).add(tremido())
    ]);
    const raio = (t) => 0.27 * Math.pow(1 - t, 0.85) + 0.014;
    partes.push(montarTubo(curva, raio,
      { segs: 70, lados: 16, distIni: 0, distFim: 0.55, galho: i + 1, rugas: 0.07, fase: i * 3, comprimento: d.comp }));
    const pontas = [];   // pontas dos ramos mais finos: é de lá que as folhas saem
    ramificar(curva, raio, 0, 0, 0.55, i + 1, d.comp, rnd, partes, pontas);
    return {
      numero: i + 1,
      curva,
      dir,
      pontas,
      meio: curva.getPointAt(0.55),   // a câmera olha para cá
      ponta: curva.getPointAt(0.9)    // o rótulo com o nome fica aqui
    };
  });

  const geometria = mergeGeometries(partes);
  partes.forEach((p) => p.dispose());
  const uniformes = {
    uCrescer: { value: [0, 0, 0, 0, 0, 0] },   // 0 = tronco e raízes, 1–5 = galhos
    uLuz: { value: [0, 0, 0, 0, 0, 0] },
    uTempo: { value: 0 },
    uCorBrilho: { value: new THREE.Color('#E0A40B') }
  };
  const malha = new THREE.Mesh(geometria, criarMaterialMadeira(uniformes));
  malha.frustumCulled = false;   // a geometria "dobrada" engana o recorte automático
  return { malha, uniformes, galhos };
}

// Sub-galhos: cada galho solta filhos, que soltam netos… (3 níveis: 4 → 3 → 2 por galho).
// Os filhos nascem DEPOIS do ponto de onde saem (aDist continua a do pai).
const FILHOS_POR_NIVEL = [4, 3, 2];
const DETALHE_POR_NIVEL = [[36, 10], [20, 7], [12, 5]];
function ramificar(curvaPai, raioPai, nivel, distIniPai, spanPai, galho, compPai, rnd, partes, pontas) {
  if (nivel >= FILHOS_POR_NIVEL.length) return;
  const qtd = FILHOS_POR_NIVEL[nivel];
  const [segs, lados] = DETALHE_POR_NIVEL[nivel];
  for (let c = 0; c < qtd; c++) {
    const t0 = 0.3 + ((c + 0.2 + rnd() * 0.6) / qtd) * 0.62;   // espalhados ao longo do pai
    const S = curvaPai.getPointAt(t0);
    const T = curvaPai.getTangentAt(t0);
    // direção: gira em volta do pai (ângulo de ouro) e abre 30°–57° para fora
    const ref = Math.abs(T.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const P1 = new THREE.Vector3().crossVectors(T, ref).normalize();
    const P2 = new THREE.Vector3().crossVectors(T, P1).normalize();
    const giro = c * 2.4 + rnd() * 0.8;
    const P = P1.multiplyScalar(Math.cos(giro)).addScaledVector(P2, Math.sin(giro));
    const abre = 0.55 + rnd() * 0.45;
    const dir = T.clone().multiplyScalar(Math.cos(abre)).addScaledVector(P, Math.sin(abre));
    dir.y = Math.max(dir.y + 0.18, -0.25);   // copa larga: espalha para os lados, sobe de leve
    dir.normalize();
    const L = compPai * (0.42 + rnd() * 0.2) * (1 - t0 * 0.35);
    const torto = () => v3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(L * 0.22);
    const curva = new THREE.CatmullRomCurve3([
      S.clone(),
      S.clone().addScaledVector(dir, L * 0.35).add(torto()),
      S.clone().addScaledVector(dir, L * 0.7).add(torto()).add(v3(0, L * 0.06, 0)),
      S.clone().addScaledVector(dir, L).add(torto())
    ]);
    const r0 = raioPai(t0) * 0.74;
    const raio = (t) => r0 * Math.pow(1 - t, 0.9) + 0.006;
    const dIni = distIniPai + spanPai * t0;
    const dFim = Math.min(1, dIni + spanPai * 0.55);
    partes.push(montarTubo(curva, raio,
      { segs, lados, distIni: dIni, distFim: dFim, galho, rugas: 0.05, fase: c + nivel * 5, comprimento: L }));
    if (nivel === FILHOS_POR_NIVEL.length - 1) pontas.push(curva.getPointAt(1));
    ramificar(curva, raio, nivel + 1, dIni, dFim - dIni, galho, L, rnd, partes, pontas);
  }
}

// ---------- A semente que brilha (semente de ipê: miolo escuro com uma asa fina) ----------
export function criarSemente() {
  const grupo = new THREE.Group();
  const corpo = new THREE.Mesh(
    new THREE.SphereGeometry(1, 40, 28),
    new THREE.MeshStandardMaterial({ color: '#8a5a2b', roughness: 0.4, metalness: 0.05, emissive: '#E0A40B', emissiveIntensity: 0.45 })
  );
  corpo.scale.set(0.16, 0.09, 0.06);
  corpo.position.y = 0.22;

  // A asa: um disco largo, fino e meio transparente em volta do miolo (é o que faz a semente voar).
  const asa = new THREE.Mesh(
    new THREE.CircleGeometry(1, 48),
    new THREE.MeshStandardMaterial({ color: '#f3dca0', roughness: 0.7, transparent: true, opacity: 0.85, side: THREE.DoubleSide,
                                     emissive: '#E0A40B', emissiveIntensity: 0.25 })
  );
  asa.scale.set(0.42, 0.17, 1);
  asa.position.y = 0.22;

  const luz = new THREE.PointLight('#E0A40B', 2, 3.5, 2);
  luz.position.set(0, 0.35, 0.35);
  grupo.add(asa, corpo, luz);
  return { grupo, corpo, luz };
}

// ---------- Sombra suave no chão (ancora a árvore) ----------
export function criarSombra() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(90,70,40,0.32)');
  grad.addColorStop(0.5, 'rgba(110,120,60,0.14)');
  grad.addColorStop(1, 'rgba(110,120,60,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const malha = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 7),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })
  );
  malha.rotation.x = -Math.PI / 2;
  malha.position.y = 0.002;
  return malha;
}
