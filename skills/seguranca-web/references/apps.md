# Segurança de sites com build, apps e APIs

Site estático tem pouca coisa para dar errado. Site com React/Next, painel com login, app com banco de dados
ou API própria é um **sistema**: guarda dados de pessoas, tem contas e às vezes cobra. É aqui que acontecem
os vazamentos que viram processo. Este guia vale para qualquer pilha (React, Next.js, Astro, Node, .NET,
Supabase, Firebase); os exemplos citam as mais comuns. Só defesa: testar apenas o próprio sistema.

## Índice
1. O mapa: o que é público e o que não é
2. Variáveis de ambiente e chaves em projeto com build
3. Login e sessão
4. Autorização: cada um só vê o que é seu
5. Validar tudo no servidor
6. Limites contra robôs e abuso
7. CORS, cabeçalhos e CSP em app
8. Dependências e a esteira (GitHub Actions)
9. Erros e logs
10. Banco de dados e backup
11. Dados sensíveis e LGPD
12. Pagamentos
13. Notificações e chamadas para fora (SSRF)
14. Testar a segurança
15. Checklist de app (antes de lançar ou entregar)

## 1. O mapa: o que é público e o que não é
```
Navegador (React, PWA)   →   API / funções no servidor   →   Banco, e-mail, pagamento, IA
    PÚBLICO: qualquer um          PRIVADO: as chaves            PRIVADO: os dados
    vê o código e as              ficam aqui, em variáveis
    variáveis do build            de ambiente
```
- Tudo que vai para o navegador (JS do build, variáveis públicas, respostas da API) pode ser lido e
  alterado por quem usa. **Regra de ouro: o navegador nunca decide nada sozinho** (preço, permissão, quem é
  o dono do dado). O servidor confere sempre.
- Botão escondido não é segurança: se a API aceita, alguém chama a API direto.

## 2. Variáveis de ambiente e chaves em projeto com build
- Variáveis com estes prefixos **vão para dentro do JavaScript público**: `VITE_` (Vite), `NEXT_PUBLIC_`
  (Next.js), `PUBLIC_` (Astro), `REACT_APP_` (Create React App). Só endereço de API, ID de analytics, chave
  pública feita para isso. Chave secreta com esses prefixos = chave vazada.
- Chaves secretas (banco, e-mail, pagamento, IA, chave privada de notificação) só no servidor ou em funções
  (edge/serverless), lidas do ambiente: `user-secrets` no .NET em desenvolvimento, `.env` fora do Git no
  Node, variáveis secretas da hospedagem e do GitHub em produção.
- `.env.example` no Git com os **nomes** das variáveis e valores falsos; `.env` de verdade no `.gitignore`
  antes do primeiro commit.
- **Supabase:** a chave pública (anon/publishable) pode ir para o navegador **porque** toda tabela tem RLS
  (regras por linha) ligada; a chave de serviço (service_role/secret) nunca. Tabela sem RLS com a chave
  pública no site = banco aberto para o mundo. **Firebase:** o mesmo vale para as regras de segurança do
  Firestore e do Storage.
- Mapas de código (source maps) fora da publicação, ou enviados só para o serviço de erros.
- Repositório que vai virar público: varrer **o histórico inteiro** atrás de segredos antes (gitleaks ou o
  secret scanning do GitHub). Achou? Troque a chave; apagar do histórico não basta.

## 3. Login e sessão
- Nunca inventar login. Usar o pronto e testado: ASP.NET Core Identity, Auth.js, Better Auth, Supabase
  Auth, Clerk, Firebase Auth.
- Senha: mínimo de 8 caracteres sem regras chatas, bloqueio das senhas vazadas mais comuns, hash forte
  (a biblioteca faz: PBKDF2, bcrypt ou Argon2). 2FA (aplicativo autenticador ou passkey) pelo menos para
  administradores.
- Sessão no navegador:
  - **Cookie `HttpOnly` + `Secure` + `SameSite=Lax`** é o mais seguro para site e app web (o JavaScript não
    lê o cookie; um XSS não rouba a sessão). Com cookie, proteção contra CSRF (o `SameSite` + token
    anti-falsificação nas ações que mudam dados).
  - **Token no `localStorage`** (comum em SPA que fala com API em outro domínio): qualquer XSS rouba o token.
    Se for esse o caminho: token de acesso curto (5–15 min), renovação com troca do token a cada uso
    (rotação, e o antigo deixa de valer), CSP rígida (seção 7) e nada de `dangerouslySetInnerHTML`.
- Sair da conta invalida a sessão no servidor; trocar a senha derruba as outras sessões.
- Recuperar senha: link de uso único que expira (15–60 min) e resposta igual para e-mail que existe ou não
  (não revela quem tem conta).
- Cadastro por convite, quando o app é fechado: código de uso único, com validade, guardado com hash.

