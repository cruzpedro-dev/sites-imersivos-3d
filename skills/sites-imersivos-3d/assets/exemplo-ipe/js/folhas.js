import * as THREE from 'three';
import { ESTADO } from './estado.js';
import { aleatorioFixo } from './arvore.js';
import { ancorasNaTela } from './paineis.js';

/* =====================================================================
   FOLHAS QUE VIRAM DADOS (Camada 3, ideia da "vista explodida")
   Cada galho tem 28 folhas verdes nas pontas dos ramos. Quando o painel
   abre (ESTADO.galhos[k].painel), elas se soltam, voam em espiral,
   ganham as cores da marca e pousam nos pontos do gráfico; ali encolhem
   enquanto as barras/linha/rosca crescem. Rolar para trás devolve tudo.
   ===================================================================== */
const FOLHAS_POR_GALHO = 28;
const DIST_DA_CAMERA = 4;   // as folhas pousam num "plano" a esta distância da câmera

const VERDES = ['#f2c12e', '#f5d04a', '#e8b41c', '#f7da6a', '#eec03a'];   // flores amarelas do ipê
const CORES_MARCA = ['#1F5135', '#E0A40B', '#C8553D'];

// Pétala/folha: comprida, com lóbulos arredondados dos dois lados.
function geometriaFolha() {
  const forma = new THREE.Shape();
  const N = 40, lado = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const envelope = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.75);
    const lobos = 0.62 + 0.38 * Math.abs(Math.sin(t * Math.PI * 4.5));
    lado.push([0.36 * envelope * lobos, t]);
  }
  forma.moveTo(0, 0);
  lado.forEach(([x, y]) => forma.lineTo(x, y));
  for (let i = lado.length - 1; i >= 0; i--) forma.lineTo(-lado[i][0], lado[i][1]);
  forma.lineTo(0, 0);
  const g = new THREE.ShapeGeometry(forma, 2);
  g.translate(0, 0.04, 0);
  return g;
}

export function criarFolhas(galhos) {
  const rnd = aleatorioFixo(2026);
  const total = galhos.length * FOLHAS_POR_GALHO;
  const malha = new THREE.InstancedMesh(
    geometriaFolha(),
    new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.55, metalness: 0, side: THREE.DoubleSide, emissive: '#3a2a05', emissiveIntensity: 0.25 }),
    total
  );
  malha.frustumCulled = false;
  const folhas = [];
  galhos.forEach((g, k) => {
    for (let i = 0; i < FOLHAS_POR_GALHO; i++) {
      const ponta = g.pontas[(i * 7) % g.pontas.length];
      folhas.push({
        galho: k, indice: i,
        origem: ponta.clone().add(new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.25)),
        giro: new THREE.Euler(rnd() * 6.28, rnd() * 6.28, rnd() * 6.28),
        fase: rnd() * 6.28,
        tam: 0.13 + rnd() * 0.08,
        atraso: (i / FOLHAS_POR_GALHO) * 0.22,
        espalha: new THREE.Vector2(rnd() - 0.5, rnd() - 0.5),
        verde: new THREE.Color(VERDES[Math.floor(rnd() * VERDES.length)]),
        marca: new THREE.Color(CORES_MARCA[i % 3])
      });
    }
  });
  return { malha, folhas, ancoras: [] };
}

/* =====================================================================
   FOLHAGEM DA COPA (Camada 4)
   ~11 folhas verdes em volta de cada ponta de ramo. Tudo calculado UMA vez;
   o crescimento (junto com o galho) e o vento acontecem no shader, usando
   os mesmos uniforms da árvore (uCrescer, uTempo). Custo por quadro: quase zero.
   ===================================================================== */
