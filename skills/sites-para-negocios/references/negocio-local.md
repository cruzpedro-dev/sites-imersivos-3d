# Modo negócio local (site que vende o serviço)

Para lava-jato, barbearia, salão, oficina, clínica, assistência técnica, restaurante. O objetivo não é
"impressionar": é **a pessoa agendar ou chamar no WhatsApp**. O 3D serve para isso.

## 1. Com 3D: o objeto é o próprio serviço
O visual 3D é feito com a skill `sites-imersivos-3d`.
- Lava-jato: o carro sujo fica limpo e brilhando conforme rola (material de `roughness` alto → baixo; a sujeira é uma textura que some).
- Barbearia: a silhueta com o corte se formando; antes × depois.
- Assistência de celular: o celular abre em vista explodida e a peça trocada acende (estilo 3 de `estilos-de-referencia.md` da skill `sites-imersivos-3d`).
- Sem modelo pronto? Ver `modelos-3d.md` da skill `sites-imersivos-3d` (foto → 3D) ou usar uma forma simples estilizada.
- No máximo 3–4 seções: o que faz → como é → preço → agendar.

## 2. Agendar em 30 segundos
- Botões fixos no rodapé do celular: **"Agendar"** e **"WhatsApp"**, sempre visíveis.
- WhatsApp com mensagem pronta: `https://wa.me/55DDDNUMERO?text=` + texto com `encodeURIComponent`
  ("Olá! Quero agendar uma lavagem completa para sábado").
- Agendamento: o mais simples que funciona. Ordem de preferência:
  1. formulário curto (serviço, dia, hora, nome) que **monta a mensagem do WhatsApp** (sem servidor);
  2. link de agenda gratuita (agenda de horários do Google Agenda, Calendly ou Cal.com no plano grátis);
  3. sistema próprio só se o cliente pagar por isso.
- Confirmação automática: a ferramenta de agenda manda e-mail e lembrete; no WhatsApp Business, mensagem de saudação e respostas rápidas.
- Preço visível ("a partir de R$ 40"). Site sem preço perde cliente.

### Painel do dono (todos os pedidos num lugar só)
O reel do lava-jato (hamzahbuilds) vende isto: agenda em 30 s, o cliente recebe a mensagem na hora e **o pedido cai
num painel do dono**. Do mais simples ao mais completo:
1. **Painel do serviço de formulário**: Web3Forms, Formspree e Netlify Forms guardam cada envio e mandam e-mail ao
   dono. Sem programar nada.
2. **Planilha do Google como painel**: o formulário envia para um Google Apps Script (publicado como "app da web")
   que grava uma linha por pedido numa planilha do dono e manda um e-mail de aviso. Grátis, e o dono já sabe usar
   planilha. A planilha fica na conta do cliente; acesso só para ele.
3. **Agenda pronta** (Cal.com, Calendly, Google Agenda): o painel é a própria agenda, com confirmação e lembrete
   automáticos.
4. **Painel próprio com login**: só se o cliente pagar por um sistema (nível 3 de `escolher-a-tecnologia.md`: Next.js + Supabase); telas com a skill `visual-de-app` e segurança pelo `apps.md` da skill `seguranca-web`.
- "O cliente recebe a mensagem na hora": e-mail automático do serviço de formulário/agenda (grátis), ou
  mensagem de saudação do WhatsApp Business quando o cliente manda a mensagem pronta. Mensagem automática
  disparada pelo site no WhatsApp exige a API oficial do WhatsApp (paga, por um provedor): só quando o cliente pedir.

## 3. Aparecer no Google e nas IAs (ChatGPT, Gemini)
Buscadores e IAs leem **dados estruturados**. Colocar no `<head>`:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "AutoWash",
  "name": "Nome do Negócio",
  "telephone": "+55-31-90000-0000",
  "address": {"@type": "PostalAddress", "streetAddress": "Rua X, 100",
              "addressLocality": "Betim", "addressRegion": "MG", "postalCode": "32600-000", "addressCountry": "BR"},
  "geo": {"@type": "GeoCoordinates", "latitude": -19.97, "longitude": -44.20},
  "openingHoursSpecification": [{"@type": "OpeningHoursSpecification",
     "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], "opens": "08:00", "closes": "18:00"}],
  "priceRange": "R$ 40 - R$ 150",
  "makesOffer": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Lavagem completa"}, "price": "60", "priceCurrency": "BRL"}],
  "url": "https://...", "sameAs": ["https://instagram.com/..."]
}
</script>
```
- Tipos úteis: `AutoWash`, `HairSalon`, `BarberShop`, `AutoRepair`, `Restaurant`, `Dentist`, `LocalBusiness` (genérico).
- **O texto também precisa estar na página em HTML**, não só dentro do 3D: nome, bairro, cidade, serviços,
  preços, horário. IA e Google não leem o que só existe no canvas do WebGL.
- `<title>` e `<meta name="description">` com serviço + cidade ("Lava-jato em Betim – lavagem completa a partir de R$ 40").
- Perguntas frequentes em texto (e `FAQPage` no JSON-LD): as IAs gostam de citar FAQ.
- Fora do site, e tão importante quanto: **Perfil da Empresa no Google** com o mesmo nome, endereço e telefone; pedir avaliações.
- Testar em https://search.google.com/test/rich-results e https://validator.schema.org.

## 4. Leve e rápido
- Público de negócio local abre no celular, no 4G. Meta: primeira tela em menos de 3 s (metas e como medir:
  skill `qualidade-web`).
- Modelo `.glb` com menos de 2 MB (ver `modelos-3d.md` da skill `sites-imersivos-3d`); 3D só depois que a página aparecer; versão sem 3D no celular fraco.
- Hospedagem grátis: GitHub Pages, Netlify ou Cloudflare Pages + domínio `.com.br` (cerca de R$ 40/ano).

## Checklist de entrega
- [ ] Botões Agendar e WhatsApp funcionando no celular
- [ ] Preço, endereço e horário em texto
- [ ] JSON-LD validado sem erro
- [ ] Title e description com serviço + cidade
- [ ] Perfil da Empresa no Google com os mesmos dados
- [ ] Abre rápido no 4G (Lighthouse do Edge, desempenho ≥ 80)
