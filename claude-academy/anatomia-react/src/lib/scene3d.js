// The 3D scene (three.js), with no React in it. React talks to it through the
// methods below; it talks back through the onHover / onPick / onStatus callbacks.
//
// Geometry comes in one file per body system (public/models/<system>.bin), loaded
// the first time that system is shown. The manifest says where each mesh is
// inside the file: float32 positions, int16 normals, uint16 indices.

import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { SYSTEMS_3D } from '../data/systems3d.js';

const ACCENT = new THREE.Color('#8f3b24');
const SKIN_OPACITY = 0.2;
const FADED_OPACITY = 0.13;

const VIEWS = {
  front: new THREE.Vector3(0, 0, 1),
  back: new THREE.Vector3(0, 0, -1),
  left: new THREE.Vector3(1, 0, 0), // the patient's left, seen from outside
  right: new THREE.Vector3(-1, 0, 0),
};
const DEFAULT_DIRECTION = new THREE.Vector3(0.45, 0.1, 1);

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// A little variation so neighbouring structures can be told apart.
function tint(hex, id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  const color = new THREE.Color(hex);
  const hsl = {};
  color.getHSL(hsl);
  color.setHSL(hsl.h, hsl.s, THREE.MathUtils.clamp(hsl.l + ((h % 100) / 100 - 0.5) * 0.1, 0.2, 0.78));
  return color;
}

