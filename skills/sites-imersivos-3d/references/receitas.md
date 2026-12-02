# Receitas: cada efeito com o código que funciona

Código tirado do projeto real (`assets/exemplo-ipe/js/`). Use como ponto de partida e adapte.

## Índice
1. Estado compartilhado (por que tudo é 0 → 1)
2. Camadas da tela (texto atrás do 3D)
3. Linha do tempo única em vh
4. Rolagem suave (Lenis + ScrollTrigger)
5. Letras que sobem / saem
6. Fundo que troca de cor
7. Objeto que cresce (tubos procedurais + shader)
8. Galho "aceso" (pulsos de luz)
9. Câmera por pontos (computador e celular)
10. Rótulo HTML que segue um ponto 3D
11. Painel em função de 0 → 1 (número contando + gráfico SVG)
12. Folhas que viram gráfico (3D → tela, "vista explodida")
13. Folhagem/instâncias com vento no shader
14. Partículas em fundo claro
15. Preloader
16. Cursor personalizado e botão magnético
17. Versão única (juntar arquivos)
18. Versão simples (sem 3D/sem internet)

---

## 1. Estado compartilhado
```js
// js/estado.js — a rolagem ESCREVE, o 3D e os painéis LEEM a cada quadro
export const ESTADO = {
  entrada: 0, progCamera: 0, crescer: 0,
  galhos: [0,1,2,3,4].map(() => ({ crescer: 0, luz: 0, painel: 0 })),
  visaoGeral: 0, mouseX: 0, mouseY: 0, celular: false,
  reduzMovimento: matchMedia('(prefers-reduced-motion: reduce)').matches
};
```
**Por quê:** se o desenho de cada quadro depende só desses números, rolar para trás desfaz tudo de graça,
e rolagem e 3D não dependem um do outro (dá para testar o 3D mudando os números no console).
Atenção: `JSON.stringify(ESTADO)` falha depois que o GSAP anima o objeto (ele guarda referência circular);
leia os campos um a um.

## 2. Camadas da tela
```css
#bg{position:fixed;inset:0;z-index:0}            /* cor de fundo (animada) */
#frases{position:fixed;inset:0;z-index:1;pointer-events:none}  /* frases gigantes */
#gl{position:fixed;inset:0;z-index:2;pointer-events:none}      /* canvas 3D TRANSPARENTE */
#conteudo{position:relative;z-index:3}            /* seções que rolam (dão o "tempo") */
#paineis{position:fixed;inset:0;z-index:4;pointer-events:none} /* painéis e rótulos */
#ui{position:relative;z-index:5}                  /* menu, selo, preloader */
```
```js
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setClearColor(0x000000, 0);
```
**Por quê:** o objeto 3D passa por cima das letras sem nenhum recorte; o texto continua sendo texto
(nítido, selecionável, acessível).

## 3. Linha do tempo única em vh
```js
// alturas das seções (CSS): semente 150vh, tronco 300vh, 5 galhos × 200vh, copa 200vh
const INICIO_GALHOS = 450, TAM_GALHO = 200, INICIO_COPA = 1450, FIM_DA_ROLAGEM = 1550; // total − 100 (última tela)
const tl = gsap.timeline({ defaults: { ease: 'none' },
  scrollTrigger: { trigger: '#conteudo', start: 'top top', end: 'bottom bottom', scrub: 0.8 } });
tl.to(ESTADO, { crescer: 1, duration: 280 }, 150)        // posição e duração em vh
  .to(ESTADO, { progCamera: 2, duration: 230, ease: 'power1.inOut' }, 200)
  .set({}, {}, FIM_DA_ROLAGEM);                           // fixa o tamanho total da linha do tempo
```
**Por quê:** uma linha do tempo só = nada briga com nada, e "posição 450" significa "quando a pessoa rolou
4,5 telas". `scrub: 0.8` dá um leve atraso elegante. Para várias partes iguais, gere em laço:
```js
document.querySelectorAll('.secao-galho').forEach((secao, k) => {
  const S = INICIO_GALHOS + k * TAM_GALHO, g = ESTADO.galhos[k];
  tl.to('#bg', { backgroundColor: secao.dataset.fundo, duration: 70 }, S - 30)
    .to(ESTADO, { progCamera: 3 + k, duration: 120, ease: 'power1.inOut' }, S - 40)
    .to(g, { crescer: 1, duration: 130, ease: 'power1.out' }, S - 10)
    .to(g, { luz: 1, duration: 40 }, S + 70)
    .to(g, { painel: 1, duration: 50 }, S + 82)    // câmera parada de S+80 a S+160
    .to(g, { painel: 0, duration: 25 }, S + 150)
    .to(g, { luz: 0, duration: 40 }, S + 170);
});
```
Dica: `gsap.to(arrayDeObjetos, {luz: 0.55})` anima cada item do array (útil para "acender todos").

