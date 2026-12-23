/**
 * Holz aus einem gerechneten Stamm.
 *
 * Statt ein Muster zu malen, wird ein Stamm mit Jahrringen, Konizität und Poren
 * beschrieben und wie an der Säge aufgeschnitten: die Brettfläche längs, das
 * Stirnholz quer. Beide Bilder stammen aus demselben Stamm, deshalb laufen die
 * Jahrringe an der Brettkante weiter. Verleimt wird aus rund 11 cm breiten Lamellen.
 */
import * as THREE from "three";
import type { Holz } from "../moebel";

/** Grösse der gerechneten Fläche in Metern */
export const FLAECHE = { laenge: 2.4, breite: 1.2, dicke: 0.08 };

type Art = {
  hell: string; dunkel: string; pore: string; band: string;
  ring: number; kontrast: number; porig: number; streuung: number;
  spiegel: number; baender: number; aeste: number; faser: number; lamelle: number;
  rauheit: number;
};

const ARTEN: Record<Holz, Art> = {
  eiche: { hell: "#c49e6e", dunkel: "#8f6536", pore: "#5a3e24", band: "#a97f4e", ring: 0.0052, kontrast: 0.72, porig: 1, streuung: 0.1, spiegel: 0.5, baender: 0.35, aeste: 0, faser: 0.13, lamelle: 0.15, rauheit: 0.56 },
  nussbaum: { hell: "#80604a", dunkel: "#4a3222", pore: "#28190f", band: "#39261a", ring: 0.0074, kontrast: 0.72, porig: 0.5, streuung: 0.6, spiegel: 0, baender: 0.75, aeste: 0, faser: 0.15, lamelle: 0.2, rauheit: 0.5 },
  esche: { hell: "#dcc49c", dunkel: "#b08c5c", pore: "#8a673e", band: "#cbab7c", ring: 0.0068, kontrast: 0.85, porig: 0.95, streuung: 0.06, spiegel: 0, baender: 0.2, aeste: 0, faser: 0.08, lamelle: 0.08, rauheit: 0.56 },
  fichte: { hell: "#e8c88e", dunkel: "#b3752f", pore: "#b3752f", band: "#dcb271", ring: 0.0048, kontrast: 0.95, porig: 0, streuung: 0, spiegel: 0, baender: 0.2, aeste: 1, faser: 0.06, lamelle: 0.09, rauheit: 0.6 },
};

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec3 hell, dunkel, pore, band;
  uniform float ring, kontrast, porig, streuung, spiegel, baender, aeste, faser, lamelle;
  uniform float stirn;
  uniform vec2 pixel;
  uniform vec3 flaeche;

  float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
  float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float rausch(vec2 p){
    vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y);
  }
  float wolke(vec2 p){ return .55*rausch(p) + .29*rausch(p*2.03+7.1) + .16*rausch(p*4.1+13.7); }

  const float N = 11.;
  float kante(float i){ return (i + .5*(h11(mod(i, N)*3.7+1.3)-.5)) / N * flaeche.y; }

  vec3 stamm(vec3 p){
    float i = floor(p.y / flaeche.y * N);
    if (p.y < kante(i)) i -= 1.; else if (p.y >= kante(i+1.)) i += 1.;
    float k = mod(i, N);
    float a = h11(k*7.31+.7), b = h11(k*3.17+5.1), c = h11(k*11.7+2.9), e = h11(k*5.9+8.8);
    float mitte = .5*(kante(i)+kante(i+1.));
    float y = p.y - mitte;
    float x = p.x*(e > .5 ? 1. : -1.) + c*40.;
    float saat = k*17.3;

    // Lage des Bretts im Stamm: Abstand zum Mark und seitlicher Versatz
    float abstand = mix(.016, .085, a*a);
    float seitlich = (b-.5)*.11 + .018*(rausch(vec2(x*.8, saat))-.5);
    float r = length(vec2(y - seitlich, abstand + p.z));
    float winkel = atan(y - seitlich, abstand + p.z);
    r += x * mix(.006, .019, h11(k*2.3+4.4));
    r += .02*(wolke(vec2(x*1.15, winkel*2.2+saat))-.5);
    r += .0022*(rausch(vec2(x*5.5, winkel*16.+saat))-.5);

    // Äste: Jahrringe weichen aus, der Kern wird dunkel
    float ast = 0., kranz = 0.;
    if (aeste > .5 && h11(k*9.1+3.3) > .28) {
      for (int j=0;j<2;j++){
        float u = h11(k*4.7+float(j)*8.1+1.);
        vec2 q = vec2(p.x - (.18+float(j)*1.15+u*.8), (p.y - mitte - (h11(k+float(j)*5.)-.5)*.055));
        float s = mix(.0045, .0105, h11(k*6.6+float(j)*2.));
        float l = length(q*vec2(.8,1.));
        r += .011*exp(-dot(q*vec2(.42,1.),q*vec2(.42,1.))/(s*s*7.));
        ast = max(ast, 1.-smoothstep(s*.82, s*1.02, l));
        kranz = max(kranz, (1.-smoothstep(s*.9, s*2.4, l)));
      }
    }

    float R = r/ring + 2.4*rausch(vec2(r*32., saat));
    float nr = floor(R), f = R-nr;
    float jahr = h11(nr*1.7+saat);
    float spaet = smoothstep(.18, .9, f) * (1.-smoothstep(.93, 1., f));
    spaet = mix(spaet, spaet*spaet, .4);
    float frueh = 1.-smoothstep(.0, mix(.3,.95,streuung), f);

    vec3 col = mix(hell, dunkel, spaet*kontrast*(.62+.55*jahr));
    // Farbbänder im Kernholz
    float bd = wolke(vec2(r*26.+3., x*.35+saat));
    col = mix(col, band, baender*smoothstep(.42,.78,bd));
    col *= 1. + .13*(wolke(vec2(x*1.7+saat, y*16.))-.5);
    col *= 1. + lamelle*(h11(k*13.1+.4)-.5)*1.5;

    // Fasern und Poren
    if (stirn < .5) {
      float fa = .5*rausch(vec2(x*14., p.y*720.)) + .5*rausch(vec2(x*42., p.y*1500.));
      col *= 1. + faser*2.*(fa-.5);
      float po = rausch(vec2(x*95.+saat, p.y*1250.)) * .62 + rausch(vec2(x*230., p.y*1900.+9.)) * .38;
      float pp = smoothstep(.56, .74, po) * porig * mix(frueh, 1., streuung*.6);
      col = mix(col, pore, pp*.78);
      float sp = smoothstep(.74, .86, rausch(vec2(x*48., p.y*260.+3.)))*spiegel;
      col = mix(col, hell*1.12, sp*.3);
    } else {
      float po = rausch(vec2(p.y*1500., p.z*1500.));
      float pp = smoothstep(.55, .75, po) * porig * mix(frueh, 1., streuung*.6);
      col = mix(col, pore, pp*.8);
      float st = smoothstep(.6,.9, rausch(vec2(winkel*420., r*30.)));
      col = mix(col, hell, st*.22*(.3+spiegel));
      col *= .74;
    }
    col = mix(col, dunkel*.62, kranz*.35);
    col = mix(col, dunkel*mix(.42,.62,rausch(p.xy*900.)), ast*.92);

    // Leimfuge, kaum sichtbar
    float fu = min(p.y-kante(i), kante(i+1.)-p.y);
    col *= 1. - .16*(1.-smoothstep(.0002,.0009,fu));
    return col;
  }

  void main(){
    vec3 s = vec3(0.);
    for (int j=0;j<4;j++){
      vec2 o = vec2(mod(float(j),2.)-.5, floor(float(j)*.5)-.5)*.5;
      vec2 u = vUv + o*pixel;
      s += stirn < .5 ? stamm(vec3(u.x*flaeche.x, u.y*flaeche.y, 0.)) : stamm(vec3(.0, u.x*flaeche.y, u.y*flaeche.z));
    }
    gl_FragColor = vec4(s*.25, 1.);
  }
