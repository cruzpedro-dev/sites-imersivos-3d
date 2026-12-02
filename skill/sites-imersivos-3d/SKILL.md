---
name: sites-imersivos-3d
description: Cria sites imersivos de rolagem com 3D e animação no nível dos sites premiados (Lusion, Awwwards) — um objeto 3D central que cresce ou se transforma conforme a pessoa rola, frases gigantes ATRÁS do objeto, fundo que muda de cor por seção, câmera que viaja, conteúdo e gráficos que "nascem" do 3D, preloader, rolagem suave. Use esta skill SEMPRE que o usuário pedir um site, landing page, portfólio, página de produto ou apresentação web "animada", "em 3D", "imersiva", "estilo Lusion", "estilo Apple", "scroll storytelling", "igual àquele vídeo/reel do Instagram", mandar referências de sites premiados ou vídeos de sites, ou mencionar Three.js, WebGL, GSAP, ScrollTrigger ou Lenis — mesmo que não diga "3D". Também cobre APRESENTAÇÕES/SLIDES com 3D que abrem no navegador (abertura de evento, pitch, aula "com efeito uau", "slides animados/em 3D", "apresentação que não pareça PowerPoint"). Também serve para continuar, ajustar ou revisar um site ou apresentação desse tipo já começado.
---

# Sites imersivos em 3D (rolagem que conta uma história)

Esta skill ensina a fazer sites no estilo dos estúdios premiados: a pessoa rola a página e um objeto 3D
conta a história. Ela nasceu de um projeto real (hoje o exemplo do ipê, em `assets/exemplo-ipe/`) e
traz o caminho que funcionou, as ferramentas certas e os erros que já foram cometidos e corrigidos.

O usuário típico não é programador: explique em português simples, mostre o resultado no navegador,
e não peça para ele fazer o que você mesmo consegue fazer.

## Os 3 pilares do estilo

1. **Um objeto-herói.** Uma coisa só no centro (uma semente que vira árvore, um pacote de café, um cartão)
   que muda a cada etapa: cresce, gira, se abre, viaja pela página. Sem herói, vira "site com animações".
2. **Narrativa pela rolagem.** Cada parte da página é um capítulo: fundo de cor própria, uma frase gigante
   em letra grossa ATRÁS do objeto (o objeto cobre parte das letras — isso dá profundidade), e o objeto
   faz algo novo. Tudo é ligado à rolagem: rolar para trás desfaz.
3. **Acabamento.** Rolagem suave, transições lentas ("expo"), preloader, cursor próprio, botão magnético,
   nada travando, e funcionando bem no celular.

**Dois modos, a mesma técnica:** *site* (a rolagem dirige a história) e *apresentação* (a troca de slide
dirige: setas, clique, passador; tela cheia no navegador). O 3D, as camadas da tela e o estado são iguais;
muda só quem anima o estado (`rolagem.js` × `slides.js`). Para slides, leia `references/apresentacoes.md`
e comece de `assets/kit-slides/`.

O site também precisa **servir para algo**: o 3D guia, mas o conteúdo (textos, números, botões) tem que
ser legível e útil — a lição do site da Caixa (ver `references/estilos-de-referencia.md`).

**Site bonito que não funciona não serve.** Todo site sai com texto que vende (`references/design-e-texto.md`),
acessível (`references/acessibilidade.md`), rápido em qualquer celular (`references/robustez-e-desempenho.md`) e,
quando for publicado, com SEO, privacidade e entrega certas (`references/publicar-e-entregar.md`) e
**seguro** (`references/seguranca.md`: contas, chaves, cabeçalhos, formulários, envio de arquivos, domínio).
Site de **negócio local** (lava-jato, barbearia, oficina…): siga também `references/negocio-local.md`.

## Fluxo de trabalho (siga nesta ordem)

### 0. Entender a referência
Se o usuário mandar vídeo do Instagram/TikTok, você consegue vê-lo: abra no navegador do app, feche o aviso
de login e controle o `<video>` por JavaScript para capturar quadros (receita em
`references/qualidade-e-testes.md`, seção "Ver vídeos de referência"). Leia também a legenda: muitas vezes
o nome do site ou das ferramentas está lá. Se mandarem o link do site, abra e role você mesmo.
Descreva ao usuário o que viu (objeto, transições, cores, tipografia) antes de propor.
Se o site for de um cliente ou negócio, faça antes o briefing de `references/publicar-e-entregar.md` (seção 1).

