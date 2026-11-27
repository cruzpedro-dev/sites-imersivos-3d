import { ESTADO } from './estado.js';
import { DADOS } from './dados-exemplo.js';

/* =====================================================================
   PAINÉIS DE DADOS (Camada 3)
   Um painel por galho: número grande, texto curto e um gráfico em SVG.
   Tudo é função de ESTADO.galhos[k].painel (0 → 1), então rolar para
   trás desfaz a animação sozinho.
     0,00–0,35  o painel aparece
     0,30–0,90  o número conta
     0,28–0,75  as folhas voam até o gráfico (js/folhas.js)
     0,62–1,00  o gráfico cresce no lugar onde as folhas pousaram
   Cada gráfico informa "âncoras": os pontos onde as folhas devem pousar.
   ===================================================================== */
const SVG_NS = 'http://www.w3.org/2000/svg';
const LARG = 360, ALT = 170, BASE = ALT - 26;
const CORES_GRAFICO = ['#1F5135', '#E0A40B', '#C8553D'];
const listaPaineis = [];

const limitar = (v) => Math.min(1, Math.max(0, v));
const suave = (v) => v * v * (3 - 2 * v);

function novoSvg(tag, attrs, pai) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  pai.appendChild(el);
  return el;
}

function formatarNumero(d, v) {
  const casas = d.casas || 0;
  return v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }) + (d.sufixo || '');
}

// ---------- Barras: as folhas pousam ao longo de cada barra ----------
function graficoBarras(svg, itens) {
  const n = itens.length, max = Math.max(...itens.map((i) => i[1]));
  const passo = LARG / n, larg = Math.min(46, passo * 0.62);
  const barras = [], ancoras = [];
  itens.forEach(([rotulo, valor], i) => {
    const cx = passo * (i + 0.5), h = (valor / max) * (BASE - 22);
    const cor = valor === max ? CORES_GRAFICO[2] : CORES_GRAFICO[i % 2];
    const rect = novoSvg('rect', { x: cx - larg / 2, y: BASE, width: larg, height: 0, rx: 5, fill: cor }, svg);
    const txtValor = novoSvg('text', { x: cx, y: BASE - h - 6, 'text-anchor': 'middle', class: 'valor', opacity: 0 }, svg);
    txtValor.textContent = valor.toLocaleString('pt-BR');
    const txtRotulo = novoSvg('text', { x: cx, y: ALT - 8, 'text-anchor': 'middle' }, svg);
    txtRotulo.textContent = rotulo;
    barras.push({ rect, txtValor, h });
    for (let j = 1; j <= 3; j++) ancoras.push({ x: cx, y: BASE - (h * j) / 3 });
  });
  novoSvg('line', { x1: 0, x2: LARG, y1: BASE + 0.5, y2: BASE + 0.5, class: 'eixo' }, svg);
  return {
    ancoras,
    atualizar(g) {
      barras.forEach((b, i) => {
        const p = suave(limitar((g - i * 0.05) / 0.6));
        b.rect.setAttribute('height', (b.h * p).toFixed(1));
        b.rect.setAttribute('y', (BASE - b.h * p).toFixed(1));
        b.txtValor.setAttribute('opacity', limitar((p - 0.8) / 0.2).toFixed(2));
      });
    }
  };
}

// ---------- Rosca: as folhas pousam ao longo do anel ----------
function graficoRosca(svg, itens) {
  const total = itens.reduce((s, i) => s + i[1], 0);
  const cx = 95, cy = ALT / 2 - 4, r = 62, C = 2 * Math.PI * r;
  novoSvg('circle', { cx, cy, r, fill: 'none', class: 'trilho', 'stroke-width': 22 }, svg);
  const fatias = [], ancoras = [];
  let inicio = 0;
  itens.forEach(([rotulo, valor], i) => {
    const f = valor / total;
    const arco = novoSvg('circle', {
      cx, cy, r, fill: 'none', stroke: i === 0 ? CORES_GRAFICO[0] : CORES_GRAFICO[2], 'stroke-width': 22,
      'stroke-dasharray': `0 ${C}`, 'stroke-dashoffset': (-inicio * C).toFixed(1), transform: `rotate(-90 ${cx} ${cy})`
    }, svg);
    fatias.push({ arco, f });
    for (let j = 0; j < 7; j++) {
      const a = -Math.PI / 2 + (inicio + f * (j + 0.5) / 7) * Math.PI * 2;
      ancoras.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
    }
    const ty = 58 + i * 50;
    novoSvg('rect', { x: 196, y: ty - 10, width: 12, height: 12, rx: 3, fill: i === 0 ? CORES_GRAFICO[0] : CORES_GRAFICO[2] }, svg);
    const t1 = novoSvg('text', { x: 216, y: ty, class: 'valor' }, svg);
    t1.textContent = rotulo;
    const t2 = novoSvg('text', { x: 216, y: ty + 17 }, svg);
    t2.textContent = `${valor} áreas · ${Math.round(f * 100)}%`;
    inicio += f;
  });
  return {
    ancoras,
    atualizar(g) {
      const p = suave(limitar(g / 0.85));
      fatias.forEach((s) => s.arco.setAttribute('stroke-dasharray', `${(s.f * C * p).toFixed(1)} ${C}`));
    }
  };
}