const FOLHAS_POR_PONTA = 11;
export function criarFolhagem(galhos, uniformesArvore) {
  const rnd = aleatorioFixo(1977);
  const qtd = galhos.reduce((s, g) => s + g.pontas.length * FOLHAS_POR_PONTA, 0);
  const geo = geometriaFolha();
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0, side: THREE.DoubleSide, emissive: '#3a2a05', emissiveIntensity: 0.18 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uCrescer = uniformesArvore.uCrescer;
    sh.uniforms.uTempo = uniformesArvore.uTempo;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        attribute float aGalho; attribute float aFase;
        uniform float uCrescer[6]; uniform float uTempo;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        // nasce quando o galho termina de crescer (cada folha num momento um pouco diferente)
        float inicio = 0.72 + aFase * 0.18;
        float nasce = smoothstep(inicio, min(inicio + 0.12, 1.0), uCrescer[int(aGalho + 0.5)]);
        // vento: balança mais na ponta da folha do que no cabinho
        float vento = sin(uTempo * 1.6 + aFase * 6.2832) * 0.16 * transformed.y;
        transformed.x += vento; transformed.z += vento * 0.5;
        transformed *= nasce;`);
  };
  const malha = new THREE.InstancedMesh(geo, mat, qtd);
  malha.frustumCulled = false;
  const aGalho = new Float32Array(qtd), aFase = new Float32Array(qtd);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const s = new THREE.Vector3(), p = new THREE.Vector3(), cor = new THREE.Color();
  let i = 0;
  galhos.forEach((g, k) => {
    g.pontas.forEach((ponta) => {
      for (let j = 0; j < FOLHAS_POR_PONTA; j++) {
        p.set(rnd() - 0.5, (rnd() - 0.3) * 0.8, rnd() - 0.5).multiplyScalar(0.6).add(ponta);
        e.set(rnd() * 6.28, rnd() * 6.28, rnd() * 6.28);
        q.setFromEuler(e);
        s.setScalar(0.13 + rnd() * 0.11);
        m.compose(p, q, s);
        malha.setMatrixAt(i, m);
        cor.set(VERDES[Math.floor(rnd() * VERDES.length)]).offsetHSL((rnd() - 0.5) * 0.05, 0, (rnd() - 0.5) * 0.1);
        malha.setColorAt(i, cor);
        aGalho[i] = k + 1;
        aFase[i] = rnd();
        i++;
      }
    });
  });
  geo.setAttribute('aGalho', new THREE.InstancedBufferAttribute(aGalho, 1));
  geo.setAttribute('aFase', new THREE.InstancedBufferAttribute(aFase, 1));
  return malha;
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
const _p = new THREE.Vector3(), _pouso = new THREE.Vector3(), _dir = new THREE.Vector3();
const _dirDireita = new THREE.Vector3(), _dirCima = new THREE.Vector3(), _cor = new THREE.Color();
const limitarF = (v) => Math.min(1, Math.max(0, v));
const suaveF = (v) => v * v * (3 - 2 * v);
const vaiVolta = (v) => (v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2);

// Chamado a cada quadro (depois de posicionar a câmera e atualizar os painéis).
export function atualizarFolhas(f, camera, t) {
  _dirDireita.setFromMatrixColumn(camera.matrixWorld, 0);
  _dirCima.setFromMatrixColumn(camera.matrixWorld, 1);
  let galhoAtual = -1, qtd = 0;

  f.folhas.forEach((fo, idx) => {
    const G = ESTADO.galhos[fo.galho];
    const v = G.painel;
    const nasce = suaveF(limitarF((G.crescer - 0.82) / 0.18));
    let escala = fo.tam * nasce;
    _p.copy(fo.origem);
    _e.set(fo.giro.x + Math.sin(t * 1.3 + fo.fase) * 0.25, fo.giro.y, fo.giro.z + Math.sin(t * 0.9 + fo.fase) * 0.2);
    _cor.copy(fo.verde);

    if (v > 0.001) {
      if (galhoAtual !== fo.galho) { galhoAtual = fo.galho; qtd = ancorasNaTela(fo.galho, f.ancoras); }
      if (qtd) {
        const a = f.ancoras[fo.indice % qtd];
        // ponto da tela → ponto no mundo, a DIST_DA_CAMERA da câmera
        _pouso.set((a.x / innerWidth) * 2 - 1, -(a.y / innerHeight) * 2 + 1, 0.5).unproject(camera);
        _dir.copy(_pouso).sub(camera.position).normalize();
        _pouso.copy(camera.position).addScaledVector(_dir, DIST_DA_CAMERA)
          .addScaledVector(_dirDireita, fo.espalha.x * 0.07).addScaledVector(_dirCima, fo.espalha.y * 0.07);
        const voo = vaiVolta(limitarF((v - 0.28 - fo.atraso) / 0.4));
        _p.lerp(_pouso, voo);
        // espiral: um arco para o lado/cima que some na chegada
        const arco = Math.sin(Math.PI * voo) * 0.9;
        _p.addScaledVector(_dirCima, Math.cos(fo.fase) * arco).addScaledVector(_dirDireita, Math.sin(fo.fase) * arco * 0.6);
        _e.set(_e.x + voo * 6.3, _e.y + voo * 3.1, _e.z);
        _cor.lerp(fo.marca, voo);
        // durante o voo a folha cresce um pouco; ao pousar, encolhe e o gráfico assume
        const pousou = suaveF(limitarF((v - 0.7 - fo.atraso * 0.4) / 0.18));
        escala = Math.max(escala, fo.tam) * (1 + Math.sin(Math.PI * voo) * 0.5) * (1 - pousou);
      }
    }
    _q.setFromEuler(_e);
    _s.setScalar(Math.max(escala, 0.0001));
    _m.compose(_p, _q, _s);
    f.malha.setMatrixAt(idx, _m);
    f.malha.setColorAt(idx, _cor);
  });
  f.malha.instanceMatrix.needsUpdate = true;
  if (f.malha.instanceColor) f.malha.instanceColor.needsUpdate = true;
}
