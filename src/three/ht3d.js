import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const cache = {};
// Un solo cargador para todos los modelos. MeshoptDecoder permite abrir .glb comprimidos con
// meshopt (p. ej. con `gltf-transform optimize --compress meshopt`); los .glb sin comprimir cargan igual.
const gltfLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
function loadGLB(url) {
  if (!cache[url]) cache[url] = new Promise((res, rej) => gltfLoader.load(url, (g) => res(g.scene), undefined, rej));
  return cache[url];
}

const DARK = '#25292b',
  COPPER = '#c88968';
const mats = {};
function mat(color, metalness = 0.4, roughness = 0.45) {
  const k = color + metalness + roughness;
  return mats[k] || (mats[k] = new THREE.MeshStandardMaterial({ color, metalness, roughness }));
}
function part(parent, pos, size, color = DARK, radius = 0.035, metalness = 0.4, roughness = 0.45) {
  const r = Math.min(radius, Math.min(...size) / 2 - 0.0005);
  const m = new THREE.Mesh(
    new RoundedBoxGeometry(size[0], size[1], size[2], 3, Math.max(0.001, r)),
    mat(color, metalness, roughness),
  );
  const g = new THREE.Group();
  g.position.set(...pos);
  g.add(m);
  parent.add(g);
  return g;
}
function disc(parent, pos, radius, color = DARK, depth = 0.025, metalness = 0.65) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, depth, 48), mat(color, metalness, 0.3));
  m.position.set(...pos);
  m.rotation.x = Math.PI / 2;
  parent.add(m);
}
function ring(parent, pos, radius, tube, color) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 10, 64), mat(color, 0.85, 0.28));
  m.position.set(...pos);
  parent.add(m);
}
// Piezas internas ilustrativas: el modelo original no trae componentes internos.
function buildInternals() {
  const L1 = new THREE.Group(),
    L2 = new THREE.Group(),
    L3 = new THREE.Group();
  part(L1, [0, 0, 0], [1.37, 3.02, 0.055], '#555a59', 0.12);
  part(L1, [0, 0.05, 0.04], [1.17, 2.67, 0.04], '#2b3031', 0.09);
  disc(L1, [0, -0.18, 0.08], 0.43, '#171b1c');
  for (let i = 0; i < 10; i++) ring(L1, [0, -0.18, 0.1 + i * 0.0003], 0.24 + i * 0.018, 0.006, COPPER);
  part(L1, [0.42, 0.95, 0.1], [0.35, 0.49, 0.08], '#777d79');
  [-1, 1].forEach((x) => [-1, 1].forEach((y) => disc(L1, [x * 0.61, y * 1.34, 0.08], 0.025, '#c0c2ba')));

  const bat = part(L2, [-0.06, -0.32, 0], [0.92, 1.23, 0.12], '#202425', 0.045);
  part(bat, [0, 0, 0.065], [0.84, 1.13, 0.008], '#303536', 0.025);
  part(L2, [0.02, 0.85, 0], [1.2, 0.56, 0.09], '#333b35', 0.025);
  part(L2, [0.45, 0.45, 0], [0.34, 0.45, 0.09], '#333b35', 0.025);
  for (let i = 0; i < 24; i++) {
    const c = i % 5 === 0 ? '#bda77c' : i % 3 === 0 ? '#92958c' : '#1d2422';
    part(L2, [-0.51 + (i % 8) * 0.14, 0.66 + Math.floor(i / 8) * 0.18, 0.06], [0.09, 0.1, 0.03], c, 0.006);
  }
  part(L2, [-0.43, -1.24, 0], [0.42, 0.25, 0.13], '#555b58');
  part(L2, [0.22, -1.25, 0], [0.7, 0.2, 0.1], '#292e2d');
  part(L2, [0.85, 0.65, 0], [0.44, 0.54, 0.14], '#777a72');
  [
    [0.76, 0.78],
    [0.94, 0.55],
    [0.76, 0.5],
  ].forEach(([x, y]) => {
    disc(L2, [x, y, 0.09], 0.105, '#171b1c');
    disc(L2, [x, y, 0.11], 0.066, '#384a4c');
    ring(L2, [x, y, 0.12], 0.08, 0.008, '#a6aba5');
  });

  part(L3, [0, 0, 0], [1.31, 2.91, 0.045], '#a1a39b', 0.09);
  part(L3, [0, -0.08, 0.03], [1.12, 2.48, 0.025], '#454a48', 0.07);
  part(L3, [-0.28, 0.92, 0.05], [0.42, 0.48, 0.015], '#777d78', 0.02);
  part(L3, [0.32, -0.96, 0.05], [0.42, 0.3, 0.015], '#858a85', 0.02);
  return [
    [L1, 0.12],
    [L2, 0.48],
    [L3, 0.78],
  ];
}

