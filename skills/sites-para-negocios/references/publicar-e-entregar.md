# Publicar e entregar (do briefing ao site no ar)

Para sites de clientes ou para publicar de verdade. Publicar é ação externa: sempre confirmar com o usuário
antes, e nunca publicar dados pessoais reais sem autorização.

## Índice
1. Briefing do cliente
2. O que pedir ao cliente
3. SEO técnico (o `<head>` completo)
4. Formulários e contato
5. Medir visitas sem cookies
6. LGPD e páginas obrigatórias
7. Hospedagem e domínio
8. Checklist final antes de publicar
9. Entrega ao cliente e manutenção

## 1. Briefing do cliente (perguntas que mudam o projeto)
- O negócio em uma frase; o que mais vende; o que diferencia dos concorrentes.
- Quem é o cliente dele (idade, bairro, como chega: Instagram, Google, indicação).
- **A ação principal** do site (agendar, chamar no WhatsApp, pedir orçamento, comprar, visitar a loja).
- Serviços e preços; horário; endereço; área atendida.
- Identidade visual (logo, cores, fontes) e 2–3 sites de que gosta e o porquê.
- Prazo, o que já existe (domínio, Instagram, Perfil da Empresa no Google) e quem vai cuidar do site depois.
Registrar as respostas no `PLANEJAMENTO.md` (seção "O que eu quero").

## 2. O que pedir ao cliente
- Logo em vetor (SVG/PDF) ou PNG grande com fundo transparente.
- 10–20 fotos reais (fachada, equipe, serviço sendo feito, antes/depois), com autorização de quem aparece.
- Textos e preços conferidos por ele; avaliações reais (prints do Google) com permissão para usar.
- Dados oficiais: nome, CNPJ (se tiver), endereço, telefone/WhatsApp, e-mail, redes.
- Acesso ou decisão sobre o domínio (ver seção 7).

## 3. SEO técnico (o `<head>` completo)
```html
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Serviço em Cidade – Nome do Negócio</title>                         <!-- até ~60 caracteres -->
<meta name="description" content="Benefício + serviço + cidade + chamada. Até ~155 caracteres.">
<link rel="canonical" href="https://www.dominio.com.br/">
<meta name="theme-color" content="#cor-do-fundo">
<!-- compartilhar no WhatsApp/Instagram/LinkedIn -->
<meta property="og:type" content="website">
<meta property="og:title" content="Nome do Negócio – serviço em Cidade">
<meta property="og:description" content="Mesma ideia da description.">
<meta property="og:image" content="https://www.dominio.com.br/og.jpg">   <!-- 1200×630, < 300 KB -->
<meta property="og:url" content="https://www.dominio.com.br/">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">
<!-- ícones -->
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">                <!-- 180×180 -->
<link rel="manifest" href="/site.webmanifest">
<!-- dados estruturados: ver negocio-local.md -->
</head>
```
- A imagem `og.jpg`: um print bonito da abertura do site com o nome do negócio legível. Testar o link no
  WhatsApp (mandar para si mesmo) antes de entregar.
- `robots.txt` (`User-agent: *` / `Allow: /` / `Sitemap: https://…/sitemap.xml`) e `sitemap.xml` com as páginas.
- Para as IAs: arquivo opcional `llms.txt` na raiz com um resumo em texto do negócio (o que faz, onde, preços,
  contato). Não garante nada, mas é barato.
- Uma página = um assunto. Site de uma página só está ok para negócio local; serviços muito diferentes
  merecem páginas próprias ("/lavagem-a-seco", "/polimento").
- Depois de publicar: cadastrar no **Google Search Console** (e Bing Webmaster Tools) e enviar o sitemap.

## 4. Formulários e contato
- Sem servidor, opções grátis: **WhatsApp com mensagem montada** (melhor para negócio local), **Web3Forms** ou
  **Formspree** (mandam o formulário para o e-mail), Netlify Forms (se hospedar na Netlify).
- Contra spam: campo escondido "armadilha" (honeypot) + o filtro do serviço. Evitar CAPTCHA chato.
- Mostrar confirmação clara ("Recebemos! Respondemos em até 1 hora útil").
- Pedir só os dados necessários (nome, telefone, serviço). Ver LGPD abaixo.

## 5. Medir visitas sem cookies
- **Cloudflare Web Analytics** ou **GoatCounter**: grátis, sem cookies, sem banner de consentimento.
- Medir os cliques que importam (botão WhatsApp, Agendar) como eventos.
- Google Analytics usa cookies: só se o cliente exigir, e aí precisa de aviso de cookies com opção de recusar.

