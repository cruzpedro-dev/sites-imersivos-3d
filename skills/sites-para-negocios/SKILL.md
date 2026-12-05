---
name: sites-para-negocios
description: Faz um site vender e ficar pronto para entregar a um cliente — briefing, escolha da tecnologia por nível (site sem build, Astro, Next.js com painel e banco, app PWA) e o que muda no preço e na manutenção, texto que vende, direção de arte, negócio local (agendar pelo WhatsApp, preço visível, painel do dono, aparecer no Google e nas IAs), SEO técnico, formulários, analytics sem cookies, LGPD e Privacidade, hospedagem, domínio no nome do cliente, checklist final, entrega. Use esta skill SEMPRE que o site ou sistema for para um cliente, empresa ou negócio (lava-jato, barbearia, salão, oficina, clínica, restaurante, loja, prestador de serviço), e quando o usuário falar em vender sites, orçamento, briefing, landing page que converte, "o site não vende", SEO, Google Meu Negócio, WhatsApp, agendamento, área do cliente, "qual tecnologia usar", domínio, hospedagem ou publicar e entregar — com ou sem 3D. 3D: junto a sites-imersivos-3d; telas logadas e apps: visual-de-app.
---

# Sites para negócios (do briefing ao site no ar e entregue)

Site de cliente não serve para "impressionar". Ele serve para a pessoa **entender, confiar e agir**:
agendar, chamar no WhatsApp, pedir orçamento. Esta skill transforma um site bonito num site que vende e
que pode ser entregue. Vale com ou sem 3D; se tiver 3D, o visual fica com a skill `sites-imersivos-3d`.

O usuário típico não é programador e pode estar vendendo o site para um pequeno negócio. Explique em
português simples, mostre o resultado no navegador e faça você mesmo o que der.

## Fluxo (siga nesta ordem)
1. **Briefing.** Faça as perguntas de `references/publicar-e-entregar.md` (seções 1 e 2) e registre as
   respostas no `PLANEJAMENTO.md`. Sem a **ação principal** definida (agendar, WhatsApp, orçamento,
   comprar), não comece: é ela que decide o resto.
2. **Nível e tecnologia.** Decida pelas perguntas de `references/escolher-a-tecnologia.md`: site de
   apresentação (sem build), site de conteúdo (Astro), site com sistema (Next.js + Supabase) ou app (React +
   Vite + API). Projeto que já existe segue a tecnologia dele. Registre no `PLANEJAMENTO.md`, com os custos
   mensais e a manutenção dos níveis 3 e 4.
3. **Texto e roteiro.** Use a estrutura de `references/design-e-texto.md`: abertura com benefício →
   problema → como funciona → prova → oferta → ação. Nunca invente número, avaliação ou cliente; sem dado
   real, use o selo "dados de exemplo".
4. **Design.** Tipografia, cor 60/30/10, espaço e imagens (`design-e-texto.md`, seções 2 a 7). Telas
   logadas (painel do dono, área do cliente, app): skill `visual-de-app`.
5. **Negócio local** (lava-jato, barbearia, salão, oficina, clínica, restaurante):
   `references/negocio-local.md`. Botões Agendar e WhatsApp fixos no celular, preço visível, painel do
   dono, JSON-LD para o Google e as IAs.
6. **Acabamento.** Acessibilidade e velocidade com a skill `qualidade-web` (com build:
   `sites-com-build.md`).
7. **Publicar (só quando o usuário pedir).** Seções 3 a 8 de `publicar-e-entregar.md`, mais o checklist
   da skill `seguranca-web` (com login, banco, API ou pagamento: `apps.md` inteiro). Publicar é ação
   externa: confirme antes.
8. **Entregar.** Seção 9: acessos no e-mail do cliente, domínio no nome dele, guia de 1 página "como
   pedir mudança", revisão depois de 1 semana.

## Decisões padrão (use, a menos que haja motivo)
- **A tecnologia mais simples que entrega o que o cliente paga** (`escolher-a-tecnologia.md`). Sistema com
  login e banco só com contrato de manutenção.
- Ação principal pelo **WhatsApp com mensagem pronta** (sem servidor); formulário pelo Web3Forms ou Formspree.
- Hospedagem **Cloudflare Pages** ou **Netlify**, que deixam configurar os cabeçalhos de segurança; Next.js
  de cliente na Vercel só no plano pago (o grátis não permite uso comercial).
  Domínio `.com.br` no Registro.br, **no CPF/CNPJ do cliente**.
- Analytics **sem cookies** (Cloudflare Web Analytics ou GoatCounter), assim não precisa de banner de cookies.
- No máximo duas fontes; paleta clara e viva, com a cor da marca só no destaque.
- Dados pessoais e fotos de pessoas só com autorização; textos e preços aprovados pelo cliente antes de publicar.

## Mapa desta skill
| Arquivo | Quando ler |
|---|---|
| `references/design-e-texto.md` | No roteiro e no conteúdo: estrutura do texto que vende, tipografia, cor, espaço, imagens, movimento, erros de site amador |
| `references/negocio-local.md` | Site para vender um serviço local: o serviço em 3D, agendar pelo WhatsApp, painel do dono, aparecer no Google e nas IAs, checklist de entrega |
| `references/publicar-e-entregar.md` | Site de cliente ou para publicar: briefing, o que pedir, SEO (`<head>` completo), formulários, analytics, LGPD, hospedagem e domínio, checklist final, entrega e manutenção |
| `references/escolher-a-tecnologia.md` | No começo de todo projeto vendido: os quatro níveis (apresentação, conteúdo, sistema, app), como decidir, que skill usar em cada parte, ferramentas e hospedagem por nível, o que muda no preço e no contrato |

Outras skills da coleção que entram junto: `sites-imersivos-3d` (visual 3D), `visual-de-app` (telas logadas
e apps), `qualidade-web` (acessibilidade e velocidade) e `seguranca-web` (antes de publicar).