export default class Scene3D {
  constructor(host, { manifest, catalog, onHover, onPick, onStatus }) {
    this.host = host;
    this.manifest = manifest;
    this.catalog = catalog;
    this.onHover = onHover;
    this.onPick = onPick;
    this.onStatus = onStatus;

    this.items = new Map(); // structure id -> { material, meshes, system }
    this.systemMeshes = new Map(); // system -> [mesh]
    this.pickables = [];
    this.loaded = new Set();
    this.loading = new Map();
    this.shown = new Set();
    this.selected = new Set();
    this.hover = null;
    this.fade = true;
    this.tween = null;
    this.disposed = false;

    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0xece3d3);
    const dom = this.renderer.domElement;
    dom.style.touchAction = 'none';
    dom.style.cursor = 'grab';
    dom.setAttribute('aria-hidden', 'true');
    host.append(dom);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.05, 30);
    this.scene.add(this.camera);
    // Lights ride on the camera, so the shading follows the point of view.
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(0.6, 0.8, 1);
    const fill = new THREE.DirectionalLight(0xffe9d2, 0.5);
    fill.position.set(-1, -0.3, 0.6);
    this.camera.add(key, fill);

    const { min, max } = manifest.bounds;
    this.bounds = new THREE.Box3(new THREE.Vector3(...min), new THREE.Vector3(...max));
    this.center = this.bounds.getCenter(new THREE.Vector3());
    const size = this.bounds.getSize(new THREE.Vector3());
    this.homeDistance = (size.y / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))) * 1.0;

    this.controls = new OrbitControls(this.camera, dom);
    this.controls.enableDamping = !reducedMotion();
    this.controls.dampingFactor = 0.12;
    this.controls.screenSpacePanning = true;
    this.controls.minDistance = 0.12;
    this.controls.maxDistance = 9;
    this.reset(true);

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.#bindPointer(dom);

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(host);
    this.resize();
  }

  /* ---------------------------- loading ---------------------------- */

  // Makes exactly these systems visible, loading the ones not loaded yet.
  async setShownSystems(systems) {
    this.shown = new Set(systems);
    this.#applyVisibility();
    const missing = [...this.shown].filter((s) => !this.loaded.has(s));
    await Promise.all(missing.map((s) => this.#load(s)));
    if (!this.disposed) this.#applyVisibility();
  }

  #load(system) {
    if (this.loading.has(system)) return this.loading.get(system);
    const info = this.manifest.systems[system];
    if (!info) return Promise.resolve();
    this.#status();

    const promise = fetch(`${import.meta.env.BASE_URL}models/${info.file}`)
      .then((response) => {
        if (!response.ok) throw new Error(`${info.file}: HTTP ${response.status}`);
        return response.arrayBuffer();
      })
      .then((buffer) => {
        if (this.disposed) return;
        this.#build(system, buffer);
        this.loaded.add(system);
      })
      .catch((error) => {
        console.error('Failed to load', system, error);
        this.#status(error);
      })
      .finally(() => {
        this.loading.delete(system);
        this.#status();
      });
    this.loading.set(system, promise);
    this.#status();
    return promise;
  }

  #status(error) {
    this.onStatus?.({ loading: [...this.loading.keys()], error: error ? String(error.message ?? error) : null });
  }

  #build(system, buffer) {
    const color = SYSTEMS_3D[system].color;
    const meshes = [];
    this.systemMeshes.set(system, meshes);

    for (const s of this.manifest.structures) {
      if (s.system !== system) continue;
      const id = this.catalog.idOf(s);
      const skin = system === 'integumentary';
      const material = new THREE.MeshStandardMaterial({
        color: skin ? new THREE.Color(color) : tint(color, id),
        roughness: system === 'skeletal' ? 0.55 : 0.72,
        metalness: 0,
        emissive: ACCENT,
        emissiveIntensity: 0,
      });
      const item = { material, meshes: [], system, skin };
      this.items.set(id, item);

      for (const part of s.meshes) {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(buffer, part.pos, part.vc * 3), 3));
        geometry.setAttribute('normal', new THREE.BufferAttribute(new Int16Array(buffer, part.nrm, part.vc * 3), 3, true));
        geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(buffer, part.idx, part.ic), 1));
        geometry.computeBoundingBox();
        geometry.computeBoundingSphere();
        const mesh = new THREE.Mesh(geometry, material);
        mesh.userData = { id, skin };
        mesh.visible = this.shown.has(system);
        this.scene.add(mesh);
        item.meshes.push(mesh);
        meshes.push(mesh);
        this.pickables.push(mesh);
      }
      this.#refresh(id);
    }
  }

  #applyVisibility() {
    for (const [system, meshes] of this.systemMeshes) {
      const on = this.shown.has(system);
      for (const mesh of meshes) mesh.visible = on;
    }
  }

  /* ------------------------ selection and hover ------------------------ */

  setSelected(ids) {
    this.selected = new Set(ids);
    this.#refreshAll();
  }

  setHover(id) {
    if (this.hover === id) return;
    const previous = this.hover;
    this.hover = id;
    if (previous) this.#refresh(previous);
    if (id) this.#refresh(id);
  }

  setFade(on) {
    this.fade = on;
    this.#refreshAll();
  }

  #refreshAll() {
    for (const id of this.items.keys()) this.#refresh(id);
  }

  #refresh(id) {
    const item = this.items.get(id);
    if (!item) return;
    const isSelected = this.selected.has(id);
    const faded = this.fade && this.selected.size > 0 && !isSelected;
    const { material } = item;

    material.emissiveIntensity = isSelected ? 0.55 : id === this.hover ? 0.32 : 0;
    const transparent = item.skin || faded;
    // A material compiled as opaque ignores its opacity, so switching needs a recompile.
    if (material.transparent !== transparent) material.needsUpdate = true;
    material.transparent = transparent;
    material.depthWrite = !transparent;
    material.opacity = item.skin ? (faded ? 0.07 : isSelected ? 0.5 : SKIN_OPACITY) : faded ? FADED_OPACITY : 1;
    const order = item.skin ? 2 : faded ? 1 : 0;
    for (const mesh of item.meshes) mesh.renderOrder = order;
  }

  /* ----------------------------- picking ----------------------------- */

  #pick(event) {
    const dom = this.renderer.domElement;
    const rect = dom.getBoundingClientRect();
    this.pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(
      this.pickables.filter((m) => m.visible),
      false
    );
    // The skin is see-through: it only counts when nothing else is behind it.
    const hit = hits.find((h) => !h.object.userData.skin) ?? hits[0];
    return hit?.object.userData.id ?? null;
  }

  #bindPointer(dom) {
    // At most one pick per frame: keep only the latest pointer event.
    let pending = null;
    let down = null;

    this.handlers = {
      pointermove: (event) => {
        if (event.buttons) return; // dragging to rotate
        const scheduled = pending !== null;
        pending = event;
        if (scheduled) return;
        requestAnimationFrame(() => {
          const e = pending;
          pending = null;
          if (!e || this.disposed) return;
          const id = this.#pick(e);
          dom.style.cursor = id ? 'pointer' : 'grab';
          this.onHover?.(id, e);
        });
      },
      pointerleave: () => {
        pending = null;
        this.onHover?.(null);
      },
      pointerdown: (event) => {
        down = { x: event.clientX, y: event.clientY };
        this.tween = null; // the user took control of the camera
      },
      pointerup: (event) => {
        if (!down) return;
        const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y);
        down = null;
        if (moved <= 5) this.onPick?.(this.#pick(event)); // a click, not a drag
      },
    };
    for (const [name, handler] of Object.entries(this.handlers)) dom.addEventListener(name, handler);
  }

  /* ------------------------------ camera ------------------------------ */

  #moveCamera(direction, target, distance) {
    const to = {
      target: target.clone(),
      position: target.clone().add(direction.clone().normalize().multiplyScalar(distance)),
    };
    if (reducedMotion()) {
      this.controls.target.copy(to.target);
      this.camera.position.copy(to.position);
      this.controls.update();
      return;
    }
    this.tween = {
      from: { target: this.controls.target.clone(), position: this.camera.position.clone() },
      to,
      start: performance.now(),
      duration: 450,
    };
  }

  #stepTween(now) {
    if (!this.tween) return;
    const t = Math.min(1, (now - this.tween.start) / this.tween.duration);
    const e = 1 - Math.pow(1 - t, 3);
    this.controls.target.lerpVectors(this.tween.from.target, this.tween.to.target, e);
    this.camera.position.lerpVectors(this.tween.from.position, this.tween.to.position, e);
    if (t >= 1) this.tween = null;
  }

  setView(name) {
    const direction = VIEWS[name];
    if (direction) this.#moveCamera(direction, this.center, this.homeDistance);
  }

  reset(immediate = false) {
    if (immediate) {
      this.controls.target.copy(this.center);
      this.camera.position.copy(this.center).add(DEFAULT_DIRECTION.clone().normalize().multiplyScalar(this.homeDistance));
      this.controls.update();
    } else {
      this.#moveCamera(DEFAULT_DIRECTION, this.center, this.homeDistance);
    }
  }

  // Frames a box, keeping the direction the camera is looking from.
  focusBox(box, factor = 3) {
    if (box.isEmpty()) return;
    const target = box.getCenter(new THREE.Vector3());
    const extent = Math.max(...box.getSize(new THREE.Vector3()).toArray());
    const distance = THREE.MathUtils.clamp(extent * factor, 0.3, this.homeDistance);
    this.#moveCamera(this.camera.position.clone().sub(this.controls.target), target, distance);
  }

  focusIds(ids) {
    const box = new THREE.Box3();
    for (const id of ids) {
      const s = this.catalog.byId.get(id);
      if (s) box.union(new THREE.Box3(new THREE.Vector3(...s.bounds[0]), new THREE.Vector3(...s.bounds[1])));
    }
    this.focusBox(box, 3.4);
  }

  focusRegion(min, max) {
    this.focusBox(new THREE.Box3(new THREE.Vector3(...min), new THREE.Vector3(...max)), 2.6);
  }

  /* ----------------------------- rendering ----------------------------- */

  setActive(on) {
    this.renderer.setAnimationLoop(on ? (now) => this.#frame(now) : null);
    if (on) this.resize();
  }

  #frame(now) {
    this.#stepTween(now);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  resize() {
    const { clientWidth: w, clientHeight: h } = this.host;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    const dom = this.renderer.domElement;
    dom.style.width = '100%';
    dom.style.height = '100%';
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  dispose() {
    this.disposed = true;
    this.renderer.setAnimationLoop(null);
    this.resizeObserver.disconnect();
    const dom = this.renderer.domElement;
    for (const [name, handler] of Object.entries(this.handlers)) dom.removeEventListener(name, handler);
    this.controls.dispose();
    for (const item of this.items.values()) {
      item.material.dispose();
      for (const mesh of item.meshes) mesh.geometry.dispose();
    }
    this.renderer.dispose();
    dom.remove();
  }
}
