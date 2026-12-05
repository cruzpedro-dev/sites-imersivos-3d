# 3D em React (React Three Fiber, dentro de site com build ou de app)

O caminho padrão da skill é Three.js puro por CDN, sem instalar nada. Este guia é o outro caminho: quando o
projeto **já é React** (Vite, Next.js) ou quando o 3D é **uma parte de um app** (um corpo que acende os
músculos treinados, um configurador de produto, um mapa). As regras de ouro da skill continuam valendo; muda
o jeito de escrever.

## Índice
1. Quando usar este caminho
2. Pacotes
3. Montar a cena sem travar a primeira tela
4. Estado: o React não desenha cada quadro
5. Desempenho
6. Interação e acessibilidade
7. Exemplo: corpo que acende os músculos
8. Página de rolagem em React (GSAP e Lenis)
9. Next.js
10. Testar
11. Checklist

## 1. Quando usar este caminho
| Situação | Caminho |
|---|---|
| Site de vendas novo, sem framework | Kit da skill (Three.js por CDN) |
| Projeto React/Next que já existe | **React Three Fiber** |
| 3D dentro de uma tela de app (painel, PWA) | **React Three Fiber**, carregado só nessa tela |
| Site com muitas páginas em Astro | Ilha React com React Three Fiber só na página do 3D |

## 2. Pacotes
```bash
npm install three @react-three/fiber @react-three/drei
npm install -D @types/three
```
- `@react-three/fiber` (R3F): escreve a cena Three.js como componentes React. **Use a versão do R3F feita
  para a versão do React do projeto** (a 9 é a do React 19); confira no npm antes de instalar.
- `@react-three/drei`: peças prontas (carregar modelo, controles de órbita, ambiente, monitor de desempenho).
- Opcionais: `@react-three/postprocessing` (efeitos; só com motivo), `gsap` + `@gsap/react` (animação e
  rolagem), `lenis` (rolagem suave, tem `lenis/react`).
- Versões fixas no `package.json` e `package-lock.json` no Git.

## 3. Montar a cena sem travar a primeira tela
- O 3D é a parte mais pesada: **carregue só quando a tela abrir**.
  ```tsx
  const Cena3D = lazy(() => import("./Cena3D"));          // three + R3F vão para um arquivo separado
  <Suspense fallback={<EsqueletoCorpo />}><Cena3D dados={dados} /></Suspense>
  ```
- O fallback tem o mesmo tamanho do canvas (nada pula) e já mostra os dados em texto.
- Um `<Canvas>` por tela. Canvas com altura definida no CSS do container (`height: min(60dvh, 520px)`).
- Pré-carregar o modelo quando a pessoa estiver a um toque da tela (`useGLTF.preload(url)`).

## 4. Estado: o React não desenha cada quadro
A regra "um estado compartilhado, a rolagem escreve e o 3D lê" vira:
- **Nada de `setState` dentro do `useFrame`** (o laço de desenho roda 60 vezes por segundo; re-desenhar o
  React nesse ritmo trava tudo). Animação contínua mexe direto no objeto por `ref`:
  ```tsx
  const ref = useRef<THREE.Group>(null!);
  useFrame((_, delta) => { ref.current.rotation.y += delta * 0.2; });
  ```
- Valores que mudam muito (progresso da rolagem 0–1, posição do mouse) ficam num `ref` ou numa store
  pequena (Zustand) lida dentro do `useFrame`, não em props.
- Dados que mudam pouco (o resultado da API) entram como props normais.

## 5. Desempenho
- **Cena parada não precisa redesenhar:** `<Canvas frameloop="demand">` desenha só quando algo muda.
  Mudou algo fora do React (cor de material, posição)? Chame `invalidate()` (de `useThree`). Controles do
  drei já pedem redesenho sozinhos. Para telas de app, esse é o padrão.
- `dpr={[1, 1.5]}`: no celular de tela muito densa, desenhar em resolução total custa caro e quase não se
  vê.
- `<PerformanceMonitor>` (drei) baixa a qualidade se o aparelho sofrer; respeite também o nível de aparelho
  de `desempenho-3d.md`.
- Modelos `.glb` comprimidos (Draco ou Meshopt, com `gltf-transform`), texturas em KTX2 ou WebP, poucos
  materiais. Muitas cópias do mesmo objeto: `<Instances>` (drei).
- Nunca criar geometria ou material dentro do `useFrame`; crie uma vez (`useMemo`) e reutilize.
- Tela fora de vista (outra aba do app): o canvas é desmontado, ou fica `frameloop="never"`.

## 6. Interação e acessibilidade
- Girar o modelo: `<OrbitControls>` com limites (sem zoom exagerado, sem virar de cabeça para baixo,
  `enablePan={false}`); no celular, arrastar com um dedo não pode prender a rolagem da página: deixe uma
  margem para rolar ou um botão "girar".
- Tocar numa parte do modelo (`onClick` no `mesh`) mostra o detalhe; mude o cursor ao passar.
- **O 3D é um atalho, nunca o único caminho:** a mesma informação existe em HTML ao lado ou embaixo (lista,
  tabela), navegável por teclado e lida pelo leitor de tela. O canvas ganha `aria-label` com o resumo
  ("Corpo com 6 músculos treinados e 3 esquecidos nesta semana").