const DESK = window.matchMedia('(min-width: 901px)');
function fitDist(camera, r, pad = 1.12) {
  const v = THREE.MathUtils.degToRad(camera.fov) / 2,
    h = Math.atan(Math.tan(v) * camera.aspect);
  return (r * pad) / Math.sin(Math.min(v, h));
}
// ---------- Bucle de render que solo corre con el canvas visible ----------
// IntersectionObserver arranca/pausa el requestAnimationFrame: fuera de pantalla (o con la pestaña
// oculta) no se programa ningún cuadro ni se mide el canvas, así el 3D no frena el scroll.
const LIVE = new Set();
function runLoop(canvas, draw, dispose) {
  let raf = 0,
    visible = false,
    dead = false;
  const tick = (t) => {
    raf = 0;
    if (dead) return;
    if (!canvas.isConnected) return stop();
    draw(t);
    raf = requestAnimationFrame(tick);
  };
  const sync = () => {
    const on = visible && !document.hidden && !dead;
    if (on && !raf) raf = requestAnimationFrame(tick);
    else if (!on && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[entries.length - 1].isIntersecting;
      sync();
    },
    { rootMargin: '50px 0px' },
  );
  const entry = { canvas, stop };
  function stop() {
    if (dead) return;
    dead = true;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    io.disconnect();
    document.removeEventListener('visibilitychange', sync);
    LIVE.delete(entry);
    dispose();
  }
  io.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  LIVE.add(entry);
}

// Compila los shaders del modelo SIN bloquear la página (KHR_parallel_shader_compile vía compileAsync).
// En GPUs integradas (p. ej. Intel HD 520) compilar los ~30 materiales de golpe congelaba el hilo principal
// ~7 s en el primer cuadro. `hidden` son grupos ocultos (capas internas) que también se precompilan para
// que mostrarlos después no provoque otro congelamiento.
// `rt`: render target donde se va a dibujar de verdad. three.js compila una variante distinta del shader
// si se dibuja directo en pantalla (con tone mapping) o en un render target (sin él, p. ej. con bloom):
// precompilar con el destino equivocado no sirve y el primer cuadro vuelve a compilar todo de golpe.
// Compilaciones en curso por renderer: liberar el renderer antes de que terminen hace que three.js
// (checkMaterialsReady) lea programas ya borrados y lance "Cannot read properties of undefined (reading
// 'isReady')", p. ej. al cambiar de página mientras el celular 3D aún se está preparando.
const PENDING = new WeakMap();
function compileAsyncTo(renderer, obj, camera, scene, rt) {
  if (renderer.__htDead) return Promise.resolve(); // la escena ya se cerró: no se compila nada nuevo
  const prev = renderer.getRenderTarget();
  renderer.setRenderTarget(rt || null);
  let p;
  try {
    p = renderer.compileAsync(obj, camera, scene); // la parte síncrona solo crea los programas
  } catch (e) {
    p = Promise.resolve();
  }
  renderer.setRenderTarget(prev);
  const done = Promise.resolve(p).catch(() => {});
  let set = PENDING.get(renderer);
  if (!set) PENDING.set(renderer, (set = new Set()));
  set.add(done);
  done.then(() => set.delete(done));
  return done;
}
// Libera el renderer y su contexto WebGL (Chrome admite pocos a la vez), esperando primero a que
// terminen las compilaciones pendientes.
function releaseRenderer(renderer) {
  renderer.__htDead = true;
  const go = () => {
    renderer.dispose();
    renderer.forceContextLoss();
  };
  const set = PENDING.get(renderer);
  if (set && set.size) Promise.all([...set]).then(go);
  else go();
}
function precompile(renderer, camera, scene, parent, obj, hidden, rt = null) {
  parent.add(obj);
  const p = compileAsyncTo(renderer, parent === scene ? obj : parent, camera, scene, rt);
  parent.remove(obj);
  return p;
}
// Precompila los shaders de las pasadas de postproceso (bloom y salida), que no están en la escena.
function precompilePasses(renderer, bloom, output, rt) {
  const quad = new THREE.PlaneGeometry(2, 2);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const toScene = (mats) => {
    const sc = new THREE.Scene();
    mats.filter(Boolean).forEach((m) => sc.add(new THREE.Mesh(quad, m)));
    return sc;
  };
  // Las pasadas del bloom dibujan en render targets
  const sBloom = toScene([bloom.materialHighPassFilter, ...bloom.separableBlurMaterials, bloom.compositeMaterial, bloom.blendMaterial]);
  // La pasada de salida dibuja en pantalla; se le ponen los mismos defines que se pondría ella sola
  // en su primer render (OutputPass.render), para que no recompile.
  output._outputColorSpace = renderer.outputColorSpace;
  output._toneMapping = renderer.toneMapping;
  output.material.defines = {};
  if (THREE.ColorManagement.getTransfer(renderer.outputColorSpace) === THREE.SRGBTransfer)
    output.material.defines.SRGB_TRANSFER = '';
  if (renderer.toneMapping === THREE.ACESFilmicToneMapping) output.material.defines.ACES_FILMIC_TONE_MAPPING = '';
  output.material.needsUpdate = true;
  const sOut = toScene([output.material]);
  return Promise.all([
    compileAsyncTo(renderer, sBloom, cam, sBloom, rt),
    compileAsyncTo(renderer, sOut, cam, sOut, null),
  ]);
}

