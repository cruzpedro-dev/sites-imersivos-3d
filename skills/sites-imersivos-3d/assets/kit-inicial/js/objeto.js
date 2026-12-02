import * as THREE from 'three';

/* =====================================================================
   OBJETO-HERÓI DE EXEMPLO: uma esfera "líquida".
   TROQUE pelo objeto do seu site (ver references/receitas.md:
   "Objeto que cresce", ou um modelo .glb com GLTFLoader).
   O que vale copiar daqui: geometria criada UMA vez e a deformação feita
   no shader (onBeforeCompile), controlada por uniforms ligados ao ESTADO.
   ===================================================================== */

// ruído simplex 3D (Ashima Arts, domínio público)
const RUIDO = `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;
vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;

export function criarObjeto() {
  const uniformes = { uTempo: { value: 0 }, uDeforma: { value: 0 } };
  const material = new THREE.MeshPhysicalMaterial({
    color: '#7a5cf0', roughness: 0.22, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.25, sheen: 0.4
  });
  material.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, uniformes);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
        uniform float uTempo; uniform float uDeforma;` + RUIDO + `
        // empurra o ponto para fora pelo ruído: pouco parado, muito quando ESTADO.deforma = 1
        vec3 deslocar(vec3 p) {
          float n = snoise(p * (1.1 + uDeforma * 0.9) + vec3(uTempo * 0.25, uTempo * 0.18, 0.0));
          return p + normalize(p) * n * (0.07 + uDeforma * 0.34);
        }`)
      // recalcula a normal da superfície deformada (senão a luz erra e aparecem bordas pretas)
      .replace('#include <beginnormal_vertex>', `
        vec3 refN = abs(normal.y) > 0.99 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0);
        vec3 tanA = normalize(cross(normal, refN));
        vec3 tanB = normalize(cross(normal, tanA));
        vec3 p0 = deslocar(position);
        vec3 objectNormal = normalize(cross(deslocar(position + tanA * 0.01) - p0, deslocar(position + tanB * 0.01) - p0));
        if (dot(objectNormal, normal) < 0.0) objectNormal = -objectNormal;`)
      .replace('#include <begin_vertex>', `vec3 transformed = p0;`);
  };
  const malha = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 64), material);
  return { malha, material, uniformes };
}
