/** Offline scenes for the still pictures of the NFC page. Run through render.mjs. */
import { AmbientLight, CanvasTexture, CylinderGeometry, DirectionalLight, Group, MathUtils, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, NeutralToneMapping, PerspectiveCamera, PlaneGeometry, PMREMGenerator, Scene, Shape, ExtrudeGeometry, ShapeGeometry, SRGBColorSpace, Vector3, WebGLRenderer } from 'three';
import { drawCard, googleMark, palette, qrCode, siteFont, star, tapSymbol, type CardDesign } from '../../src/lib/card3d/card-art';
import { CardStage, plate, softShadow, studio } from '../../src/lib/card3d/stage';

type Locale = 'de' | 'en';
const rounded = (w: number, h: number, r: number) => {
  const s = new Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
};
const texture = (canvas: HTMLCanvasElement, w: number, h: number) => {
  const t = new CanvasTexture(canvas); t.colorSpace = SRGBColorSpace; t.anisotropy = 16;
  t.repeat.set(1 / w, 1 / h); t.offset.set(0.5, 0.5); return t;
};

function standArt(locale: Locale) {
  const canvas = document.createElement('canvas'); canvas.width = 1216; canvas.height = 2040;
  const c = canvas.getContext('2d')!, font = siteFont(), m = 608, de = locale === 'de';
  c.fillStyle = '#fbfbfc'; c.fillRect(0, 0, 1216, 2040);
  c.textAlign = 'center'; c.fillStyle = '#14171d'; c.letterSpacing = '-3px';
  c.font = `700 118px ${font}`; c.fillText(de ? 'Wie war' : 'How was', m, 220); c.fillText(de ? 'Ihr Besuch?' : 'your visit?', m, 345);
  c.letterSpacing = '0px'; googleMark(c, m - 130, 440, 260);
  c.fillStyle = palette.white.star; for (let i = 0; i < 5; i++) { star(c, m + (i - 2) * 138, 820, 56); c.fill(); }
  qrCode(c, m - 270, 940, 540);
  tapSymbol(c, 330, 1690, 270, '#14171d');
  c.fillStyle = '#14171d'; c.textAlign = 'left'; c.font = `600 74px ${font}`;
  c.fillText(de ? 'antippen oder' : 'tap or', 520, 1690); c.fillText(de ? 'scannen' : 'scan', 520, 1778);
  ['#4285F4', '#EA4335', '#FBBC05', '#34A853'].forEach((colour, i) => { c.fillStyle = colour; c.fillRect(130 + i * 239, 1905, 239, 18); });
  return canvas;
}
function stand(locale: Locale) {
  const group = new Group(), W = 7.6, H = 12.75, body = new MeshPhysicalMaterial({ color: '#f1f3f6', roughness: 0.3, clearcoat: 0.8 });
  const front = new MeshPhysicalMaterial({ map: texture(standArt(locale), W, H), roughness: 0.4, clearcoat: 0.7, clearcoatRoughness: 0.15, envMapIntensity: 0.35 });
  const panel = new Group();
  const face = new Mesh(new ExtrudeGeometry(rounded(W - 0.06, H - 0.06, 0.6), { depth: 0.22, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 24 }), [front, body]);
  face.position.y = H / 2; panel.add(face); panel.rotation.x = -0.24;
  const foot = new Mesh(new ExtrudeGeometry(rounded(W - 0.06, 5, 0.4), { depth: 0.22, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3 }), body);
  foot.rotation.x = -Math.PI / 2; foot.position.set(0, 0, -2.4);
  const bend = new Mesh(new CylinderGeometry(0.17, 0.17, W - 0.5, 20), body); bend.rotation.z = Math.PI / 2; bend.position.set(0, 0.12, 0.1);
  group.add(panel, foot, bend); return group;
}
function card(design: CardDesign) {
  const canvas = document.createElement('canvas'); drawCard(canvas, design);
  const p = palette[design.colour], group = new Group();
  group.add(new Mesh(plate(design.shape, 0.24, 0.035), [new MeshPhysicalMaterial({ map: texture(canvas, 8, 8), roughness: 0.48, clearcoat: 1, clearcoatRoughness: 0.18, envMapIntensity: 0.36 }), new MeshPhysicalMaterial({ color: p.edge, roughness: 0.3, clearcoat: 1 })]));
  return group;
}
function profileArt(locale: Locale) {
  const canvas = document.createElement('canvas'); canvas.width = 780; canvas.height = 1680;
  const c = canvas.getContext('2d')!, font = siteFont(), de = locale === 'de';
  c.fillStyle = '#fff'; c.fillRect(0, 0, 780, 1680);
  c.fillStyle = '#d7e3d4'; c.fillRect(0, 0, 780, 560);
  c.strokeStyle = '#fff'; c.lineWidth = 34; for (const [a, b, d, e] of [[-20, 420, 800, 210], [240, -20, 330, 580], [560, -20, 610, 580], [-20, 150, 800, 90]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); }
  c.fillStyle = '#a9c9ea'; c.beginPath(); c.moveTo(640, 580); c.bezierCurveTo(660, 440, 720, 420, 800, 390); c.lineTo(800, 580); c.fill();
  c.fillStyle = '#ea4335'; c.beginPath(); c.arc(385, 270, 52, Math.PI * 0.9, Math.PI * 2.1); c.lineTo(385, 385); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(385, 262, 19, 0, 7); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.roundRect(0, 510, 780, 1200, 40); c.fill();
  c.fillStyle = '#14171d'; c.font = `700 62px ${font}`; c.fillText(de ? 'Ihr Betrieb' : 'Your business', 56, 630);
  c.fillStyle = '#1e7a3c'; c.font = `600 38px ${font}`; c.fillText(de ? 'Geöffnet' : 'Open', 56, 700);
  c.fillStyle = '#4b5261'; c.font = `450 38px ${font}`; c.fillText(de ? 'schliesst um 18:30' : 'closes 18:30', de ? 226 : 156, 700);
  const actions = de ? ['Route', 'Anrufen', 'Website'] : ['Route', 'Call', 'Website'];
  actions.forEach((label, i) => { c.fillStyle = i ? '#e8effa' : '#1a5fd0'; c.beginPath(); c.roundRect(56 + i * 228, 750, 212, 92, 46); c.fill(); c.fillStyle = i ? '#174a9c' : '#fff'; c.textAlign = 'center'; c.font = `600 35px ${font}`; c.fillText(label, 162 + i * 228, 808); });
  c.textAlign = 'left';
  (de ? [['Leistungen', 'Alles, was Sie anbieten'], ['Fotos', 'Räume, Team und Arbeiten'], ['Bewertungen', 'Direkt über Ihre Karte']] : [['Services', 'Everything you offer'], ['Photos', 'Rooms, team and work'], ['Reviews', 'Straight from your card']]).forEach(([a, b], i) => {
    const y = 960 + i * 205; c.fillStyle = '#dfe4ec'; c.fillRect(56, y - 72, 668, 3); c.fillStyle = '#14171d'; c.font = `650 44px ${font}`; c.fillText(a, 56, y); c.fillStyle = '#4b5261'; c.font = `450 37px ${font}`; c.fillText(b, 56, y + 56);
  });
  return canvas;
}
function phone(locale: Locale) {
  const g = new Group(), W = 7.1, H = 14.9;
  const body = new Mesh(new ExtrudeGeometry(rounded(W - 0.16, H - 0.16, 0.97), { depth: 0.6, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 5, curveSegments: 24 }), new MeshPhysicalMaterial({ color: '#2b2f37', metalness: 0.85, roughness: 0.3 })); body.position.z = -0.7;
  const glass = new Mesh(new ShapeGeometry(rounded(W - 0.14, H - 0.14, 0.98), 24), new MeshPhysicalMaterial({ color: '#05070a', roughness: 0.1 })); glass.position.z = -0.018;
  const screen = new Mesh(new ShapeGeometry(rounded(W - 0.46, H - 0.46, 0.81), 24), new MeshBasicMaterial({ map: texture(profileArt(locale), W - 0.46, H - 0.46), toneMapped: false }));
  g.add(body, glass, screen); return g;
}