function mount(canvas) {
  canvas.__ht = true;
  const url = canvas.getAttribute('data-src');
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !LITE,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(PR());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100);
  camera.position.set(3.2, 1.0, 7.4);
  scene.add(new THREE.AmbientLight(0xffffff, 0.45));
  const key = new THREE.DirectionalLight(0xffffff, 1.8);
  key.position.set(4, 8, 8);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, 0.8);
  fill.position.set(-5, -2, 3);
  scene.add(fill);
  const rimO = new THREE.PointLight(0xff7a1a, 70, 20);
  rimO.position.set(-2.6, -1.2, -2.4);
  scene.add(rimO);
  const rimB = new THREE.PointLight(0x4f8fe0, 80, 20);
  rimB.position.set(2.8, 2, -2.6);
  const back = new THREE.PointLight(0xffd2a8, 45, 20);
  back.position.set(0, 0.4, -3);
  scene.add(back);
  scene.add(rimB);

  const controls = new OrbitControls(camera, canvas);
  controls.enableZoom = false;
  canvas.style.touchAction = 'pan-y';
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.autoRotate = !REDUCED;
  controls.autoRotateSpeed = 0.6; // giro automático más lento (antes 1.2)
  controls.minPolarAngle = Math.PI * 0.18;
  controls.maxPolarAngle = Math.PI * 0.82;
  let interacting = false,
    activeUntil = 0,
    dirty = true;
  controls.addEventListener('start', () => {
    controls.autoRotate = false;
    interacting = true;
    clearTimeout(canvas.__t);
  });
  controls.addEventListener('end', () => {
    interacting = false;
    activeUntil = performance.now() + 1500; // deja terminar la inercia (damping) a tasa completa
    canvas.__t = setTimeout(() => {
      controls.autoRotate = !REDUCED;
    }, 3500);
  });

  // Mismo espacio que el proyecto de Eimy: modelo x20 bajado 1.6, todo inclinado en z.
  const holder = new THREE.Group();
  scene.add(holder);
  const tilt = new THREE.Group();
  tilt.rotation.z = -0.5;
  tilt.scale.setScalar(0.88);
  holder.add(tilt);
  const layers = buildInternals();
  layers.forEach(([g]) => {
    g.visible = false;
    tilt.add(g);
  });
  let front = null;
  loadGLB(url)
    .then((src) => {
      const FRONT = ['Front_Cam', 'Front_Speaker', 'Front_Panel', 'Front_Screen', 'Front_Sensor'];
      const isFront = (o) => o.parent && FRONT.some((n) => o.parent.name.startsWith(n));
      const body = src.clone(true),
        fr = src.clone(true);
      body.traverse((o) => {
        if (o.isMesh) o.visible = !isFront(o);
      });
      fr.traverse((o) => {
        if (o.isMesh) o.visible = isFront(o);
      });
      const g = new THREE.Group();
      g.scale.setScalar(20);
      g.position.set(0, -1.6, 0);
      g.add(body);
      g.add(fr);
      return precompile(renderer, camera, scene, tilt, g, layers.map(([l]) => l)).then(() => {
        tilt.add(g);
        front = fr;
        fitR = 0;
        dirty = true;
        canvas.setAttribute('data-ready', '1');
      });
    })
    .catch((e) => {
      canvas.setAttribute('data-error', String((e && e.message) || e));
    });

  let spread = 0,
    fitN = 0,
    fitR = 0,
    lastDraw = -1;
  const fitC = new THREE.Vector3();
  const sz = watchSize(canvas);
  function size() {
    if (!sz.dirty) return false;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return false;
    sz.dirty = false;
    const pr = renderer.getPixelRatio();
    if (canvas.width !== Math.round(w * pr) || canvas.height !== Math.round(h * pr)) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      return true;
    }
    return false;
  }
  function frame(t) {
    const resized = size();
    const target = canvas.getAttribute('data-spread') === '1' ? 1.7 : 0;
    const spreading = spread !== target;
    if (spreading) {
      spread += (target - spread) * 0.07;
      if (Math.abs(target - spread) < 0.001) spread = target;
    }
    if (spreading || dirty) {
      if (front) front.position.z = (spread * 1.12) / 20;
      layers.forEach(([g, k]) => {
        g.visible = spread > 0.1;
        g.position.z = spread * k;
      });
      // centra el conjunto mientras se despliega
      tilt.position.z = -spread * 0.5;
    }
    // El encuadre (Box3 sobre ~65k triángulos) solo se recalcula mientras la forma cambia
    if (front && (!fitR || spreading) && fitN++ % 10 === 0) {
      const bx = new THREE.Box3().setFromObject(tilt),
        sph = bx.getBoundingSphere(new THREE.Sphere());
      fitR = sph.radius;
      fitC.copy(sph.center);
    }
    let fitting = false;
    if (fitR) {
      const off = camera.position.clone().sub(controls.target);
      // En PC el celular llena más su lienzo (margen 1.0); en celular, el margen de siempre (1.15).
      const want = fitDist(camera, fitR, DESK.matches ? 1.0 : 1.15);
      fitting = controls.target.distanceToSquared(fitC) > 1e-8 || Math.abs(want - off.length()) > 1e-4;
      if (fitting) {
        controls.target.lerp(fitC, 0.08);
        off.copy(camera.position).sub(controls.target);
        off.setLength(off.length() + (want - off.length()) * 0.08);
        camera.position.copy(controls.target).add(off);
      }
    }
    const active = dirty || resized || spreading || fitting || interacting || performance.now() < activeUntil;
    if (!active) {
      if (REDUCED || scrolling()) return; // nada se mueve (o se está haciendo scroll): no se dibuja
      if (lastDraw >= 0 && t - lastDraw < AMBIENT_MS) return;
    }
    const dt = lastDraw < 0 ? 1 / 60 : Math.min(0.1, (t - lastDraw) / 1000);
    lastDraw = t;
    dirty = false;
    holder.position.y = REDUCED ? 0 : Math.sin(t / 1100) * 0.06;
    controls.update(dt); // con dt el auto-giro mantiene su velocidad aunque se dibuje a 30 fps
    renderer.render(scene, camera);
  }
  runLoop(canvas, frame, () => {
    if (sz.ro) sz.ro.disconnect();
    releaseRenderer(renderer);
    controls.dispose();
  });
}

