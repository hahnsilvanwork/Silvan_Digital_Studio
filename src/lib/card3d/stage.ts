/**
 * One small three.js scene for the NFC card. The same scene serves the live
 * preview (`tilt`) and the scroll story (`story`), and it only draws a frame
 * when something changed.
 */
import {
  NeutralToneMapping, AmbientLight, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color, DirectionalLight, DoubleSide, ExtrudeGeometry,
  Group, MathUtils, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, PMREMGenerator,
  RingGeometry, Scene, Shape, ShapeGeometry, SRGBColorSpace, TubeGeometry, Vector3, WebGLRenderer, BoxGeometry, type Material, type Texture,
} from 'three';
import { drawCard, drawPhone, palette, type CardDesign, type CardShape } from './card-art';

export const storyLayers = ['cover', 'print', 'inlay', 'back'] as const;
export type StoryLayer = (typeof storyLayers)[number];
export interface LabelPoint { readonly layer: StoryLayer; readonly x: number; readonly y: number }

interface StageOptions {
  readonly mode: 'tilt' | 'story';
  readonly design: CardDesign;
  readonly reducedMotion: boolean;
  readonly onLabels?: (points: readonly LabelPoint[], opacity: number) => void;
}

const HALF = 4; // 80 mm card, one unit is 10 mm
const smooth = (t: number) => { const x = MathUtils.clamp(t, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };
const mix = MathUtils.lerp;

export function outline(shape: CardShape, half = HALF) {
  const s = new Shape();
  if (shape === 'round') { s.absarc(0, 0, half, 0, Math.PI * 2, false); return s; }
  const r = half * 0.17;
  s.moveTo(-half + r, -half);
  s.lineTo(half - r, -half); s.absarc(half - r, -half + r, r, -Math.PI / 2, 0, false);
  s.lineTo(half, half - r); s.absarc(half - r, half - r, r, 0, Math.PI / 2, false);
  s.lineTo(-half + r, half); s.absarc(-half + r, half - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-half, -half + r); s.absarc(-half + r, -half + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}

export function plate(shape: CardShape, depth: number, bevel = 0.022) {
  const g = new ExtrudeGeometry(outline(shape, HALF - bevel), { depth: Math.max(0.004, depth - bevel * 2), bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 96 });
  g.translate(0, 0, bevel);
  return g;
}

/** Dark studio with large soft panels: gives the lacquer long, calm highlights. */
export function studio() {
  const scene = new Scene();
  scene.background = new Color('#30353f');
  const panel = (w: number, h: number, x: number, y: number, z: number, power: number) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(power, power, power), side: DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); scene.add(m);
  };
  panel(9, 4, 0, 9, 4, 7);
  panel(3, 10, -10, 2, 3, 5);
  panel(2.2, 9, 10, 1, 2, 4);
  panel(12, 2, 0, -8, 5, 1);
  panel(5, 5, 3, 4, 11, 1.4);
  return scene;
}

export function softShadow() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const c = canvas.getContext('2d')!;
  const g = c.createRadialGradient(128, 128, 10, 128, 128, 126);
  g.addColorStop(0, 'rgba(6,16,36,.62)'); g.addColorStop(0.55, 'rgba(6,16,36,.26)'); g.addColorStop(1, 'rgba(6,16,36,0)');
  c.fillStyle = g; c.fillRect(0, 0, 256, 256);
  return new CanvasTexture(canvas);
}

interface Pose { rx: number; ry: number; rz: number; x: number; y: number; s: number; open: number; px: number; py: number; pz: number; prx: number; pry: number; prz: number; page: number; waves: number }
const away = { px: 7, py: -17, pz: 3, prx: -0.9, pry: 0.2, prz: -0.5 };
const poses: readonly Pose[] = [
  { rx: -0.16, ry: -0.42, rz: 0.03, x: 0, y: 0, s: 1, open: 0, ...away, page: 0, waves: 0 },
  { rx: -1.12, ry: 0, rz: -0.42, x: 0, y: -3.5, s: 0.9, open: 1, ...away, page: 0, waves: 0 },
  { rx: -0.72, ry: 0.08, rz: 0.1, x: -1.5, y: 2.1, s: 0.9, open: 0, px: 1.75, py: -2.9, pz: 4.2, prx: -0.5, pry: -0.1, prz: 0.3, page: 0, waves: 1 },
  { rx: -0.34, ry: 0.42, rz: 0.06, x: -2.9, y: -2.1, s: 0.66, open: 0, px: 1.5, py: 0, pz: 2, prx: -0.04, pry: -0.32, prz: 0.02, page: 1, waves: 0 },
];

