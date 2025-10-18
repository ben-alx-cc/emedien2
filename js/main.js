// main.js - Scene Setup und Rendering Loop
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createCube } from './cube.js';
import { createAnimatedBackground, updateBackground, rotateBackground } from './background.js';
import { setupRaycaster, enableTileSystem, enableLoopDetection } from './raycaster.js';
import { initializeTileSystem } from './tiles.js';

// Scene, Camera, Renderer Setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf5f5f8);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(3, 3, 5);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ 
    antialias: true,
    alpha: true 
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);

// Soft fill light from below
const fillLight = new THREE.DirectionalLight(0xffffff, 0.3);
fillLight.position.set(-3, -5, -3);
scene.add(fillLight);

// OrbitControls mit Damping
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enablePan = false;
controls.minDistance = 3;
controls.maxDistance = 10;

// Würfel erstellen
const cube = createCube();
scene.add(cube);
console.log('✓ Würfel erstellt und zur Szene hinzugefügt');

// Hintergrund erstellen (Phase 4: Animierte Version)
const background = createAnimatedBackground();
scene.add(background);
console.log('✓ Hintergrund erstellt');

// Raycaster Setup
setupRaycaster(camera, renderer, cube);
console.log('✓ Raycaster eingerichtet');

// Phase 2: Tile-System initialisieren
initializeTileSystem(cube);
enableTileSystem(true);
console.log('✓ Phase 2: Tile-System aktiviert');

// Phase 3: Schleifen-Erkennung aktivieren
enableLoopDetection(true);
console.log('✓ Phase 3: Schleifen-Erkennung aktiviert');

// Window Resize Handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation Loop
let lastTime = performance.now();

function animate(currentTime) {
    requestAnimationFrame(animate);
    
    // Calculate delta time
    const deltaTime = (currentTime - lastTime) / 1000; // In Sekunden
    lastTime = currentTime;
    
    // Update controls
    controls.update();
    
    // Phase 4: Update animierter Hintergrund
    updateBackground(deltaTime);
    rotateBackground(deltaTime);
    
    // Render scene
    renderer.render(scene, camera);
}

animate(performance.now());
console.log('✓ Rendering Loop gestartet');
console.log('✓ Phase 4: Hintergrund-Animation aktiviert');