## 4. Rolagem suave
```js
gsap.registerPlugin(ScrollTrigger);
let lenis = null;
if (window.Lenis && !ESTADO.reduzMovimento) {
  lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
// durante o preloader: lenis.stop(); ao abrir: lenis.start(); ScrollTrigger.refresh();
```
CSS obrigatório: `html.lenis, html.lenis body{height:auto} .lenis.lenis-stopped{overflow:hidden}`.
No `index.html`: `history.scrollRestoration='manual'; scrollTo(0,0);` (sempre começar do topo).

## 5. Letras que sobem / saem
```html
<h2 class="frase"><span class="linha"><span>Raízes que</span></span><span class="linha"><span>sustentam</span></span></h2>
```
```css
.frase .linha{display:block;overflow:hidden;white-space:nowrap}
.frase .linha>span{display:inline-block}
```
```js
gsap.set('.frase .linha > span', { yPercent: 150 });            // 150, não 110: acentos (Í, Ã) vazam com 110
tl.to('#f .linha > span', { yPercent: 0, stagger: 15, ease: 'power2.out', duration: 45 }, 170)  // entra
  .to('#f .linha > span', { yPercent: -150, ease: 'power2.in', duration: 40 }, 420);           // sai por cima
```
Tamanho: `font-size: clamp(40px, min(9.6vw, 19vh), 190px)`; palavras longas (11 letras) ~7,6vw; quebre em
mais linhas no celular. Com Syne, destaque em **cor cheia** (o contorno `-webkit-text-stroke` mostra
linhas internas da fonte).

## 6. Fundo que troca de cor
`tl.to('#bg', { backgroundColor: '#f1eaf8', duration: 70 }, S - 30)` — sempre interpolado, nunca corte seco.
Camada de luz por cima dá vida ao fundo claro:
```css
#bg::after{content:"";position:absolute;inset:0;background:
  radial-gradient(ellipse 80% 60% at 50% 18%,rgba(255,255,255,.75),transparent 70%),
  radial-gradient(ellipse 70% 40% at 50% 100%,rgba(255,226,180,.35),transparent 70%)}
```

## 7. Objeto que cresce (tubos procedurais + shader)
Ideia: gere tubos (tronco, raízes, galhos) ao longo de curvas, junte numa geometria só e guarde por vértice:
- `aDist` = "quando" aquele ponto nasce (0 a 1);
- `aEixo` = o centro do tubo naquele ponto (para afinar a ponta que cresce);
- `aGalho` = a qual parte pertence (escolhe o uniform de crescimento).