export class CardStage {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(24, 1, 1, 80);
  private card = new Group();
  private layers = {} as Record<StoryLayer, Group>;
  private phone = new Group();
  private rings: Mesh[] = [];
  private shadow: Mesh;
  private frontTexture: CanvasTexture;
  private phoneTexture: CanvasTexture;
  private phoneCanvas = document.createElement('canvas');
  private phoneState = '';
  private printMaterial: MeshPhysicalMaterial;
  private edgeMaterial: MeshPhysicalMaterial;
  private coverMaterial: MeshPhysicalMaterial;
  private backMaterial: MeshStandardMaterial;
  private frame = 0;
  // Drawing starts with setVisible(true), after prepare().
  private visible = false;
  private disposed = false;
  private last = 0;
  private time = 0;
  private target = { p: 0, rx: 0, ry: 0 };
  private now = { p: 0, rx: 0, ry: 0 };
  private spin = 0;
  private pending: CardDesign | null = null;
  private design: CardDesign;
  private observer: ResizeObserver;
  private size = { w: 1, h: 1 };

  constructor(private canvas: HTMLCanvasElement, private options: StageOptions) {
    this.design = options.design;
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = NeutralToneMapping;
    this.renderer.toneMappingExposure = 1;
    const pmrem = new PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(studio(), 0.035).texture;
    pmrem.dispose();
    this.scene.add(new AmbientLight('#ffffff', 1.15));
    const key = new DirectionalLight('#ffffff', 1.5);
    key.position.set(-5, 9, 12);
    this.scene.add(key);

    this.frontTexture = this.texture(document.createElement('canvas'));
    this.phoneTexture = this.texture(this.phoneCanvas);
    this.printMaterial = new MeshPhysicalMaterial({ map: this.frontTexture, roughness: 0.5, clearcoat: 1, clearcoatRoughness: 0.2, envMapIntensity: 0.34 });
    this.edgeMaterial = new MeshPhysicalMaterial({ roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.12 });
    this.coverMaterial = new MeshPhysicalMaterial({ color: '#a9c8f5', roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: 0, depthWrite: false, envMapIntensity: 1.5 });
    this.backMaterial = new MeshStandardMaterial({ roughness: 0.6 });

    for (const id of storyLayers) { this.layers[id] = new Group(); this.card.add(this.layers[id]); }
    this.scene.add(this.card);
    this.shadow = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: softShadow(), transparent: true, depthWrite: false, toneMapped: false }));
    this.shadow.renderOrder = -1;
    this.scene.add(this.shadow);
    this.buildCard();
    if (options.mode === 'story') this.buildPhone();
    this.paint();

    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(canvas.parentElement ?? canvas);
    this.resize();
  }

  /** Compiles the shaders in the background, so the first frame does not hold up scrolling. */
  async prepare() { await this.renderer.compileAsync(this.scene, this.camera).catch(() => undefined); }

  private texture(canvas: HTMLCanvasElement) {
    const t = new CanvasTexture(canvas);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    return t;
  }

  private buildCard() {
    for (const id of storyLayers) {
      for (const child of [...this.layers[id].children]) { (child as Mesh).geometry?.dispose(); this.layers[id].remove(child); }
    }
    const { shape } = this.design;
    // Extruded caps use x/y as UV, so the texture is scaled to the card size.
    this.frontTexture.repeat.set(1 / (HALF * 2), 1 / (HALF * 2));
    this.frontTexture.offset.set(0.5, 0.5);
    this.layers.back.add(new Mesh(plate(shape, 0.1), this.backMaterial));
    this.layers.print.add(new Mesh(plate(shape, 0.09), [this.printMaterial, this.edgeMaterial]));
    this.layers.cover.add(new Mesh(plate(shape, 0.05, 0.012), this.coverMaterial));

    const film = new Mesh(new ShapeGeometry(outline(shape, HALF * 0.965), 96), new MeshPhysicalMaterial({ color: '#d9e3ef', roughness: 0.25, transparent: true, opacity: 0.6, side: DoubleSide, clearcoat: 1 }));
    const copper = new MeshStandardMaterial({ color: '#d8874a', metalness: 1, roughness: 0.28, envMapIntensity: 1.7 });
    const turns = 6, points: Vector3[] = [];
    const r0 = HALF * 0.86, r1 = HALF * 0.58, steps = turns * 72;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, a = t * turns * Math.PI * 2 - Math.PI / 2, r = mix(r0, r1, t);
      let x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (shape === 'square') { // Rounded-square turns follow the outline of the card.
        const k = r / Math.pow(Math.pow(Math.abs(x), 6) + Math.pow(Math.abs(y), 6), 1 / 6);
        x *= k; y *= k;
      }
      points.push(new Vector3(x, y, 0.02));
    }
    const coil = new Mesh(new TubeGeometry(new CatmullRomCurve3(points), steps, 0.045, 6), copper);
    coil.scale.z = 0.5;
    const end = points[points.length - 1], start = points[0];
    const bridge = (a: Vector3, b: Vector3, z: number) => {
      const m = new Mesh(new BoxGeometry(a.distanceTo(b), 0.09, 0.025), copper);
      m.position.copy(a).lerp(b, 0.5).setZ(z);
      m.rotation.z = Math.atan2(b.y - a.y, b.x - a.x);
      return m;
    };
    const chipAt = new Vector3(0, -HALF * 0.4, 0);
    const chip = new Mesh(new BoxGeometry(0.62, 0.62, 0.09), new MeshPhysicalMaterial({ color: '#15171c', roughness: 0.3, clearcoat: 1 }));
    chip.position.copy(chipAt).setZ(0.06);
    const pad = new Mesh(new BoxGeometry(0.95, 0.9, 0.03), copper);
    pad.position.copy(chipAt).setZ(0.02);
    this.layers.inlay.add(film, coil, pad, chip, bridge(end, chipAt, 0.03), bridge(start, chipAt, 0.07));

    if (!this.rings.length && this.options.mode === 'story') {
      for (let i = 0; i < 3; i++) {
        const ring = new Mesh(new RingGeometry(0.97, 1, 96), new MeshBasicMaterial({ color: '#2f6fe0', transparent: true, opacity: 0, side: DoubleSide, depthWrite: false, toneMapped: false }));
        ring.renderOrder = 3;
        this.rings.push(ring);
        this.card.add(ring);
      }
    }
  }

  private buildPhone() {
    const W = 7.1, H = 14.9, r = 1.05;
    const box = (w: number, h: number, q: number) => {
      const s = new Shape(), x = w / 2, y = h / 2;
      s.moveTo(-x + q, -y); s.lineTo(x - q, -y); s.absarc(x - q, -y + q, q, -Math.PI / 2, 0, false);
      s.lineTo(x, y - q); s.absarc(x - q, y - q, q, 0, Math.PI / 2, false);
      s.lineTo(-x + q, y); s.absarc(-x + q, y - q, q, Math.PI / 2, Math.PI, false);
      s.lineTo(-x, -y + q); s.absarc(-x + q, -y + q, q, Math.PI, Math.PI * 1.5, false);
      return s;
    };
    const body = new Mesh(new ExtrudeGeometry(box(W - 0.16, H - 0.16, r - 0.08), { depth: 0.6, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 5, curveSegments: 24 }), new MeshPhysicalMaterial({ color: '#2b2f37', metalness: 0.85, roughness: 0.3, clearcoat: 0.4 }));
    body.position.z = -0.7;
    const glass = new Mesh(new ShapeGeometry(box(W - 0.14, H - 0.14, r - 0.07), 24), new MeshPhysicalMaterial({ color: '#05070a', roughness: 0.08, clearcoat: 1 }));
    glass.position.z = -0.018;
    const sw = W - 0.46, sh = H - 0.46;
    const screenGeometry = new ShapeGeometry(box(sw, sh, r - 0.24), 24);
    this.phoneTexture.repeat.set(1 / sw, 1 / sh);
    this.phoneTexture.offset.set(0.5, 0.5);
    const screen = new Mesh(screenGeometry, new MeshBasicMaterial({ map: this.phoneTexture, toneMapped: false }));
    const speaker = new Mesh(new ShapeGeometry(box(1.7, 0.42, 0.2), 16), new MeshBasicMaterial({ color: '#05070a' }));
    speaker.position.set(0, sh / 2 - 0.5, 0.01);
    this.phone.add(body, glass, screen, speaker);
    this.scene.add(this.phone);
  }

  private paint() {
    const p = palette[this.design.colour];
    drawCard(this.frontTexture.image as HTMLCanvasElement, this.design, this.size.w < 480 ? 1536 : 2048);
    this.frontTexture.dispose();
    this.frontTexture.needsUpdate = true;
    this.edgeMaterial.color.set(p.edge);
    this.backMaterial.color.set(this.design.colour === 'white' ? '#e6e9ee' : p.edge).multiplyScalar(this.design.colour === 'white' ? 1 : 1.25);
    this.phoneState = '';
  }

  /** Colour and shape change on the hidden side of a quick turn, text changes at once. */
  setDesign(design: CardDesign) {
    const turn = this.options.mode === 'tilt' && !this.options.reducedMotion && (design.shape !== this.design.shape || design.colour !== this.design.colour);
    if (turn) { this.pending = design; this.spin = 1; this.request(); return; }
    this.apply(this.pending ? { ...design } : design);
    this.request();
  }
  private apply(design: CardDesign) {
    const reshape = design.shape !== this.design.shape;
    this.design = design;
    this.pending = null;
    if (reshape) this.buildCard();
    this.paint();
  }
  /** Story position from 0 to 3. */
  setProgress(p: number) { this.target.p = p; if (this.options.reducedMotion) this.now.p = Math.round(p); this.request(); }
  /** Pointer tilt in the live preview, both values from -1 to 1. */
  setTilt(x: number, y: number) { this.target.ry = x * 0.6; this.target.rx = y * 0.35; this.request(); }
  setVisible(visible: boolean) { this.visible = visible; if (visible) { this.last = 0; this.request(); } }

  private resize() {
    const box = (this.canvas.parentElement ?? this.canvas).getBoundingClientRect();
    if (!box.width || !box.height) return;
    this.size = { w: box.width, h: box.height };
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(box.width, box.height, false);
    this.camera.aspect = box.width / box.height;
    // Keep the full card in view whatever the panel's proportions are.
    const need = this.options.mode === 'story' ? { w: 12.4, h: 12.6 } : { w: 9.4, h: 9.4 };
    const tan = Math.tan(MathUtils.degToRad(this.camera.fov / 2));
    const distance = Math.max(need.h / 2 / tan, need.w / 2 / (tan * this.camera.aspect));
    this.camera.position.set(0, 0, distance);
    this.camera.updateProjectionMatrix();
    this.request();
  }

  private request() { if (!this.frame && this.visible && !this.disposed) this.frame = requestAnimationFrame(this.tick); }

  private tick = (stamp: number) => {
    this.frame = 0;
    if (this.disposed) return;
    const dt = this.last ? Math.min(0.05, (stamp - this.last) / 1000) : 0.016;
    this.last = stamp;
    this.time += dt;
    const ease = this.options.reducedMotion ? 1 : 1 - Math.exp(-dt * 9);
    const n = this.now, t = this.target;
    if (!this.options.reducedMotion) n.p = mix(n.p, t.p, ease);
    n.rx = mix(n.rx, t.rx, ease); n.ry = mix(n.ry, t.ry, ease);
    this.spin = Math.max(0, this.spin - dt * 1.35);
    if (this.pending && this.spin < 0.5) this.apply(this.pending);
    const waving = this.pose();
    this.renderer.render(this.scene, this.camera);
    const moving = Math.abs(n.p - t.p) > 0.0005 || Math.abs(n.rx - t.rx) > 0.0005 || Math.abs(n.ry - t.ry) > 0.0005 || this.spin > 0;
    if (moving || (waving && !this.options.reducedMotion)) this.request(); else this.last = 0;
  };

  private pose(): boolean {
    const story = this.options.mode === 'story';
    const p = story ? MathUtils.clamp(this.now.p, 0, poses.length - 1) : 0;
    const i = Math.min(poses.length - 2, Math.floor(p));
    const k = smooth(p - i);
    const a = poses[i], b = poses[i + 1];
    const v = {} as Pose;
    for (const key of Object.keys(a) as (keyof Pose)[]) v[key] = mix(a[key], b[key], k);
    const narrow = this.camera.aspect < 0.95;

    this.card.rotation.set(v.rx + this.now.rx, v.ry + this.now.ry, v.rz, 'XYZ');
    if (!story) { this.card.rotation.set(-0.1 + this.now.rx, -0.3 + this.now.ry + (1 - smooth(1 - this.spin)) * -Math.PI * 2, 0.02); }
    // Labels sit on the right on narrow screens, so the open stack moves left.
    const shift = story ? v.open * (narrow ? -1.5 : -1.3) : 0;
    this.card.position.set(v.x + shift, v.y + (story ? 0 : 0.15), 0);
    this.card.scale.setScalar(story ? v.s * (1 - v.open * (narrow ? 0.18 : 0.04) - (this.design.shape === 'square' ? v.open * 0.1 : 0)) : 1);

    const gap = v.open * 2.75;
    this.layers.back.position.z = 0;
    this.layers.inlay.position.z = 0.1 + gap;
    this.layers.inlay.visible = v.open > 0.004;
    this.layers.print.position.z = 0.105 + gap * 2;
    this.layers.cover.position.z = 0.2 + gap * 2.95;
    this.coverMaterial.opacity = 0.36 * smooth(v.open * 1.4 - 0.3);
    this.layers.cover.visible = this.coverMaterial.opacity > 0.003;

    this.shadow.position.set(this.card.position.x + (story ? 0 : 0.25), this.card.position.y - (story ? mix(0.8, 0.35, Math.min(1, -v.rx)) : 0.75), -3.2);
    this.shadow.scale.set(11.5 * v.s, 11.5 * v.s * (story ? mix(0.95, 0.62, Math.min(1, -v.rx)) : 0.98), 1);

    let waving = false;
    if (story) {
      const phoneScale = 0.72;
      this.phone.visible = v.py > -15;
      this.phone.position.set(v.px, v.py, v.pz);
      this.phone.rotation.set(v.prx, v.pry, v.prz);
      this.phone.scale.setScalar(phoneScale);
      const state = `${Math.round(v.page * 40)}`;
      if (this.phone.visible && state !== this.phoneState) {
        this.phoneState = state;
        drawPhone(this.phoneCanvas, { locale: this.design.locale, name: this.design.name, page: smooth(v.page) });
        this.phoneTexture.needsUpdate = true;
      }
      waving = v.waves > 0.15;
      this.rings.forEach((ring, index) => {
        const u = this.options.reducedMotion ? (index + 1) / 3.5 : (this.time * 0.42 + index / 3) % 1;
        ring.position.set(0.4, -0.4, 0.3 + u * 1.3);
        ring.scale.setScalar(0.6 + u * 3.2);
        (ring.material as MeshBasicMaterial).opacity = v.waves * (1 - u) * Math.min(1, u * 6) * 0.9;
        ring.visible = v.waves > 0.02;
      });
      this.labels(v.open);
    }
    return waving;
  }

  private labels(open: number) {
    if (!this.options.onLabels) return;
    const opacity = smooth((open - 0.72) / 0.26);
    if (opacity <= 0) { this.options.onLabels([], 0); return; }
    this.card.updateMatrixWorld(true);
    const point = new Vector3();
    this.options.onLabels(storyLayers.map(layer => {
      // Screen-right edge of each layer: search the rim for the largest x.
      let best = { x: -Infinity, y: 0 };
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        point.set(Math.cos(a) * HALF, Math.sin(a) * HALF, this.layers[layer].position.z + 0.05).applyMatrix4(this.card.matrixWorld).project(this.camera);
        if (point.x > best.x) best = { x: point.x, y: point.y };
      }
      return { layer, x: (best.x * 0.5 + 0.5) * this.size.w, y: (0.5 - best.y * 0.5) * this.size.h };
    }), opacity);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.scene.traverse(object => {
      const mesh = object as Mesh<BufferGeometry, Material | Material[]>;
      mesh.geometry?.dispose();
      for (const m of [mesh.material].flat()) if (m) { (m as Material & { map?: Texture | null }).map?.dispose(); m.dispose(); }
    });
    this.scene.environment?.dispose();
    this.renderer.dispose();
  }
}
