# Modo apresentação: slides com 3D

Mesma técnica dos sites, mas quem "dirige" a história é a troca de slide (setas, clique, passador),
não a rolagem. Abre no navegador em tela cheia (tecla F). Kit pronto e testado: `assets/kit-slides/`.

## Índice
1. Quando usar (e quando não)
2. Como funciona
3. Montar uma apresentação (passo a passo)
4. Controles
5. Levar para PowerPoint, PDF ou vídeo
6. Cuidados de apresentação ao vivo

## 1. Quando usar
- Abertura de evento, apresentação de projeto, pitch, aula: momentos em que "uau" ajuda a mensagem.
- Funciona melhor com **poucos slides fortes** (5–12): um objeto-herói que evolui de slide em slide.
- **Não** use para apresentações cheias de tabelas e texto, ou que outras pessoas vão editar no PowerPoint:
  aí use PowerPoint/Google Slides normais (o 3D pode entrar como vídeo, ver seção 5).

## 2. Como funciona
- **Cada slide é um MOMENTO**: os números do `ESTADO` (câmera, forma, cor, painel) + a cor do fundo.
  Ficam numa lista em `js/slides.js`:
  ```js
  const MOMENTOS = [
    { progCamera: 0, deforma: 0,   cor: 0, painel: 0, fundo: '#f8f3ea' },  // slide 1
    { progCamera: 1, deforma: 1,   cor: 1, painel: 0, fundo: '#efe8ff' },  // slide 2
    { progCamera: 2, deforma: 0.3, cor: 1, painel: 1, fundo: '#fff0e4' },  // slide 3 (painel aberto)
  ];
  ```
- Uma **linha do tempo PAUSADA** tem um trecho de 1 unidade entre cada par de momentos. Ir ao slide `n` =
  `linha.tweenTo(n, { duration, ease: 'power2.inOut' })`. Voltar, pular e abrir direto num slide funcionam
  sozinhos, porque tudo é função dos números (a mesma regra de ouro dos sites).
- **Textos**: a frase gigante de cada slide (`.frase[data-slide="n"]`, atrás do 3D) e um texto pequeno
  opcional (`.slide-texto[data-slide="n"]`, na frente). Saem para cima ao avançar (para baixo ao voltar) e
  o novo entra no meio da viagem da câmera.
- Antes de animar saída/entrada, `gsap.killTweensOf(...)` nos textos daquele slide — sem isso, trocando
  rápido, uma entrada atrasada traz a frase de volta e duas frases se sobrepõem (bug real, corrigido).
- O 3D (objeto, câmera por pontos, partículas, painel) é o MESMO do kit de site: dá para transformar um
  site em apresentação (e vice-versa) trocando só `rolagem.js` ↔ `slides.js`.

## 3. Montar uma apresentação
1. Copie `assets/kit-slides/` para a pasta da apresentação.
2. Roteiro em tabela, como no site: slide · o que o objeto faz · fundo · frase gigante · texto pequeno.
3. Para cada slide: um item em `MOMENTOS`, uma `.frase` e (se quiser) um `.slide-texto` com o mesmo
   `data-slide` no `index.html`. Ajuste os pontos de câmera em `js/camera.js` (um por momento).
4. Troque o objeto (`js/objeto.js`), cores (`:root` no CSS e `COR_1/COR_2` no `main.js`) e dados (`painel.js`).
5. Teste (seção "Testar slides" em `qualidade-e-testes.md`) e gere `apresentacao.html`
   (`python gerar_versao_unica.py`).
Dica: frases de 1–3 palavras por linha; o painel de dados funciona melhor num slide em que a câmera
deixa o objeto de lado (alvo deslocado, como no kit).

## 4. Controles (já prontos no kit)
| Ação | Teclas / gesto |
|---|---|
| Avançar | → ↓ Espaço Enter PageDown, clique (fora do canto esquerdo), arrastar para a esquerda |
| Voltar | ← ↑ PageUp Backspace, clique no quarto esquerdo da tela, arrastar para a direita |
| Primeiro / último | Home / End |
| Tela cheia | F |
| Ir direto a um slide | endereço com `#n` (ex.: `apresentacao.html#4`) |
O **passador de slides USB** (clicker) manda PageDown/PageUp: funciona sem configurar nada.
Contador "01 / 04" e barra de progresso embaixo.

## 5. Levar para PowerPoint, PDF ou vídeo
O PowerPoint não roda 3D ao vivo feito em Three.js. Caminhos:
- **Apresentar do navegador** (melhor): abra `apresentacao.html` no Edge/Chrome e aperte F.
  Funciona sem servidor, mas precisa de internet (bibliotecas e fontes por CDN).
- **Vídeo**: grave a tela passando os slides (Windows: Win+Alt+R pela Xbox Game Bar, ou OBS) e insira o
  vídeo no PowerPoint (um vídeo por transição, ou um só com reprodução automática).
- **Imagens/PDF**: navegue até cada slide e tire print (ou imprima a página em cada slide); serve para
  enviar por e-mail, sem a animação.

## 6. Cuidados de apresentação ao vivo
- Teste no computador e no projetor que serão usados (resolução, desempenho, internet do local).
- Sem internet no local: rode `gerar_versao_unica.py` com as bibliotecas baixadas e servidas localmente,
  ou leve o vídeo gravado como plano B.
- "Reduzir movimento" ligado no Windows desliga animações de fundo (vento, partículas): confira antes.
- Mantenha o cursor longe da tela ou use o passador (o cursor próprio some sem mouse).
