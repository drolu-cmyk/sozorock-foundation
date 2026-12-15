import * as T from "three/webgpu";
import { texture, positionLocal, sin, vec3, float } from "three/tsl";
import { RoundedBoxGeometry } from "./node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js";
const poses = await (await fetch("./poses.json")).json();
const renderer = new T.WebGPURenderer({ antialias: false });
await renderer.init();
if (!renderer.backend.isWebGPUBackend) throw Error("WebGPU required");
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(43, 16 / 9, 0.1, 60);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
const light = new T.DirectionalLight(0xfffaff, 3.05);
light.position.set(-5, 6, 8);
light.castShadow = true;
Object.assign(light.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
light.shadow.mapSize.set(2048, 2048);
light.shadow.normalBias = 0.002;
light.shadow.radius = 2;
scene.add(light, new T.HemisphereLight(0xdcebff, 0xffffff, 0.9));
const mat = (color, roughness = 0.68, metalness = 0) =>
  new T.MeshStandardMaterial({ color, roughness, metalness });
const steel = mat(0x8195a7, 0.27, 0.64),
  black = mat(0x151e2b),
  blue = mat(0x113568),
  paper = mat(0xf2f4ff),
  enamel = mat(0xd6e8fa, 0.2),
  wall = mat(0xa9c0d8);
const place = (p, m, x, y, z) => {
  p.add(m);
  m.position.set(x, y, z);
  return m;
};
function box(p, x, y, z, w, h, d, m, r = 0) {
  const mesh = new T.Mesh(
    r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
    m,
  );
  mesh.castShadow = mesh.receiveShadow = true;
  return place(p, mesh, x, y, z);
}
function round(p, x, y, z, r, h, m) {
  const o = new T.Mesh(new T.CylinderGeometry(r, r, h, 64), m);
  o.rotation.x = Math.PI / 2;
  o.castShadow = o.receiveShadow = true;
  return place(p, o, x, y, z);
}
const oak = new T.MeshStandardNodeMaterial({ roughness: 0.48 });
const wave = positionLocal.x.mul(180).add(sin(positionLocal.z.mul(5)).mul(1.8));
oak.colorNode = vec3(0.25, 0.135, 0.075).mul(
  float(1)
    .add(sin(wave).mul(0.07))
    .add(sin(wave.mul(3.4)).mul(0.035)),
);
box(scene, 0, 0, -0.06, 15, 15, 0.12, mat(0x465671));
round(scene, 0, 0, 0.48, 0.53, 0.96, black);
round(scene, 0, 0, 0.955, 1.61, 0.065, black);
round(scene, 0, 0, 1, 1.625, 0.062, oak);
round(scene, 0, 0, 1.04, 0.17, 0.02, black);
round(scene, 0, 0, 1.052, 0.125, 0.012, steel);
round(scene, 0, 0, 1.06, 0.118, 0.006, black);
const sky = new T.MeshBasicMaterial({ color: 0xebf6ff });
scene.background = new T.Color(0xeaf6ff);
for (let i = 0; i < 4; i++) {
  const side = place(scene, new T.Group(), 0, 0, 0);
  side.rotation.z = (i * Math.PI) / 2;
  box(side, 0, 5, 0.33, 10, 0.22, 0.66, wall);
  box(side, 0, 5, 0.67, 10, 0.38, 0.04, steel);
  for (let j = -5; j <= 5; j++) box(side, j, 5, 2.5, 0.055, 0.12, 5, black);
  box(side, 0, 5, 2.74, 10, 0.1, 0.05, black);
  for (let j = 0; j < 32; j++) {
    const height = 1.5 + 1.4 * Math.sin(j * 17.4 + i);
    const building = box(
      side,
      (j - 16) * 0.76,
      11 + Math.sin(j),
      height - 4,
      0.73,
      0.98,
      8,
      new T.MeshBasicMaterial({ color: [0xb7cbdc, 0xcadbea, 0xd3e3ef][j % 3] }),
    );
    building.castShadow = false;
    for (let k = 0; k < 6; k++)
      box(
        side,
        building.position.x,
        building.position.y - 0.5,
        height - 0.15 - 0.32 * k,
        0.65,
        0.01,
        0.08,
        sky,
      ).castShadow = false;
  }
  for (let j = 0; j < 16; j++)
    box(side, -4.96 + j * 0.075, 4.81, 2.5, 0.044, 0.16, 5, oak);
}
const covers = await Promise.all(
  ["rebs", "hsa", "rrg"].map(async (name) => {
    const map = await new T.TextureLoader().loadAsync(
      "/public/media/" + name + "-cover.webp",
    );
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 8;
    const ink = new T.MeshStandardNodeMaterial();
    ink.colorNode = texture(map);
    return ink;
  }),
);
function monitor(title, question) {
  const c = document.createElement("canvas");
  c.width = 960;
  c.height = 600;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#092345";
  ctx.fillRect(0, 0, 960, 600);
  ctx.fillStyle = "#afcfff";
  ctx.font = "36px sans-serif";
  ctx.fillText("The SozoRock Foundation", 60, 84);
  ctx.fillStyle = "white";
  ctx.font = "bold 61px sans-serif";
  ctx.fillText(title, 60, 260, 835);
  ctx.font = "40px sans-serif";
  ctx.fillText(question, 60, 360, 830);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  return new T.MeshBasicMaterial({ map });
}
const screens = [
  ["Health Access", "Where are clinicians in short supply?"],
  ["Workforce Capacity", "Who still has access to the record?"],
  ["AI & Society", "Who can challenge a decision?"],
  ["SozoRock AI Lab", "What is missing from this estimate?"],
];
for (let i = 0; i < 8; i++) {
  const p = place(scene, new T.Group(), 0, 0, 0);
  p.rotation.z = (i * Math.PI) / 4;
  const y = -2.16 - 0.12 * Math.sin(7 * i);
  round(p, 0, y, 0.29, 0.04, 0.58, steel);
  for (let j = 0; j < 5; j++) {
    const foot = place(p, new T.Group(), 0, y, 0);
    foot.rotation.z = 1.257 * j;
    box(foot, 0, 0.16, 0.08, 0.035, 0.35, 0.036, steel);
    round(foot, 0, 0.31, 0.035, 0.034, 0.07, black);
  }
  box(p, 0, y, 0.58, 0.62, 0.57, 0.12, blue, 0.055);
  box(p, 0, y - 0.29, 1.04, 0.63, 0.09, 0.92, blue, 0.044).rotation.x = 0.105;
  for (const s of [-1, 1]) {
    box(p, 0.315 * s, y, 0.72, 0.025, 0.036, 0.4, steel);
    box(p, 0.315 * s, y, 0.92, 0.055, 0.42, 0.05, black, 0.022);
  }
  const x = i % 2 ? 0.07 : -0.08;
  const doc = place(p, new T.Group(), x, -1.26, 1.033);
  doc.rotation.z = 0.12 * Math.cos(i * 5);
  if (i % 2) {
    box(doc, 0, 0, 0.012, 0.49, 0.31, 0.024, steel, 0.01);
    box(doc, 0, -0.094, 0.024, 0.15, 0.091, 0.002, mat(0x617283));
    for (let k = 0; k < 5; k++)
      for (let j = 0; j < 14; j++)
        box(
          doc,
          (j - 6.5) * 0.032,
          0.122 - k * 0.031,
          0.026,
          0.029,
          0.026,
          0.004,
          black,
        );
    const lid = place(doc, new T.Group(), 0, 0.149, 0.02);
    lid.rotation.x = 1.28;
    box(lid, 0, 0.162, 0, 0.49, 0.324, 0.012, black, 0.006);
    box(
      lid,
      0,
      0.162,
      0.007,
      0.468,
      0.296,
      0.001,
      monitor(...screens[(i - 1) / 2]),
    );
  } else {
    box(doc, 0, 0, 0.011, 0.3, 0.394, 0.022, paper, 0.002);
    box(doc, 0, 0, 0.023, 0.303, 0.397, 0.003, covers[(i / 2) % 3]);
    round(doc, 0.186, 0, 0.01, 0.009, 0.209, black).rotation.x = 0;
    round(doc, 0.186, 0.076, 0.01, 0.01, 0.009, steel).rotation.x = 0;
  }
  const cupX = i % 2 ? 0.33 : 0.27;
  if (i !== 2 && i !== 5 && i !== 0) {
    round(p, cupX, -1.15, 1.108, 0.068, 0.154, enamel);
    round(p, cupX, -1.15, 1.186, 0.061, 0.002, mat(0x281710, 0.14));
    const handle = place(
      p,
      new T.Mesh(new T.TorusGeometry(0.042, 0.009, 10, 28), enamel),
      cupX + 0.073,
      -1.15,
      1.11,
    );
    handle.rotation.x = Math.PI / 2;
  }
  const mic = place(p, new T.Group(), -0.19, -0.83, 1.032);
  box(mic, 0, 0, 0.019, 0.14, 0.112, 0.038, black, 0.016);
  const curve = new T.CatmullRomCurve3([
    new T.Vector3(0, 0, 0.03),
    new T.Vector3(0, 0, 0.16),
    new T.Vector3(0.01, -0.04, 0.24),
    new T.Vector3(0.04, -0.19, 0.32),
  ]);
  mic.add(new T.Mesh(new T.TubeGeometry(curve, 18, 0.006, 8, false), steel));
  const foam = place(
    mic,
    new T.Mesh(new T.SphereGeometry(0.023, 24, 14), black),
    0.04,
    -0.19,
    0.32,
  );
  foam.scale.y = 2;
  foam.rotation.x = -0.49;
}
const canvas = document.createElement("canvas");
const target = new T.RenderTarget(1, 1, { colorSpace: T.SRGBColorSpace });
window.draw = async (frame, width) => {
  const h = (width * 9) / 16;
  if (canvas.width !== width) {
    canvas.width = width;
    canvas.height = h;
    target.setSize(width, h);
    renderer.setRenderTarget(target);
  }
  camera.position.fromArray(poses[frame]);
  camera.up.set(0, 0, 1);
  camera.lookAt(camera.position.x * 0.42, camera.position.y * 0.42, 1.06);
  if (frame === 0) await renderer.compileAsync(scene, camera);
  renderer.render(scene, camera);
  const pixels = await renderer.readRenderTargetPixelsAsync(
    target,
    0,
    0,
    width,
    h,
  );
  canvas
    .getContext("2d")
    .putImageData(new ImageData(new Uint8ClampedArray(pixels), width, h), 0, 0);
  return canvas.toDataURL("image/jpeg", 0.965).split(",")[1];
};
