---
name: seguranca-web
description: Segurança de sites, apps web e APIs, do site simples ao sistema com React, Next.js, Node, .NET, Supabase ou Firebase, explicada para quem não é especialista — contas com 2FA, chaves fora do código (inclusive as variáveis públicas do build), cabeçalhos e CSP, dependências e GitHub Actions, XSS, formulários contra robôs, envio de arquivos (os 7 ataques e as defesas), domínio e e-mail do cliente, login e sessão, autorização, limite de tentativas, CORS, logs, backup, dados sensíveis e LGPD, pagamentos, e o que fazer se invadirem. Use esta skill SEMPRE antes de publicar, vender ou entregar um site ou app, e sempre que houver formulário, upload, login, painel, área do cliente, API, banco, pagamento, dados de saúde ou financeiros, chave de API ou `.env` — mesmo sem falar em "segurança". Também em "isso é seguro?", "vazou uma senha", "invadiram", CSP, OWASP, XSS, CSRF, JWT, RLS, CORS, rate limit. Só defesa: nunca atacar sistemas de terceiros.
---

# Segurança de sites e apps web

Quem entrega o site responde por ele: um site invadido, um domínio perdido ou uma chave vazada queimam o
nome de quem fez. Esta skill reúne a defesa que um site precisa, do mais simples ao sistema com login,
banco e pagamento, do jeito que um freelancer consegue aplicar sozinho. **Só defesa:** nunca testar
ataques em site ou sistema que não seja do usuário.

O usuário típico não é programador: explique cada risco em uma frase simples ("qualquer pessoa vê isso
apertando F12") antes da solução, e faça você mesmo o que der para fazer.

## Quando entra
- **Antes de publicar ou entregar** qualquer site → checklist (seção 11 do guia).
- **Formulário** → seções 5 e 6. **Envio de arquivo** → seção 7 (os 7 ataques).
- **Projeto com build (React, Next, Astro, Vite), login, painel, API, banco, pagamento ou dados sensíveis**
  → `references/apps.md` inteiro, e o checklist da seção 15 dele antes de lançar ou entregar.
- **Chave de API, senha ou token** no projeto → seção 2 (e `apps.md`, seção 2, se houver build).
- **Domínio e e-mail** do cliente → seção 8. **Contas e acessos** (hospedagem, GitHub, Registro.br) → seção 1.
- **"Invadiram", "vazou", "o site caiu"** → seção 10, passo a passo, na ordem.

## As 5 regras que evitam quase tudo
1. **Conta roubada é o ataque mais comum**, não "hacker no código": 2FA em tudo, senhas num gerenciador,
   acesso por convite. Contas e domínio ficam no nome do cliente.
2. **Tudo que está no HTML/JS é público**, inclusive as variáveis `VITE_`, `NEXT_PUBLIC_` e `PUBLIC_` do
   build. Chave secreta só num servidor ou função, lida de variável de ambiente; `.env` no `.gitignore`
   antes do primeiro commit. Vazou? Trocar a chave na hora.
3. **Texto que vem de fora nunca vira HTML:** `textContent` ou `createElement`, nunca `innerHTML`; no
   React, nada de `dangerouslySetInnerHTML` sem DOMPurify. E **o servidor confere tudo**: dono do dado,
   preço, permissão; o navegador nunca decide sozinho.
4. **Arquivo enviado por alguém é suspeito.** Se der para evitar o envio ("mande pelo WhatsApp"), evite;
   se não, aplique as 7 defesas.
5. **HTTPS + cabeçalhos:** arquivo `_headers` com CSP na Cloudflare Pages ou Netlify (o GitHub Pages não
   deixa configurar cabeçalhos; evitar para site de cliente).

## Como trabalhar
- Leia `references/seguranca.md` na seção que o caso pede (índice no topo); antes de publicar, a seção 11 inteira.
- Ao revisar um projeto: aponte cada problema com o arquivo e a linha, explique o risco em uma frase,
  corrija e mostre como conferir (console sem erro de CSP, securityheaders.com nota A…).
- Projeto com servidor, login ou banco: siga `references/apps.md`, escreva o teste "o usuário A não vê o
  dado do B" e rode também o `/security-review` do Claude Code antes de publicar.
- Nunca pedir nem mandar senha por chat ou WhatsApp, e nunca gravar segredo real em arquivo do projeto.

## Mapa desta skill
| Arquivo | Quando ler |
|---|---|
| `references/seguranca.md` | O guia de todo site: contas, segredos, cabeçalhos/CSP, bibliotecas, XSS, formulários, os 7 ataques de upload, domínio e e-mail, login e banco (resumo), incidente, checklist |
| `references/apps.md` | Sites com build, apps e APIs: o que é público, variáveis do build, login e sessão, autorização, validação, limite de tentativas, CORS e CSP de app, dependências e GitHub Actions, logs, banco e backup, dados sensíveis e LGPD, pagamentos, notificações, testes, checklist de app |

Outras skills da coleção que entram junto: `sites-para-negocios` (publicar e entregar ao cliente),
`qualidade-web` (acessibilidade e velocidade) e `visual-de-app` (dados sensíveis na tela, notificações).
