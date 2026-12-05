# Segurança (antes de vender ou publicar qualquer site)

Quem entrega o site responde por ele. Um site invadido, um domínio perdido ou uma chave vazada queima o nome
de quem fez. Ler antes de publicar e sempre que o site tiver **formulário, envio de arquivo, login ou banco
de dados**. Aqui só entra defesa: nunca testar ataques em site que não seja do usuário.

## Índice
1. As contas (o ponto mais atacado)
2. Segredos fora do código
3. Cabeçalhos de segurança
4. Bibliotecas de terceiros
5. Código do site (XSS e links)
6. Formulários
7. Envio de arquivos: os 7 ataques e as defesas
8. Domínio e e-mail do cliente
9. Sites com login, painel ou banco de dados
10. Se algo der errado
11. Checklist de segurança

## 1. As contas (o ponto mais atacado)
A maioria das invasões de site pequeno não é "hacker no código": é **conta roubada**.
- **Verificação em duas etapas (2FA)** em tudo: GitHub, hospedagem (Cloudflare/Netlify), Registro.br, e-mail,
  Google (Perfil da Empresa), Instagram. Preferir app autenticador ou chave de acesso (passkey) em vez de SMS.
- Senhas únicas num gerenciador (Bitwarden grátis, ou o do navegador). Nunca a mesma senha em dois lugares.
- **Acesso por convite, não por senha**: o cliente convida você como membro na hospedagem, no Registro.br
  (contato técnico) e no Perfil da Empresa no Google. Nunca pedir nem mandar senha por WhatsApp.
- Ao terminar um contrato: o cliente remove o seu acesso. As contas e o domínio são **dele**.

## 2. Segredos fora do código
- Tudo que está no HTML/JS **qualquer pessoa vê** (F12). Nunca colocar senha, token ou chave de API
  privada (OpenAI, Claude, banco de dados, e-mail) no site estático.
- Chave que precisa ficar escondida → só num servidor ou função (Cloudflare Workers, Netlify Functions),
  lida de variável de ambiente.
- Exceções feitas para serem públicas: chave de acesso do Web3Forms, ID do analytics, chave do Google Maps
  **restrita ao domínio** do site.
- `.env` e arquivos de chave no `.gitignore` **antes** do primeiro commit. Ativar no GitHub o
  "Secret scanning" e o "Push protection".
- Vazou uma chave? Trocar a chave na hora (apagar do histórico não basta: ela já foi copiada).

## 3. Cabeçalhos de segurança
Na Cloudflare Pages e na Netlify, um arquivo `_headers` na raiz do site:
```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com 'sha256-HASH-DO-IMPORTMAP'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://api.web3forms.com; frame-ancestors 'none'; base-uri 'self'; form-action 'self' https://api.web3forms.com https://wa.me
```
- **HTTPS sempre** (a hospedagem ativa sozinha); o HSTS obriga o navegador a nunca usar HTTP.
- A **CSP** diz de onde o site pode carregar código: se alguém injetar um script, o navegador bloqueia.
  Montar a lista com o que o site usa de verdade (CDN, fontes, formulário, analytics, mapa).
- O `importmap` dentro do HTML é um script inline: a CSP precisa do hash dele. Publicar com a CSP, abrir o
  site, e o console do Chrome/Edge mostra o `sha256-…` certo para colar.
- Testar a CSP primeiro como `Content-Security-Policy-Report-Only` (só avisa, não bloqueia), corrigir, e
  então trocar para a versão que bloqueia.
- **GitHub Pages não deixa configurar cabeçalhos**: para site de cliente, preferir Cloudflare Pages ou Netlify.
  (Dá para pôr só a CSP numa `<meta http-equiv>`, mas sem `frame-ancestors` e sem os outros cabeçalhos.)
- Conferir a nota em https://securityheaders.com e https://developer.mozilla.org/observatory (meta: A).

## 4. Bibliotecas de terceiros
- Versão fixa sempre. Em produção, **baixar as bibliotecas para dentro do site**
  (`js/vendor/`): se a CDN cair ou for invadida, o site não é afetado.
