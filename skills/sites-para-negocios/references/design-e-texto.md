# Direção de arte e texto que vende

O visual (3D ou não) chama a atenção; o que faz a pessoa **entender e agir** é o design e o texto. Ler ao
escrever o roteiro e de novo ao montar o conteúdo (no site 3D: camadas 1 e 3).

## Índice
1. Texto: a estrutura que funciona
2. Hierarquia e tipografia
3. Cor
4. Espaço e grade
5. Imagens e ícones
6. Movimento com intenção
7. Erros que deixam o site "amador"

## 1. Texto: a estrutura que funciona
Cada seção responde uma pergunta da pessoa, nesta ordem:
| Seção | Pergunta da pessoa | O que escrever |
|---|---|---|
| Abertura | "O que é isso e é para mim?" | Frase de **benefício** em até 8 palavras + subtítulo de 1 linha com o que é e onde ("Lava-jato em Betim") + botão principal |
| Problema / desejo | "Por que eu preciso?" | 1 frase que a pessoa diria ("Sem tempo de lavar o carro no fim de semana?") |
| Como funciona | "Como é?" | 3 passos curtos, com verbo ("Agende", "Deixe o carro", "Retire brilhando") |
| Prova | "Posso confiar?" | números reais, avaliações, fotos reais, anos de mercado, clientes atendidos |
| Oferta | "Quanto custa?" | serviços com preço ou "a partir de"; o mais vendido destacado |
| Ação | "Como faço agora?" | 1 botão principal, repetido; contato e endereço |

Regras:
- **Benefício antes de característica**: "Seu carro pronto em 40 minutos" > "Equipamento de alta pressão".
- Frase gigante (no site 3D, atrás do objeto) = 1 a 3 palavras fortes. A explicação vai no texto menor.
- Um botão principal por tela, com verbo e resultado: "Agendar lavagem", não "Saiba mais".
- Texto de quem fala com a pessoa ("você"), frases curtas, sem jargão.
- Nunca inventar número, avaliação ou cliente: sem dado real, use o selo "dados de exemplo".

## 2. Hierarquia e tipografia
- Escala de tamanhos com `clamp()` (cresce com a tela e nunca quebra):
  ```css
  :root{
    --t-gigante: clamp(3.5rem, 13vw, 14rem);  /* frase atrás do objeto */
    --t-h1:      clamp(2.4rem, 6vw, 5.5rem);
    --t-h2:      clamp(1.8rem, 3.6vw, 3.2rem);
    --t-h3:      clamp(1.25rem, 2vw, 1.6rem);
    --t-texto:   clamp(1rem, 1.05vw, 1.125rem);
    --t-pequeno: .875rem;
  }
  body{font-size:var(--t-texto);line-height:1.55}
  p{max-width:62ch}            /* linha legível: 45 a 75 caracteres */
  h1,h2{line-height:1.02;text-wrap:balance}
  p{text-wrap:pretty}
  ```
- **Duas fontes no máximo**: uma de impacto (títulos) + uma neutra (texto). Pares que funcionam (Google Fonts):
  | Clima | Títulos | Texto |
  |---|---|---|
  | Editorial forte (padrão) | Syne 800 | Inter |
  | Elegante / premium | Fraunces ou Playfair Display | Inter ou Manrope |
  | Tecnológico | Space Grotesk | Inter |
  | Amigável / local | Bricolage Grotesque ou Outfit | DM Sans |
  | Esportivo / carro | Archivo Black ou Anton (maiúsculas) | Archivo |
- Carregar só os pesos usados; `display=swap`. Números em tabela: `font-variant-numeric: tabular-nums`.

## 3. Cor
- Fórmula **60 / 30 / 10**: 60% fundo (claro e vivo por padrão), 30% cor de apoio (cartões, seções), 10% cor de
  destaque (botão principal, números). O destaque é a cor da marca.
- Sem identidade visual: partir de 1 cor que combine com o negócio e gerar a paleta
  (Realtime Colors, Coolors, Huemint). Testar o contraste antes (skill `qualidade-web`, `acessibilidade.md`).
- Cores como variáveis (`--fundo`, `--texto`, `--destaque`…) num lugar só; o fundo por seção também.
- Botão principal: a cor mais forte da página e **só ele** usa essa cor.

## 4. Espaço e grade
- Espaçamentos múltiplos de 8 px (8, 16, 24, 32, 48, 64, 96, 128). Seções com muito respiro (≥ 96 px no
  computador, ≥ 64 px no celular).
- Grade de 12 colunas no computador, 4 no celular; margem lateral de pelo menos 16 px no celular.
- Alinhar tudo a poucas linhas verticais. Desalinhamento de poucos pixels é o que mais denuncia site amador.
- Elementos relacionados perto; grupos diferentes, longe (proximidade explica sem texto).

## 5. Imagens e ícones
- Fotos **reais do cliente** valem mais que banco de imagens. Pedir boas fotos (luz do dia, celular deitado).
- Mesmo tratamento em todas (mesmo corte, mesma temperatura de cor, mesmo arredondamento de canto).
- Ícones de uma família só (Lucide, Phosphor, Tabler), mesma espessura de traço.
- Formato e peso: skill `qualidade-web`, `desempenho.md` (AVIF/WebP, `srcset`, tamanho fixo).

## 6. Movimento com intenção
- Todo movimento conta algo: entra o que importa, sai o que já foi dito. Sem animação "porque sim".
- Durações: microinteração 150–250 ms; entrada de texto 600–900 ms; transição de capítulo pela rolagem.
- Curvas: `expo.out` / `power3.out` para entrar, `power2.in` para sair. Nada linear.
- Escalonar (`stagger` 0,04–0,08 s) listas e letras; nunca tudo ao mesmo tempo.
- O conteúdo importante nunca pode depender de a animação terminar para ser lido.

## 7. Erros que deixam o site "amador"
- Muitas fontes, cores ou tamanhos diferentes.
- Texto em cima de imagem/3D sem contraste.
- Botões de estilos diferentes para a mesma ação.
- "Saiba mais" em todo lugar; nenhum preço; sem endereço ou contato.
- Margens irregulares no celular; texto encostando na borda.
- Ícones de famílias misturadas; fotos de banco de imagem óbvias.
- Rolagem longa demais sem conteúdo (cada 100vh precisa de um motivo).
- Rodapé esquecido: precisa de contato, endereço, redes, CNPJ (se tiver), link da privacidade e o ano.