```js
function montarTubo(curva, raioEm, o) {          // curva: THREE.CatmullRomCurve3
  const segs = o.segs ?? 80, lados = o.lados ?? 18;
  const quadros = curva.computeFrenetFrames(segs, false);
  const pos=[], nor=[], dist=[], galho=[], eixo=[], idx=[], p=new THREE.Vector3(), n=new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs; curva.getPointAt(t, p);
    const N = quadros.normals[i], B = quadros.binormals[i], r = raioEm(t);
    for (let j = 0; j <= lados; j++) {
      const a = j / lados * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      n.set(c*N.x + s*B.x, c*N.y + s*B.y, c*N.z + s*B.z);
      pos.push(p.x + n.x*r, p.y + n.y*r, p.z + n.z*r); nor.push(n.x, n.y, n.z);
      dist.push(o.distIni + (o.distFim - o.distIni) * t); galho.push(o.galho); eixo.push(p.x, p.y, p.z);
    }
  }
  for (let i = 0; i < segs; i++) for (let j = 0; j < lados; j++) {
    const a = i*(lados+1) + j, b = a + lados + 1;
    idx.push(a, a+1, b, a+1, b+1, b);              // esta ordem deixa a face virada para fora
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('aDist', new THREE.Float32BufferAttribute(dist, 1));
  g.setAttribute('aGalho', new THREE.Float32BufferAttribute(galho, 1));
  g.setAttribute('aEixo', new THREE.Float32BufferAttribute(eixo, 3));
  g.setIndex(idx); return g;
}
// junte tudo: mergeGeometries(partes) de 'three/addons/utils/BufferGeometryUtils.js'
```
Material que cresce (mantém luz real do `MeshStandardMaterial`):
```js
const uniformes = { uCrescer: { value: [0,0,0,0,0,0] }, uLuz: { value: [0,0,0,0,0,0] }, uTempo: { value: 0 },
                    uCorBrilho: { value: new THREE.Color('#E0A40B') } };
const mat = new THREE.MeshStandardMaterial({ color: '#9a6b47', roughness: .82, side: THREE.DoubleSide });
mat.onBeforeCompile = (sh) => {
  Object.assign(sh.uniforms, uniformes);
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', `#include <common>
      attribute float aDist; attribute vec3 aEixo; attribute float aGalho;
      uniform float uCrescer[6]; varying float vDist; varying float vGalho; varying float vY;`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      float jaNasceu = uCrescer[int(aGalho + 0.5)] * 1.12 - aDist;   // x1.12: a última ponta fica inteira em 1
      transformed = mix(aEixo, transformed, smoothstep(0.0, 0.09, jaNasceu)); // ponta afina até o eixo
      vDist = aDist; vGalho = aGalho;`)
    .replace('#include <project_vertex>', `#include <project_vertex>
      vY = (modelMatrix * vec4(transformed, 1.0)).y;`);
  sh.fragmentShader = sh.fragmentShader
    .replace('#include <common>', `#include <common>
      uniform float uCrescer[6]; uniform float uLuz[6]; uniform float uTempo; uniform vec3 uCorBrilho;
      varying float vDist; varying float vGalho; varying float vY;`)
    .replace('#include <color_fragment>', `#include <color_fragment>
      int gN = int(vGalho + 0.5); float cresc = uCrescer[gN] * 1.12;
      if (vDist > cresc + 0.0005 || vY < -0.01) discard;          // não nasceu / debaixo da terra`)
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      float ponta = 1.0 - smoothstep(0.0, 0.06, cresc - vDist);
      totalEmissiveRadiance += uCorBrilho * ponta * 1.8 * (1.0 - step(0.999, uCrescer[gN]));`);
};
const malha = new THREE.Mesh(geometria, mat);
malha.frustumCulled = false;   // a geometria "dobrada" engana o recorte automático
// a cada quadro: uniformes.uCrescer.value[0] = ESTADO.crescer; ...[k+1] = ESTADO.galhos[k].crescer
```
Dicas de forma: gerador aleatório com semente fixa (mulberry32) para sair sempre igual; filhos em 3 níveis
(4 → 3 → 2) girando pelo ângulo de ouro (`c*2.4`), abrindo 30–57°, com `aDist` continuando a do pai;
guarde as pontas do último nível (servem para folhas). Não use `uv` no shader do Standard (no r160 só é
declarado com mapa): crie um atributo próprio (`aCasca`).

### 7b. Objeto deformado por ruído (forma líquida) — com a normal certa
Ao deslocar vértices no shader, recalcule a normal; sem isso aparecem bordas pretas:
```glsl
// em <common>: vec3 deslocar(vec3 p){ float n = snoise(p*freq + tempo); return p + normalize(p)*n*amp; }
// trocando <beginnormal_vertex>:
vec3 refN = abs(normal.y) > 0.99 ? vec3(1,0,0) : vec3(0,1,0);
vec3 tanA = normalize(cross(normal, refN)), tanB = normalize(cross(normal, tanA));
vec3 p0 = deslocar(position);
vec3 objectNormal = normalize(cross(deslocar(position + tanA*0.01) - p0, deslocar(position + tanB*0.01) - p0));
if (dot(objectNormal, normal) < 0.0) objectNormal = -objectNormal;
// trocando <begin_vertex>:  vec3 transformed = p0;
```
Exemplo completo e funcionando: `assets/kit-inicial/js/objeto.js` (ruído simplex incluído).

## 8. Galho "aceso"
```glsl
float onda = 0.5 + 0.5 * sin(vDist * 26.0 - uTempo * 3.2);     // pulsos correndo da base para a ponta
totalEmissiveRadiance += uCorBrilho * uLuz[gN] * (0.06 + 0.5 * pow(onda, 6.0));
```
Base baixa (0,06) e pulsos finos: com luz forte demais o galho vira "plástico laranja" e some a madeira.