export function renderSet(canvas: HTMLCanvasElement, id: 'start' | 'logo' | 'plus' | 'range', locale: Locale, w: number, h: number) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(2); renderer.setSize(w, h, false); renderer.toneMapping = NeutralToneMapping;
  const scene = new Scene(), pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(studio(), 0.035).texture;
  scene.add(new AmbientLight('#fff', 1.1)); const key = new DirectionalLight('#fff', 1.6); key.position.set(-6, 14, 12); scene.add(key);
  const camera = new PerspectiveCamera(22, w / h, 1, 200);
  const shade = softShadow();
  const put = (o: Group, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0, shadow = 9) => {
    o.position.set(x, y, z); o.rotation.set(rx, ry, rz, 'YXZ'); scene.add(o);
    const s = new Mesh(new PlaneGeometry(shadow, shadow * 0.62), new MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false, opacity: 0.8, toneMapped: false }));
    s.rotation.x = -Math.PI / 2; s.position.set(x + 0.4, 0.01, z - 0.4); s.renderOrder = -1; scene.add(s);
  };
  const de = locale === 'de', logo = de ? 'Ihr Logo' : 'Your logo', plain = de ? 'Wie war Ihr Besuch?' : 'How was your visit?';
  const flat = (design: CardDesign, x: number, z: number, turn: number) => put(card(design), x, 0.05, z, turn, -Math.PI / 2, 0, 10.5);
  if (id === 'range') {
    put(stand(locale), -9, 0, -2.5, 0.3, 0, 0, 12);
    flat({ locale, colour: 'black', shape: 'round', name: logo }, 0.6, 2.4, 0.12);
    flat({ locale, colour: 'white', shape: 'square', name: logo }, 8.8, -2.6, -0.22);
  } else if (id === 'start') {
    put(stand(locale), -4, 0, -1.8, 0.28, 0, 0, 12);
    flat({ locale, colour: 'black', shape: 'round', name: plain }, 4.6, 1.2, -0.08);
  } else if (id === 'logo') {
    put(stand(locale), -6.4, 0, -2.4, 0.3, 0, 0, 12);
    flat({ locale, colour: 'black', shape: 'round', name: logo }, 1.6, 3, 0.1);
    flat({ locale, colour: 'black', shape: 'round', name: logo }, 6.6, -4.4, -0.2);
  } else {
    put(stand(locale), -9, 0, -2.6, 0.3, 0, 0, 12);
    flat({ locale, colour: 'black', shape: 'round', name: logo }, -1.2, 3, 0.08);
    flat({ locale, colour: 'black', shape: 'round', name: logo }, 1.4, -5.6, -0.12);
    const p = phone(locale); put(p, 8.4, 7.2, -0.6, -0.3, -0.12, 0, 11);
  }
  // Frame the objects themselves (shadows may run out of the picture).
  let distance = 60;
  const target = new Vector3(0, 3, 0), direction = new Vector3(0, 0.5, 0.87).normalize(), point = new Vector3(), right = new Vector3(), up = new Vector3();
  for (let pass = 0; pass < 8; pass++) {
    camera.position.copy(target).addScaledVector(direction, distance); camera.lookAt(target); camera.updateMatrixWorld(true); scene.updateMatrixWorld(true);
    let x0 = 9, x1 = -9, y0 = 9, y1 = -9;
    scene.traverse(o => {
      const m = o as Mesh; if (!m.isMesh || m.renderOrder === -1) return;
      const a = m.geometry.attributes.position;
      for (let i = 0; i < a.count; i += 3) { point.fromBufferAttribute(a, i).applyMatrix4(m.matrixWorld).project(camera); x0 = Math.min(x0, point.x); x1 = Math.max(x1, point.x); y0 = Math.min(y0, point.y); y1 = Math.max(y1, point.y); }
    });
    const half = Math.tan(MathUtils.degToRad(11)) * distance;
    right.setFromMatrixColumn(camera.matrixWorld, 0); up.setFromMatrixColumn(camera.matrixWorld, 1);
    target.addScaledVector(right, ((x0 + x1) / 2) * half * camera.aspect).addScaledVector(up, ((y0 + y1) / 2) * half);
    distance *= Math.max(x1 - x0, y1 - y0) / 1.84;
  }
  renderer.render(scene, camera);
}
Object.assign(window, { renderSet, CardStage });
