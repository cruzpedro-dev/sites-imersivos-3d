# Kit inicial · site imersivo em 3D

Site mínimo que já funciona: camadas da tela, preloader, rolagem suave, uma linha do tempo presa à
rolagem, câmera por pontos (computador e celular), objeto 3D de exemplo (esfera líquida), partículas,
painel com número e gráfico, cursor, botão magnético e versão simples.

## Como usar
1. Copie esta pasta inteira para a pasta do novo site.
2. Abra com um servidor de teste (`.claude/launch.json` + `preview_start`) — por `file://` os módulos não carregam.
3. Troque, nesta ordem:
   - cores em `css/estilo.css` (`:root`) e `COR_1/COR_2` em `js/main.js`;
   - frases e textos em `index.html`;
   - o objeto em `js/objeto.js` (ver `references/receitas.md`);
   - o roteiro em `js/rolagem.js` (posições em vh = alturas das seções no CSS);
   - os pontos de câmera em `js/camera.js`;
   - os dados de exemplo em `js/painel.js`.
4. `python gerar_versao_unica.py` → `site.html` (abre com dois cliques).

## Arquivos
| Arquivo | O que faz |
|---|---|
| `index.html` | estrutura das camadas, seções, painel, preloader, trava de segurança |
| `css/estilo.css` | paleta, frases gigantes, vidro, painel, celular, versão simples |
| `js/estado.js` | números compartilhados (a rolagem escreve, o 3D lê) |
| `js/objeto.js` | objeto-herói de exemplo (troque) |
| `js/camera.js` | pontos de câmera, curva suave, listas computador/celular |
| `js/efeitos.js` | partículas, preloader, cursor, botão magnético |
| `js/painel.js` | painel em função de 0 → 1 |
| `js/rolagem.js` | Lenis + linha do tempo da rolagem + entrada |
| `js/main.js` | liga tudo; `window.__medirQuadro()` para medir desempenho |
| `gerar_versao_unica.py` | junta tudo em `site.html` |
