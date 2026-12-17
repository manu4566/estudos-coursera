// 3D viewer for the lower limb. Bundled by build.js (esbuild) together with
// three.js into one inline script, and exposed as window.Viewer3D.
//
// It only knows about geometry and picking. Lists, panel and text live in
// app3d.js, which talks to this module through the object returned by create().

import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const ACCENT = new THREE.Color("#8f3b24");
const BONE_COLOR = "#e6dcc0";
const MUSCLE_COLORS = {
  hip: "#a85b50",
  thigh_front: "#b5654f",
  thigh_medial: "#a35a5c",
  thigh_back: "#9c4a40",
  leg_front: "#b8705a",
  leg_lateral: "#a8604c",
  leg_back: "#94463d",
  foot: "#b87a63",
};

const VIEWS = {
  front: new THREE.Vector3(0, 0, 1),
  back: new THREE.Vector3(0, 0, -1),
  lateral: new THREE.Vector3(1, 0, 0), // the model is the left limb
  medial: new THREE.Vector3(-1, 0, 0),
};

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Small deterministic variation so neighbouring muscles are told apart.
function tint(hex, key) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  const color = new THREE.Color(hex);
  const hsl = {};
  color.getHSL(hsl);
  color.setHSL(hsl.h, hsl.s, THREE.MathUtils.clamp(hsl.l + ((h % 100) / 100 - 0.5) * 0.12, 0.2, 0.7));
  return color;
}

function decode(base64) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

