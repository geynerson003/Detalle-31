import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

let container;
let camera;
let scene;
let renderer;
let controls;

init();
animate();

function init() {
    container = document.getElementById("rose-canvas");
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || Math.round(window.innerHeight * 0.6);

    camera = new THREE.PerspectiveCamera(33, width / height, 1, 2000);
    camera.position.set(0, 150, 250);

    scene = new THREE.Scene();

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 0.5);
    pointLight.castShadow = true;
    camera.add(pointLight);
    scene.add(camera);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.4);
    dirLight.position.set(100, 200, 100);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    const loader = new GLTFLoader();
    const candidates = [
        "assets/models/rosa3dblend.glb",
        "./assets/models/rosa3dblend.glb",
        "rosa3dblend.glb",
        "./rosa3dblend.glb",
    ];

    const tryLoad = (idx) => {
        if (idx >= candidates.length) {
            const roseStatus = document.getElementById("rose-status");
            if (roseStatus) roseStatus.textContent = "No pude cargar el modelo 3D.";
            return;
        }
        loader.load(
            candidates[idx],
            (gltf) => {
                const object = gltf.scene;
                object.traverse((child) => {
                    if (child.isMesh) {
                        child.castShadow = true;
                        child.receiveShadow = true;
                    }
                });
                object.scale.set(0.3, 0.3, 0.3);
                object.rotation.set(0, Math.PI / 1.7, 0);
                scene.add(object);
            },
            undefined,
            () => tryLoad(idx + 1),
        );
    };
    tryLoad(0);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.enablePan = false;
    controls.minPolarAngle = 0;
    controls.maxPolarAngle = Math.PI / 2;
    controls.target.set(0, 0, 0);
    controls.update();

    window.addEventListener("resize", onWindowResize);
}

function onWindowResize() {
    if (!container || !camera || !renderer) return;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || Math.round(window.innerHeight * 0.6);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
}

function animate() {
    requestAnimationFrame(animate);
    if (!renderer || !scene || !camera) return;
    controls.update();
    renderer.render(scene, camera);
}