// ---------- Escena de microelectrónica (tel.glb) ----------
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
const LITE = typeof matchMedia === 'function' && matchMedia('(max-width: 760px), (pointer: coarse)').matches;
// Tope de resolución: en pantallas 2x/3x el costo de pintar crece con el cuadrado; 1.5 se ve igual de nítido.
const PR = () => Math.min(LITE ? 1.25 : 1.5, window.devicePixelRatio || 1);
const REDUCED = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
// Movimiento solo "ambiental" (auto-giro, flotado, chispas): se dibuja a ~30 fps. Con interacción,
// despliegue o reencuadre se dibuja a la tasa completa. Sin nada que mover, no se dibuja.
const AMBIENT_MS = 33;
// Mientras la página se está desplazando, el movimiento ambiental se congela (el canvas conserva su último
// cuadro): en GPUs integradas el 3D y el scroll compiten por la GPU y el scroll se ve a saltos.
let lastScrollAt = -1e9;
if (typeof window !== 'undefined')
  window.addEventListener('scroll', () => (lastScrollAt = performance.now()), { passive: true, capture: true });
const scrolling = () => performance.now() - lastScrollAt < 180;
// Marca el tamaño como pendiente solo cuando el canvas cambia (sin leer clientWidth en cada cuadro).
function watchSize(canvas) {
  const st = { dirty: true, ro: null };
  if (typeof ResizeObserver === 'function') {
    st.ro = new ResizeObserver(() => {
      st.dirty = true;
    });
    st.ro.observe(canvas);
  }
  return st;
}
function rnd(seed) {
  let x = seed;
  return () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
}
function pcbTex() {
  return canvasTex(LITE ? 1024 : 2048, LITE ? 512 : 1024, (g, w, h) => {
    const r = rnd(7);
    g.fillStyle = '#0a2c63';
    g.fillRect(0, 0, w, h);
    const grd = g.createRadialGradient(w * 0.45, h * 0.55, 50, w * 0.45, h * 0.55, w * 0.7);
    grd.addColorStop(0, 'rgba(40,110,200,.35)');
    grd.addColorStop(1, 'rgba(0,0,0,.25)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (let i = 0; i < 260; i++) {
      g.strokeStyle = r() < 0.2 ? 'rgba(120,190,255,.55)' : 'rgba(60,130,215,.5)';
      g.lineWidth = 2 + r() * 4;
      let x = r() * w,
        y = r() * h;
      g.beginPath();
      g.moveTo(x, y);
      for (let k = 0; k < 4; k++) {
        const d = 40 + r() * 220,
          dir = Math.floor(r() * 4);
        if (dir === 0) x += d;
        else if (dir === 1) y += d;
        else if (dir === 2) {
          x += d * 0.7;
          y += d * 0.7;
        } else {
          x += d * 0.7;
          y -= d * 0.7;
        }
        g.lineTo(x, y);
      }
      g.stroke();
      g.fillStyle = '#c9a25a';
      g.beginPath();
      g.arc(x, y, 4 + r() * 3, 0, 7);
      g.fill();
    }
    for (let i = 0; i < 400; i++) {
      g.fillStyle = r() < 0.5 ? '#d2ab62' : '#b5bcc4';
      g.fillRect(r() * w, r() * h, 6 + r() * 10, 4 + r() * 6);
    }
    for (let i = 0; i < 600; i++) {
      g.fillStyle = 'rgba(200,220,255,.5)';
      g.beginPath();
      g.arc(r() * w, r() * h, 2, 0, 7);
      g.fill();
    }
  });
}
function brushedTex() {
  return canvasTex(
    512,
    512,
    (g, w, h) => {
      const r = rnd(3);
      g.fillStyle = '#7a7a7a';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 1400; i++) {
        const v = 90 + Math.floor(r() * 90);
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(0, r() * h, w, 1);
      }
    },
    false,
  );
}