### 1. Roteiro + "prompt do projeto"
Antes de qualquer código, escreva um `PLANEJAMENTO.md` na pasta do site com um **PROMPT DO PROJETO**
completo (modelo pronto em `references/tutorial.md`): a ideia, o roteiro seção por seção (o que o objeto
faz, cor do fundo, frase gigante), as camadas da tela, a técnica do objeto, a organização dos arquivos,
as regras de qualidade e o jeito de trabalhar. Escreva o roteiro já com o texto de cada seção, seguindo
a estrutura de `references/design-e-texto.md` (abertura com benefício, prova, oferta, ação). Isso vira o contrato do projeto e o "prompt de retomada"
quando a conversa mudar. Mostre o plano ao usuário e espere o ok.

### 2. Base do projeto
- Copie `assets/kit-inicial/` para a pasta do site. É um site mínimo que já funciona (camadas, preloader,
  rolagem suave, linha do tempo, câmera por pontos, objeto 3D, versão única). Construa em cima dele.
- Crie um **servidor de teste** (`.claude/launch.json` + `preview_start`) — sem ele o navegador do app
  mostra a página parada e você não vê as animações.
- `git init` na pasta e um commit por camada: o usuário pode voltar a qualquer ponto.

### 3. Construir em camadas, uma por vez
| Camada | O que entra | Pronto quando |
|---|---|---|
| 1 | Objeto-herói básico + rolagem + fundo e frases das primeiras seções | o objeto reage à rolagem e "desfaz" ao voltar |
| 2 | As transformações do objeto (crescer, abrir, girar) + câmera passando por pontos | cada seção tem seu momento, sem saltos |
| 3 | Conteúdo: painéis, números, gráficos, botões (de preferência saindo do 3D), com `design-e-texto.md` | dá para ler e entender o conteúdo; um botão principal claro |
| 4 | Acabamento: detalhes do objeto, celular, cursor, botão magnético, versão sem 3D, desempenho, acessibilidade | checklists de `qualidade-e-testes.md`, `acessibilidade.md` e `robustez-e-desempenho.md` ok |

Ao fim de cada camada: teste no navegador (prints em várias posições da rolagem, notebook e celular,
console sem erros), corrija, gere a versão única, abra para o usuário, faça o commit, atualize o
PLANEJAMENTO e **espere o ok antes da próxima camada**.

### 4. Publicar e entregar (só quando o usuário pedir)
Siga `references/publicar-e-entregar.md`: `<head>` completo (SEO e compartilhamento), formulário/WhatsApp,
analytics sem cookies, página de Privacidade, hospedagem grátis + domínio no nome do cliente, checklist final
e Lighthouse no celular, mais o checklist de `references/seguranca.md`. Publicar é ação externa: confirme antes.

## Decisões padrão (use, a menos que haja motivo)

- **Ferramentas:** Three.js (3D) + GSAP com ScrollTrigger (animação presa à rolagem) + Lenis (rolagem
  suave), tudo por CDN com versão fixa, sem instalar nada. Detalhes, versões e alternativas
  (React Three Fiber, Spline, modelos .glb, Theatre.js) em `references/ferramentas.md`.
- **Arquivos separados + versão única:** desenvolva em `index.html` + `css/` + `js/` (módulos) e gere um
  HTML único com `gerar_versao_unica.py` para abrir com dois cliques, sem servidor.
- **Objeto por código (procedural) quando ele precisa crescer ou se transformar.** Um modelo baixado
  já vem pronto e não cresce. Use modelo `.glb` quando o objeto for um produto específico e rígido.
- **Paleta clara e viva por padrão**, com as cores da marca só em textos, destaques e dados. Fundo escuro
  só se a referência pedir — usuários reclamam de "cores mortas".
- **Dados de exemplo** num arquivo só (`js/dados-exemplo.js`), com o selo "dados de exemplo" na tela.
  Dados pessoais reais (clientes, pacientes, funcionários) nunca vão para o site.

## Regras de ouro (aprendidas no projeto real — o porquê está em `references/receitas.md`)

1. **Um estado compartilhado** (`js/estado.js`): a rolagem só escreve números de 0 a 1; o 3D e os painéis
   só leem. Tudo vira função desses números → rolar para trás desfaz sozinho, sem código extra.
