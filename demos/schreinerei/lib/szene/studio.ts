/**
 * Lichtstudio: ein grosses Fenster links, dazu Himmelslicht aus mehreren Richtungen.
 *
 * In Bewegung zeichnet die Szene ein einzelnes Bild mit fünf Schattenlichtern.
 * Steht sie still, wandern die Lichter ein wenig und viele Bilder werden gemittelt.
 * So entstehen weiche Halbschatten, dunkle Fächer und Kontaktschatten ohne Tricks,
 * und danach ruht die Grafikkarte wieder.
 */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

type Lichtart = { az: number; hoch: number; streu: number; kraft: number; farbe: string; karte: number };
const LICHTER: Lichtart[] = [
  { az: -48, hoch: 50, streu: 7, kraft: 1.75, farbe: "#fff4e6", karte: 2048 },
  { az: 10, hoch: 74, streu: 20, kraft: 0.55, farbe: "#f3f7ff", karte: 1024 },
  { az: -14, hoch: 22, streu: 20, kraft: 0.42, farbe: "#f6f8ff", karte: 1024 },
  { az: 52, hoch: 30, streu: 24, kraft: 0.45, farbe: "#eef4ff", karte: 1024 },
  { az: 165, hoch: 42, streu: 26, kraft: 0.36, farbe: "#f4f6ff", karte: 1024 },
];
const RAD = Math.PI / 180;
const folge = (i: number, basis: number) => { let f = 1, r = 0; while (i > 0) { f /= basis; r += f * (i % basis); i = Math.floor(i / basis); } return r; };

export class Studio {
  renderer: THREE.WebGLRenderer;
  szene = new THREE.Scene();
  kamera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  boden: THREE.Mesh;
  /** Drehung des Lichts, folgt der Kamera wie bei einem Drehteller */
  drehung = 0;
  bilder = 0;
  readonly genug: number;

  private lichter: THREE.DirectionalLight[] = [];
  private live: THREE.WebGLRenderTarget;
  private einzel: THREE.WebGLRenderTarget;
  private summe: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
  private basis: THREE.WebGLRenderTarget;
  private quadSzene = new THREE.Scene();
  private quadKamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private quad: THREE.Mesh;
  private mitteln: THREE.ShaderMaterial;
  private ausgabe: THREE.ShaderMaterial;
  private kopie: THREE.ShaderMaterial;
  private voll = { value: 1 };
  private bild = { value: new THREE.Vector2(1, 1) };
  private umgebung: THREE.Texture;
  private breite = 1; private hoehe = 1; private dichte = 1;
  private zentrum = new THREE.Vector3(); private radius = 1;
  private zeigtSumme = false;

