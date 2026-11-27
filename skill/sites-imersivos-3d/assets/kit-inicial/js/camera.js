import * as THREE from 'three';
import { ESTADO } from './estado.js';

/* =====================================================================
   CÂMERA POR PONTOS: cada momento da história tem um ponto (posição + alvo).
   ESTADO.progCamera anda de 0 a (n-1) e a câmera desliza numa curva suave.
   Duas listas: computador e celular (no celular o conteúdo fica embaixo,
   então o alvo desce e a câmera se afasta).
   ===================================================================== */
const PONTOS_PC = [
  { pos: [0, 0.2, 6.8], alvo: [0, 0, 0] },        // 0 abertura: de frente
  { pos: [4.2, 1.6, 3.4], alvo: [0, 0, 0] },      // 1 transformação: de lado e de cima
  { pos: [0.4, 0.3, 6.0], alvo: [1.7, 0, 0] },    // 2 conteúdo: alvo à DIREITA → objeto à esquerda, painel à direita
  { pos: [-2.5, 1.2, 7.5], alvo: [0, 0.3, 0] }    // 3 final
];
const PONTOS_CEL = [
  { pos: [0, 0.2, 8.5], alvo: [0, 0, 0] },
  { pos: [6.5, 2.4, 5.4], alvo: [0, 0, 0] },
  { pos: [0, 0.2, 11], alvo: [0, -1.9, 0] },      // alvo para BAIXO → objeto em cima, painel embaixo
  { pos: [-3.5, 1.6, 10.5], alvo: [0, 0.3, 0] }
];

const curvas = (pts) => ({
  qtd: pts.length,
  pos: new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p.pos)), false, 'centripetal'),
  alvo: new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p.alvo)), false, 'centripetal')
});
const CURVAS_PC = curvas(PONTOS_PC), CURVAS_CEL = curvas(PONTOS_CEL);
const _posCam = new THREE.Vector3(), _alvoCam = new THREE.Vector3();
let mxCam = 0, myCam = 0;

export function criarCamera() {
  return new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.05, 100);
}

export function posicionarCamera(cam) {
  const c = ESTADO.celular ? CURVAS_CEL : CURVAS_PC;
  const t = THREE.MathUtils.clamp(ESTADO.progCamera / (c.qtd - 1), 0, 1);
  c.pos.getPoint(t, _posCam);
  c.alvo.getPoint(t, _alvoCam);
  mxCam += (ESTADO.mouseX - mxCam) * 0.04;   // parallax suave do mouse
  myCam += (ESTADO.mouseY - myCam) * 0.04;
  const d = _posCam.distanceTo(_alvoCam);
  _posCam.x += mxCam * d * 0.06;
  _posCam.y += myCam * d * 0.035;
  cam.position.copy(_posCam);
  cam.lookAt(_alvoCam);
}