## 4. Autorização: cada um só vê o que é seu
O erro número um de API (OWASP API Top 10: BOLA/IDOR): trocar `/api/pedidos/41` por `/api/pedidos/42` e ver
o pedido de outro cliente.
- **Toda consulta filtra pelo dono**, a partir do usuário da sessão, nunca de um ID que veio do navegador:
  `where p.UsuarioId == usuarioLogado.Id && p.Id == id`.
- Administrador é papel conferido no servidor em cada rota de administração.
- Dados compartilhados (dupla, equipe, família): regra explícita do que o outro vê (ex.: só o placar, nunca
  o dado de saúde).
- No Supabase, a autorização são as políticas de RLS: uma por tabela e por operação (ler, inserir, alterar,
  apagar), testadas com dois usuários.
- **Teste automatizado**: usuário A tenta ler, alterar e apagar algo do usuário B em cada rota → tem que dar
  404 ou 403.

## 5. Validar tudo no servidor
- Validação do navegador é conforto; a do servidor é segurança. Esquema por rota (Zod/Valibot no
  TypeScript; DataAnnotations ou FluentValidation no .NET): tipo, tamanho, faixa, formato.
- Limite de tamanho do corpo da requisição e de itens em listas (ninguém manda 10.000 refeições de uma vez).
- Consultas sempre parametrizadas (o ORM faz; nada de texto do usuário colado em SQL).
- Texto do usuário exibido como texto: o React já escapa; `dangerouslySetInnerHTML` só com DOMPurify.
- Redirecionar só para endereços da própria lista (`?voltar=` aberto vira golpe de phishing).
- Envio de arquivo: as 7 defesas da seção 7 de `seguranca.md`, com o arquivo em armazenamento privado e
  link assinado que expira.

## 6. Limites contra robôs e abuso
- **Limite de tentativas** em entrar, cadastrar, recuperar senha, renovar token, formulários, convites e em
  toda rota que gasta dinheiro (e-mail, SMS, IA): por IP e por conta. No ASP.NET Core, o middleware de rate
  limiting já vem pronto; no Node, `express-rate-limit` ou o da hospedagem (Cloudflare, Upstash).
- Bloqueio temporário depois de várias senhas erradas.
- Atrás de proxy (Azure, Cloudflare, Vercel): ler o IP real do cabeçalho certo, configurando os proxies
  confiáveis (senão todo mundo tem o mesmo IP, ou o atacante inventa o seu).
- Contra robô em formulário público: honeypot + limite; Cloudflare Turnstile se precisar de mais (sem
  quebra-cabeça chato).

## 7. CORS, cabeçalhos e CSP em app
- **CORS**: lista explícita das origens do próprio front (`https://app.cliente.com.br`), nunca `*` em API
  com login. Em desenvolvimento, `localhost` só na configuração de desenvolvimento.
- **Cabeçalhos** (HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, CSP) na
  hospedagem: `_headers` (Netlify, Cloudflare Pages), `vercel.json` (Vercel), `staticwebapp.config.json`
  (Azure Static Web Apps). A API também manda os seus.
- **GitHub Pages não deixa configurar cabeçalhos**: use a CSP por `<meta http-equiv="Content-Security-Policy">`
  no `index.html` (vale para quase tudo, menos `frame-ancestors`) e prefira outra hospedagem para cliente.
- **CSP de um app React com Vite** (o build gera arquivos separados, sem script inline):
  ```
  default-src 'self'; script-src 'self'; style-src 'self';
  img-src 'self' data: blob:; font-src 'self'; connect-src 'self' https://api.seuapp.com.br;
  worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self';
  frame-ancestors 'none'
  ```
  Ajuste `connect-src` (API, analytics) e `img-src` (imagens de outro domínio). Se uma biblioteca injetar
  `<style>`, só então `'unsafe-inline'` em `style-src` (nunca em `script-src`). Next.js com scripts inline
  usa CSP com nonce (middleware). Teste com o console aberto: erro de CSP aparece lá.

## 8. Dependências e a esteira (GitHub Actions)
- `package-lock.json` (ou equivalente) no Git; CI com `npm ci`. Auditar: `npm audit --omit=dev`,
  `dotnet list package --vulnerable --include-transitive`. Dependabot ligado.
- Antes de instalar um pacote novo: é o nome certo (golpes com nomes parecidos)? é mantido? tem muitos
  downloads? Pacotes populares do npm já foram sequestrados: versão fixa e atualização revisada.
- **GitHub Actions:** `permissions:` mínimas no topo do workflow (`contents: read`), ações de terceiros
  fixadas por SHA, segredos em *environments* com aprovação para produção, nada de `pull_request_target`
  rodando código de quem abriu o PR. Deploy na nuvem por **OIDC** (sem senha guardada no GitHub).
- Análise de código: CodeQL (grátis em repositório público) e o `/security-review` do Claude Code.

## 9. Erros e logs
- Em produção, erro para o usuário sem detalhe técnico (sem stack trace, sem SQL); o detalhe vai para o log.
- **Logs sem segredo e sem dado sensível**: nada de senha, token, cartão, valor de exame; e-mail mascarado
  (`p***@gmail.com`) quando precisar.
