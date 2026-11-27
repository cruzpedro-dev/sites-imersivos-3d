import { ESTADO } from './estado.js';

/* =====================================================================
   PAINEL em função de ESTADO.painel (0 → 1):
     0,00–0,35 aparece · 0,30–0,90 número conta · 0,55–1,00 barras crescem
   Para gráficos que "nascem" do 3D, veja a receita "Folhas que viram gráfico".
   ===================================================================== */
const VALORES = [['jan', 32], ['fev', 48], ['mar', 41], ['abr', 66], ['mai', 80]];   // DADOS DE EXEMPLO
const TOTAL = 1284;                                                                  // DADO DE EXEMPLO
const NS = 'http://www.w3.org/2000/svg';
const limitarP = (v) => Math.min(1, Math.max(0, v));
const suaveP = (v) => v * v * (3 - 2 * v);
let elPainel, elNum, barras = [];

export function criarPainel() {
  elPainel = document.getElementById('painel');
  elNum = document.getElementById('p-num');
  const svg = document.getElementById('p-grafico');
  const max = Math.max(...VALORES.map((v) => v[1])), passo = 300 / VALORES.length, base = 100;
  barras = VALORES.map(([rotulo, valor], i) => {
    const cx = passo * (i + 0.5), h = (valor / max) * 86;
    const r = document.createElementNS(NS, 'rect');
    Object.entries({ x: cx - 18, y: base, width: 36, height: 0, rx: 5, fill: i === VALORES.length - 1 ? '#ff7a45' : '#4b2bb8' })
      .forEach(([k, v]) => r.setAttribute(k, v));
    const t = document.createElementNS(NS, 'text');
    Object.entries({ x: cx, y: 116, 'text-anchor': 'middle' }).forEach(([k, v]) => t.setAttribute(k, v));
    t.textContent = rotulo;
    svg.append(r, t);
    return { r, h, base };
  });
}

export function atualizarPainel() {
  const v = ESTADO.painel;
  if (v <= 0.001) { elPainel.style.visibility = 'hidden'; return; }
  const entrada = suaveP(limitarP(v / 0.35));
  elPainel.style.visibility = 'visible';
  elPainel.style.opacity = entrada.toFixed(3);
  elPainel.style.setProperty('--sobe', `${((1 - entrada) * 28).toFixed(1)}px`);
  elNum.textContent = Math.round(TOTAL * suaveP(limitarP((v - 0.3) / 0.6))).toLocaleString('pt-BR');
  barras.forEach((b, i) => {
    const p = suaveP(limitarP((v - 0.55 - i * 0.05) / 0.3));
    b.r.setAttribute('height', (b.h * p).toFixed(1));
    b.r.setAttribute('y', (b.base - b.h * p).toFixed(1));
  });
}