function labBgTex() {
  return canvasTex(1024, 768, (g, w, h) => {
    const r = rnd(21);
    let gr = g.createRadialGradient(w * 0.5, h * 0.42, 20, w * 0.5, h * 0.5, w * 0.75);
    gr.addColorStop(0, '#1b3d73');
    gr.addColorStop(0.35, '#10223f');
    gr.addColorStop(0.7, '#0a1426');
    gr.addColorStop(1, '#05080f');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    // hexágonos tenues
    g.strokeStyle = 'rgba(80,150,240,.07)';
    g.lineWidth = 1.2;
    const R = 26,
      hx = R * Math.sqrt(3);
    for (let y = 0; y < h + R; y += R * 1.5)
      for (let x = 0; x < w + hx; x += hx) {
        const ox = ((Math.round(y / (R * 1.5)) % 2) * hx) / 2;
        g.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI / 3) * k + Math.PI / 6;
          g.lineTo(x + ox + R * Math.cos(a), y + R * Math.sin(a));
        }
        g.closePath();
        g.stroke();
      }
    // bokeh
    for (let i = 0; i < 28; i++) {
      const x = r() * w,
        y = r() * h * 0.8,
        rad = 10 + r() * 40,
        orange = r() < 0.3;
      const b = g.createRadialGradient(x, y, 0, x, y, rad);
      b.addColorStop(0, orange ? 'rgba(255,140,60,.28)' : 'rgba(90,170,255,.25)');
      b.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = b;
      g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    // viñeta
    gr = g.createRadialGradient(w * 0.5, h * 0.5, h * 0.3, w * 0.5, h * 0.5, w * 0.7);
    gr.addColorStop(0, 'rgba(0,0,0,0)');
    gr.addColorStop(1, 'rgba(0,0,0,.55)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  });
}
function glowTex(inner, outer) {
  return canvasTex(512, 512, (g, w) => {
    const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    gr.addColorStop(0, inner);
    gr.addColorStop(0.55, outer);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, w);
    g.strokeStyle = 'rgba(120,200,255,.55)';
    g.lineWidth = 3;
    [0.36, 0.42].forEach((k) => {
      g.beginPath();
      g.arc(w / 2, w / 2, w * k, 0, 7);
      g.stroke();
    });
    g.setLineDash([10, 14]);
    g.lineWidth = 2;
    g.beginPath();
    g.arc(w / 2, w / 2, w * 0.47, 0, 7);
    g.stroke();
  });
}
function tableTex() {
  return canvasTex(1024, 1024, (g, w, h) => {
    const r = rnd(11);
    g.fillStyle = '#1b1f26';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 9000; i++) {
      const v = 22 + Math.floor(r() * 18);
      g.fillStyle = `rgba(${v},${v + 3},${v + 8},.6)`;
      g.fillRect(r() * w, r() * h, 2, 2);
    }
    g.strokeStyle = 'rgba(60,130,220,.22)';
    g.lineWidth = 2;
    for (let i = 0; i < 70; i++) {
      let x = r() * w,
        y = r() * h;
      g.beginPath();
      g.moveTo(x, y);
      for (let k = 0; k < 3; k++) {
        const d = 30 + r() * 120;
        if (r() < 0.5) x += d;
        else y += d;
        g.lineTo(x, y);
      }
      g.stroke();
      g.fillStyle = 'rgba(90,170,255,.4)';
      g.beginPath();
      g.arc(x, y, 3, 0, 7);
      g.fill();
    }
    g.strokeStyle = 'rgba(80,110,150,.18)';
    g.lineWidth = 2;
    for (let i = 0; i <= 8; i++) {
      g.beginPath();
      g.moveTo((i * w) / 8, 0);
      g.lineTo((i * w) / 8, h);
      g.stroke();
      g.beginPath();
      g.moveTo(0, (i * h) / 8);
      g.lineTo(w, (i * h) / 8);
      g.stroke();
    }
  });
}
// UV planos (vista desde arriba) para mallas sin coordenadas de textura
function planarUV(geo, axisA = 'x', axisB = 'z') {
  geo.computeBoundingBox();
  const b = geo.boundingBox,
    p = geo.attributes.position,
    uv = new Float32Array(p.count * 2);
  const ia = { x: 0, y: 1, z: 2 }[axisA],
    ib = { x: 0, y: 1, z: 2 }[axisB];
  const mn = [b.min.x, b.min.y, b.min.z],
    mx = [b.max.x, b.max.y, b.max.z];
  for (let i = 0; i < p.count; i++) {
    const v = [p.getX(i), p.getY(i), p.getZ(i)];
    uv[i * 2] = (v[ia] - mn[ia]) / (mx[ia] - mn[ia] || 1);
    uv[i * 2 + 1] = (v[ib] - mn[ib]) / (mx[ib] - mn[ib] || 1);
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

function mountMicro(canvas) {
  canvas.__ht = true;
  const url = canvas.getAttribute('data-src');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !LITE, powerPreference: 'high-performance' });
  renderer.setPixelRatio(PR());
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene();
  scene.background = labBgTex();
  scene.fog = new THREE.Fog('#0a1426', 9, 18);
  // halo bajo la placa
  const halo = new THREE.Mesh(
    new THREE.PlaneGeometry(7.5, 7.5),
    new THREE.MeshBasicMaterial({
      map: glowTex('rgba(60,140,255,.45)', 'rgba(31,95,168,.18)'),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.set(0.2, -0.14, 0.3);
  scene.add(halo);
  // partículas flotando
  const PN = LITE ? 90 : 260,
    pPos = new Float32Array(PN * 3),
    pCol = new Float32Array(PN * 3),
    pr = rnd(5);
  for (let i = 0; i < PN; i++) {
    pPos[i * 3] = (pr() - 0.5) * 10;
    pPos[i * 3 + 1] = pr() * 4.5 - 0.1;
    pPos[i * 3 + 2] = (pr() - 0.5) * 8;
    const o = pr() < 0.25;
    pCol[i * 3] = o ? 1 : 0.35;
    pCol[i * 3 + 1] = o ? 0.55 : 0.75;
    pCol[i * 3 + 2] = o ? 0.2 : 1;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const dotTex = canvasTex(64, 64, (g) => {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
  });
  const dust = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.06,
      map: dotTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  scene.add(dust);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.75;
  const camera = new THREE.PerspectiveCamera(32, 4 / 3, 0.05, 60);
  camera.position.set(-1.2, 3.9, 5.0);
  scene.add(new THREE.AmbientLight(0x9fb8ff, 0.25));
  const key = new THREE.DirectionalLight(0xdfe8ff, 1.4);
  key.position.set(-3, 6, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x4f8fe0, 1.0);
  rim.position.set(4, 3, -4);
  scene.add(rim);
  const spark = new THREE.PointLight(0xff8a2a, 0.9, 1.6, 2);
  spark.position.set(-0.05, 0.45, 0.95);
  scene.add(spark);
  const cyan = new THREE.PointLight(0x40d4ff, 0.8, 2, 2);
  cyan.position.set(-0.2, 1.3, 0.8);
  scene.add(cyan);

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(-0.2, 0.55, 0.45);
  controls.enableZoom = false;
  canvas.style.touchAction = 'pan-y';
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minPolarAngle = 0.3;
  controls.maxPolarAngle = 1.4;
  let user = false,
    interacting = false,
    activeUntil = 0,
    dirty = true,
    lastDraw = -1;
  controls.addEventListener('start', () => {
    user = true;
    interacting = true;
    clearTimeout(canvas.__t);
  });
  controls.addEventListener('end', () => {
    interacting = false;
    activeUntil = performance.now() + 1500;
    canvas.__t = setTimeout(() => {
      user = false;
    }, 4000);
  });

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(512, 384), 0.85, 0.5, 1.0);
  composer.addPass(bloom);
  const output = new OutputPass();
  composer.addPass(output);
  // Con bloom la escena se dibuja en un render target del composer; en LITE (celular) va directo a pantalla.
  const sceneRT = LITE ? null : composer.renderTarget1;
  // No se dibuja nada hasta tener compilados (sin bloquear) los shaders de la escena y del postproceso.
  let shadersReady = false;
  Promise.all([
    compileAsyncTo(renderer, scene, camera, scene, sceneRT),
    LITE ? null : precompilePasses(renderer, bloom, output, sceneRT),
  ]).then(() => {
    shadersReady = true;
    dirty = true;
  });

  const anim = { sparks: [], beams: [], laser: null, impact: null, ring: null, glass: null };
  const fit = { sphere: null };
  loadGLB(url)
    .then((src) => {
      const root = src.clone(true);
      const brushed = brushedTex();
      root.traverse((o) => {
        if (!o.isMesh) return;
        const n = o.name || (o.parent && o.parent.name) || '';
        const m0 = o.material,
          mn = m0.name;
        let m;
        if (mn === 'PCB_Azul_Oscuro') {
          planarUV(o.geometry);
          m = new THREE.MeshPhysicalMaterial({ map: pcbTex(), color: 0xffffff, metalness: 0.15, roughness: 0.6 });
        } else if (mn === 'Blindaje_EMI') {
          planarUV(o.geometry);
          m = new THREE.MeshStandardMaterial({ color: 0xc7ced6, metalness: 1, roughness: 0.34, roughnessMap: brushed });
        } else if (mn === 'Metal_Cepillado') {
          planarUV(o.geometry, 'x', 'y');
          m = new THREE.MeshStandardMaterial({ color: 0x9aa1aa, metalness: 1, roughness: 0.34, roughnessMap: brushed });
        } else if (mn === 'Metal_Anodizado_Negro') {
          if (/Mesa/.test(n)) {
            planarUV(o.geometry);
            const t = tableTex();
            t.repeat.set(3, 2);
            m = new THREE.MeshStandardMaterial({ map: t, color: 0xffffff, metalness: 0.1, roughness: 0.9 });
          } else if (/Chasis/.test(n)) {
            m = new THREE.MeshPhysicalMaterial({ color: 0x1a1f27, metalness: 0.85, roughness: 0.3, clearcoat: 0.5 });
          } else {
            m = new THREE.MeshPhysicalMaterial({
              color: 0x101318,
              metalness: 0.75,
              roughness: 0.3,
              clearcoat: 0.8,
              clearcoatRoughness: 0.2,
            });
          }
        } else if (mn === 'Silicio_IC') {
          m = new THREE.MeshPhysicalMaterial({ color: 0x0d0f13, metalness: 0.3, roughness: 0.35, clearcoat: 0.7 });
        } else if (mn === 'Pines_Cobre') {
          m = new THREE.MeshStandardMaterial({ color: 0xd9a35a, metalness: 1, roughness: 0.25 });
        } else if (mn === 'Laser_Naranja' || mn === 'Nucleo_Chispa') {
          const core = mn === 'Nucleo_Chispa';
          m = new THREE.MeshBasicMaterial({
            color: core ? new THREE.Color(4, 3, 2) : new THREE.Color(3.2, 1.1, 0.15),
            toneMapped: false,
          });
          if (/Chispa_/.test(n)) anim.sparks.push({ o, base: o.position.clone(), ph: Math.random() * 6 });
          if (/Rayo_Laser/.test(n)) anim.laser = o;
          if (/Impacto/.test(n)) anim.impact = o;
        } else if (mn === 'Neon_Cian') {
          m = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.4, 2.2, 3.2), toneMapped: false });
          if (/Anillo/.test(n)) anim.ring = o;
        } else if (mn === 'Haz_Escaneo') {
          m = new THREE.MeshBasicMaterial({
            color: new THREE.Color(0.35, 1.3, 2.0),
            transparent: true,
            opacity: 0.22,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            toneMapped: false,
          });
          anim.beams.push(o);
        } else if (mn === 'Cristal_Optico') {
          m = new THREE.MeshPhysicalMaterial({
            color: 0xbfe6ff,
            metalness: 0,
            roughness: 0.05,
            transparent: true,
            opacity: 0.35,
            clearcoat: 1,
            envMapIntensity: 2,
          });
          anim.glass = o;
        }
        if (m) {
          m.name = mn;
          o.material = m;
        }
      });
      return precompile(renderer, camera, scene, scene, root, [], sceneRT).then(() => {
      scene.add(root);
      root.updateMatrixWorld(true);
      const bx = new THREE.Box3();
      root.traverse((o) => {
        if (o.isMesh && !/Mesa/.test(o.name)) bx.expandByObject(o);
      });
      fit.sphere = bx.getBoundingSphere(new THREE.Sphere());
      // Encuadre fijo pedido por Eimy: la placa ocupa casi todo el ancho, vista de frente y desde arriba (~30°)
      controls.target.set(0.15, 0.85, 0.3);
      base.theta = 0.08;
      base.phi = THREE.MathUtils.degToRad(60);
      refit();
      dirty = true;
      canvas.setAttribute('data-ready', '1');
      });
    })
    .catch((e) => {
      canvas.setAttribute('data-error', String((e && e.message) || e));
    });

  const sz = watchSize(canvas);
  function size() {
    if (!sz.dirty) return false;
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return false;
    sz.dirty = false;
    const pr = renderer.getPixelRatio();
    if (canvas.width !== Math.round(w * pr) || canvas.height !== Math.round(h * pr)) {
      renderer.setSize(w, h, false);
      composer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      refit();
      return true;
    }
    return false;
  }
  const base = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
  function refit() {
    if (!fit.sphere) return;
    const hHalf = Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.aspect);
    base.radius = 6.4 / (2 * Math.tan(hHalf));
    camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(base));
    scene.fog.near = base.radius + 1;
    scene.fog.far = base.radius + 7;
  }
  function frame(t) {
    if (!shadersReady) return;
    const resized = size();
    let settling = false;
    if (!user) {
      // balanceo suave de cámara de vuelta al encuadre (solo mientras no haya llegado)
      const sp = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
      let dT = ((((base.theta - sp.theta + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
      settling = Math.abs(dT) > 1e-4 || Math.abs(base.phi - sp.phi) > 1e-4 || Math.abs(base.radius - sp.radius) > 1e-4;
      if (settling) {
        sp.theta += dT * 0.04;
        sp.phi += (base.phi - sp.phi) * 0.04;
        sp.radius += (base.radius - sp.radius) * 0.05;
        camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sp));
      }
    }
    const active = dirty || resized || settling || interacting || performance.now() < activeUntil;
    if (!active) {
      if (REDUCED || scrolling()) return; // efectos quietos (o se está haciendo scroll): no se dibuja
      if (lastDraw >= 0 && t - lastDraw < AMBIENT_MS) return;
    }
    // k: cuadros de 60 fps transcurridos, para que las partículas suban igual de rápido a 30 fps
    const k60 = lastDraw < 0 ? 1 : Math.min(6, ((t - lastDraw) / 1000) * 60);
    lastDraw = t;
    dirty = false;
    const s = REDUCED ? 0 : t / 1000;
    const flick = 0.75 + 0.25 * Math.sin(s * 40) * Math.sin(s * 13.7) + (REDUCED ? 0.075 : 0.15 * Math.random());
    spark.intensity = 0.7 + flick * 0.4;
    if (anim.laser) anim.laser.material.color.setRGB(3.2 * flick, 1.1 * flick, 0.15);
    if (anim.impact) anim.impact.scale.setScalar(0.85 + flick * 0.35);
    anim.sparks.forEach((p) => {
      const k = (s * 1.6 + p.ph) % 1;
      p.o.position
        .copy(p.base)
        .multiplyScalar(1)
        .add(new THREE.Vector3(Math.sin(p.ph) * k * 0.25, k * 0.22 - k * k * 0.3, Math.cos(p.ph) * k * 0.25));
      p.o.scale.setScalar(Math.max(0.05, 1 - k));
    });
    anim.beams.forEach((b, i) => {
      b.material.opacity = 0.12 + 0.12 * (0.5 + 0.5 * Math.sin(s * 3 + i * 0.6));
    });
    if (anim.ring) anim.ring.rotation.y = s * 0.8;
    const pp = pGeo.attributes.position.array;
    for (let i = 0; i < PN && !REDUCED; i++) {
      pp[i * 3 + 1] += (0.0025 + (i % 7) * 0.0004) * k60;
      if (pp[i * 3 + 1] > 4.4) pp[i * 3 + 1] = -0.1;
    }
    pGeo.attributes.position.needsUpdate = true;
    halo.rotation.z = s * 0.1;
    halo.material.opacity = 0.8 + 0.2 * Math.sin(s * 1.3);
    controls.update();
    if (LITE) renderer.render(scene, camera);
    else composer.render();
  }
  runLoop(canvas, frame, () => {
    if (sz.ro) sz.ro.disconnect();
    releaseRenderer(renderer);
    controls.dispose();
  });
}

function scan() {
  // Libera las escenas cuyo canvas se quitó del DOM mientras estaban pausadas (fuera de pantalla)
  LIVE.forEach((e) => {
    if (!e.canvas.isConnected) e.stop();
  });
  document.querySelectorAll('canvas[data-ht-3d]').forEach((c) => {
    if (!c.__ht) {
      try {
        (c.getAttribute('data-kind') === 'micro' ? mountMicro : mount)(c);
      } catch (e) {
        c.__ht = true;
        c.setAttribute('data-error', 'webgl');
      }
    }
  });
}
new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan);
else scan();
