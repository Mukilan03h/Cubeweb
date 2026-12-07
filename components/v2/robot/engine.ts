// Plain three.js renderer for the two robots (no Spline runtime).
//
// The models were adapted from Spline community files (CC BY 4.0):
//   NEXBOT by aximoris, GENKUB by kubrakgv.
// Geometry and the idle/wave motion were baked to glTF; the Spline material layers
// (colour, lighting, matcap, thin-film "rainbow", video face) are rebuilt below
// on top of MeshPhysicalMaterial.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

export type RobotId = "nexbot" | "genkub";

export type RobotHandle = {
  dispose: () => void;
  setActive: (on: boolean) => void;
};

type MatcapMode = "screen" | "overlayBase";

type Layered = {
  color: string;
  roughness: number;
  metalness: number;
  /** How much of the lit (physical) result is kept. */
  lit?: number;
  specular?: string;
  iridescence?: number;
  matcap?: { src: string; mode: MatcapMode; amount: number; tint?: string };
  /** Emissive "light strip" look: white core, coloured rim. */
  glow?: { core: string; rim: string; blink?: boolean };
  face?: boolean;
  /** Fine woven-carbon pattern (cell size in model units). */
  carbon?: number;
};

type LookCfg = { node: string; distance: number; speed: number; max: number };

type Cfg = {
  glb: string;
  fov: number;
  zoom: number;
  camera: { pos: [number, number, number]; quat: [number, number, number, number] };
  intro?: {
    from: { pos: [number, number, number]; quat: [number, number, number, number] };
    delay: number;
    duration: number;
    bezier: [number, number, number, number];
  };
  lights: (
    | { kind: "point"; color: string; intensity: number; pos: [number, number, number] }
    | { kind: "dir"; color: string; intensity: number; pos: [number, number, number] }
  )[];
  materials: Record<string, Layered>;
  look: LookCfg[];
  /** Horizontal framing shift (film offset, mm) to centre the robot. */
  shift?: number;
  /** Seconds added to the clock so the first gesture starts sooner. */
  startAt: number;
  /** Loop phase (seconds) at which the light strips blink, relative to the wave clip. */
  blink?: { clip: string; steps: [number, number][] };
};

const SALMON = "#f57662";

const CONFIG: Record<RobotId, Cfg> = {
  nexbot: {
    glb: "/robots/nexbot.glb",
    fov: 45,
    zoom: 2,
    camera: { pos: [0, 146.98, 1000], quat: [0.0034981517, 0, 0, 0.9999938814] },
    intro: {
      from: { pos: [0, 248.98, 360], quat: [0.0072431, 0, 0, 0.9999738] },
      delay: 0.6,
      duration: 3,
      bezier: [1, -0.04, 0.58, 1],
    },
    lights: [{ kind: "point", color: "#ffffff", intensity: 15.7, pos: [-595, 579, -393] }],
    materials: {
      Head: {
        color: "#000000",
        roughness: 0.2,
        metalness: 0.2,
        iridescence: 0.25,
        matcap: { src: "/robots/matcap-chrome.jpg", mode: "screen", amount: 0.6 },
        face: true,
      },
      Body: {
        color: "#4f4f4f",
        roughness: 0.45,
        metalness: 0.2,
        iridescence: 0.2,
        matcap: { src: "/robots/matcap-soft.jpg", mode: "screen", amount: 0.17 },
        carbon: 1.3,
      },
      Parts: {
        color: "#030303",
        roughness: 0.6,
        metalness: 1,
        iridescence: 0.12,
        matcap: { src: "/robots/matcap-soft.jpg", mode: "screen", amount: 0.85 },
      },
    },
    look: [
      { node: "Top_part", distance: 1000, speed: 2.2, max: 0.14 },
      { node: "Head", distance: 300, speed: 6, max: 0.45 },
    ],
    startAt: 0,
  },
  genkub: {
    glb: "/robots/genkub.glb",
    fov: 45,
    zoom: 1,
    camera: { pos: [189.475, 6.0145, 72.3375], quat: [-0.0310821, 0.5342614, 0.0196632, 0.8445188] },
    lights: [
      { kind: "dir", color: "#f0aba1", intensity: 1.37, pos: [-81.87, 0, 141.7] },
      { kind: "dir", color: "#81b9ea", intensity: 5.56, pos: [-74.71, 0, -106.44] },
      { kind: "dir", color: "#ffffff", intensity: 0.91, pos: [200, 300, 300] },
    ],
    materials: {
      "Black Body Glousiness": {
        color: "#131313",
        roughness: 0.35,
        metalness: 0,
        lit: 0.45,
        specular: SALMON,
        matcap: { src: "/robots/matcap-gloss.jpg", mode: "overlayBase", amount: 1, tint: "#131313" },
      },
      "Black  Body Roughness": {
        color: "#131313",
        roughness: 0.6,
        metalness: 0,
        lit: 0.6,
        matcap: { src: "/robots/matcap-rough.jpg", mode: "overlayBase", amount: 1, tint: "#131313" },
      },
      "inline:Body": {
        color: "#131313",
        roughness: 0.6,
        metalness: 0,
        lit: 0.6,
        matcap: { src: "/robots/matcap-rough.jpg", mode: "overlayBase", amount: 1, tint: "#131313" },
      },
      "Light Blue": { color: "#ffffff", roughness: 0.2, metalness: 0.2, glow: { core: "#ffffff", rim: SALMON } },
      "inline:Ears": { color: "#ffffff", roughness: 0.2, metalness: 0.2, glow: { core: "#ffffff", rim: SALMON, blink: true } },
      "inline:Body Circle_1": {
        color: "#ffffff",
        roughness: 0.2,
        metalness: 0.2,
        glow: { core: "#ffffff", rim: SALMON, blink: true },
      },
    },
    look: [{ node: "Head", distance: 120, speed: 4, max: 0.5 }],
    shift: -2.4,
    startAt: 3.9,
    // Ears and chest ring flick from white to salmon while the arm waves.
    blink: {
      clip: "NULL_for_Animation_arm",
      steps: [
        [0.1, 1],
        [1.1, 0],
        [1.6, 1],
        [2.1, 0],
        [2.6, 1],
        [3.1, 0],
      ],
    },
  },
};