## 9. Câmera por pontos
```js
const curva = (pts, k) => new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p[k])), false, 'centripetal');
// pontos: { pos:[x,y,z], alvo:[x,y,z] } — um por momento da história
function posicionar(cam, pontos /* curvas montadas uma vez */) {
  const t = THREE.MathUtils.clamp(ESTADO.progCamera / (qtd - 1), 0, 1);  // getPoint: cada trecho tem o mesmo peso
  curvaPos.getPoint(t, _pos); curvaAlvo.getPoint(t, _alvo);
  mx += (ESTADO.mouseX - mx) * .04; my += (ESTADO.mouseY - my) * .04;    // parallax suave do mouse
  const d = _pos.distanceTo(_alvo); _pos.x += mx*d*.06; _pos.y += my*d*.035;
  cam.position.copy(_pos); cam.lookAt(_alvo);
}
```
Ponto de cada parte calculado do objeto: câmera girada ~55° em relação à direção da parte, a ~6 de
distância, olhando para o meio dela. **Para o conteúdo caber**: no computador desloque o alvo para a
DIREITA (`alvo += (alvo − pos) × up, normalizado, × 1,6`) → objeto à esquerda, painel à direita; no
celular desloque o alvo para BAIXO (−1,5) e afaste 1,75× → objeto em cima, painel embaixo. Mantenha duas
listas de curvas e escolha por `ESTADO.celular`. Ângulos crescentes entre partes = a câmera contorna o
objeto em vez de atravessá-lo.

## 10. Rótulo HTML que segue um ponto 3D
```js
_tela.copy(pontoDoMundo).project(camera);
if (_tela.z > 1) { el.style.opacity = 0; return; }              // atrás da câmera
const x = clamp((_tela.x*.5 + .5) * innerWidth, 20, innerWidth - largura - 8);
const y = clamp((-_tela.y*.5 + .5) * innerHeight, 70, innerHeight - 70);
el.style.transform = `translate(${x}px, ${y}px)`;
```
Meça `offsetWidth` uma vez (e de novo no resize), não a cada quadro: medir força o navegador a recalcular
o layout e pesa.

## 11. Painel em função de 0 → 1
```js
const v = ESTADO.galhos[k].painel;                   // 0 fechado → 1 aberto
const entrada = suave(limitar(v / 0.35));            // 0,00–0,35: painel aparece
el.style.opacity = entrada; el.style.setProperty('--sobe', `${(1-entrada)*28}px`);
numEl.textContent = formatar(numero * suave(limitar((v - 0.3) / 0.6)));   // 0,30–0,90: número conta
grafico.atualizar(limitar((v - 0.62) / 0.38));       // 0,62–1,00: gráfico cresce
```
CSS: `transform: translateY(calc(-50% + var(--sobe,0px)))` (no celular: `translateY(var(--sobe))`, painel
embaixo). Números em pt-BR: `v.toLocaleString('pt-BR', {minimumFractionDigits: casas, maximumFractionDigits: casas})`.
Gráficos SVG (`viewBox` fixo): barras = `rect` com altura × progresso; rosca = `circle` com
`stroke-dasharray` e `rotate(-90)`; linha = `path` com `stroke-dashoffset` = comprimento × (1 − p).
Cada gráfico expõe **âncoras** (pontos no SVG onde algo deve pousar) — ver receita 12.

## 12. Folhas que viram gráfico (3D → tela)
O pulo do gato: converter um ponto da TELA (âncora do SVG) num ponto do MUNDO a distância fixa da câmera.
```js
// âncora do SVG → pixels da tela
const m = svg.getScreenCTM();
const px = m.a*a.x + m.c*a.y + m.e, py = m.b*a.x + m.d*a.y + m.f;
// pixels → mundo, a 4 unidades da câmera
_pouso.set(px/innerWidth*2 - 1, -py/innerHeight*2 + 1, 0.5).unproject(camera);
_dir.copy(_pouso).sub(camera.position).normalize();
_pouso.copy(camera.position).addScaledVector(_dir, 4);
// voo com atraso por folha + arco em espiral
const voo = vaiVolta(limitar((v - 0.28 - atraso) / 0.4));
_p.copy(origem).lerp(_pouso, voo)
  .addScaledVector(cimaDaCamera, Math.cos(fase) * Math.sin(Math.PI*voo) * 0.9)
  .addScaledVector(direitaDaCamera, Math.sin(fase) * Math.sin(Math.PI*voo) * 0.55);
cor.copy(verde).lerp(corDaMarca, voo);              // muda de cor no caminho
escala *= 1 - suave(limitar((v - 0.7 - atraso*0.4) / 0.18));  // ao pousar, encolhe e o gráfico assume
```
`direitaDaCamera`/`cimaDaCamera` = colunas 0 e 1 de `camera.matrixWorld`. Use `InstancedMesh` (um desenho
para todas as folhas), `setMatrixAt` + `setColorAt` + `needsUpdate`. Deixe a câmera parada enquanto o
painel estiver aberto (senão as folhas "escorregam").