- Se continuar na CDN: `integrity` + `crossorigin` nos `<script>` clássicos (GSAP, Lenis). Gerar o hash em
  https://www.srihash.org.
  ```html
  <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"
          integrity="sha384-…" crossorigin="anonymous"></script>
  ```
- Cada script de terceiro (chat, widget, pixel de anúncio) pode ler a página inteira: usar o mínimo, só de
  empresas conhecidas, e listar na página de Privacidade.
- Projeto com `npm`: `npm audit` antes de publicar e Dependabot ligado no GitHub.

## 5. Código do site (XSS e links)
- Nunca jogar na página, com `innerHTML`, texto que veio de fora (formulário, endereço da página `?nome=`,
  planilha, API). Usar `textContent`, ou criar os elementos com `document.createElement`.
- Links que abrem outra aba: `target="_blank" rel="noopener noreferrer"`.
- Nada de `eval`, `new Function` ou `setTimeout("texto")`.
- Página de teste, rascunho e "versão única" com dados de exemplo **não vão para o ar**: conferir a pasta
  publicada antes (nada de `.git/`, `.env`, `PLANEJAMENTO.md` com informação interna, backups `.zip`).

## 6. Formulários
- Pedir só o necessário (nome, telefone, serviço). Nunca CPF, cartão ou dado de saúde num formulário simples.
- Contra robôs: campo escondido "armadilha" (honeypot), limite de envios do serviço, Cloudflare Turnstile
  (grátis e sem quebra-cabeça) se o spam aparecer.
- Validar no serviço que recebe (tamanho máximo de cada campo, e-mail e telefone no formato certo).
- Os pedidos vão para o e-mail/painel **do cliente**, nunca para o seu e-mail pessoal.

## 7. Envio de arquivos: os 7 ataques e as defesas
Vale para qualquer site ou app que deixe a pessoa **enviar arquivo** (foto do carro para orçamento, currículo,
exame, comprovante). Site estático não recebe arquivo sozinho; isso sempre passa por um serviço ou servidor,
e é nele que as defesas ficam. Se der para evitar envio de arquivo (ex.: "mande a foto pelo WhatsApp"),
evite.

| Ataque | O que acontece | Defesa |
|---|---|---|
| 1. SVG com código escondido | SVG é texto e pode ter `<script>`: aberto no seu domínio, roda como se fosse o seu site | Não aceitar SVG enviado por usuário; se aceitar, converter para PNG. Nunca mostrar SVG enviado direto na página |
| 2. Programa disfarçado de `.jpg` | O arquivo diz ser foto, mas é um executável ou HTML | Checar o **tipo real** pelos primeiros bytes (não pela extensão nem pelo tipo que o navegador informa); lista fechada de tipos aceitos; renomear o arquivo com nome aleatório; nunca executar nada enviado |
| 3. Zip de 100 GB (zip-bomba) | Um zip pequeno que, descompactado, enche o disco e derruba o servidor | Não aceitar `.zip`; se precisar, limitar o tamanho total descompactado e o número de arquivos antes de abrir |
| 4. Imagem de 20.000 px | Arquivo leve que ocupa gigabytes de memória ao abrir e trava o servidor | Limitar tamanho (ex.: 10 MB) **e** dimensões (ex.: 6000 × 6000 px) antes de processar; usar a trava da biblioteca (ex.: `limitInputPixels` do sharp) |
| 5. GPS nas fotos | A foto do celular guarda a localização exata (casa da pessoa) e o modelo do aparelho | Regravar a imagem no servidor (redimensionar e salvar de novo) **sem metadados EXIF**. Protege o cliente e a LGPD |
| 6. Hospedagem de graça | Usam o seu espaço para guardar e espalhar arquivos (piratas, ilegais) com o seu link | Arquivos **privados**, links que expiram (URL assinada), limite por pessoa e por dia, apagar o que não for usado |
| 7. PDF com login falso | Sobem um PDF/HTML de golpe ("entre com sua senha") que fica no **seu domínio** e parece confiável | Nunca servir arquivo enviado no domínio principal nem deixá-lo público; só quem enviou e o dono veem; `Content-Disposition: attachment` para baixar em vez de abrir |

