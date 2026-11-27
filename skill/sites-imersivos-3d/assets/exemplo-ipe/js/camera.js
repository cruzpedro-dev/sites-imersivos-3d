import * as THREE from 'three';
import { ESTADO } from './estado.js';

/* =====================================================================
   Câmera: uma lista de "pontos de câmera" (onde está e para onde olha).
   A rolagem move ESTADO.progCamera e a câmera desliza numa curva suave
   que passa por todos os pontos, sem pular.
     0 semente · 1 início do tronco · 2 tronco inteiro
     3–7 um ponto por galho (calculado a partir da árvore)
     8 visão geral da copa
   Há DUAS listas: computador e celular (no celular o painel fica embaixo,
   então o galho precisa ficar na metade de cima da tela).
   ===================================================================== */
const PONTOS_INICIAIS = [
  { pos: [0, 0.5, 2.4], alvo: [0, 0.24, 0] },    // 0 · a semente, bem de perto
  { pos: [2.4, 1.4, 6.6], alvo: [0, 1.2, 0] },   // 1 · o tronco começa a subir
  { pos: [0.8, 2.3, 10.5], alvo: [0, 2.1, 0] }   // 2 · o tronco inteiro
];
const PONTO_VISAO_GERAL = { pos: [1.0, 3.9, 15.5], alvo: [0, 3.1, 0] };

const V = (a) => new THREE.Vector3(...a);
// afasta a câmera do alvo (para telas estreitas)
function afastar(p, fator) {
  const alvo = V(p.alvo);
  return { pos: V(p.pos).sub(alvo).multiplyScalar(fator).add(alvo).toArray(), alvo: p.alvo };
}
function montarCurvas(pontos) {
  return {
    qtd: pontos.length,
    pos: new THREE.CatmullRomCurve3(pontos.map((p) => V(p.pos)), false, 'centripetal'),
    alvo: new THREE.CatmullRomCurve3(pontos.map((p) => V(p.alvo)), false, 'centripetal')
  };
}
let curvasPC = montarCurvas(PONTOS_INICIAIS);
let curvasCel = montarCurvas(PONTOS_INICIAIS.map((p) => afastar(p, 1.75)));

// Um ponto para cada galho: a câmera fica de lado para o galho
// (girada ~55° em relação à direção dele), olhando para o meio do galho.
export function definirPontosDosGalhos(galhos) {
  const pc = [...PONTOS_INICIAIS];
  const cel = PONTOS_INICIAIS.map((p) => afastar(p, 1.75));
  for (const g of galhos) {
    const m = g.meio;
    const ang = Math.atan2(g.dir.z, g.dir.x) + 0.95;
    const raio = Math.hypot(m.x, m.z) + 5.8;
    const pos = new THREE.Vector3(Math.cos(ang) * raio, m.y + 1.0, Math.sin(ang) * raio);
    const alvo = new THREE.Vector3(m.x * 0.85, m.y + 0.2, m.z * 0.85);
    // computador: olhar 1,6 para a DIREITA do galho → galho à esquerda, painel à direita
    const direita = new THREE.Vector3().subVectors(alvo, pos).cross(new THREE.Vector3(0, 1, 0)).setY(0).normalize();
    pc.push({ pos: pos.toArray(), alvo: alvo.clone().addScaledVector(direita, 1.6).toArray() });
    // celular: olhar mais para BAIXO → galho na metade de cima, painel embaixo
    const alvoCel = alvo.clone().add(new THREE.Vector3(0, -1.5, 0));
    cel.push(afastar({ pos: pos.clone().add(new THREE.Vector3(0, -1.5, 0)).toArray(), alvo: alvoCel.toArray() }, 1.75));
  }
  pc.push(PONTO_VISAO_GERAL);
  cel.push(afastar(PONTO_VISAO_GERAL, 1.55));
  curvasPC = montarCurvas(pc);
  curvasCel = montarCurvas(cel);
}

const _pos = new THREE.Vector3(), _alvo = new THREE.Vector3();
let mx = 0, my = 0;

export function criarCamera() {
  return new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.05, 100);
}

export function posicionarCamera(cam) {
  const c = ESTADO.celular ? curvasCel : curvasPC;
  const t = THREE.MathUtils.clamp(ESTADO.progCamera / (c.qtd - 1), 0, 1);
  c.pos.getPoint(t, _pos);
  c.alvo.getPoint(t, _alvo);
  // mouse: leve movimento extra, suavizado
  mx += (ESTADO.mouseX - mx) * 0.04;
  my += (ESTADO.mouseY - my) * 0.04;
  const dist = _pos.distanceTo(_alvo);
  _pos.x += mx * dist * 0.06;
  _pos.y += my * dist * 0.035;
  cam.position.copy(_pos);
  cam.lookAt(_alvo);
}
