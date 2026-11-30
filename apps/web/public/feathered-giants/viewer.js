// Minimal three.js GLB viewer for the detail panel.
// Models are normalised to a fixed size so they fit the frame; they are NOT
// drawn at true relative scale (each GLB has its own unit setup).
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function mountViewer(el, url, onError) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  el.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  // Many GLBs use metallic materials, which render black without an environment map.
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 1000);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x555555, 1.8));
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(3, 5, 4);
  scene.add(sun);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;

  function resize() {
    const w = el.clientWidth || 1;
    const h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(el);
  resize();

  let loaded = null;
  new GLTFLoader().load(
    url,
    (gltf) => {
      loaded = gltf.scene;
      // Some GLBs store wrong accessor min/max, so recompute bounds from the real vertices.
      loaded.traverse((o) => {
        if (o.isMesh) {
          o.geometry.boundingBox = null;
          o.geometry.computeBoundingBox();
          o.geometry.boundingSphere = null;
        }
      });
      loaded.updateMatrixWorld(true); // parent node transforms must be applied before measuring
      const box = new THREE.Box3().setFromObject(loaded);
      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());
      const max = Math.max(size.x, size.y, size.z) || 1;
      const s = 1.6 / max;
      loaded.scale.setScalar(s);
      // Offset must be applied after scaling so the model's centre lands on the origin.
      loaded.position.copy(center).multiplyScalar(-s);
      scene.add(loaded);
      camera.position.set(0, 0.5, 3.2);
      controls.target.set(0, 0, 0);
      controls.update();
    },
    undefined,
    (err) => {
      if (onError) onError(err);
    }
  );

  let running = true;
  renderer.setAnimationLoop(() => {
    if (!running) return;
    controls.update();
    renderer.render(scene, camera);
  });

  return function dispose() {
    running = false;
    renderer.setAnimationLoop(null);
    ro.disconnect();
    controls.dispose();
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) [].concat(o.material).forEach((m) => m.dispose());
    });
    renderer.dispose();
    el.innerHTML = "";
  };
}