  constructor(canvas: HTMLCanvasElement, opt: { genug?: number; bewahren?: boolean; bodenKraft?: number } = {}) {
    this.genug = opt.genug ?? 72;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, depth: false, powerPreference: "high-performance", preserveDrawingBuffer: opt.bewahren }));
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.98;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    r.setClearColor(0x000000, 0);

    const pmrem = new THREE.PMREMGenerator(r);
    const raum = new RoomEnvironment();
    this.umgebung = pmrem.fromScene(raum, 0.035).texture;
    raum.dispose(); pmrem.dispose();
    this.szene.environment = this.umgebung;
    this.szene.environmentIntensity = 0.32;

    for (const l of LICHTER) {
      const d = new THREE.DirectionalLight(l.farbe, l.kraft);
      d.castShadow = true;
      d.shadow.mapSize.set(l.karte, l.karte);
      d.shadow.bias = -0.00025;
      d.shadow.normalBias = 0.0022;
      this.szene.add(d, d.target);
      this.lichter.push(d);
    }

    const bodenStoff = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, premultipliedAlpha: true, depthWrite: false });
    const kraft = opt.bodenKraft ?? 0.74;
    bodenStoff.onBeforeCompile = (s) => {
      s.uniforms.uVoll = this.voll;
      s.uniforms.uBild = this.bild;
      s.fragmentShader = s.fragmentShader
        .replace("#include <common>", "#include <common>\nuniform float uVoll; uniform vec2 uBild;")
        .replace("#include <opaque_fragment>", `
          float anteil = clamp(reflectedLight.directDiffuse.g * PI / uVoll, 0.0, 1.0);
          // Schatten läuft vor dem Bildrand aus, damit das Möbel auf der Seite selbst steht
          vec2 rd = min(gl_FragCoord.xy, uBild - gl_FragCoord.xy) / min(uBild.x, uBild.y);
          float rand = smoothstep(0.0, 0.16, rd.x) * smoothstep(0.0, 0.10, rd.y);
          gl_FragColor = vec4(vec3(0.030, 0.034, 0.040), rand * (1.0 - anteil) * ${kraft.toFixed(3)});`);
    };
    this.boden = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), bodenStoff);
    this.boden.rotation.x = -Math.PI / 2;
    this.boden.receiveShadow = true;
    this.szene.add(this.boden);

    const float = r.extensions.has("EXT_color_buffer_float");
    const ziel = (type: THREE.TextureDataType, samples: number, tiefe: boolean, filter: THREE.MagnificationTextureFilter = THREE.NearestFilter) =>
      new THREE.WebGLRenderTarget(1, 1, { type, samples, depthBuffer: tiefe, minFilter: filter as THREE.MinificationTextureFilter, magFilter: filter });
    this.live = ziel(THREE.HalfFloatType, 4, true, THREE.LinearFilter);
    this.einzel = ziel(THREE.HalfFloatType, 0, true);
    const genau = float ? THREE.FloatType : THREE.HalfFloatType;
    this.summe = [ziel(genau, 0, false), ziel(genau, 0, false)];
    this.basis = ziel(THREE.HalfFloatType, 0, false, THREE.LinearFilter);

    const vs = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";
    const stoff = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending });
    this.mitteln = stoff("varying vec2 vUv; uniform highp sampler2D alt, neu; uniform float n; void main(){ gl_FragColor = mix(texture2D(alt, vUv), texture2D(neu, vUv), 1./n); }", { alt: { value: null }, neu: { value: null }, n: { value: 1 } });
    this.kopie = stoff("varying vec2 vUv; uniform highp sampler2D a, b; uniform float t; void main(){ gl_FragColor = mix(texture2D(a, vUv), texture2D(b, vUv), t); }", { a: { value: null }, b: { value: null }, t: { value: 0 } });
    this.ausgabe = stoff(`varying vec2 vUv; uniform highp sampler2D a, b; uniform float t;
      float w(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      void main(){
        vec4 c = mix(texture2D(a, vUv), texture2D(b, vUv), t);
        float al = clamp(c.a, 0., 1.);
        gl_FragColor = vec4(c.rgb / max(al, 1e-4), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        float k = (w(gl_FragCoord.xy) - .5) / 255.;
        gl_FragColor = vec4(clamp(gl_FragColor.rgb * al + k * al, 0., al), clamp(al + k * step(.002, al), 0., 1.));
      }`, { a: { value: null }, b: { value: null }, t: { value: 0 } });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mitteln);
    this.quad.frustumCulled = false;
    this.quadSzene.add(this.quad);
  }

  groesse(b: number, h: number, dichte: number) {
    this.breite = b; this.hoehe = h; this.dichte = dichte;
    this.renderer.setPixelRatio(dichte);
    this.renderer.setSize(b, h, false);
    const w = Math.max(1, Math.round(b * dichte)), g = Math.max(1, Math.round(h * dichte));
    for (const z of [this.einzel, ...this.summe, this.basis]) z.setSize(w, g);
    this.live.setSize(w, g);
    this.kamera.aspect = b / h;
    this.kamera.updateProjectionMatrix();
    this.neu();
  }
  /** Auflösung nur während der Bewegung senken, wenn das Gerät nicht nachkommt */
  bewegtAufloesung(k: number) {
    const w = Math.max(1, Math.round(this.breite * this.dichte * k)), g = Math.max(1, Math.round(this.hoehe * this.dichte * k));
    if (this.live.width !== w || this.live.height !== g) this.live.setSize(w, g);
  }
  rahmen(zentrum: THREE.Vector3, radius: number) { this.zentrum.copy(zentrum); this.radius = radius; }
  neu() { this.bilder = 0; this.zeigtSumme = false; }

  private richten(i: number | null) {
    let voll = 0;
    LICHTER.forEach((l, k) => {
      const d = this.lichter[k];
      let az = l.az, hoch = l.hoch;
      if (i !== null) {
        // gleichmässig über eine Scheibe verteilt
        const w = 2 * Math.PI * ((folge(i + 1, 2) + k * 0.37) % 1), s = Math.sqrt((folge(i + 1, 3) + k * 0.21) % 1) * l.streu;
        hoch = Math.min(88, Math.max(6, hoch + s * Math.sin(w)));
        az += (s * Math.cos(w)) / Math.max(0.35, Math.cos(hoch * RAD));
      }
      const a = az * RAD + this.drehung, e = hoch * RAD;
      const R = this.radius;
      d.target.position.copy(this.zentrum);
      d.position.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)).multiplyScalar(R * 2.6).add(this.zentrum);
      const c = d.shadow.camera;
      c.left = c.bottom = -R * 1.05; c.right = c.top = R * 1.05; c.near = R * 0.8; c.far = R * 5;
      c.updateProjectionMatrix();
      d.shadow.radius = i === null ? 3.2 : 1.2;
      voll += d.color.g * l.kraft * Math.sin(e);
    });
    this.voll.value = voll;
    this.szene.environmentRotation.y = -this.drehung;
  }

  private durchgang(stoff: THREE.ShaderMaterial, ziel: THREE.WebGLRenderTarget | null) {
    this.quad.material = stoff;
    this.renderer.setRenderTarget(ziel);
    this.renderer.render(this.quadSzene, this.quadKamera);
  }

  /** Ein Bild in Bewegung */
  bewegt() {
    this.neu();
    this.richten(null);
    this.kamera.clearViewOffset();
    this.bild.value.set(this.live.width, this.live.height);
    this.renderer.setRenderTarget(this.live);
    this.renderer.clear();
    this.renderer.render(this.szene, this.kamera);
    this.zeigen(this.live.texture, this.live.texture, 0);
  }

  /** Hält das aktuelle Bild fest, damit ein Holzwechsel sanft überblendet */
  festhalten() {
    if (!this.zeigtSumme) {
      this.kopie.uniforms.a.value = this.live.texture; this.kopie.uniforms.b.value = this.live.texture; this.kopie.uniforms.t.value = 0;
    } else {
      this.kopie.uniforms.a.value = this.summe[0].texture; this.kopie.uniforms.b.value = this.summe[0].texture; this.kopie.uniforms.t.value = 0;
    }
    this.durchgang(this.kopie, this.basis);
    this.renderer.setRenderTarget(null);
    this.bilder = 0;
    this.gehalten = true;
  }
  private gehalten = false;

  /** Ein weiteres Bild für die Mittelung. Gibt false zurück, wenn genug gesammelt ist. */
  ruhe(): boolean {
    if (this.bilder >= this.genug) return false;
    const r = this.renderer;
    if (this.bilder === 0 && !this.gehalten) {
      this.kopie.uniforms.a.value = this.live.texture; this.kopie.uniforms.b.value = this.live.texture; this.kopie.uniforms.t.value = 0;
      this.durchgang(this.kopie, this.basis);
    }
    this.gehalten = false;
    const i = this.bilder++;
    this.richten(i);
    const w = this.einzel.width, h = this.einzel.height;
    this.kamera.setViewOffset(w, h, folge(i + 1, 5) - 0.5, folge(i + 1, 7) - 0.5, w, h);
    this.bild.value.set(w, h);
    r.setRenderTarget(this.einzel);
    r.clear();
    r.render(this.szene, this.kamera);
    this.mitteln.uniforms.alt.value = this.summe[0].texture;
    this.mitteln.uniforms.neu.value = this.einzel.texture;
    this.mitteln.uniforms.n.value = i + 1;
    this.durchgang(this.mitteln, this.summe[1]);
    this.summe.reverse();
    this.zeigtSumme = true;
    const t = Math.min(1, Math.max(0, (i - 2) / 18));
    this.zeigen(this.basis.texture, this.summe[0].texture, t * t * (3 - 2 * t));
    this.kamera.clearViewOffset();
    return this.bilder < this.genug;
  }

  private zeigen(a: THREE.Texture, b: THREE.Texture, t: number) {
    this.ausgabe.uniforms.a.value = a; this.ausgabe.uniforms.b.value = b; this.ausgabe.uniforms.t.value = t;
    this.durchgang(this.ausgabe, null);
  }

  frei() {
    for (const z of [this.live, this.einzel, ...this.summe, this.basis]) z.dispose();
    this.umgebung.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