## 6. LGPD e páginas obrigatórias
(Orientação prática, não é consultoria jurídica.)
- Site com formulário ou WhatsApp coleta dado pessoal: ter uma **página de Privacidade** curta dizendo quais
  dados coleta, para quê, quanto tempo guarda, com quem compartilha (ex.: serviço de formulário) e o contato
  para a pessoa pedir exclusão.
- Sem cookies de rastreamento → não precisa de banner. Com cookies de rastreamento → banner com "Recusar"
  tão fácil quanto "Aceitar".
- Fotos de pessoas (equipe, clientes): só com autorização.
- Rodapé: nome/razão social, CNPJ se tiver, endereço, contato, link da Privacidade, ano.

## 7. Hospedagem e domínio
| Opção | Bom para | Custo |
|---|---|---|
| **Cloudflare Pages** | site estático rápido no Brasil, analytics junto | grátis |
| **Netlify** | formulário embutido, deploy arrastando a pasta | grátis (limites generosos) |
| **GitHub Pages** | portfólio, projetos abertos (não deixa configurar cabeçalhos de segurança: evitar para cliente) | grátis |
| **Vercel** | sites com framework (Next) | grátis para uso pessoal; uso comercial pede plano pago |
- Domínio `.com.br` no **Registro.br** (cerca de R$ 40/ano), **no nome/CPF/CNPJ do cliente**: o domínio é
  dele, não seu. Apontar o DNS para a hospedagem e ativar HTTPS (automático nas opções acima).
- E-mail com o domínio: Zoho Mail (plano grátis) ou Google Workspace (pago), se o cliente quiser.
- Publicar a **pasta com arquivos separados** (não a versão única), para o navegador guardar em cache cada parte.
- **Site com build** (Astro, Next, React): ligar a hospedagem ao repositório do GitHub; ela roda o
  `npm run build` a cada envio e publica a pasta gerada (`dist/` ou a do framework), com uma prévia para cada
  mudança antes de ir ao ar. Variáveis secretas no painel da hospedagem, nunca no repositório.
- **Sistema com banco ou API** (níveis 3 e 4 de `escolher-a-tecnologia.md`): banco e API também com teto de
  gasto, backup e alertas ligados antes de entregar (skill `seguranca-web`, `apps.md`).

## 8. Checklist final antes de publicar
- [ ] Site 3D: checklist de `qualidade-e-testes.md` da skill `sites-imersivos-3d` ok (console, prints, celular, reduzir movimento, sem 3D)
- [ ] Lighthouse no celular: Desempenho ≥ 80, Acessibilidade ≥ 95, Boas práticas ≥ 95, SEO 100
- [ ] Teclado e contraste ok (skill `qualidade-web`)
- [ ] `<head>` completo: title, description, canonical, OG com imagem, favicon, manifest
- [ ] JSON-LD validado (negócio local); `robots.txt` e `sitemap.xml`
- [ ] Todos os links e botões testados (WhatsApp abre com a mensagem certa; telefone liga; mapa abre)
- [ ] Formulário enviado de teste e recebido
- [ ] Textos revisados (ortografia, preços, horário, endereço) **e aprovados pelo cliente**
- [ ] Nada de "dados de exemplo", lorem ipsum ou selo de teste esquecido
- [ ] Página de Privacidade e rodapé completos
- [ ] Testado em celular real (Android e, se possível, iPhone)
- [ ] Link compartilhado no WhatsApp mostra imagem e título certos
- [ ] Analytics recebendo a primeira visita
- [ ] Checklist de segurança (skill `seguranca-web`, seção 11) ok

## 9. Entrega ao cliente e manutenção
- Entregar: link do site, acessos (hospedagem, domínio, analytics) **no e-mail do cliente**, com 2FA ligado
  e você como convidado (ver a skill `seguranca-web`), e um guia de 1
  página "como pedir mudança" (o que é fácil mudar: textos, preços, fotos).
- Guardar o projeto num repositório (privado) com o histórico; a pasta com `PLANEJAMENTO.md` atualizado.
- Depois de 1 semana: conferir Search Console (indexado?), analytics (cliques no WhatsApp) e corrigir o que
  aparecer.
- Manutenção comum: atualizar preços/fotos, renovar o domínio todo ano, revisar se as bibliotecas por CDN
  continuam no ar.