// ---------- Linha: as folhas pousam em cada mês ----------
function graficoLinha(svg, itens) {
  const vals = itens.map((i) => i[1]);
  const min = Math.min(...vals) - 3, max = Math.max(...vals) + 2;
  const x = (i) => 16 + (i * (LARG - 32)) / (itens.length - 1);
  const y = (v) => BASE - 8 - ((v - min) / (max - min)) * (BASE - 30);
  const pts = itens.map(([, v], i) => ({ x: x(i), y: y(v) }));
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = novoSvg('path', { d: `${d} L${pts.at(-1).x},${BASE} L${pts[0].x},${BASE} Z`, class: 'area', opacity: 0 }, svg);
  const linha = novoSvg('path', { d, fill: 'none', stroke: CORES_GRAFICO[1], 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
  const comp = linha.getTotalLength ? linha.getTotalLength() || 600 : 600;
  linha.setAttribute('stroke-dasharray', comp);
  linha.setAttribute('stroke-dashoffset', comp);
  const bolinhas = pts.map((p, i) => {
    const c = novoSvg('circle', { cx: p.x, cy: p.y, r: 4, fill: i === pts.length - 1 ? CORES_GRAFICO[2] : CORES_GRAFICO[0], opacity: 0 }, svg);
    const t = novoSvg('text', { x: p.x, y: ALT - 8, 'text-anchor': 'middle' }, svg);
    t.textContent = itens[i][0];
    return c;
  });
  const ultimo = novoSvg('text', { x: pts.at(-1).x, y: pts.at(-1).y - 10, 'text-anchor': 'end', class: 'valor', opacity: 0 }, svg);
  ultimo.textContent = vals.at(-1) + '%';
  return {
    ancoras: pts,
    atualizar(g) {
      const p = suave(limitar(g / 0.9));
      linha.setAttribute('stroke-dashoffset', (comp * (1 - p)).toFixed(1));
      area.setAttribute('opacity', (p * 0.9).toFixed(2));
      bolinhas.forEach((c, i) => c.setAttribute('opacity', limitar((p - i / (pts.length - 1)) * 6 + 0.001).toFixed(2)));
      ultimo.setAttribute('opacity', limitar((p - 0.9) / 0.1).toFixed(2));
    }
  };
}

const DESENHAR = { barras: graficoBarras, rosca: graficoRosca, linha: graficoLinha };

export function criarPaineis() {
  const raiz = document.getElementById('paineis');
  DADOS.forEach((d, k) => {
    const el = document.createElement('section');
    el.className = 'painel';
    el.innerHTML = `
      <span class="kicker">Galho ${String(k + 1).padStart(2, '0')} · ${d.nome}</span>
      <div class="p-numero"><b>0</b><span>${d.unidade}</span></div>
      <p class="p-texto">${d.texto}</p>
      <svg class="p-grafico" viewBox="0 0 ${LARG} ${ALT}"></svg>
      <div class="p-selo">Dados de exemplo · não oficiais</div>`;
    raiz.appendChild(el);
    const svg = el.querySelector('svg');
    novoSvg('defs', {}, svg).innerHTML =
      '<linearGradient id="grad-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0A40B" stop-opacity=".28"/><stop offset="1" stop-color="#E0A40B" stop-opacity="0"/></linearGradient>';
    const grafico = DESENHAR[d.grafico.tipo](svg, d.grafico.itens);
    listaPaineis.push({ el, svg, d, grafico, numEl: el.querySelector('.p-numero b'), visivel: false });
  });
}

// Chamado a cada quadro.
export function atualizarPaineis() {
  listaPaineis.forEach((p, k) => {
    const v = ESTADO.galhos[k].painel;
    if (v <= 0.001) {
      if (p.visivel) { p.el.style.visibility = 'hidden'; p.el.style.opacity = 0; p.visivel = false; }
      return;
    }
    p.visivel = true;
    const entrada = suave(limitar(v / 0.35));
    p.el.style.visibility = 'visible';
    p.el.style.opacity = entrada.toFixed(3);
    p.el.style.setProperty('--sobe', `${((1 - entrada) * 28).toFixed(1)}px`);
    p.numEl.textContent = formatarNumero(p.d, p.d.numero * suave(limitar((v - 0.3) / 0.6)));
    p.grafico.atualizar(limitar((v - 0.62) / 0.38));
  });
}

// Pontos (em pixels da tela) onde as folhas do galho k devem pousar.
const _pt = { x: 0, y: 0 };
export function ancorasNaTela(k, destino) {
  const p = listaPaineis[k];
  const m = p.svg.getScreenCTM();
  if (!m) return 0;
  p.grafico.ancoras.forEach((a, i) => {
    _pt.x = m.a * a.x + m.c * a.y + m.e;
    _pt.y = m.b * a.x + m.d * a.y + m.f;
    if (!destino[i]) destino[i] = { x: 0, y: 0 };
    destino[i].x = _pt.x; destino[i].y = _pt.y;
  });
  return p.grafico.ancoras.length;
}

export function qtdAncoras(k) { return listaPaineis[k].grafico.ancoras.length; }