## 13. Folhagem/instâncias com vento no shader
Calcule as matrizes uma vez; no shader, nascer + vento, usando os MESMOS uniforms do objeto:
```js
mat.onBeforeCompile = (sh) => {
  sh.uniforms.uCrescer = arvore.uniformes.uCrescer; sh.uniforms.uTempo = arvore.uniformes.uTempo;
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', `#include <common>
      attribute float aGalho; attribute float aFase; uniform float uCrescer[6]; uniform float uTempo;`)
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      float ini = 0.72 + aFase * 0.18;
      float nasce = smoothstep(ini, min(ini + 0.12, 1.0), uCrescer[int(aGalho + 0.5)]);
      float vento = sin(uTempo * 1.6 + aFase * 6.2832) * 0.16 * transformed.y;  // mais na ponta da folha
      transformed.x += vento; transformed.z += vento * 0.5; transformed *= nasce;`);
};
geo.setAttribute('aGalho', new THREE.InstancedBufferAttribute(arrGalho, 1));
geo.setAttribute('aFase', new THREE.InstancedBufferAttribute(arrFase, 1));
```
~1.300 folhas custam quase nada por quadro. Folha/pétala: `THREE.Shape` com largura
`sin(πt)^0.75 × (0,62 + 0,38·|sin(4,5πt)|)` (lóbulos), cabinho na origem para girar pela base.

## 14. Partículas em fundo claro
`THREE.Points` + `ShaderMaterial`, subida com `mod(y + tempo*vel, altura)`, ponto redondo com
`smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5))`. Em fundo claro use `NormalBlending` e cores
saturadas (pólen dourado, verde) — `AdditiveBlending` some no claro.

## 15. Preloader
Contador até ~86% enquanto carrega, espera `document.fonts.ready` (com limite de 4 s) e um mínimo de
1,4 s, completa 100%, a cortina sobe (`yPercent: -100, ease: 'expo.inOut'`), e no meio da subida
dispara a entrada (letras sobem, objeto aparece com `ESTADO.entrada 0 → 1`).

## 16. Cursor personalizado e botão magnético
```js
// cursor: só com mouse e sem "reduzir movimento"
if (!reduz && matchMedia('(pointer: fine)').matches) {
  gsap.ticker.add(() => { cx += (x-cx)*.2; cy += (y-cy)*.2; c.style.transform = `translate(${cx}px,${cy}px)`; });
  document.addEventListener('mouseover', e => c.classList.toggle('sobre-link', !!e.target.closest('a,button')));
}
// botão magnético
botao.addEventListener('mousemove', e => { const r = botao.getBoundingClientRect();
  gsap.to(botao, { x: (e.clientX - r.left - r.width/2)*.35, y: (e.clientY - r.top - r.height/2)*.35, duration: .4 }); });
botao.addEventListener('mouseleave', () => gsap.to(botao, { x: 0, y: 0, duration: .9, ease: 'elastic.out(1, 0.4)' }));
```
Final bonito: botão "Ver de novo" → `lenis.scrollTo(0, { duration: 5 })` — a história "desfaz" de volta.

## 17. Versão única
`gerar_versao_unica.py` (no kit): troca o `<link>` do CSS por `<style>` e o `<script type="module" src>`
pelo conteúdo de todos os módulos na ordem certa, removendo `import` locais e a palavra `export`.
Regras para funcionar: cada `import` numa linha só; **nomes de topo únicos entre arquivos** (ex.: `_alvo`
em dois arquivos quebra — renomeie); atualizar a lista `ORDEM` ao criar arquivo novo.

## 18. Versão simples
- No `index.html`, antes das bibliotecas: se em 9 s o código não marcar `window.__ABRIU = true`, remova o
  preloader e adicione `sem-animacao` ao `body`.
- Se o WebGL falhar (`try/catch` no `new WebGLRenderer`): classe `sem-webgl`.
- CSS: nesses casos esconda as seções vazias e mostre um cartão `#sem-3d` com o resumo do site.
