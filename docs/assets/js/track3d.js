/* ═══════════════════════════════════════════════════════
   track3d.js — 原创虚构赛道「NK-26 CIRCUIT」三维可视化
   Three.js + UnrealBloomPass 辉光 · 挂载到所有 [data-track3d]
   失败时自动回退到容器内的 SVG .fallback
   ═══════════════════════════════════════════════════════ */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass }     from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

const VOLT = 0xD2FF00, CORE = 0xF8FFD0, INK = 0x101400;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── 原创赛道控制点（XZ 平面，发卡+S弯+回头长弯）── */
const PTS = [
  [ 4.6, 2.6],[ 0.2, 2.6],[-2.6, 2.55],[-4.4, 2.1],[-4.9, 1.2],[-4.3, 0.55],
  [-3.2, 0.5],[-2.2, 0.75],[-1.4, 0.45],[-0.7,-0.15],[-0.2,-0.85],[ 0.7,-1.2],
  [ 2.0,-1.25],[ 2.7,-1.7],[ 3.5,-1.75],[ 4.1,-1.3],[ 5.1,-1.1],[ 5.9,-0.4],
  [ 6.0, 0.7],[ 5.6, 1.8],
];
const MARKS = [1,3,4,6,8,10,12,15,17,19];   // 弯角立牌所在控制点序号

function buildScene(host) {
  const W = host.clientWidth, H = host.clientHeight;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(INK);
  scene.fog = new THREE.Fog(INK, 9, 22);

  const cam = new THREE.PerspectiveCamera(34, W / H, .1, 100);
  cam.position.set(0, 4.6, 10.5);
  cam.lookAt(0, 0, .2);

  /* 赛道曲线与发光管 */
  const curve = new THREE.CatmullRomCurve3(
    PTS.map(([x, z]) => new THREE.Vector3(x, 0, z)), true, 'centripetal', .6);
  const tube = (r, color, op) => new THREE.Mesh(
    new THREE.TubeGeometry(curve, 720, r, 8, true),
    new THREE.MeshBasicMaterial({ color, transparent: op < 1, opacity: op }));
  scene.add(tube(.022, CORE, 1));        // 内核
  scene.add(tube(.055, VOLT, .55));      // 辉光中层（Bloom 放大）
  const halo = tube(.12, VOLT, .10); scene.add(halo);

  /* 起终点棋盘 */
  const ck = document.createElement('canvas'); ck.width = ck.height = 64;
  const cx = ck.getContext('2d');
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    cx.fillStyle = (x + y) % 2 ? '#D2FF00' : '#101400';
    cx.fillRect(x * 16, y * 16, 16, 16);
  }
  const ckTex = new THREE.CanvasTexture(ck);
  const start = curve.getPointAt(0), tanS = curve.getTangentAt(0);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(.16, .6),
    new THREE.MeshBasicMaterial({ map: ckTex }));
  flag.rotation.x = -Math.PI / 2;
  flag.rotation.z = Math.atan2(tanS.x, tanS.z);
  flag.position.copy(start).y = .012;
  scene.add(flag);

  /* 弯角立牌：细立柱 + 顶点 + 编号 Sprite */
  const numTex = n => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 64;
    const g = c.getContext('2d');
    g.font = '700 38px Archivo, sans-serif';
    g.fillStyle = '#9BA189'; g.textBaseline = 'middle';
    g.fillText(String(n).padStart(2, '0'), 10, 34);
    return new THREE.CanvasTexture(c);
  };
  MARKS.forEach((idx, i) => {
    const p = new THREE.Vector3(PTS[idx][0], 0, PTS[idx][1]);
    const h = .55 + (i % 4) * .22;
    const post = new THREE.Mesh(
      new THREE.CylinderGeometry(.006, .006, h, 6),
      new THREE.MeshBasicMaterial({ color: 0xBFC4AE, transparent: true, opacity: .5 }));
    post.position.set(p.x, h / 2, p.z); scene.add(post);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 10),
      new THREE.MeshBasicMaterial({ color: VOLT }));
    tip.position.set(p.x, h, p.z); scene.add(tip);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: numTex(i + 1), transparent: true }));
    sp.scale.set(.7, .35, 1); sp.position.set(p.x + .28, h + .12, p.z);
    scene.add(sp);
  });

  /* 巡航脉冲 */
  const pulse = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
  scene.add(pulse);

  /* 地面坐标淡网格 */
  const grid = new THREE.GridHelper(26, 26, 0x2A3014, 0x1A1F0A);
  grid.position.y = -.02; scene.add(grid);

  /* Bloom 辉光 */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, cam));
  const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 1.25, .55, .12);
  composer.addPass(bloom);

  /* 鼠标视差 + 缓慢漂移 */
  let mx = 0, my = 0;
  host.addEventListener('pointermove', e => {
    const r = host.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - .5;
    my = (e.clientY - r.top) / r.height - .5;
  });

  const clock = new THREE.Clock();
  let frames = 0;
  const loop = () => {
    const t = clock.getElapsedTime();
    if (!reduced) {
      pulse.position.copy(curve.getPointAt((t / 17) % 1)).y = .03;
      cam.position.x += ((mx * 2.4 + Math.sin(t * .12) * .9) - cam.position.x) * .03;
      cam.position.y += ((4.6 - my * 1.2) - cam.position.y) * .03;
      cam.lookAt(0, 0, .2);
      halo.material.opacity = .085 + Math.sin(t * 1.6) * .025;
    }
    composer.render();
    if (reduced && ++frames > 3) return;   // 弱动效：渲染数帧后停帧
    requestAnimationFrame(loop);
  };
  loop();

  new ResizeObserver(() => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h); composer.setSize(w, h);
    cam.aspect = w / h; cam.updateProjectionMatrix();
  }).observe(host);
}

document.querySelectorAll('[data-track3d]').forEach(host => {
  try {
    buildScene(host);
    host.classList.add('has3d');
  } catch (err) {
    console.warn('[track3d] WebGL 不可用，回退 SVG：', err);
  }
});
