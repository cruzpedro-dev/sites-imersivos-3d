---
name: seguranca-web
description: Segurança de sites e apps web pequenos, explicada para quem não é especialista — contas com verificação em duas etapas (2FA) e acesso por convite, chaves e senhas fora do código, cabeçalhos de segurança e CSP, bibliotecas de terceiros, XSS, formulários contra spam e robôs, envio de arquivos (os 7 ataques de upload e as defesas), domínio e e-mail do cliente (SPF, DMARC, DNSSEC, renovação), sites com login, painel ou banco de dados, e o que fazer se invadirem. Use esta skill SEMPRE antes de publicar, vender ou entregar um site, e sempre que o projeto tiver formulário, envio de arquivo (foto, currículo, exame, comprovante), login, painel do dono, banco de dados, chave de API, `.env` ou domínio próprio — mesmo que o usuário não fale em "segurança". Também quando perguntarem "isso é seguro?", "posso deixar essa chave aqui?", "meu site foi invadido", "vazou uma senha", "como proteger o upload", ou mencionarem CSP, HTTPS, OWASP, XSS, spam no formulário ou golpe de domínio. Só defesa: não serve para atacar sites ou sistemas de terceiros.
---

# Segurança de sites e apps web

Quem entrega o site responde por ele: um site invadido, um domínio perdido ou uma chave vazada queimam o
nome de quem fez. Esta skill reúne a defesa que um site pequeno ou um app simples precisa, do jeito que
um freelancer consegue aplicar sozinho. **Só defesa:** nunca testar ataques em site ou sistema que não
seja do usuário.

O usuário típico não é programador: explique cada risco em uma frase simples ("qualquer pessoa vê isso
apertando F12") antes da solução, e faça você mesmo o que der para fazer.

## Quando entra
- **Antes de publicar ou entregar** qualquer site → checklist (seção 11 do guia).
- **Formulário** → seções 5 e 6. **Envio de arquivo** → seção 7 (os 7 ataques). **Login, painel ou banco** → seção 9.
- **Chave de API, senha ou token** no projeto → seção 2.
- **Domínio e e-mail** do cliente → seção 8. **Contas e acessos** (hospedagem, GitHub, Registro.br) → seção 1.
- **"Invadiram", "vazou", "o site caiu"** → seção 10, passo a passo, na ordem.

## As 5 regras que evitam quase tudo
1. **Conta roubada é o ataque mais comum**, não "hacker no código": 2FA em tudo, senhas num gerenciador,
   acesso por convite. Contas e domínio ficam no nome do cliente.
2. **Tudo que está no HTML/JS é público.** Chave secreta só num servidor ou função, lida de variável de
   ambiente; `.env` no `.gitignore` antes do primeiro commit. Vazou? Trocar a chave na hora.
3. **Texto que vem de fora nunca vira HTML:** `textContent` ou `createElement`, nunca `innerHTML`.
4. **Arquivo enviado por alguém é suspeito.** Se der para evitar o envio ("mande pelo WhatsApp"), evite;
   se não, aplique as 7 defesas.
5. **HTTPS + cabeçalhos:** arquivo `_headers` com CSP na Cloudflare Pages ou Netlify (o GitHub Pages não
   deixa configurar cabeçalhos; evitar para site de cliente).

## Como trabalhar
- Leia `references/seguranca.md` na seção que o caso pede (índice no topo); antes de publicar, a seção 11 inteira.
- Ao revisar um projeto: aponte cada problema com o arquivo e a linha, explique o risco em uma frase,
  corrija e mostre como conferir (console sem erro de CSP, securityheaders.com nota A…).
- Projeto com servidor, login ou banco: rode também o `/security-review` do Claude Code antes de publicar.
- Nunca pedir nem mandar senha por chat ou WhatsApp, e nunca gravar segredo real em arquivo do projeto.

## Mapa desta skill
| Arquivo | Quando ler |
|---|---|
| `references/seguranca.md` | O guia completo: contas, segredos, cabeçalhos/CSP, bibliotecas, XSS, formulários, os 7 ataques de upload, domínio e e-mail, login e banco, incidente, checklist |

Outras skills da coleção que entram junto: `sites-para-negocios` (publicar e entregar ao cliente) e
`qualidade-web` (acessibilidade e velocidade).
