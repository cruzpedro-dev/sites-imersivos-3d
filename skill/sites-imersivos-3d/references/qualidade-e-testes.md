# Qualidade e testes

## Índice
1. Checklist de entrega
2. Testar rolando (scripts para o console)
3. Medir desempenho
4. Ver vídeos de referência (Instagram/TikTok)
5. Armadilhas já encontradas (e a solução)

## 1. Checklist de entrega
- [ ] Console sem erros (`read_console_messages` com só erros).
- [ ] Prints em cada parte da rolagem, no computador (1440×900) e no celular (375×812).
- [ ] Rolar para trás desfaz tudo (testar voltando de uma parte avançada).
- [ ] Textos cabem na tela (palavras longas, acentos, celular).
- [ ] Conteúdo legível: a frase gigante recua quando há painel; contraste ok no fundo claro.
- [ ] Celular: objeto e conteúdo não se cobrem; `pixelRatio` ≤ 1,5; sem cursor próprio.
- [ ] "Reduzir movimento": sem rolagem suave, sem partículas/vento.
- [ ] Sem 3D / sem internet: aparece a versão simples, nada de tela presa no preloader.
- [ ] Tempo por quadro bem abaixo de 16,7 ms (`window.__medirQuadro()`).
- [ ] Versão única gerada e abrindo no navegador do usuário.
- [ ] Nada de dado pessoal real; selo "dados de exemplo"/"não oficial" quando for teste.
- [ ] Commit da camada + status e notas atualizados no PLANEJAMENTO.
- [ ] Texto: abertura com benefício, um botão principal claro, nada inventado (`design-e-texto.md`).
- [ ] Acessibilidade: teclado, foco visível, contraste, canvas com `aria-hidden` (`acessibilidade.md`).
- [ ] Lighthouse no celular: Desempenho ≥ 80, Acessibilidade ≥ 95 (`robustez-e-desempenho.md`).
- [ ] Para publicar: checklist final de `publicar-e-entregar.md` e checklist de `seguranca.md`.

## 2. Testar rolando
Exponha no `main.js`, só para teste: `window.__ESTADO = ESTADO; window.__lenis = lenis;`.
No console (ferramenta de JavaScript do navegador):
```js
window.__ir = async (telas, espera = 2200) => {
  window.__lenis.scrollTo(innerHeight * telas, { immediate: true });
  await new Promise(r => setTimeout(r, espera));            // deixa o scrub (0,8 s) terminar
  const E = window.__ESTADO;
  return { cam: E.progCamera.toFixed(2), cresc: E.crescer.toFixed(2),
           galhos: E.galhos.map(g => `${g.crescer.toFixed(2)}/${g.luz.toFixed(2)}/${g.painel.toFixed(2)}`).join(' ') };
};
await window.__ir(5.9)   // depois tire o print
```
- Use `resize_window` (1440×900 e preset `mobile`) e recarregue a página depois de trocar o tamanho.
- Para ver uma camada isolada, esconda as outras (`el.style.visibility='hidden'`) e dê zoom no print —
  foi assim que se descobriu que um "risquinho" era o acento do Í vazando.
- Elementos com `pointer-events:none` não aparecem em `elementsFromPoint`: investigue escondendo camadas.

## 3. Medir desempenho
O painel do navegador do app, quando escondido, roda a página desacelerada (a contagem de fps cai para ~2
sem ser problema do site). Meça o tempo de desenho direto:
```js
// no main.js (só teste): troque o loop anônimo por uma função 'quadro' e exponha
window.__medirQuadro = (n = 60) => { const gl = renderer.getContext(), t0 = performance.now();
  for (let i = 0; i < n; i++) quadro(); gl.finish(); return +((performance.now() - t0) / n).toFixed(2); };
```
Referência do ipê completo (≈1.500 folhas, ~200 tubos, painéis): 0,5–1,4 ms por quadro num notebook.

