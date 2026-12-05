# Ferramentas: o que usar, por quê e onde achar

## Índice
1. Pilha padrão (use sempre)
2. Como carregar (CDN com versão fixa)
3. Complementos úteis
4. Quando trocar a pilha
5. Modelos 3D, texturas e fontes
6. Inspiração e referências
7. Testar e publicar

## 1. Pilha padrão

| Peça | Para quê | Por que esta |
|---|---|---|
| **Three.js** (r160 = `three@0.160.0`) | O 3D: objeto, luz, câmera, partículas, shaders | A mais usada na web; roda em qualquer navegador; aceita shaders próprios (`onBeforeCompile`) |
| **GSAP 3.12.5** + **ScrollTrigger** | Animações e a linha do tempo presa à rolagem (`scrub`) | Padrão dos sites premiados; `scrub` faz a animação andar junto com a rolagem e voltar ao rolar para cima |
| **Lenis 1.1.13** | Rolagem suave ("manteiga") | Leve, integra com ScrollTrigger em 3 linhas |
| **Google Fonts**: Syne (títulos) + Inter (texto) | Tipografia grande e grossa + texto legível | Syne 800 em maiúsculas dá o visual "editorial"; troque pela fonte da marca se houver |
| **SVG à mão** | Gráficos dos painéis | Sem biblioteca de gráfico: controle total da animação e dos pontos onde o 3D "pousa" |
| **Python** (`gerar_versao_unica.py`) | Junta tudo num HTML de dois cliques | Usuário abre sem servidor nem instalação |

Nada disso precisa de conta, chave de API ou instalação.

## 2. Como carregar

```html
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@500;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<script type="importmap">
{ "imports": {
  "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
} }
</script>
<!-- no fim do body -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script type="module" src="js/main.js"></script>
```

- **Sempre versão fixa** (nunca `three@latest`): o site não muda sozinho quando a biblioteca muda.
- Three.js r150+ não tem mais o arquivo `three.min.js` "clássico" para addons: use módulos + importmap.
- Addons usados: `three/addons/utils/BufferGeometryUtils.js` (`mergeGeometries`), e se precisar
  `loaders/GLTFLoader.js`, `loaders/DRACOLoader.js`, `postprocessing/EffectComposer.js`.
- Módulos locais (`js/*.js`) não abrem por `file://` → por isso o servidor de teste e a versão única.

## 3. Complementos úteis

| Ferramenta | Quando usar |
|---|---|
| **GLTFLoader + DRACOLoader** (addons do Three) | Carregar um modelo `.glb` (produto, personagem) |
| **EffectComposer + UnrealBloomPass** | Brilho forte — só em fundo escuro e com canvas opaco |
| **SplitText** (GSAP), SplitType ou divisão manual em `<span>` | Revelar texto letra a letra/palavra a palavra. Desde a versão 3.13 (2025) todos os plugins do GSAP, inclusive SplitText, são grátis; o kit usa 3.12.5, então para usar SplitText suba GSAP e ScrollTrigger juntos para a mesma versão fixa e teste |
| **Theatre.js** | Coreografias de câmera complexas, ajustadas visualmente |
| **Barba.js** | Transições suaves entre páginas diferentes (site de várias páginas) |
| **Lottie / Rive** | Ícones e ilustrações animadas 2D feitas por designer |
| **Spell UI** (React + Tailwind) | Ideias de microinterações (texto que aparece, brilho, raios de luz). Só como inspiração se o site for HTML puro: recrie o efeito à mão |
| **Refero Styles** | Biblioteca de "design systems" (DESIGN.md) de marcas para dar contexto visual à IA; tem servidor MCP. Útil quando o usuário não tem identidade visual definida |

## 4. Quando trocar a pilha

| Situação | Use |
|---|---|
| Projeto React/Next já existente, ou 3D dentro de um app | **React Three Fiber** + drei (+ `@react-three/postprocessing` só com motivo), com GSAP/Lenis iguais. Guia completo: `3d-em-react.md` |
| Designer quer montar a cena visualmente | **Spline** (exporta cena para web) — menos controle de desempenho |
| Só animações 2D, sem 3D | GSAP + ScrollTrigger + Lenis, sem Three.js |
| Site institucional com muitas páginas e CMS | Webflow/Framer com GSAP; o 3D entra como bloco isolado |

## 5. Modelos 3D, texturas e fontes

- **Prefira gerar por código** quando o objeto cresce ou se transforma (árvore, planta, partículas, formas
  líquidas). Ver receita "Objeto que cresce" em `receitas.md`.
- Modelos prontos: **Poly Pizza** (muitos com licença CC0), **Sketchfab** (confira a licença de cada um),
  **Blender** para ajustar/exportar `.glb`. Comprima com Draco/gltf-transform. Sempre confira a licença.
- Produto da marca do usuário: peça o arquivo 3D ao designer, ou use fotos recortadas (PNG) em planos 3D
  ("2,5D") — fica muito parecido com 3D real e é bem mais leve.
- Fontes: Google Fonts (licença aberta). Fonte da marca só se o usuário tiver o arquivo e o direito de uso.

## 6. Inspiração e referências

- **Lusion** (lusion.co) — referência máxima de WebGL e acabamento.
- **Awwwards** (seção de inspiração filtra por GSAP, WebGL, Three.js) e **Codrops** (tutoriais com código).
- **Godly**, **Land-book**, **inspo.page**, **siteInspire** — galerias de sites.
- Reels de designers que mostram sites no monitor (ex.: os do Pilão e da Caixa analisados em
  `estilos-de-referencia.md`): ótimos para ver a coreografia; capture os quadros como descrito em
  `qualidade-e-testes.md`.

## 7. Testar e publicar

- **Servidor de teste** (Claude Code / app): `.claude/launch.json` na raiz do workspace:
  ```json
  { "version": "0.0.1", "configurations": [ {
      "name": "meu-site", "runtimeExecutable": "python",
      "runtimeArgs": ["-m", "http.server", "8765", "--bind", "127.0.0.1", "--directory", "caminho/da/pasta"],
      "port": 8765 } ] }
  ```
  Depois `preview_start` com o nome. (Subir `python -m http.server` direto pelo terminal pode ser
  bloqueado pelo modo automático; o `launch.json` é o caminho previsto.)
- **Publicar** (quando o usuário pedir): Vercel, Netlify ou GitHub Pages hospedam HTML estático de graça.
  Publicar é ação externa: confirme com o usuário e nunca publique dados reais de pessoas.
