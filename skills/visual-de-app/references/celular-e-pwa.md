# Celular e PWA (app instalável que parece app de loja)

A maioria das pessoas vai usar o app no celular, com uma mão, às vezes sem internet. PWA (app web
instalável) é o site que vira ícone na tela do celular, abre em tela cheia, manda notificação e funciona
offline. Bem feito, ninguém percebe que não veio da loja.

## Índice
1. Toque e polegar
2. Bordas do aparelho e altura da tela
3. Teclado
4. Manifesto e ícones
5. Instalar
6. Notificações
7. Offline e dados guardados
8. Atualização do app
9. Checklist

## 1. Toque e polegar
- Alvo de toque com pelo menos 44×44 px (ideal 48), com 8 px entre alvos vizinhos.
- Ação principal na metade de baixo da tela (zona do polegar); ações perigosas longe dela.
- Não existe "passar o mouse" no celular: nada importante só no `:hover`. Use `@media (hover: hover)` para
  efeitos de mouse.
- Gestos (arrastar para apagar, puxar para atualizar) são atalhos: sempre há um botão que faz o mesmo.
- Toque precisa de resposta visual imediata (`:active` com leve escurecimento ou escala 0,98).
- `touch-action: manipulation` nos botões evita o atraso do toque duplo; nada de bloquear o zoom da página.

## 2. Bordas do aparelho e altura da tela
- Viewport com `viewport-fit=cover` e respeito às áreas seguras (entalhe, barra de gestos):
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  ```
  ```css
  .barra-inferior{ padding-bottom: calc(var(--e-2) + env(safe-area-inset-bottom)); }
  .topo{ padding-top: env(safe-area-inset-top); }
  ```
- Altura de tela cheia com `100dvh` (acompanha a barra do navegador que aparece e some), não `100vh`.
- Barra inferior fixa + conteúdo com espaço embaixo do tamanho dela, para o último item não ficar escondido.
- `overscroll-behavior: contain` em listas e folhas, para não puxar a página inteira junto.

## 3. Teclado
- Campos com fonte de **16 px ou mais**: abaixo disso o iPhone dá zoom sozinho ao tocar no campo.
- O campo focado não pode ficar atrás do teclado: rolar até ele ao focar e esconder a barra inferior
  enquanto o teclado está aberto (o `visualViewport` avisa a mudança de altura).
- `enterkeyhint` certo ("next" entre campos, "done" ou "send" no último).
- Teclado numérico/decimal e `autocomplete`: ver `telas-e-estados.md`, seção 4.

## 4. Manifesto e ícones
Arquivo `manifest.webmanifest` (ou gerado pelo `vite-plugin-pwa`):
```json
{
  "id": "/",
  "name": "Nome completo do app",
  "short_name": "Nome curto",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "background_color": "#f7f8fa",
  "theme_color": "#1f9d6b",
  "lang": "pt-BR",
  "icons": [
    { "src": "/pwa-192x192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/pwa-512x512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/maskable-icon-512x512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ],
  "screenshots": [
    { "src": "/telas/celular-1.png", "sizes": "1080x1920", "type": "image/png", "form_factor": "narrow" },
    { "src": "/telas/computador-1.png", "sizes": "1920x1080", "type": "image/png", "form_factor": "wide" }
  ]
}
```
- Ícone **maskable** com o desenho dentro da área segura central (~80%): o Android corta em círculo,
  quadrado arredondado etc. Gerar a partir de um SVG (`@vite-pwa/assets-generator` ou maskable.app).
- `apple-touch-icon` de 180×180 para o iPhone.
- `screenshots` deixa a janela de instalação do Chrome mais rica (prints sem dados sensíveis).
- Com app publicado numa subpasta (ex.: GitHub Pages), `start_url` e `scope` com a subpasta.

## 5. Instalar
- **Android e computador (Chrome, Edge):** o evento `beforeinstallprompt` permite mostrar o **seu** botão
  "Instalar app" no momento certo (depois de a pessoa usar e gostar, ou no perfil), não no primeiro segundo.
- **iPhone (Safari):** não há botão automático. Mostre, uma vez e de forma discreta, como instalar:
  Compartilhar → "Adicionar à Tela de Início". Detectar se já está instalado:
  `matchMedia("(display-mode: standalone)").matches` (e `navigator.standalone` no iPhone).
- Depois de instalado, o convite some para sempre.

## 6. Notificações
- **Pedir permissão só depois de um gesto e de explicar o valor**: um cartão "Quer um lembrete de água a cada
  2 horas?" com botão "Ativar lembretes" → aí sim `Notification.requestPermission()`. Pedir ao abrir o app
  leva a "Bloquear", e bloqueado quase nunca volta.
- **iPhone e iPad:** notificação de app web só funciona com o app **instalado na tela de início** (iOS 16.4
  ou mais novo). No Safari comum, explique que precisa instalar antes.
- Preferências finas no app (quais lembretes, horários, silêncio à noite) e um botão de testar.
- Texto curto, útil e sem dado sensível; tocar na notificação abre a tela certa.
- Se a pessoa bloqueou: mostre como liberar nas configurações do navegador, sem insistir.
- A parte de servidor (chaves VAPID, envio, segurança) fica na skill `seguranca-web`, `apps.md`.

## 7. Offline e dados guardados
- **Casca do app em cache** (HTML, CSS, JS, fontes, ícones) pelo service worker: o app abre mesmo sem
  internet. Com Vite: `vite-plugin-pwa` (usa o Workbox) faz isso.
- **Dados da API:** leitura "rede primeiro, cache se falhar" para o que muda (diário, treino); "cache
  primeiro" para o que quase não muda (catálogos, tabelas de alimentos).
- **Gravar sem internet:** guardar o registro numa fila local (IndexedDB) e enviar quando a internet voltar;
  o item aparece na hora com um selo "aguardando envio". O envio automático em segundo plano (Background
  Sync) não existe no Safari nem no Firefox: reenviar também ao abrir o app e ao voltar a conexão.
- Faixa discreta de "sem internet", sem bloquear a tela.
- **iPhone:** dados guardados por um site **não instalado** podem ser apagados após alguns dias sem uso; no
  app instalado na tela de início, não. Mais um motivo para convidar a instalar quem usa todo dia.
- Nada de dado sensível em cache de quem saiu da conta: ao sair, limpar caches e filas da pessoa.

## 8. Atualização do app
- Versão nova publicada → o service worker baixa em segundo plano e o app mostra "Nova versão disponível ·
  Atualizar" (no `vite-plugin-pwa`: `registerType: "prompt"`). Atualizar sozinho no meio de um formulário
  perde o que a pessoa digitou.
- Mudança que quebra a API antiga: a API aceita a versão anterior por um tempo, ou o app força atualizar
  com aviso.

## 9. Checklist
- [ ] Alvos de toque ≥ 44 px; ação principal na zona do polegar; nada só no hover
- [ ] Áreas seguras respeitadas; `100dvh`; último item não fica atrás da barra
- [ ] Campos com fonte ≥ 16 px; campo focado visível acima do teclado
- [ ] Manifesto completo, ícone maskable, `apple-touch-icon`, `theme-color` claro e escuro
- [ ] Convite de instalar no momento certo (botão próprio no Android/computador; instrução no iPhone)
- [ ] Permissão de notificação só depois de explicar e de um toque; testada no iPhone instalado
- [ ] Abre offline; registra offline com fila; faixa de "sem internet"
- [ ] Aviso de nova versão sem perder o que estava sendo digitado