- Com "reduzir movimento": sem rotação automática e sem câmera voando.

## 7. Exemplo: corpo que acende os músculos
Dados da API (ex.: séries por músculo na semana com um status) pintam cada músculo do modelo.

**O modelo:** um corpo simples com **cada músculo como uma malha separada, com nome** (`peito`,
`costas`, `ombros`, `biceps`, `triceps`, `abdomen`, `quadriceps`, `posteriores`, `gluteos`, `panturrilhas`).
Fontes: montar no Blender separando as malhas, ou um modelo com licença que permita (CC0 ou CC-BY com
crédito; ver `modelos-3d.md`). Estilo limpo (low poly ou liso) combina com app e pesa pouco.

```tsx
// Corpo3D.tsx — os nomes das malhas no .glb são os mesmos da API
import { useGLTF, OrbitControls, Bounds } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

type Status = "Esquecido" | "Pouco" | "Treinado" | "Muito";
const CORES: Record<Status, string> = {         // tons de uma mesma família + legenda em texto
  Esquecido: "#cfd5dd", Pouco: "#9fd8bd", Treinado: "#2fa874", Muito: "#e0784f",
};

function Corpo({ status }: { status: Record<string, Status> }) {
  const { scene } = useGLTF("/modelos/corpo.glb");
  const copia = useMemo(() => scene.clone(true), [scene]);   // não mexer no original em cache
  const materiais = useMemo(() => {                          // 4 materiais criados uma vez só
    const m = {} as Record<Status, THREE.MeshStandardMaterial>;
    for (const s of Object.keys(CORES) as Status[])
      m[s] = new THREE.MeshStandardMaterial({ color: CORES[s], roughness: 0.7 });
    return m;
  }, []);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    copia.traverse((obj) => {
      if (obj instanceof THREE.Mesh) obj.material = materiais[status[obj.name] ?? "Esquecido"];
    });
    invalidate();                                             // frameloop="demand": pede um desenho
  }, [copia, materiais, status, invalidate]);

  useEffect(() => () => Object.values(materiais).forEach((m) => m.dispose()), [materiais]);

  return <primitive object={copia} />;
}

export default function Cena3D({ status, resumo }: { status: Record<string, Status>; resumo: string }) {
  return (
    <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [0, 1.2, 3.2], fov: 35 }}
            aria-label={resumo} role="img">
      <ambientLight intensity={0.8} />
      <directionalLight position={[2, 4, 3]} intensity={1.2} />
      <Bounds fit clip observe margin={1.1}><Corpo status={status} /></Bounds>
      <OrbitControls enablePan={false} enableZoom={false}
                     minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
    </Canvas>
  );
}
useGLTF.preload("/modelos/corpo.glb");
```
- Frente e costas: dois botões ("Frente" / "Costas") que giram a câmera, além de arrastar.
- Legenda com cor **e** texto, e a lista "Esquecidos esta semana" em HTML embaixo, com atalho para montar o
  treino.
- Para um brilho suave no músculo treinado, `emissive` na mesma cor com intensidade baixa no material de
  "Treinado" e "Muito" (sem bloom em fundo claro).
- Modo escuro: um segundo conjunto de cores (mais claras e menos saturadas), escolhido pelo tema do app.

## 8. Página de rolagem em React (GSAP e Lenis)
Para uma página de vendas 3D dentro de um projeto React, as receitas da skill valem com estes ajustes:
- `useGSAP` (de `@gsap/react`) no lugar de `useEffect` para criar as animações: ele desfaz tudo ao sair da
  tela.
- Lenis com `ReactLenis` (`lenis/react`) e o ScrollTrigger atualizado no evento de rolagem do Lenis.
- O progresso da rolagem vai para um `ref` ou store; o `useFrame` lê e posiciona câmera e objeto (seção 4).
- Texto atrás do 3D: o mesmo truque (HTML fixo atrás de um canvas transparente: `<Canvas gl={{ alpha: true }}>`).

## 9. Next.js
- O `<Canvas>` só existe no navegador: componente com `"use client"` e importado com
  `dynamic(() => import("./Cena3D"), { ssr: false })`.
- O texto e os dados da página continuam vindo prontos do servidor (bom para o Google); só o 3D espera.

## 10. Testar
- Prints com a cena pronta (espere o modelo carregar), no celular e no computador, claro e escuro.
- Medir: chamadas de desenho por quadro (`useThree((s) => s.gl).info.render.calls`) e o tempo por quadro
  (`desempenho-3d.md`); em desenvolvimento, `<Stats />` ou `r3f-perf`.
- Conferir que o arquivo do 3D não entrou no carregamento da primeira tela (análise do bundle em
  `qualidade-web`, `sites-com-build.md`).
- Sem WebGL (aparelho antigo, modo econômico): a tela mostra a versão em HTML, sem erro.

## 11. Checklist
- [ ] 3D carregado só na tela que usa, com esqueleto do mesmo tamanho
- [ ] Nenhum `setState` no `useFrame`; animação por `ref`
- [ ] `frameloop="demand"` em tela de app; `invalidate()` depois de mudar algo fora do React
- [ ] `dpr` limitado; modelo comprimido; geometria e material criados uma vez
- [ ] A informação do 3D também existe em HTML; legenda com cor e texto
- [ ] Sem rotação automática com "reduzir movimento"; funciona sem WebGL
