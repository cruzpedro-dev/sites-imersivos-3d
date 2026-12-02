# Tutorial completo: do pedido ao site pronto

## Índice
1. Conversa inicial (o que perguntar)
2. Roteiro em tabela
3. Modelo do PROMPT DO PROJETO (copie e preencha)
4. Base: kit inicial, servidor, Git
5. Camada 1 — objeto + rolagem
6. Camada 2 — transformações + câmera
7. Camada 3 — conteúdo que nasce do 3D
8. Camada 4 — acabamento
9. Entrega e manutenção

---

## 1. Conversa inicial
Pergunte só o que muda o projeto (de preferência com múltipla escolha):
- **Para quê** é o site (vender, apresentar, mostrar dados, portfólio) e **para quem**.
- **Qual é o objeto-herói** — de preferência ligado à marca (a árvore de um viveiro; o pacote do café;
  o cartão do banco). Se o usuário não souber, proponha 2–3 opções com o porquê.
- **Referências** (links ou vídeos) — e analise-as antes de propor.
- **Cores e fontes da marca**; se não houver, proponha paleta clara e viva.
- **Conteúdo real ou de exemplo?** Sem dados pessoais reais.

Deixe claro o que é realista: um estúdio usa modelos 3D feitos à mão; por código você chega num resultado
muito bom com formas geradas, partículas e shaders, e pode usar um `.glb` quando houver.

## 2. Roteiro em tabela
Cada seção = um capítulo. Exemplo (ipê, `assets/exemplo-ipe/`):

| Seção | Altura | O objeto faz | Fundo | Frase gigante atrás |
|---|---|---|---|---|
| Abertura (preloader) | — | — | cor da marca | — |
| 1 Semente | 150vh | semente brilha, partículas sobem | creme | TODA GRANDE ÁRVORE |
| 2 Tronco | 300vh | raízes e tronco crescem com a rolagem | verde claro | RAÍZES QUE SUSTENTAM |
| 3–7 Galhos | 200vh cada | um galho cresce, acende, folhas viram gráfico no painel | um tom claro por galho | nome do galho |
| 8 Copa | 200vh | câmera se afasta, copa cheia, todos acesos | verde claro | CRESCER É O QUE NOS MOVE + botão final |

A altura em vh é o "tempo" daquela parte: mais alto = dura mais rolagem.

## 3. Modelo do PROMPT DO PROJETO
Escreva no `PLANEJAMENTO.md` do site, seguindo este modelo:

```markdown
# <Nome do site>
## Prompt de retomada
> Leia este arquivo inteiro e siga o PROMPT DO PROJETO. Estamos na Camada N. Servidor de teste: `<nome>`.
## Status das camadas
| Camada | O que é | Status |
# PROMPT DO PROJETO
## 1. O que eu quero (a ideia) — o objeto-herói, a história, as referências e o que copiar delas
## 2. Conteúdo (dados de exemplo) — o que cada parte mostra; tudo num arquivo só; selo "dados de exemplo"
## 3. Roteiro da rolagem — a tabela da seção 2
## 4. Camadas da tela — fundo, frases, canvas transparente, painéis, interface
## 5. Como o objeto é feito — técnica (procedural/modelo), atributos, shaders
## 6. Câmera — pontos por seção, celular separado
## 7. Bibliotecas — versões fixas
## 8. Organização dos arquivos
## 9. Qualidade — 60 fps, celular, reduzir movimento, sem 3D/sem internet, console limpo, sem dados reais
## 10. Jeito de trabalhar — uma camada por vez; testar; versão única; commit; atualizar status; esperar ok
### Critério de pronto por camada
```

Atualize o "Status" e escreva "Notas da camada N (o que se aprendeu)" ao fim de cada camada: é isso que
permite continuar o projeto em outra conversa sem perder nada.

## 4. Base
1. Copie `assets/kit-inicial/` para a pasta do site (mantenha a estrutura).
2. Ajuste paleta (`:root` no CSS), textos, fontes.
3. `launch.json` + `preview_start` (ver `ferramentas.md`, seção 7). Abra `index.html` e confira o console.
4. `git init` + commit "Camada 0".

## 5. Camada 1 — objeto + rolagem
- Troque o objeto de exemplo do kit (`js/objeto.js`) pelo seu herói. Se ele cresce: receita
  "Objeto que cresce" (`receitas.md`).
- No `js/rolagem.js`, monte a linha do tempo das primeiras seções: cor do fundo, frase entrando/saindo,
  números do estado (ex.: `crescer: 0 → 1`).
- Teste rolando para frente e para trás (tem que "desfazer").

## 6. Camada 2 — transformações + câmera
- Cada etapa do objeto ganha seu número no estado (`galhos[k].crescer`, `luz`…).
- Pontos de câmera calculados a partir do próprio objeto (receita "Câmera por pontos").
- Ângulos crescentes entre os pontos = a câmera dá a volta no objeto sem atravessá-lo.
- Rótulos HTML que seguem um ponto do 3D (receita "Rótulo que segue o 3D").

## 7. Camada 3 — conteúdo que nasce do 3D
- Painel HTML de vidro com número grande, texto curto e gráfico SVG (receita "Painel em função de 0→1").
- Ponte 3D → conteúdo: pedaços do objeto voam e viram o gráfico (receita "Folhas que viram gráfico") ou o
  objeto viaja e "pousa" na seção (estilo Caixa).
- Durante o painel, deixe a câmera parada e faça a frase gigante recuar (opacidade ~0,2) para o texto ser lido.
- Menu que leva a cada painel (`lenis.scrollTo`).

## 8. Camada 4 — acabamento
- Detalhes do objeto (folhagem, partículas, vento) — no shader, para não pesar.
- Celular: lista de câmera própria, painel embaixo, menos pixels (`pixelRatio` ≤ 1,5).
- Final com botão magnético ("ver de novo" volta ao topo devagar).
- Cursor próprio (só com mouse; respeite "reduzir movimento").
- Versão simples se o 3D/internet falhar (trava de segurança de 9 s no `index.html`).
- Medir desempenho (`window.__medirQuadro()`).

## 9. Entrega e manutenção
- `python gerar_versao_unica.py` → um HTML que abre com dois cliques. Abra no navegador do usuário.
- Explique em português simples o que ver e onde rolar; diga o que foi testado e o que não foi.
- Números e textos: mudam em `js/dados-exemplo.js` e no `index.html`; depois gerar a versão única de novo.
