# Escolher a tecnologia (do site simples ao sistema)

Quem vende sites vende desde a página de uma barbearia até o painel com login de uma clínica. A regra: **a
tecnologia mais simples que entrega o que o cliente está pagando.** Cada degrau a mais traz poder, mas também
custo mensal, manutenção e risco: isso entra no preço e no contrato.

## Índice
1. Os quatro níveis
2. Como decidir
3. O que cada nível pede das outras skills
4. Ferramentas padrão por nível
5. O que muda na venda e no contrato
6. Checklist

## 1. Os quatro níveis
| Nível | O que é | Exemplos | Tecnologia padrão |
|---|---|---|---|
| **1. Site de apresentação** | 1 a 5 páginas, WhatsApp, preços, mapa; o cliente quase não muda nada | Barbearia, lava-jato, profissional liberal, landing page de campanha | HTML + CSS + JavaScript sem build (os kits da coleção); 3D pelo kit da `sites-imersivos-3d` |
| **2. Site de conteúdo** | Muitas páginas, blog, cardápio grande, serviços por cidade, SEO forte; às vezes o cliente edita textos | Clínica com páginas por especialidade, restaurante, escola, imobiliária pequena | **Astro** (gera HTML pronto, muito rápido); componentes React só onde precisa ("ilhas"); conteúdo em Markdown ou num CMS |
| **3. Site com sistema** | Área logada, painel do dono com pedidos, agendamento com banco, área do cliente, pagamento | Agenda online própria, loja pequena, portal de alunos, painel de pedidos | **Next.js** (páginas públicas prontas + telas logadas + código de servidor no mesmo projeto) ou Astro + funções; banco e login no **Supabase** |
| **4. App** | Uso diário, instalável no celular, notificações, offline | App de saúde, de treinos, de controle financeiro, sistema interno | **React + Vite** como PWA + API (Supabase, ou API própria em .NET/Node) + página pública de apresentação separada (nível 1 ou 2) |

## 2. Como decidir
Responda na ordem; a primeira resposta "sim" decide o nível mínimo.
1. Alguém vai **entrar com login** ou o site **guarda dados** num banco (pedidos, agendamentos, alunos)? →
   nível 3 (ou 4, se for uso diário instalado no celular).
2. São **mais de ~10 páginas**, tem blog, ou o cliente quer **editar textos sozinho**? → nível 2.
3. Senão → nível 1.
- **Projeto que já existe** segue a tecnologia dele (não reescrever um Next em Astro sem motivo forte).
- Na dúvida entre dois níveis, comece no menor: dá para subir depois (a página do nível 1 vira a página
  pública do nível 3).
- Cliente pede "um app"? Muitas vezes o que ele precisa é nível 1 com agendamento por WhatsApp ou por uma
  agenda pronta (Cal.com, Google Agenda). Explique o custo de cada caminho antes.

## 3. O que cada nível pede das outras skills
| Nível | Visual | 3D | Qualidade | Segurança |
|---|---|---|---|---|
| 1 | `design-e-texto.md` desta skill | kit da `sites-imersivos-3d` | `acessibilidade.md` + `desempenho.md` | `seguranca.md` |
| 2 | `design-e-texto.md` | kit, ou `3d-em-react.md` numa ilha | + `sites-com-build.md` | `seguranca.md` (+ `apps.md` se houver CMS com login) |
| 3 | `design-e-texto.md` nas páginas públicas + skill `visual-de-app` nas telas logadas | `3d-em-react.md` | + `sites-com-build.md` | `seguranca.md` + **`apps.md` inteiro** |
| 4 | skill `visual-de-app` (app) + `design-e-texto.md` (página pública) | `3d-em-react.md` | + `sites-com-build.md` | **`apps.md` inteiro** + dados sensíveis |

## 4. Ferramentas padrão por nível
- **Linguagem:** TypeScript nos níveis 2 a 4 (o editor avisa o erro antes do cliente).
- **Qualidade de código (2 a 4):** lint (ESLint ou oxlint), formatação automática, testes nas regras de
  negócio, Playwright nas telas principais, GitHub Actions rodando tudo em cada envio.
- **CMS (nível 2, se o cliente edita):** Decap CMS (os textos ficam no próprio repositório, grátis) ou um CMS
  externo (Sanity, Storyblok) quando há muito conteúdo. Cliente que quer mudar tudo, todo dia, sozinho, e não
  liga para velocidade: WordPress ou Webflow podem servir melhor; mas aí atualização e segurança viram
  trabalho mensal.
- **Banco e login (nível 3):** Supabase (Postgres + login + armazenamento de arquivos + regras por linha);
  no plano grátis, projeto sem uso por uma semana é pausado: para cliente, plano pago. Alternativa: Firebase.
- **API própria (nível 4 ou sistema maior):** quando há muita regra de negócio, rotinas com horário e
  integrações (ex.: API em .NET com Entity Framework, ou Node). Mais controle, mais trabalho de hospedagem.
- **Pagamento:** checkout do provedor (Stripe, Mercado Pago, Pagar.me, Asaas), nunca cartão no seu servidor.
- **Hospedagem:**
  | Onde | Bom para | Atenção |
  |---|---|---|
  | Cloudflare Pages | Níveis 1 e 2 (e funções simples) | Grátis, rápido no Brasil, uso comercial permitido |
  | Netlify | Níveis 1 e 2, formulários, funções | Plano grátis com limites |
  | Vercel | Next.js (nível 3) | Plano grátis é só para uso **não comercial**: site de cliente vai no plano pago |
  | Azure, Render, Fly.io, Railway | API própria e banco (nível 4) | Custo mensal; configurar teto de gasto |
  | GitHub Pages | Portfólio e projetos abertos | Sem cabeçalhos de segurança: evitar para cliente |

## 5. O que muda na venda e no contrato
- **Nível 1:** preço fechado; manutenção opcional (mudanças pontuais por hora ou pacote).
- **Nível 2:** preço fechado + treinamento do CMS; manutenção recomendada (atualizar dependências a cada
  poucos meses).
- **Níveis 3 e 4:** além do projeto, **contrato mensal**: hospedagem e banco, atualizações de segurança,
  backup testado, monitoramento, suporte. Sistema sem manutenção envelhece e vira risco (e o nome no site é
  o seu).
- Em todos: contas (hospedagem, domínio, banco, pagamento) **no nome do cliente**, você entra por convite;
  repositório do código com acesso do cliente; documento de 1 página "como pedir mudança" (seção 9 de
  `publicar-e-entregar.md`).
- Orçamento com o nível escrito e o que fica fora ("app na loja", "integração com o sistema X"), para não
  virar outro projeto de graça.

## 6. Checklist
- [ ] Nível decidido pelas perguntas da seção 2 e escrito no `PLANEJAMENTO.md`
- [ ] Tecnologia do nível (ou a que o projeto já usa) e hospedagem que permite uso comercial
- [ ] Skills de cada parte conferidas na tabela da seção 3
- [ ] Nos níveis 3 e 4: contrato de manutenção e custos mensais combinados antes de começar
- [ ] Contas no nome do cliente; você por convite