function create({ host, model, structures, onHover, onPick }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0xece3d3);
  renderer.domElement.style.touchAction = "none";
  renderer.domElement.setAttribute("aria-hidden", "true");
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 20);
  scene.add(camera);
  // Light attached to the camera, so shading follows the point of view.
  scene.add(new THREE.AmbientLight(0xffffff, 0.75));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(0.6, 0.8, 1);
  camera.add(key);
  const fill = new THREE.DirectionalLight(0xffe9d2, 0.5);
  fill.position.set(-1, -0.3, 0.6);
  camera.add(fill);

  /* --------------------------- geometry --------------------------- */

  const buffer = decode(model.base64);
  const bounds = new THREE.Box3(
    new THREE.Vector3(...model.manifest.bounds.min),
    new THREE.Vector3(...model.manifest.bounds.max)
  );
  const center = bounds.getCenter(new THREE.Vector3());
  const size = bounds.getSize(new THREE.Vector3());

  const materials = new Map(); // structure key -> material
  const meshesByKey = new Map(); // structure key -> [mesh]
  const boxByKey = new Map();
  const pickables = [];

  for (const part of model.manifest.meshes) {
    const info = structures[part.key];
    if (!info) continue;

    if (!materials.has(part.key)) {
      const base = info.type === "bone" ? new THREE.Color(BONE_COLOR) : tint(MUSCLE_COLORS[info.region] || "#a85b50", part.key);
      const material = new THREE.MeshStandardMaterial({
        color: base,
        roughness: info.type === "bone" ? 0.55 : 0.72,
        metalness: 0,
        emissive: ACCENT,
        emissiveIntensity: 0,
      });
      material.userData.base = base.clone();
      materials.set(part.key, material);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(buffer, part.pos, part.vertexCount * 3), 3));
    geometry.setAttribute("normal", new THREE.BufferAttribute(new Int16Array(buffer, part.nrm, part.vertexCount * 3), 3, true));
    geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(buffer, part.idx, part.indexCount), 1));
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();

    const mesh = new THREE.Mesh(geometry, materials.get(part.key));
    mesh.userData.key = part.key;
    mesh.userData.type = info.type;
    scene.add(mesh);
    pickables.push(mesh);

    if (!meshesByKey.has(part.key)) meshesByKey.set(part.key, []);
    meshesByKey.get(part.key).push(mesh);
    const box = boxByKey.get(part.key) || new THREE.Box3();
    box.union(geometry.boundingBox);
    boxByKey.set(part.key, box);
  }

  /* ----------------------------- camera ----------------------------- */

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !reducedMotion();
  controls.dampingFactor = 0.12;
  controls.screenSpacePanning = true;
  controls.minDistance = 0.25;
  controls.maxDistance = 6;

  const homeDistance = (size.y / 2) / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * 1.08;
  let tween = null;

  function placeCamera(direction, target, distance) {
    const from = { target: controls.target.clone(), position: camera.position.clone() };
    const to = {
      target: target.clone(),
      position: target.clone().add(direction.clone().normalize().multiplyScalar(distance)),
    };
    if (reducedMotion()) {
      controls.target.copy(to.target);
      camera.position.copy(to.position);
      controls.update();
      return;
    }
    tween = { from, to, start: performance.now(), duration: 450 };
  }

  function stepTween(now) {
    if (!tween) return;
    const t = Math.min(1, (now - tween.start) / tween.duration);
    const e = 1 - Math.pow(1 - t, 3);
    controls.target.lerpVectors(tween.from.target, tween.to.target, e);
    camera.position.lerpVectors(tween.from.position, tween.to.position, e);
    if (t >= 1) tween = null;
  }

  function currentDirection() {
    return camera.position.clone().sub(controls.target);
  }

  function setView(name) {
    const direction = VIEWS[name];
    if (direction) placeCamera(direction, center, homeDistance);
  }

  // Moves the camera to frame one or more structures, keeping the direction.
  function focus(keyNames, factor = 3.6) {
    const box = new THREE.Box3();
    for (const k of keyNames) {
      const part = boxByKey.get(k);
      if (part) box.union(part);
    }
    if (box.isEmpty()) return;
    const target = box.getCenter(new THREE.Vector3());
    const extent = Math.max(...box.getSize(new THREE.Vector3()).toArray());
    const distance = THREE.MathUtils.clamp(extent * factor, 0.6, homeDistance);
    placeCamera(currentDirection(), target, distance);
  }

  camera.position.copy(center).add(new THREE.Vector3(0.45, 0.1, 1).normalize().multiplyScalar(homeDistance));
  controls.target.copy(center);
  controls.update();

  /* ------------------------------ state ------------------------------ */

  const state = { hover: null, selected: null, fade: true, layers: { muscle: true, bone: true } };

  function applyMaterials() {
    for (const [keyName, material] of materials) {
      const info = structures[keyName];
      const isSelected = keyName === state.selected;
      const isHover = keyName === state.hover;
      const faded = state.fade && state.selected && !isSelected;

      material.emissiveIntensity = isSelected ? 0.55 : isHover ? 0.32 : 0;
      material.transparent = Boolean(faded);
      material.opacity = faded ? 0.14 : 1;
      material.depthWrite = !faded;
      material.needsUpdate = true;

      const visible = state.layers[info.type];
      for (const mesh of meshesByKey.get(keyName)) {
        mesh.visible = visible;
        mesh.renderOrder = faded ? 1 : 0;
      }
    }
  }

  /* ----------------------------- picking ----------------------------- */

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const dom = renderer.domElement;

  function pick(event) {
    const rect = dom.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(pickables.filter((m) => m.visible), false)[0];
    return hit ? hit.object.userData.key : null;
  }

  // At most one pick per frame: keep only the latest pointer event.
  let pending = null;
  dom.addEventListener("pointermove", (event) => {
    if (event.buttons) return; // dragging to rotate
    const scheduled = pending !== null;
    pending = event;
    if (scheduled) return;
    requestAnimationFrame(() => {
      const e = pending;
      pending = null;
      if (!e) return; // the pointer left in the meantime
      const hovered = pick(e);
      if (hovered !== state.hover) {
        state.hover = hovered;
        applyMaterials();
        dom.style.cursor = hovered ? "pointer" : "grab";
      }
      onHover?.(hovered, e);
    });
  });

  dom.addEventListener("pointerleave", () => {
    pending = null;
    if (state.hover) {
      state.hover = null;
      applyMaterials();
    }
    onHover?.(null);
  });

  // A click is a press and release without dragging.
  let down = null;
  dom.addEventListener("pointerdown", (event) => {
    down = { x: event.clientX, y: event.clientY };
    tween = null; // the user took control of the camera
  });
  dom.addEventListener("pointerup", (event) => {
    if (!down) return;
    const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y);
    down = null;
    if (moved > 5) return;
    onPick?.(pick(event));
  });

  /* ---------------------------- rendering ---------------------------- */

  let active = false;
  function frame(now) {
    stepTween(now);
    controls.update();
    renderer.render(scene, camera);
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    dom.style.width = "100%";
    dom.style.height = "100%";
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(host);
  dom.style.cursor = "grab";

  applyMaterials();
  resize();

  return {
    keys: [...meshesByKey.keys()],
    setActive(on) {
      active = on;
      renderer.setAnimationLoop(on ? frame : null);
      if (on) resize();
    },
    select(keyName, { zoom = false } = {}) {
      state.selected = keyName;
      applyMaterials();
      if (keyName && zoom) focus([keyName]);
    },
    setHover(keyName) {
      if (state.hover === keyName) return;
      state.hover = keyName;
      applyMaterials();
    },
    setLayer(type, visible) {
      state.layers[type] = visible;
      applyMaterials();
    },
    setFade(on) {
      state.fade = on;
      applyMaterials();
    },
    setView,
    focusKeys: (keyNames) => focus(keyNames, 2.6),
    reset() {
      placeCamera(new THREE.Vector3(0.45, 0.1, 1), center, homeDistance);
    },
    isLayerVisible: (type) => state.layers[type],
    get active() {
      return active;
    },
  };
}

window.Viewer3D = { create };
