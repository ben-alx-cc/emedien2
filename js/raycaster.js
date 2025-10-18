// raycaster.js - Maus/Touch-Interaktion mit visuellem Feedback
import * as THREE from 'three';
import { getFaceName } from './cube.js';
import { placeTile, worldToGrid, getTileState } from './tiles.js';
import { detectLoop, triggerGlowAnimation } from './loopDetection.js';

let raycaster;
let pointer;
let currentCube;
let tileSystemEnabled = false;
let loopDetectionEnabled = false;

export function setupRaycaster(camera, renderer, cube) {
    raycaster = new THREE.Raycaster();
    pointer = new THREE.Vector2();
    currentCube = cube;
    
    // Maus-Events
    renderer.domElement.addEventListener('click', (event) => {
        handleInteraction(event, camera, renderer);
    });
    
    // Touch-Events für Mobile
    renderer.domElement.addEventListener('touchend', (event) => {
        if (event.changedTouches.length > 0) {
            handleInteraction(event.changedTouches[0], camera, renderer);
        }
    });
    
    console.log('✓ Mouse/Touch Events registriert');
}

export function enableTileSystem(enable = true) {
    tileSystemEnabled = enable;
    console.log(`✓ Tile-System ${enable ? 'aktiviert' : 'deaktiviert'}`);
}

export function enableLoopDetection(enable = true) {
    loopDetectionEnabled = enable;
    console.log(`✓ Schleifen-Erkennung ${enable ? 'aktiviert' : 'deaktiviert'}`);
}

function handleInteraction(event, camera, renderer) {
    // Berechne normalisierte Device Coordinates
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    
    // Raycasting
    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObject(currentCube, false);
    
    if (intersects.length > 0) {
        const intersection = intersects[0];
        const faceIndex = intersection.face.materialIndex;
        const faceName = getFaceName(faceIndex);
        
        console.log(`🎯 Fläche angeklickt: ${faceName} (Index: ${faceIndex})`);
        
        if (tileSystemEnabled) {
            // Phase 2: Tile-Placement
            handleTilePlacement(intersection, faceIndex);
        } else {
            // Phase 1: Nur Flash
            flashFace(faceIndex);
        }
    }
}

function handleTilePlacement(intersection, faceIndex) {
    // Konvertiere World-Position zu lokaler Würfel-Position
    const localPoint = currentCube.worldToLocal(intersection.point.clone());
    
    // Normalisiere auf -1 bis +1 basierend auf Fläche
    let normalizedX, normalizedY;
    
    switch (faceIndex) {
        case 0: // Rechts (+X)
            normalizedX = -localPoint.z;
            normalizedY = localPoint.y;
            break;
        case 1: // Links (-X)
            normalizedX = localPoint.z;
            normalizedY = localPoint.y;
            break;
        case 2: // Oben (+Y)
            normalizedX = localPoint.x;
            normalizedY = localPoint.z;
            break;
        case 3: // Unten (-Y)
            normalizedX = localPoint.x;
            normalizedY = -localPoint.z;
            break;
        case 4: // Vorne (+Z)
            normalizedX = localPoint.x;
            normalizedY = localPoint.y;
            break;
        case 5: // Hinten (-Z)
            normalizedX = -localPoint.x;
            normalizedY = localPoint.y;
            break;
    }
    
    // Konvertiere zu Grid-Koordinaten
    const gridPos = worldToGrid({ x: normalizedX, y: normalizedY });
    
    console.log(`   Grid-Position: (${gridPos.x}, ${gridPos.y})`);
    
    // Platziere oder rotiere Tile
    placeTile(faceIndex, gridPos.x, gridPos.y);
    
    // Kurzes visuelles Feedback
    flashFace(faceIndex);
    
    // Phase 3: Prüfe auf geschlossene Schleifen
    if (loopDetectionEnabled) {
        const tileState = getTileState();
        const hasLoop = detectLoop(faceIndex, tileState);
        
        if (hasLoop) {
            // Trigger Glow-Animation
            setTimeout(() => {
                triggerGlowAnimation(currentCube, faceIndex, 2500);
            }, 200); // Kurze Verzögerung nach Flash
        }
    }
}

function flashFace(faceIndex) {
    const material = currentCube.material[faceIndex];
    const originalColor = material.color.clone();
    const originalEmissive = material.emissive.clone();
    
    // Blinken: Heller machen
    material.emissive.setHex(0xffffff);
    material.emissiveIntensity = 0.2;
    
    // Nach 150ms zurücksetzen
    setTimeout(() => {
        material.emissive.copy(originalEmissive);
        material.emissiveIntensity = 0;
    }, 150);
}

export function getRaycaster() {
    return raycaster;
}

export function getPointer() {
    return pointer;
}

