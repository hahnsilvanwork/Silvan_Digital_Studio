/**
 * The live card on the NFC page: one small three.js scene that turns with the
 * pointer and only draws a frame when something changed. The scroll story and
 * all product pictures are rendered ahead of time (scripts/nfc-images).
 */
import {
  AmbientLight, CanvasTexture, Color, DirectionalLight, DoubleSide, ExtrudeGeometry, Group, MathUtils, Mesh, MeshBasicMaterial,
  MeshPhysicalMaterial, NeutralToneMapping, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, Shape, SRGBColorSpace, WebGLRenderer,
  type Material,
} from 'three';
import { drawCard, palette, type CardDesign, type CardShape } from './card-art';

interface StageOptions { readonly design: CardDesign; readonly reducedMotion: boolean }

const HALF = 4; // 80 mm card, one unit is 10 mm
const smooth = (t: number) => { const x = MathUtils.clamp(t, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };

function outline(shape: CardShape, half: number) {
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

function plate(shape: CardShape, depth: number, bevel: number) {
  const g = new ExtrudeGeometry(outline(shape, HALF - bevel), { depth: Math.max(0.004, depth - bevel * 2), bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 128 });
  g.translate(0, 0, bevel);
  return g;
}

/** Large soft panels around the card give the lacquer long, calm highlights. */
function studio() {
  const scene = new Scene();
  scene.background = new Color('#6b6660');
  const panel = (w: number, h: number, x: number, y: number, z: number, power: number) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(power, power * 0.98, power * 0.94), side: DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); scene.add(m);
  };
  panel(9, 4, 0, 9, 4, 6);
  panel(3, 10, -10, 2, 3, 5);
  panel(2.2, 9, 10, 1, 2, 3);
  return scene;
}

export class CardStage {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(22, 1, 1, 80);
  private card = new Group();
  private face: Mesh;
  private frontTexture: CanvasTexture;
  private edgeMaterial: MeshPhysicalMaterial;
  private frame = 0;
  // Drawing starts with setVisible(true), after prepare().
  private visible = false;
  private disposed = false;
  private last = 0;
  private target = { x: 0, y: 0 };
  private now = { x: 0, y: 0 };
  private spin = 0;
  private pending: CardDesign | null = null;
  private design: CardDesign;
  private observer: ResizeObserver;
  private width = 1;

  constructor(private canvas: HTMLCanvasElement, private options: StageOptions) {
    this.design = options.design;
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = NeutralToneMapping;
    const pmrem = new PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(studio(), 0.035).texture;
    pmrem.dispose();
    this.scene.add(new AmbientLight('#ffffff', 1.1));
    const key = new DirectionalLight('#fff4e4', 1.7);
    key.position.set(-6, 9, 12);
    this.scene.add(key);

    this.frontTexture = new CanvasTexture(document.createElement('canvas'));
    this.frontTexture.colorSpace = SRGBColorSpace;
    this.frontTexture.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    // Extruded caps use x/y as UV, so the texture is scaled to the card size.
    this.frontTexture.repeat.set(1 / (HALF * 2), 1 / (HALF * 2));
    this.frontTexture.offset.set(0.5, 0.5);
    const print = new MeshPhysicalMaterial({ map: this.frontTexture, roughness: 0.45, clearcoat: 1, clearcoatRoughness: 0.16, envMapIntensity: 0.4 });
    this.edgeMaterial = new MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.12 });
    this.face = new Mesh(plate(this.design.shape, 0.34, 0.05), [print, this.edgeMaterial]);
    this.card.add(this.face);
    this.scene.add(this.card);
    this.paint();

    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(canvas.parentElement ?? canvas);
    this.resize();
  }

  /** Compiles the shaders in the background, so the first frame does not hold up scrolling. */
  async prepare() { await this.renderer.compileAsync(this.scene, this.camera).catch(() => undefined); }

  private paint() {
    drawCard(this.frontTexture.image as HTMLCanvasElement, this.design, this.width < 480 ? 1536 : 2048);
    this.frontTexture.dispose();
    this.frontTexture.needsUpdate = true;
    this.edgeMaterial.color.set(palette[this.design.colour].edge);
  }

  /** Colour, shape and purpose change on the hidden side of a quick turn, text changes at once. */
  setDesign(design: CardDesign) {
    const turn = !this.options.reducedMotion && (design.shape !== this.design.shape || design.colour !== this.design.colour || design.purpose !== this.design.purpose);
    if (turn) { this.pending = design; this.spin = 1; } else this.apply(design);
    this.request();
  }
  private apply(design: CardDesign) {
    const reshape = design.shape !== this.design.shape;
    this.design = design;
    this.pending = null;
    if (reshape) { this.face.geometry.dispose(); this.face.geometry = plate(design.shape, 0.34, 0.05); }
    this.paint();
  }
  /** Pointer tilt, both values from -1 to 1. */
  setTilt(x: number, y: number) { this.target.y = x * 0.55; this.target.x = y * 0.35; this.request(); }
  setVisible(visible: boolean) { this.visible = visible; if (visible) { this.last = 0; this.request(); } }

  private resize() {
    const box = (this.canvas.parentElement ?? this.canvas).getBoundingClientRect();
    if (!box.width || !box.height) return;
    this.width = box.width;
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(box.width, box.height, false);
    this.camera.aspect = box.width / box.height;
    // Keep the full card in view whatever the panel's proportions are.
    const tan = Math.tan(MathUtils.degToRad(this.camera.fov / 2));
    this.camera.position.set(0, 0, Math.max(5.6 / tan, 4.9 / (tan * this.camera.aspect)));
    this.camera.updateProjectionMatrix();
    this.request();
  }

  private request() { if (!this.frame && this.visible && !this.disposed) this.frame = requestAnimationFrame(this.tick); }

  private tick = (stamp: number) => {
    this.frame = 0;
    if (this.disposed) return;
    const dt = this.last ? Math.min(0.05, (stamp - this.last) / 1000) : 0.016;
    this.last = stamp;
    const ease = this.options.reducedMotion ? 1 : 1 - Math.exp(-dt * 9);
    this.now.x = MathUtils.lerp(this.now.x, this.target.x, ease);
    this.now.y = MathUtils.lerp(this.now.y, this.target.y, ease);
    this.spin = Math.max(0, this.spin - dt * 1.35);
    if (this.pending && this.spin < 0.5) this.apply(this.pending);
    this.card.rotation.set(-0.12 + this.now.x, -0.2 + this.now.y - (1 - smooth(1 - this.spin)) * Math.PI * 2, 0.03);
    this.renderer.render(this.scene, this.camera);
    const moving = Math.abs(this.now.x - this.target.x) > 0.0005 || Math.abs(this.now.y - this.target.y) > 0.0005 || this.spin > 0;
    if (moving) this.request(); else this.last = 0;
  };

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.frame);
    this.observer.disconnect();
    this.face.geometry.dispose();
    for (const material of this.face.material as Material[]) material.dispose();
    this.frontTexture.dispose();
    this.scene.environment?.dispose();
    this.renderer.dispose();
  }
}