Regras gerais para envio de arquivo:
- Guardar fora da pasta do site, num armazenamento separado (bucket privado), nunca junto com o HTML.
- Antivírus no servidor (ClamAV) se aceitar documentos (PDF, Office).
- Registrar quem enviou o quê e quando; apagar depois do prazo combinado (LGPD).
- Antes de publicar, rodar o `/security-review` do Claude Code no projeto.

## 8. Domínio e e-mail do cliente
- Registro.br: domínio no CPF/CNPJ do cliente, 2FA ligado, **renovação automática** ou de vários anos.
  Domínio vencido = site fora do ar, e alguém pode comprar o domínio.
- DNSSEC ligado (o Registro.br ativa sozinho quando o DNS é o dele; na Cloudflare é um clique).
- Proteger o domínio contra **e-mail falso em nome do cliente**, mesmo que ele não use e-mail no domínio:
  ```
  TXT  @        "v=spf1 -all"                         (se não envia e-mail)
  TXT  _dmarc   "v=DMARC1; p=reject;"
  ```
  Se usa e-mail no domínio: SPF do provedor, DKIM ligado e DMARC começando em `p=quarantine`.
- Avisar o cliente: boleto ou e-mail de "renovação do domínio" que não venha do Registro.br é golpe comum.

## 9. Sites com login, painel ou banco de dados
Isso já não é site estático: é um sistema. O guia completo está em `apps.md` (login e sessão, autorização,
limites, CORS e CSP de app, logs, banco, LGPD de dados sensíveis, pagamentos); o resumo:
- Login com biblioteca pronta e testada (ASP.NET Identity, Auth.js, Supabase Auth); nunca inventar
  criptografia de senha. 2FA para o dono.
- **Cada pessoa só vê o que é dela**: conferir no servidor, em toda consulta, se o registro pertence a quem
  pediu (o erro mais comum é trocar o número na URL e ver o pedido de outro cliente).
- Consultas ao banco sempre parametrizadas (o ORM faz); validar tudo no servidor, não só no navegador.
- Limite de tentativas no login e nos formulários; registro (log) de acessos e erros, sem senha no log.
- Backup automático do banco, testado (restaurar uma vez para ver se funciona).
- Referência: OWASP Top 10 (owasp.org/Top10). Rodar o `/security-review` do Claude Code antes de publicar.

## 10. Se algo der errado
1. Tirar do ar ou voltar à última versão boa (a hospedagem guarda as publicações anteriores; o Git também).
2. Trocar as senhas e chaves envolvidas; revisar quem tem acesso às contas; encerrar sessões abertas.
3. Descobrir por onde entrou (conta? chave vazada? formulário?) e fechar a porta antes de publicar de novo.
4. Avisar o cliente com clareza: o que houve, o que foi feito, o que muda.
5. Se vazou dado pessoal com risco para as pessoas, a LGPD pede comunicar a ANPD e os afetados: o cliente
   (controlador) decide com orientação jurídica.

## 11. Checklist de segurança
- [ ] 2FA em todas as contas (GitHub, hospedagem, Registro.br, e-mail, Google)
- [ ] Contas e domínio no nome do cliente; você entra por convite
- [ ] Nenhuma chave privada no código nem no histórico do Git
- [ ] HTTPS + cabeçalhos (`_headers`) + CSP sem erros no console; securityheaders.com nota A
- [ ] Bibliotecas com versão fixa (de preferência dentro do site) ou com `integrity`
- [ ] Nada de `innerHTML` com texto de fora; links externos com `noopener`
- [ ] Formulário com honeypot, limite e só os dados necessários
- [ ] Envio de arquivo: as 7 defesas da seção 7 (ou nenhum envio de arquivo)
- [ ] Pasta publicada sem `.git`, `.env`, rascunhos, backups ou dados de exemplo
- [ ] SPF e DMARC no domínio; renovação automática ligada
- [ ] Com build, login, banco, API ou pagamento: checklist de `apps.md` (seção 15) + `/security-review`