- Registrar o que importa para investigar: login (sucesso e falha), troca de senha, ações de administrador,
  exportar e apagar conta, erros, com data, usuário e IP.
- Alertas: muitos erros 500, pico de logins falhos, custo subindo (teto de gasto na nuvem).
- Logs com prazo para apagar (30–90 dias) e acesso restrito.

## 10. Banco de dados e backup
- Banco **sem acesso público** (firewall só para a API e para a hospedagem); usuário da aplicação sem
  poder de apagar tabelas; migrações com outro usuário, rodadas no deploy.
- Criptografia em repouso ligada (a nuvem faz) e, para campos muito sensíveis (exames, documentos),
  criptografia na aplicação também.
- Backup automático, guardado em outro lugar e **testado** (restaurar uma vez por trimestre num banco de
  teste).
- Chaves da própria aplicação (proteção de dados do ASP.NET, chaves de sessão) persistidas e protegidas,
  para um reinício não derrubar todo mundo nem expor nada.

## 11. Dados sensíveis e LGPD
(Orientação prática, não é consultoria jurídica.)
- **Dado sensível** na LGPD (art. 5º, II): saúde, vida sexual, biometria, genética, origem racial, religião,
  opinião política, filiação sindical. Tratamento com regras mais duras (art. 11): em app de consumo, em
  geral **consentimento específico e destacado**, para uma finalidade dita na tela.
- Minimização: pedir só o que o app usa. Retenção: prazo para apagar o que não precisa mais.
- Direitos do titular dentro do app: ver, corrigir, **exportar** (arquivo com tudo) e **apagar a conta**
  (apaga de verdade, em cascata, inclusive cópias em cache e filas).
- Fornecedores que tocam os dados (hospedagem, banco, e-mail, IA, analytics) listados na Privacidade, com
  contrato que cubra proteção de dados; atenção a quem guarda dados fora do Brasil.
- Dado sensível **nunca** em analytics, em logs, em notificação, em URL ou mandado para IA sem necessidade e
  sem estar na Privacidade.
- Incidente com risco para as pessoas: o controlador comunica a ANPD e os afetados (prazo de 3 dias úteis,
  Resolução CD/ANPD nº 15/2024). Passo a passo na seção 10 de `seguranca.md`.

## 12. Pagamentos
- Checkout do provedor (Stripe, Mercado Pago, Pagar.me, Asaas): o número do cartão **nunca** passa pelo
  seu servidor.
- Preço e desconto calculados no servidor; o navegador manda só o que foi escolhido.
- Webhook do provedor com **assinatura conferida**, idempotente (o mesmo aviso duas vezes não libera duas
  vezes) e como fonte da verdade (não a página de "obrigado").
- Assinatura: aviso antes de renovar, cancelamento pelo próprio app tão fácil quanto contratar, recibo;
  compra pela internet tem arrependimento de 7 dias (Código de Defesa do Consumidor, art. 49).

## 13. Notificações e chamadas para fora (SSRF)
- Chave privada de notificação (VAPID) só no servidor.
- Endereço de inscrição de push só dos serviços conhecidos dos navegadores (Google, Mozilla, Apple,
  Microsoft), com HTTPS; o mesmo para qualquer URL que o servidor busca a pedido do usuário (prévia de
  link, webhook): lista de destinos permitidos, nada de IP interno.
- Texto de notificação sem dado sensível (aparece na tela bloqueada).

## 14. Testar a segurança
- Testes automatizados de autorização (seção 4), de limite de tentativas e de validação.
- `/security-review` do Claude Code antes de cada lançamento e em mudanças de login, pagamento e dados.
- Varredura automática (OWASP ZAP no modo baseline) **só no próprio app**, em ambiente local ou de teste.
- Revisão com o agente `revisor-de-sites` (ele tem a lista completa de requisitos de app).

## 15. Checklist de app (antes de lançar ou entregar)
- [ ] Nenhuma chave secreta em variável pública (`VITE_`, `NEXT_PUBLIC_`, `PUBLIC_`) nem no histórico do Git
- [ ] Login pronto e testado; senha com hash; 2FA para administradores; sessão que expira e sai de verdade
- [ ] Toda rota confere o dono do dado no servidor; teste "A não vê o de B" passando
- [ ] Validação por esquema no servidor; limite de tamanho; consultas parametrizadas
- [ ] Limite de tentativas em login, cadastro, recuperação, formulários e rotas que gastam
- [ ] CORS só para o próprio front; cabeçalhos e CSP sem erros no console
- [ ] `npm audit` / pacotes vulneráveis zerados ou justificados; Dependabot ligado; Actions com permissão mínima
- [ ] Erros sem detalhe técnico; logs sem segredo nem dado sensível; alertas ligados
- [ ] Banco sem acesso público; backup automático testado
- [ ] Dados sensíveis: consentimento destacado, minimização, exportar e apagar a conta funcionando
- [ ] Pagamento pelo provedor, preço no servidor, webhook assinado
- [ ] `/security-review` rodado; revisão do agente `revisor-de-sites` sem item "Precisa antes de publicar"
