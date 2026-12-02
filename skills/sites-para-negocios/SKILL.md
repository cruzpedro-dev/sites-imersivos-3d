---
name: sites-para-negocios
description: Faz um site vender e ficar pronto para entregar a um cliente — briefing, o que pedir ao cliente, texto que vende (abertura com benefício, prova, oferta, ação), direção de arte (tipografia, cor, espaço, imagens), modo negócio local (agendar pelo WhatsApp, preço visível, painel do dono com os pedidos, aparecer no Google e nas IAs com dados estruturados), SEO técnico, formulários, analytics sem cookies, LGPD e página de Privacidade, hospedagem grátis, domínio .com.br no nome do cliente, checklist final, entrega e manutenção. Use esta skill SEMPRE que o site for para um cliente, empresa ou negócio (lava-jato, barbearia, salão, oficina, clínica, restaurante, loja, prestador de serviço), quando o usuário falar em vender sites, orçamento, briefing, landing page que converte, texto do site, "o site não vende", SEO, Perfil da Empresa no Google (Google Meu Negócio), WhatsApp, agendamento, domínio, hospedagem ou publicar e entregar um site — com ou sem 3D. Para o visual 3D, use junto a skill sites-imersivos-3d.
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
2. **Texto e roteiro.** Use a estrutura de `references/design-e-texto.md`: abertura com benefício →
   problema → como funciona → prova → oferta → ação. Nunca invente número, avaliação ou cliente; sem dado
   real, use o selo "dados de exemplo".
3. **Design.** Tipografia, cor 60/30/10, espaço e imagens (`design-e-texto.md`, seções 2 a 7).
4. **Negócio local** (lava-jato, barbearia, salão, oficina, clínica, restaurante):
   `references/negocio-local.md`. Botões Agendar e WhatsApp fixos no celular, preço visível, painel do
   dono, JSON-LD para o Google e as IAs.
5. **Acabamento.** Acessibilidade e velocidade com a skill `qualidade-web`.
6. **Publicar (só quando o usuário pedir).** Seções 3 a 8 de `publicar-e-entregar.md`, mais o checklist
   da skill `seguranca-web`. Publicar é ação externa: confirme antes.
7. **Entregar.** Seção 9: acessos no e-mail do cliente, domínio no nome dele, guia de 1 página "como
   pedir mudança", revisão depois de 1 semana.

## Decisões padrão (use, a menos que haja motivo)
- Ação principal pelo **WhatsApp com mensagem pronta** (sem servidor); formulário pelo Web3Forms ou Formspree.
- Hospedagem **Cloudflare Pages** ou **Netlify**, que deixam configurar os cabeçalhos de segurança.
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

Outras skills da coleção que entram junto: `sites-imersivos-3d` (visual 3D), `qualidade-web`
(acessibilidade e velocidade) e `seguranca-web` (antes de publicar).
