// background.js - Hintergrund-Animation
import * as THREE from 'three';

let animatedSphere = null;
let originalPositions = null;
let time = 0;

export function createBackground() {
    // Einfache Wireframe Sphere für Phase 1
    const geometry = new THREE.SphereGeometry(15, 32, 32);
    const material = new THREE.MeshBasicMaterial({
        color: 0x000000,
        wireframe: true,
        transparent: true,
        opacity: 0.08
    });
    
    const sphere = new THREE.Mesh(geometry, material);
    sphere.name = 'backgroundSphere';
    
    console.log('✓ Hintergrund-Wireframe Sphere erstellt');
    
    return sphere;
}

// Phase 4: Animierte Version mit Vertex-Displacement
export function createAnimatedBackground() {
    // Größere, detailliertere Sphere für bessere Animation
    const geometry = new THREE.SphereGeometry(18, 48, 48);
    
    // Speichere ursprüngliche Vertex-Positionen
    const positions = geometry.attributes.position;
    originalPositions = new Float32Array(positions.count * 3);
    
    for (let i = 0; i < positions.count; i++) {
        originalPositions[i * 3] = positions.getX(i);
        originalPositions[i * 3 + 1] = positions.getY(i);
        originalPositions[i * 3 + 2] = positions.getZ(i);
    }
    
    // Dickere schwarze Linien für bessere Sichtbarkeit
    const material = new THREE.MeshBasicMaterial({
        color: 0x000000,
        wireframe: true,
        transparent: true,
        opacity: 0.12
    });
    
    // LineBasicMaterial für dickere Linien (Alternative)
    // Wir verwenden stattdessen ein Shader-Material für dickere Wireframes
    const edgeMaterial = new THREE.LineBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.15,
        linewidth: 2 // Hinweis: linewidth funktioniert nicht in allen Browsern
    });
    
    animatedSphere = new THREE.Mesh(geometry, material);
    animatedSphere.name = 'animatedBackgroundSphere';
    
    console.log('✓ Animierter Hintergrund erstellt (Phase 4)');
    
    return animatedSphere;
}

// Update-Funktion für Animation (muss im Rendering Loop aufgerufen werden)
export function updateBackground(deltaTime = 0.016) {
    if (!animatedSphere || !originalPositions) return;
    
    time += deltaTime * 0.3; // Sehr langsame Animation
    
    const geometry = animatedSphere.geometry;
    const positions = geometry.attributes.position;
    
    // Vertex-Displacement mit mehreren Sine-Wellen
    for (let i = 0; i < positions.count; i++) {
        const originalX = originalPositions[i * 3];
        const originalY = originalPositions[i * 3 + 1];
        const originalZ = originalPositions[i * 3 + 2];
        
        // Berechne Abstand vom Zentrum
        const distance = Math.sqrt(originalX * originalX + originalY * originalY + originalZ * originalZ);
        const normalizedX = originalX / distance;
        const normalizedY = originalY / distance;
        const normalizedZ = originalZ / distance;
        
        // Mehrschichtige Sine-Wellen für organische Bewegung
        const wave1 = Math.sin(time + originalX * 0.3 + originalY * 0.2);
        const wave2 = Math.sin(time * 0.7 + originalZ * 0.25 + originalY * 0.15);
        const wave3 = Math.sin(time * 0.5 + originalX * 0.15 + originalZ * 0.2);
        
        // Kombiniere Wellen für subtile "Atmung"
        const displacement = (wave1 * 0.4 + wave2 * 0.3 + wave3 * 0.3) * 0.6;
        
        // Wende Displacement an
        positions.setXYZ(
            i,
            originalX + normalizedX * displacement,
            originalY + normalizedY * displacement,
            originalZ + normalizedZ * displacement
        );
    }
    
    // Markiere als aktualisiert
    positions.needsUpdate = true;
}

// Langsame Rotation für zusätzliche Dynamik
export function rotateBackground(deltaTime = 0.016) {
    if (!animatedSphere) return;
    
    animatedSphere.rotation.y += deltaTime * 0.03;
    animatedSphere.rotation.x += deltaTime * 0.015;
}