// ---------------------------------------------------------------------------

function bezierEase(p1x: number, p1y: number, p2x: number, p2y: number) {
  const cx = 3 * p1x,
    bx = 3 * (p2x - p1x) - cx,
    ax = 1 - cx - bx;
  const cy = 3 * p1y,
    by = 3 * (p2y - p1y) - cy,
    ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const e = sx(t) - x;
      const d = dx(t);
      if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    t = Math.min(1, Math.max(0, t));
    return sy(t);
  };
}

const texLoader = new THREE.TextureLoader();
const texCache = new Map<string, THREE.Texture>();
function loadTex(src: string) {
  let t = texCache.get(src);
  if (!t) {
    t = texLoader.load(src);
    // Sampled as raw sRGB values; the shader handles the conversion.
    t.colorSpace = THREE.NoColorSpace;
    texCache.set(src, t);
  }
  return t;
}

type Uniforms = Record<string, THREE.IUniform>;

function makeMaterial(spec: Layered, shared: { face?: THREE.Texture; blink: { value: number } }) {
  const m = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(spec.color),
    roughness: spec.roughness,
    metalness: spec.metalness,
    iridescence: spec.iridescence ?? 0,
    iridescenceIOR: 1.6,
    iridescenceThicknessRange: [180, 520],
    specularColor: spec.specular ? new THREE.Color(spec.specular) : new THREE.Color(1, 1, 1),
    specularIntensity: spec.specular ? 0.8 : 1,
  });
  const u: Uniforms = {
    uLit: { value: spec.lit ?? 1 },
    uMcOn: { value: spec.matcap ? 1 : 0 },
    uMc: { value: spec.matcap ? loadTex(spec.matcap.src) : null },
    uMcAmt: { value: spec.matcap?.amount ?? 0 },
    uMcMode: { value: spec.matcap?.mode === "overlayBase" ? 0 : 1 },
    uMcTint: { value: new THREE.Color(spec.matcap?.tint ?? "#ffffff") },
    uGlowOn: { value: spec.glow ? 1 : 0 },
    uGlowCore: { value: new THREE.Color(spec.glow?.core ?? "#ffffff") },
    uGlowRim: { value: new THREE.Color(spec.glow?.rim ?? "#ffffff") },
    uBlink: spec.glow?.blink ? shared.blink : { value: 0 },
    uFaceOn: { value: spec.face && shared.face ? 1 : 0 },
    uFace: { value: shared.face ?? null },
    uFaceMin: { value: new THREE.Vector2() },
    uFaceSize: { value: new THREE.Vector2(1, 1) },
    uCarbon: { value: spec.carbon ?? 0 },
  };
  m.userData.u = u;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vObjPos;\nvarying vec3 vObjN;\nvarying vec3 vSclPos;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvObjPos = position;\nvObjN = normal;\nvSclPos = position * vec3(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz), length(modelMatrix[2].xyz));");
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
varying vec3 vObjPos; varying vec3 vObjN; varying vec3 vSclPos;
uniform float uLit, uMcOn, uMcAmt, uMcMode, uGlowOn, uBlink, uFaceOn, uCarbon;
uniform sampler2D uMc; uniform vec3 uMcTint, uGlowCore, uGlowRim;
uniform sampler2D uFace; uniform vec2 uFaceMin, uFaceSize;
vec3 toLin(vec3 c){ return pow(max(c, 0.0), vec3(2.2)); }
vec3 ovl(vec3 a, vec3 b){ return mix(2.0*a*b, 1.0-2.0*(1.0-a)*(1.0-b), step(0.5, a)); }`,
      )
      .replace(
        "#include <opaque_fragment>",
        `{
  vec3 vdir = normalize( vViewPosition );
  vec3 mx = normalize( vec3( vdir.z, 0.0, - vdir.x ) );
  vec3 my = cross( vdir, mx );
  vec2 muv = vec2( dot( mx, normal ), dot( my, normal ) ) * 0.495 + 0.5;
  float weave = 1.0;
  if (uCarbon > 0.0) {
    vec3 an = abs(normalize(vObjN));
    vec2 cp = an.x > max(an.y, an.z) ? vSclPos.yz : (an.y > an.z ? vSclPos.xz : vSclPos.xy);
    vec2 cc = floor(cp / uCarbon);
    vec2 fr = fract(cp / uCarbon) - 0.5;
    float chk = mod(cc.x + cc.y, 2.0);
    float tile = 1.0 - smoothstep(0.32, 0.5, max(abs(fr.x), abs(fr.y)));
    weave = mix(0.55, 1.0, mix(chk, 1.0 - chk, 0.35) * tile);
  }
  vec3 col = outgoingLight * uLit * weave;
  if (uFaceOn > 0.5) {
    vec2 fuv = (vObjPos.xy - uFaceMin) / uFaceSize;
    float front = smoothstep(0.15, 0.45, normalize(vObjN).z);
    if (fuv.x > 0.0 && fuv.x < 1.0 && fuv.y > 0.0 && fuv.y < 1.0) col += toLin(texture2D(uFace, fuv).rgb) * front * 1.05;
  }
  if (uMcOn > 0.5) {
    vec3 mc = texture2D(uMc, muv).rgb;
    if (uMcMode < 0.5) {
      col += toLin(ovl(mc, uMcTint)) * uMcAmt;
    } else {
      vec3 s = toLin(mc) * uMcAmt * weave;
      col = 1.0 - (1.0 - col) * (1.0 - s);
    }
  }
  if (uGlowOn > 0.5) {
    float f = clamp(dot(normal, vdir), 0.0, 1.0);
    vec3 core = mix(uGlowCore, uGlowRim, uBlink * 0.85);
    col = mix(uGlowRim * 1.1, core * 1.15, smoothstep(0.25, 0.8, f));
  }
  outgoingLight = col;
}
#include <opaque_fragment>`,
      );
  };
  // Distinct cache keys for the shader variants.
  m.customProgramCacheKey = () =>
    `robot:${spec.matcap?.mode ?? "-"}:${spec.glow ? "g" : "-"}:${spec.face ? "f" : "-"}:${spec.carbon ? "c" : "-"}`;
  return m;
}