### Painel escondido: adiantar o relógio (teste exato, sem esperar)
Com o painel do navegador escondido, as animações andam em câmera lenta e esperar não resolve. Avance o
relógio do GSAP por código e desenhe um quadro na hora:
```js
window.__avanca = (s) => { gsap.globalTimeline.time(gsap.globalTimeline.time() + s); window.__medirQuadro(1); };
window.__avanca(6);   // ex.: termina o preloader / uma transição; depois tire o print
```
Funciona para tudo que é animado pelo GSAP (no site com rolagem, use `__lenis.scrollTo(..., {immediate:true})`
e depois `__avanca(2)` para o `scrub` terminar).

### Testar slides
```js
window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));  // UMA vez (não dispare também no document: borbulha e conta 2)
window.__avanca(4);
// só a frase do slide atual deve estar visível:
[...document.querySelectorAll('.frase[data-slide]')].filter(f => [...f.querySelectorAll('.linha > span')]
  .some(s => Math.abs(gsap.getProperty(s, 'yPercent')) < 5)).map(f => f.dataset.slide)
```
Teste também a troca rápida (→, → e ← com `__avanca(0.15)` entre elas) e abrir direto por `#n`.

## 4. Ver vídeos de referência
1. `navigate` até o link do post/reel; feche o aviso de login (`find "Fechar"` → clicar).
2. `get_page_text` → legenda e comentários (nomes de sites/ferramentas costumam estar lá).
3. Controle o vídeo e capture quadros:
```js
const v = document.querySelector('video'); v.muted = true; v.currentTime = 0; await v.play(); v.duration
```
   Depois alterne `wait` (2–3 s) e `zoom` na área do vídeo. Pular com `currentTime` com o vídeo PAUSADO
   não repinta a imagem: dê `play()` a partir do ponto desejado. Use uma janela larga (1280×800) para o
   vídeo ficar ao lado da legenda.
4. Resuma ao usuário: objeto, transições, cores, tipografia, o que dá para aproveitar.
Se um nome citado (ferramenta/site) não for encontrado numa busca, diga isso em vez de inventar.

## 5. Armadilhas já encontradas
| Sintoma | Causa | Solução |
|---|---|---|
| Página parada no navegador do app | Arquivo aberto por `file://` fora do projeto vira "foto" | Servidor de teste (`launch.json` + `preview_start`) |
| Tronco parecia "tentáculo" | Curva muito ondulada e afinando até a ponta | Menos ondulação, base larga, topo arredondado |
| Ponta crescendo parecia toco cortado | Faixa de afinamento curta | `smoothstep(0, 0.09, …)`; crescimento × 1,12 |
| Linhas estranhas dentro das letras | `-webkit-text-stroke` na Syne | Cor cheia no destaque |
| Risquinho branco no meio da frase | Acento de letra escondida com `yPercent: 110` | `yPercent: 150` |
| Palavra cortada nas bordas | Fonte larga + palavra longa | `min(vw, vh)`, `white-space: nowrap`, mais linhas no celular |
| Galho aceso "de plástico" | Brilho base alto | Base 0,06 + pulsos finos (`pow(onda, 6)`) |
| "Cores mortas", "tudo escuro" | Paleta escura | Fundos claros e naturais; marca só nos destaques |
| Partículas sumiram no fundo claro | `AdditiveBlending` | `NormalBlending` + cores saturadas |
| Rótulo saindo da tela no celular | Ponta do objeto fora do quadro | Prender x/y dentro das bordas |
| Objeto e painel se cobrindo no celular | Mesmos pontos de câmera do computador | Lista de câmera própria do celular |
| Versão única quebrou | Mesmo nome de variável em dois arquivos | Nomes de topo únicos |
| `JSON.stringify(ESTADO)` deu erro | GSAP guarda referência circular | Ler campos um a um |
| Botão "CRESCERDE NOVO" | `<br>` escondido sem espaço antes | `crescer <br>de novo` |
| Página lenta | Medir layout (`offsetWidth`) a cada quadro | Medir uma vez e no resize |
| Duas frases sobrepostas ao trocar de slide rápido | Entrada atrasada de um slide que já saiu | `gsap.killTweensOf` nos textos antes de animar |
| Bordas pretas/serrilhadas em objeto deformado no shader | A normal continua a da forma original e a luz erra | Recalcular a normal no shader com dois pontos vizinhos (ver `kit-inicial/js/objeto.js`) |
