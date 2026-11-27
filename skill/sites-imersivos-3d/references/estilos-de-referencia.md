# Estilos de referência: o que cada um ensina e como fazer

Analisados quadro a quadro em reels e posts (nov/2026) e no projeto do ipê (`assets/exemplo-ipe/`). Use como vocabulário
para conversar com o usuário ("quer algo tipo Caixa ou tipo Pilão?") e como receita de coreografia.
Lembre: são referências de TÉCNICA. Nunca reproduza marca, logo, texto ou layout de terceiros.

## 1. "Pilão": objeto central que se transforma
**O que acontece:** um objeto fica no centro da tela durante a página inteira e muda a cada parte
(pilão de madeira → xícara de café → pacote). Cada parte tem fundo de uma cor (branco, vermelho, amarelo,
preto) e uma frase GIGANTE em letra grossa, maiúscula, ATRÁS do objeto. O objeto cobre parte das letras.
Grãos de café voam em volta.
**Como fazer:** camadas da tela (receita 2), frase por seção (5), fundo interpolado (6), estado com um
número por transformação. Troca de objeto: dois objetos no mesmo lugar com escala/opacidade cruzadas, ou um
objeto procedural que muda de forma pelo shader. Partículas temáticas em volta (14).
**Quando usar:** produto, marca, símbolo forte. É o estilo-base desta skill.

## 2. "Caixa": o objeto viaja pela página
**O que acontece:** um cartão 3D atravessa um site "normal". Gira, vira de costas, entra num celular
("pagamento aprovado"), pousa ao lado de cada seção (texto, fotos, botões, menu completo). O resto é
conteúdo útil e legível.
**Como fazer:** o objeto tem pontos de destino por seção (como a câmera, mas para o objeto: posição +
rotação), e o conteúdo é HTML comum que rola. Para "entrar" em algo (celular), use um elemento HTML como
moldura e alinhe o objeto ao retângulo dele projetando a tela no mundo (receita 12).
**Lição:** o 3D guia, o conteúdo informa. Ótimo para sites institucionais que precisam vender/explicar.

## 3. "Vista explodida": o objeto se abre em partes
**O que acontece:** um sanduíche se separa em camadas e os ingredientes (tomate, alface, carne) orbitam
em volta conforme a rolagem; depois se juntam de novo.
**Como fazer:** cada parte tem posição "montada" e "explodida"; a rolagem dá um número 0 → 1; cada parte
faz `lerp` com atraso próprio + arco em espiral (`sin(π·t)`) + rotação. Foi assim que nasceram as
"flores que viram gráfico" do ipê (receita 12): as partes não só se abrem, elas VIRAM o conteúdo.
**Quando usar:** produto com componentes, explicar "do que é feito", transformar o 3D em dados.

## 4. "Portfólio líquido": gradiente vivo + tipografia enorme
**O que acontece:** fundo escuro com uma mancha de cor líquida (laranja → azul) que se mexe devagar;
nome enorme em fonte fina; poucas palavras.
**Como fazer:** um plano em tela cheia com shader de ruído (simplex) misturando 2–3 cores, ou uma
esfera deformada por ruído (o "blob" do kit inicial) desfocada; texto grande por cima.
**Quando usar:** portfólio pessoal, abertura de seção. Combina com o estilo 1 na abertura.

## 5. "Lusion": acabamento de estúdio
**O que acontece:** WebGL em tela cheia, objetos com materiais ricos (vidro, metal, líquido), física,
transições entre páginas, som opcional, cursor que interage com o 3D.
**Como fazer (o que dá sem modelador 3D):** materiais `MeshPhysicalMaterial` (transmissão, clearcoat),
shaders de ruído, partículas em grande número com `InstancedMesh`/`Points`, parallax do mouse na câmera,
preloader com contador, botão magnético, rolagem suave. Modelos complexos precisam de `.glb`.

## 6. "Ipê" (projeto desta skill): crescimento + dados
**O que acontece:** semente → raízes e tronco crescendo com a rolagem → cinco galhos, um por parte, cada um
acende, solta flores que voam e viram o gráfico do painel → copa cheia ao vento, tudo aceso → botão
"ver crescer de novo".
**Como fazer:** é o `assets/exemplo-ipe/` completo. Receitas 7, 8, 9, 11, 12, 13.
**Quando usar:** histórias de crescimento (instituição, empresa, carreira, processo), apresentar indicadores.

## Padrões visuais que se repetem em todos
- **Tipografia:** uma fonte display grossa e larga (Syne 800, maiúsculas, `letter-spacing: -.045em`,
  `line-height: .88`) + uma fonte de texto neutra (Inter). Números grandes nos dados.
- **Ritmo:** cada parte tem entrada → momento parado (para ler) → saída. Movimentos `expo`/`power` suaves;
  nada linear e nada rápido demais.
- **Cor:** uma cor de fundo por capítulo; cor da marca nos destaques; fundo claro e vivo por padrão.
- **Vidro:** cartões com `backdrop-filter: blur()` e borda fina por cima do 3D.
- **Microinterações:** cursor próprio, botão magnético, links com sublinhado que corre, rótulos com pulso.
