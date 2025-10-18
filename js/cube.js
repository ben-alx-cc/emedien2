// cube.js - Würfel-Logik mit Pastellfarben
import * as THREE from 'three';

export function createCube() {
    // Pastellfarben für die 6 Würfelflächen
    const pastelColors = [
        0xb4e7ce, // Mintgrün (rechts)
        0xe7d4f5, // Lavendel (links)
        0xffd4e5, // Rosa (oben)
        0xb8e6f5, // Hellblau (unten)
        0xfff4b8, // Gelb (vorne)
        0xffdfb8  // Pfirsich (hinten)
    ];

    // Erstelle ein Material für jede Fläche
    const materials = pastelColors.map(color => 
        new THREE.MeshStandardMaterial({
            color: color,
            flatShading: false,
            roughness: 0.7,
            metalness: 0.1
        })
    );

    // Würfel-Geometrie
    const geometry = new THREE.BoxGeometry(2, 2, 2);
    const cube = new THREE.Mesh(geometry, materials);
    
    // Schwarze Kanten hinzufügen
    const edges = new THREE.EdgesGeometry(geometry);
    const lineMaterial = new THREE.LineBasicMaterial({ 
        color: 0x000000, 
        linewidth: 2 
    });
    const wireframe = new THREE.LineSegments(edges, lineMaterial);
    cube.add(wireframe);
    
    // Namen für Debugging
    cube.name = 'mainCube';
    
    console.log('✓ Würfel mit 6 Pastellfarben erstellt');
    
    return cube;
}

// Hilfsfunktion: Flächen-Index zu Namen
export function getFaceName(faceIndex) {
    const faceNames = ['rechts', 'links', 'oben', 'unten', 'vorne', 'hinten'];
    return faceNames[Math.floor(faceIndex / 2)];
}