`;

export type Holzbild = { laengs: THREE.Texture; stirn: THREE.Texture; rauheit: number; frei: () => void };

/** Rechnet Längs- und Stirnholz einmal auf der Grafikkarte und legt sie als Texturen ab. */
export function holzSchneiden(renderer: THREE.WebGLRenderer, art: Holz, breite: 2048 | 4096 | 8192): Holzbild {
  const a = ARTEN[art];
  const szene = new THREE.Scene();
  const kamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const lin = (h: string) => { const c = new THREE.Color(h); return new THREE.Vector3(c.r, c.g, c.b); };
  const stoff = new THREE.ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    depthTest: false,
    uniforms: {
      hell: { value: lin(a.hell) }, dunkel: { value: lin(a.dunkel) }, pore: { value: lin(a.pore) }, band: { value: lin(a.band) },
      ring: { value: a.ring }, kontrast: { value: a.kontrast }, porig: { value: a.porig }, streuung: { value: a.streuung },
      spiegel: { value: a.spiegel }, baender: { value: a.baender }, aeste: { value: a.aeste }, faser: { value: a.faser }, lamelle: { value: a.lamelle },
      stirn: { value: 0 }, pixel: { value: new THREE.Vector2() },
      flaeche: { value: new THREE.Vector3(FLAECHE.laenge, FLAECHE.breite, FLAECHE.dicke) },
    },
  });
  const netz = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), stoff);
  netz.frustumCulled = false;
  szene.add(netz);
  const grenze = renderer.capabilities.maxTextureSize;
  const blick = Math.min(16, renderer.capabilities.getMaxAnisotropy());
  const schnitt = (w: number, h: number, stirn: number) => {
    const ziel = new THREE.WebGLRenderTarget(Math.min(w, grenze), h, {
      colorSpace: THREE.SRGBColorSpace, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter,
      magFilter: THREE.LinearFilter, depthBuffer: false,
      wrapS: THREE.MirroredRepeatWrapping, wrapT: stirn ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping,
      anisotropy: blick,
    });
    if (stirn) ziel.texture.wrapS = THREE.RepeatWrapping;
    stoff.uniforms.stirn.value = stirn;
    stoff.uniforms.pixel.value.set(1 / ziel.width, 1 / ziel.height);
    renderer.setRenderTarget(ziel);
    renderer.render(szene, kamera);
    renderer.setRenderTarget(null);
    return ziel;
  };
  const l = schnitt(breite, breite / 2, 0);
  const s = schnitt(2048, 128, 1);
  netz.geometry.dispose();
  stoff.dispose();
  return { laengs: l.texture, stirn: s.texture, rauheit: a.rauheit, frei: () => { l.dispose(); s.dispose(); } };
}
