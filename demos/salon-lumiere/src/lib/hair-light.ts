// Zeichnet Haar als Fragment-Shader: einzelne Strähnen, die das Licht spiegeln.
// Läuft nur, wenn sich etwas ändert (Zeiger, Scrollen, Ton oder Licht).
export type Rgb = [number, number, number];

export const tones = [
  { id: "kupfer", name: "Kupfer", swatch: "#b5481f", dark: [0.2, 0.05, 0.03], base: [0.57, 0.205, 0.095], shine: [0.96, 0.72, 0.52] },
  { id: "kastanie", name: "Kastanie", swatch: "#5b3123", dark: [0.055, 0.022, 0.016], base: [0.3, 0.125, 0.075], shine: [0.93, 0.66, 0.48] },
  { id: "honigblond", name: "Honigblond", swatch: "#c58f45", dark: [0.33, 0.21, 0.1], base: [0.7, 0.51, 0.29], shine: [0.9, 0.84, 0.7] },
  { id: "aubergine", name: "Aubergine", swatch: "#5a1a3f", dark: [0.075, 0.012, 0.05], base: [0.34, 0.07, 0.235], shine: [0.98, 0.56, 0.78] },
] as const;

export const lights = [
  { id: "tageslicht", name: "Am Fenster", color: [1.02, 1.02, 1.04], power: 1 },
  { id: "salonlicht", name: "Unter Lampen", color: [1.02, 0.9, 0.7], power: 0.78 },
  { id: "abendlicht", name: "Am Abend", color: [0.9, 0.62, 0.36], power: 0.5 },
] as const;

export type ToneId = (typeof tones)[number]["id"];
export type LightId = (typeof lights)[number]["id"];

const vertex = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const fragment = `
precision highp float;
uniform vec2 size;uniform float ratio;uniform vec2 lamp;
uniform vec3 dark;uniform vec3 base;uniform vec3 shine;uniform vec3 tint;uniform float power;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec2 px=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)/ratio;
 vec2 box=size/ratio;
 float y=px.y/box.y;
 float fall=px.y/520.;
 // Die Haare fallen in einer weiten Welle; einzelne Partien laufen leicht auseinander.
 float wave=sin(fall*2.3+px.x*.0042)*34.+sin(fall*4.6+px.x*.011+1.7)*9.;
 float x=px.x+wave;
 float lock=noise(vec2(x*.017,fall*.55));
 x+=(lock-.5)*30.*fall;
 float part=noise(vec2(x*.046+7.,fall*.7));
 float strand=noise(vec2(x*.31,fall*1.6+part*2.));
 float fine=noise(vec2(x*.72+31.,fall*2.4));
 float hairs=noise(vec2(x*1.25+77.,fall*3.));
 float body=.18+.42*part+.28*strand+.2*fine;
 float gap=smoothstep(.12,.5,part)*(.72+.28*smoothstep(.1,.55,strand));
 vec3 c=mix(dark,base,clamp(body*1.12,0.,1.))*mix(.5,1.,gap);
 c*=.82+.36*hairs;
 // Glanzband: jede Strähne spiegelt an einer leicht anderen Stelle.
 float bend=sin(px.x*.0061+.6)*.05+(lock-.5)*.2+(part-.5)*.13;
 float shift=(strand-.5)*.14+(fine-.5)*.075;
 float side=1.-.55*smoothstep(.15,.95,abs(px.x/box.x-lamp.x));
 float d=y-lamp.y-bend-shift;
 float first=exp(-d*d*95.)*side;
 float d2=d-.13;
 float second=exp(-d2*d2*16.)*side;
 float grain=smoothstep(.28,.95,fine*.55+hairs*.6);
 c+=shine*first*(.12+.95*grain)*gap*.85;
 c+=base*second*(.35+.65*strand)*gap*.78;
 c*=mix(.62,1.12,power)*tint;
 gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(.94)),1.);
}`;

type State = { lamp: [number, number]; dark: Rgb; base: Rgb; shine: Rgb; tint: Rgb; power: number };

export function look(tone: ToneId, light: LightId) {
  const t = tones.find(({ id }) => id === tone)!;
  const l = lights.find(({ id }) => id === light)!;
  return { dark: [...t.dark] as Rgb, base: [...t.base] as Rgb, shine: [...t.shine] as Rgb, tint: [...l.color] as Rgb, power: l.power };
}

export function createHairLight(canvas: HTMLCanvasElement, still: boolean) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = { size: at("size"), ratio: at("ratio"), lamp: at("lamp"), dark: at("dark"), base: at("base"), shine: at("shine"), tint: at("tint"), power: at("power") };

  const start = look("kupfer", "tageslicht");
  const now: State = { lamp: still ? [0.55, 0.4] : [0.55, -0.35], ...start };
  const goal: State = { lamp: [0.55, 0.4], ...look("kupfer", "tageslicht") };
  let frame = 0;
  let ratio = 1;

  function draw() {
    gl!.uniform2f(uniforms.size, canvas.width, canvas.height);
    gl!.uniform1f(uniforms.ratio, ratio);
    gl!.uniform2f(uniforms.lamp, now.lamp[0], now.lamp[1]);
    for (const key of ["dark", "base", "shine", "tint"] as const) gl!.uniform3fv(uniforms[key], now[key]);
    gl!.uniform1f(uniforms.power, now.power);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }
  function step() {
    let rest = 0;
    const pull = (from: number, to: number, speed: number) => {
      const gap = to - from;
      rest = Math.max(rest, Math.abs(gap));
      return still ? to : from + gap * speed;
    };
    now.lamp = [pull(now.lamp[0], goal.lamp[0], 0.07), pull(now.lamp[1], goal.lamp[1], 0.07)];
    for (const key of ["dark", "base", "shine", "tint"] as const) now[key] = now[key].map((value, i) => pull(value, goal[key][i], 0.09)) as Rgb;
    now.power = pull(now.power, goal.power, 0.09);
    draw();
    frame = rest > 0.002 && !still ? requestAnimationFrame(step) : 0;
  }
  const wake = () => { if (!frame) frame = requestAnimationFrame(step); };

  return {
    resize() {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      wake();
    },
    aim(x: number, y: number) { goal.lamp = [x, y]; wake(); },
    set(tone: ToneId, light: LightId) { Object.assign(goal, look(tone, light)); wake(); },
    stop() { cancelAnimationFrame(frame); },
  };
}
