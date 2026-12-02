# Como conseguir o modelo 3D (da foto ao site)

## De onde tirar o modelo (do mais fácil ao mais trabalhoso)
1. **Feito no código** (formas do Three.js, como o ipê): leve e sem direitos autorais. Primeira opção para formas simples.
2. **Bibliotecas grátis**: Poly Pizza, Sketchfab (filtro "Downloadable" + licença CC), Poly Haven (texturas e HDRI).
   Conferir a licença e citar o autor quando ela pedir.
3. **Foto → 3D com IA**: manda uma foto (ou poucas) e recebe um `.glb`. Ferramentas: Meshy, Tripo, Luma AI,
   Hunyuan3D, Lupa (citada em reel de arquitetura), CSM. Têm cota grátis e mudam rápido: conferir preço e termos na hora.
   - Foto boa: objeto inteiro, fundo liso, luz uniforme, sem reflexo forte.
   - Bom para objeto-herói visto de longe. Detalhes finos (texto, logo) costumam sair ruins: aplicar o logo
     depois como textura.
4. **Escaneamento com celular** (fotogrametria ou Gaussian Splatting): Polycam, Luma, KIRI Engine. Bom para
   coisas reais do cliente (a fachada, o carro). Splats usam biblioteca própria (ex.: `@mkkellogg/gaussian-splats-3d`).
5. **Modelar no Blender** (grátis): quando nada acima serve.

## Deixar leve para o site (obrigatório)
Meta: **menos de 2 MB** por modelo, **menos de 100 mil triângulos**, texturas até 1024 px (2048 só no herói, no computador).
```
npx @gltf-transform/cli optimize entrada.glb saida.glb --compress draco --texture-compress webp --texture-size 1024
```
- Reduz a malha, comprime a geometria (Draco ou Meshopt) e as texturas (WebP ou KTX2).
- Sem instalar nada: https://gltf.report (arrastar o arquivo, rodar a otimização, baixar).
- No Three.js: `GLTFLoader` + `DRACOLoader` (decoder pela CDN), com o preloader enquanto carrega.
- Conferir em https://gltf-viewer.donmccurdy.com antes de pôr no site.

## Ajustes depois de carregar
- Centralizar e escalar: `new THREE.Box3().setFromObject(modelo)` → levar para a origem e escalar para caber.
- Material: trocar por `MeshStandardMaterial`/`MeshPhysicalMaterial` com a paleta do site, para combinar com o resto.
- Sombra barata: um plano com textura de sombra borrada embaixo, em vez de sombra em tempo real.
- Celular fraco: versão mais leve do modelo, ou imagem parada no lugar do 3D.

## Cuidados
- Direitos: não usar modelo de marca famosa (carro, personagem) sem licença; modelo feito da foto do cliente é do cliente.
- Dados pessoais: não escanear pessoas sem autorização.