// ---------------------------------------------------------------------------

export async function mountRobot(
  host: HTMLElement,
  id: RobotId,
  opts: { reducedMotion: boolean; onReady?: () => void; onError?: (e: unknown) => void },
): Promise<RobotHandle> {
  const cfg = CONFIG[id];
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y";
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(cfg.fov, 1, 1, 100000);
  camera.zoom = cfg.zoom;
  camera.filmOffset = cfg.shift ?? 0;
  const camEnd = {
    pos: new THREE.Vector3(...cfg.camera.pos),
    quat: new THREE.Quaternion(...cfg.camera.quat).normalize(),
  };
  camera.position.copy(camEnd.pos);
  camera.quaternion.copy(camEnd.quat);
  if (id === "genkub") camera.near = 0.5;

  for (const l of cfg.lights) {
    if (l.kind === "point") {
      const pl = new THREE.PointLight(l.color, l.intensity, 0, 0);
      pl.position.set(...l.pos);
      scene.add(pl);
    } else {
      const dl = new THREE.DirectionalLight(l.color, l.intensity);
      dl.position.set(...l.pos);
      scene.add(dl);
    }
  }

  // Face video (NEXBOT only).
  let video: HTMLVideoElement | null = null;
  let faceTex: THREE.VideoTexture | undefined;
  if (Object.values(cfg.materials).some((m) => m.face)) {
    video = document.createElement("video");
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.crossOrigin = "anonymous";
    for (const [src, type] of [
      ["/robots/nexbot-face.webm", "video/webm"],
      ["/robots/nexbot-face.mp4", "video/mp4"],
    ]) {
      const s = document.createElement("source");
      s.src = src;
      s.type = type;
      video.appendChild(s);
    }
    faceTex = new THREE.VideoTexture(video);
    faceTex.colorSpace = THREE.NoColorSpace;
    faceTex.minFilter = THREE.LinearFilter;
  }
  const blink = { value: 0 };

  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  let gltf;
  try {
    gltf = await loader.loadAsync(cfg.glb);
  } catch (e) {
    renderer.dispose();
    canvas.remove();
    opts.onError?.(e);
    throw e;
  }
  const root = gltf.scene;
  const mats = new Map<string, THREE.Material>();
  const fallback = Object.keys(cfg.materials).find((k) => k === "Parts") ?? Object.keys(cfg.materials)[0];
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const name = (mesh.material as THREE.Material).name;
    const key = cfg.materials[name] ? name : fallback;
    let m = mats.get(key);
    if (!m) {
      m = makeMaterial(cfg.materials[key], { face: faceTex, blink });
      mats.set(key, m);
    }
    (mesh.material as THREE.Material).dispose();
    mesh.material = m;
    if (cfg.materials[key].face) {
      mesh.geometry.computeBoundingBox();
      const bb = mesh.geometry.boundingBox!;
      const u = (m as THREE.Material).userData.u as Uniforms;
      // Planar projection of the LED face onto the visor (Spline: repeat 2 × 2.5, offset −0.19).
      const w = (bb.max.x - bb.min.x) / 1.0;
      const h = (w * 1628) / 2886;
      const cx = (bb.max.x + bb.min.x) / 2;
      const cy = bb.min.y + (bb.max.y - bb.min.y) * 0.36;
      u.uFaceMin.value.set(cx - w / 2, cy - h / 2);
      u.uFaceSize.value.set(w, h);
    }
  });
  scene.add(root);

  // Animation: one looping clip per moving part, each with its own period.
  const mixer = new THREE.AnimationMixer(root);
  const loops = gltf.animations.map((clip) => {
    const [node, dep, period] = clip.name.split("@");
    const action = mixer.clipAction(clip);
    action.play();
    return { node, action, dep: parseFloat(dep), period: parseFloat(period) };
  });
  const blinkLoop = cfg.blink ? loops.find((l) => l.node === cfg.blink!.clip) : undefined;

  // Cursor follow.
  const looks = cfg.look
    .map((l) => {
      const node = root.getObjectByName(l.node);
      if (!node) return null;
      return { ...l, node, rest: node.quaternion.clone(), cur: new THREE.Quaternion(), has: false };
    })
    .filter(Boolean) as (LookCfg & { node: THREE.Object3D; rest: THREE.Quaternion; cur: THREE.Quaternion; has: boolean })[];
  const pointer = { x: 0, y: 0, set: false };
  const onPointer = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    const r = canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    pointer.set = true;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  const tmpV = new THREE.Vector3();
  const tmpH = new THREE.Vector3();
  const toCam = new THREE.Vector3();
  const pc = new THREE.Vector3();
  const pt = new THREE.Vector3();
  const plane = new THREE.Plane();
  const ray = new THREE.Raycaster();
  const dq = new THREE.Quaternion();
  const pw = new THREE.Quaternion();
  const target = new THREE.Quaternion();
  const ndc = new THREE.Vector2();

  function updateLooks(dt: number) {
    for (const l of looks) {
      // rest pose (animation-free nodes)
      l.node.quaternion.copy(l.rest);
      if (!l.has) {
        l.cur.copy(l.rest);
        l.has = true;
      }
      target.copy(l.rest);
      if (pointer.set && !opts.reducedMotion) {
        l.node.updateWorldMatrix(true, false);
        l.node.getWorldPosition(tmpH);
        toCam.copy(camera.position).sub(tmpH).normalize();
        pc.copy(tmpH).addScaledVector(toCam, l.distance);
        plane.setFromNormalAndCoplanarPoint(toCam, pc);
        // soft-clamp so far-away cursors still read as "over there"
        ndc.set(Math.tanh(pointer.x * 0.9) * 1.1, Math.tanh(pointer.y * 0.9) * 1.1);
        ray.setFromCamera(ndc, camera);
        if (ray.ray.intersectPlane(plane, pt)) {
          const a = tmpV.copy(pc).sub(tmpH).normalize();
          const b = pt.sub(tmpH).normalize();
          dq.setFromUnitVectors(a, b);
          // limit the turn
          const ang = 2 * Math.acos(Math.min(1, Math.abs(dq.w)));
          if (ang > l.max) dq.slerp(new THREE.Quaternion(), 1 - l.max / ang);
          l.node.parent!.getWorldQuaternion(pw);
          // local = parent^-1 * dq * parent * rest
          target.copy(pw).invert().multiply(dq).multiply(pw).multiply(l.rest);
        }
      }
      l.cur.slerp(target, 1 - Math.exp(-dt * l.speed));
      l.node.quaternion.copy(l.cur);
    }
  }

  // Camera intro (NEXBOT pulls back from a close-up, as in the original scene).
  const intro = cfg.intro && !opts.reducedMotion ? cfg.intro : undefined;
  const introEase = intro ? bezierEase(...intro.bezier) : null;
  const camStart = intro
    ? { pos: new THREE.Vector3(...intro.from.pos), quat: new THREE.Quaternion(...intro.from.quat).normalize() }
    : null;

  function resize() {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  let active = true;
  let raf = 0;
  let clock = 0; // seconds of animation time
  let last = performance.now();

  function frame(now: number) {
    raf = 0;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!opts.reducedMotion) clock += dt;
    const t = clock + cfg.startAt;

    for (const l of loops) {
      const local = opts.reducedMotion ? 0 : t - l.dep;
      l.action.time = local <= 0 ? 0 : local % l.period;
    }
    mixer.update(0);

    if (blinkLoop && cfg.blink) {
      const local = t - blinkLoop.dep;
      const ph = local <= 0 ? -1 : local % blinkLoop.period;
      let v = 0;
      for (const [at, val] of cfg.blink.steps) if (ph >= at) v = val;
      // short cross-fade
      blink.value += (v - blink.value) * (1 - Math.exp(-dt * 18));
    }

    updateLooks(dt);

    if (camStart && intro && introEase) {
      const k = introEase(Math.min(1, Math.max(0, (clock - intro.delay) / intro.duration)));
      camera.position.lerpVectors(camStart.pos, camEnd.pos, k);
      camera.quaternion.slerpQuaternions(camStart.quat, camEnd.quat, k);
    }

    renderer.render(scene, camera);
    if (active && !opts.reducedMotion) raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  const onVis = () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
      video?.pause();
    } else if (active) {
      video?.play().catch(() => {});
      start();
    }
  };
  document.addEventListener("visibilitychange", onVis);

  // Wait for the face video's first frame so the visor isn't blank on reveal.
  if (video) {
    await new Promise<void>((res) => {
      const done = () => res();
      video!.addEventListener("loadeddata", done, { once: true });
      video!.addEventListener("error", done, { once: true });
      setTimeout(done, 2500);
      video!.load();
    });
    if (!opts.reducedMotion) video.play().catch(() => {});
  }
  // Compile before the first visible frame to avoid a hitch.
  renderer.compile(scene, camera);
  frame(performance.now());
  start();
  opts.onReady?.();

  return {
    setActive(on: boolean) {
      active = on;
      if (on && !document.hidden) {
        if (!opts.reducedMotion) video?.play().catch(() => {});
        start();
      } else {
        cancelAnimationFrame(raf);
        raf = 0;
        video?.pause();
      }
    },
    dispose() {
      cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVis);
      mixer.stopAllAction();
      root.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.isMesh) mesh.geometry.dispose();
      });
      mats.forEach((m) => m.dispose());
      faceTex?.dispose();
      if (video) {
        video.pause();
        video.removeAttribute("src");
        video.load();
      }
      renderer.dispose();
      canvas.remove();
    },
  };
}