2. **Uma linha do tempo só**, presa à página inteira, medida em vh e casada com a altura das seções no CSS.
   Ao criar uma seção, some as alturas e ajuste `FIM_DA_ROLAGEM`.
3. **Texto atrás, 3D na frente:** as frases são HTML num elemento fixo ATRÁS de um canvas transparente.
   Nada de truque de recorte.
4. **Câmera por pontos** (posição + alvo) numa curva Catmull-Rom "centripetal"; pontos calculados a partir
   do próprio objeto; uma lista separada para o celular (lá o conteúdo fica embaixo).
5. **Crie a geometria uma vez; anime no shader** (crescimento por atributo `aDist`, vento, cores).
   Nunca crie objetos dentro do loop de desenho.
6. **Do 3D para a tela e de volta:** para algo "voar" do objeto até um painel HTML, projete o ponto da tela
   para o mundo a uma distância fixa da câmera (receita "Folhas que viram gráfico").
7. **Sem bloom em fundo claro** (lava a imagem e quebra o texto atrás do canvas transparente).
8. **Fonte Syne:** não use `-webkit-text-stroke` (mostra linhas internas); use cor cheia no destaque.
   Letras escondidas para revelar: `yPercent: 150` (com 110 os acentos aparecem na borda).
9. **Teste de verdade:** prints em cada seção, notebook (1440×900) e celular (375×812), console limpo,
   e meça o tempo por quadro com `window.__medirQuadro()` (a contagem de fps não vale com o painel do
   navegador escondido).
10. **Não copie marcas reais.** As referências (Pilão, Caixa…) ensinam técnica; o site usa a identidade
    do usuário. Nada de logo, nome ou layout de terceiros.

## Mapa desta skill

| Arquivo | Quando ler |
|---|---|
| `references/tutorial.md` | Início de todo projeto: passo a passo completo + modelo do PROMPT DO PROJETO |
| `references/ferramentas.md` | Escolher bibliotecas, versões de CDN, alternativas, onde achar modelos 3D e inspiração, onde publicar |
| `references/receitas.md` | Ao escrever código: cada efeito com o código que funciona (crescimento no shader, frase atrás, câmera, folhas que viram gráfico, painel, rótulo, preloader, cursor, botão magnético…) |
| `references/estilos-de-referencia.md` | Ao analisar ou propor um estilo: os padrões dos sites de referência e como fazer cada um |
| `references/qualidade-e-testes.md` | Ao testar e entregar: checklist, scripts de teste, ver vídeos de referência, armadilhas |
| `references/apresentacoes.md` | Quando o pedido for slides/apresentação: como funciona, controles, levar para PowerPoint/PDF/vídeo |
| `references/design-e-texto.md` | No roteiro e na camada 3: estrutura do texto que vende, tipografia, cor, espaço, erros de site amador |
| `references/acessibilidade.md` | Na camada 4: teclado, contraste, leitor de tela, reduzir movimento, como testar |
| `references/robustez-e-desempenho.md` | Na camada 4: metas de velocidade, imagens, 3D que se adapta ao aparelho, iPhone/Safari, falhas de WebGL |
| `references/publicar-e-entregar.md` | Site de cliente ou para publicar: briefing, SEO, formulários, LGPD, hospedagem, domínio, checklist final, entrega |
| `references/seguranca.md` | Antes de publicar ou vender, e sempre que houver formulário, envio de arquivo, login ou banco: contas com 2FA, segredos, cabeçalhos/CSP, os 7 ataques de upload, domínio, o que fazer se invadirem |
| `references/negocio-local.md` | Site para vender um serviço local: 3D do serviço, agendar pelo WhatsApp, painel do dono, aparecer no Google e nas IAs |
| `references/modelos-3d.md` | Quando precisar de um modelo 3D: foto → 3D com IA, bibliotecas, escaneamento, deixar leve |
| `references/efeitos-premiados.md` | Ao escolher um efeito de destaque: receitas curtas dos sites premiados |
| `assets/kit-inicial/` | Copiar para começar um site novo |
| `assets/kit-slides/` | Copiar para começar uma apresentação (mesmo 3D, navegação por slides) |
| `assets/exemplo-ipe/` | Exemplo completo (4 camadas, empresa fictícia "Viveiro Exemplo") para consultar como algo foi feito |
