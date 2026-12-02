# Acessibilidade (o site funciona para todo mundo)

Site imersivo costuma falhar aqui: o conteúdo fica "preso" no 3D e na animação. No Brasil a Lei Brasileira
de Inclusão (Lei 13.146/2015, art. 63) pede sites acessíveis; e o que é acessível também ranqueia melhor no
Google e é lido melhor pelas IAs. Meta: **WCAG 2.2 nível AA**.

## 1. Estrutura
- `<html lang="pt-BR">`, um `<h1>` só, títulos em ordem (`h2` → `h3`), `<header>`, `<nav>`, `<main>`, `<footer>`.
- Primeiro item focável: link "Pular para o conteúdo" (`<a class="pular" href="#conteudo">`), visível ao focar.
- Todo o conteúdo (frases, números dos painéis, textos dos gráficos) existe como **texto HTML**. O canvas é
  enfeite: `<canvas aria-hidden="true">`.
- Frase gigante dividida em `<span>` por letra: colocar o texto inteiro num `aria-label` do elemento-pai e
  `aria-hidden="true"` nos `<span>` (o leitor de tela lê "CRESCER", não "C R E S C E R").
- Gráfico SVG: `role="img"` + `aria-label` com o resumo ("Vendas subiram de 120 para 340 em 2026"), ou uma
  tabela escondida visualmente (classe `.so-leitor`).
  ```css
  .so-leitor{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
  ```

## 2. Teclado
- Tudo que se clica funciona com Tab + Enter/Espaço. Usar `<button>` e `<a>` de verdade, nunca `div` com clique.
- Foco visível e bonito (nunca `outline: none` sem substituto):
  ```css
  :focus-visible{outline:3px solid var(--destaque);outline-offset:3px;border-radius:6px}
  ```
- Menu aberto: foco vai para dentro, `Esc` fecha, foco volta ao botão. `aria-expanded` no botão.
- Rolagem suave (Lenis) não pode quebrar Tab, PageDown, Espaço e links de âncora: testar. Âncoras com
  `lenis.scrollTo('#id')`.
- Cursor próprio e botão magnético: só enfeite, o cursor do sistema continua funcionando por baixo no teclado.

## 3. Contraste e leitura
- Texto normal: contraste **4,5:1**; texto grande (≥ 24 px, ou 19 px em negrito) e ícones: **3:1**.
  Testar com o seletor de cor do DevTools do Edge (mostra a razão) ou WebAIM Contrast Checker.
- Texto sobre 3D ou foto: fundo de vidro (`backdrop-filter`) com cor semitransparente por trás, ou sombra suave.
- Zoom de 200% sem cortar nem sobrepor texto; tamanhos em `rem`/`clamp()`, nunca só em `px`.
- Não usar só cor para informar (ex.: verde/vermelho): somar ícone ou texto.

## 4. Movimento
- `prefers-reduced-motion: reduce` → sem rolagem suave, sem partículas/vento, sem giro contínuo, sem
  rolagem horizontal; as transições viram cortes ou fade curto. O conteúdo continua todo lá.
- Nada pisca mais de 3 vezes por segundo.
- Animação automática que dura mais de 5 s (fundo líquido, carrossel): precisa de pausa ou parar sozinha.
- Botão "Ver sem animação" (liga a versão simples) é um bom extra.

## 5. Formulários e botões
- Todo campo com `<label>` visível (placeholder não é label). `autocomplete` certo (`name`, `tel`, `email`).
- Erro explicado em texto perto do campo ("Informe o telefone com DDD"), com `aria-describedby`.
- Área de toque ≥ 44×44 px no celular; espaço entre botões.
- Links com texto que faz sentido sozinho ("Agendar pelo WhatsApp", não "clique aqui").

## 6. Imagens e mídia
- `alt` que descreve o que importa ("Carro prata saindo da lavagem, brilhando"); imagem decorativa com `alt=""`.
- Vídeo com legenda; vídeo de fundo sem som e com pausa.

## 7. Como testar (rápido)
1. Navegar o site inteiro só com o teclado (Tab, Shift+Tab, Enter, Esc).
2. Lighthouse do Edge → Acessibilidade ≥ 95.
3. Extensão axe DevTools ou WAVE: zero erros.
4. Ativar "reduzir movimento" no Windows (Configurações → Acessibilidade → Efeitos visuais → Efeitos de
   animação: desligado) e rolar o site.
5. Zoom de 200% no navegador.
6. Leitor de tela: Narrador do Windows (Ctrl + Win + Enter) lendo a abertura e um painel.
