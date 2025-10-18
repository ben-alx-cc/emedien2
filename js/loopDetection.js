// loopDetection.js - Schleifen-Erkennung (Phase 3)
import * as THREE from 'three';
import { TileType, GRID_SIZE } from './tiles.js';

// Richtungs-Definitionen (oben, rechts, unten, links)
const DIRECTIONS = [
    { dx: 0, dy: 1 },   // Oben
    { dx: 1, dy: 0 },   // Rechts
    { dx: 0, dy: -1 },  // Unten
    { dx: -1, dy: 0 }   // Links
];

export function detectLoop(faceIndex, tileState) {
    const faceTiles = tileState[faceIndex];
    
    if (!faceTiles || Object.keys(faceTiles).length === 0) {
        return false;
    }
    
    // Finde einen Startpunkt (beliebiges Tile)
    const startKey = Object.keys(faceTiles)[0];
    const [startX, startY] = startKey.split(',').map(Number);
    
    // Versuche von jedem möglichen Ausgang des Start-Tiles eine Schleife zu finden
    const startTile = faceTiles[startKey];
    const exitDirections = getTileExits(startTile.type, startTile.rotation);
    
    for (const exitDir of exitDirections) {
        const visited = new Set();
        visited.add(startKey);
        
        if (followPath(startX, startY, exitDir, faceTiles, visited, startKey)) {
            console.log(`✨ Schleife erkannt auf Fläche ${faceIndex}!`);
            return true;
        }
    }
    
    return false;
}

function followPath(x, y, direction, faceTiles, visited, targetKey) {
    // Bewege dich in die aktuelle Richtung
    const nextX = x + DIRECTIONS[direction].dx;
    const nextY = y + DIRECTIONS[direction].dy;
    
    // Prüfe Grenzen
    if (nextX < 0 || nextX >= GRID_SIZE || nextY < 0 || nextY >= GRID_SIZE) {
        return false;
    }
    
    const nextKey = `${nextX},${nextY}`;
    
    // Prüfe ob wir zum Startpunkt zurückgekehrt sind
    if (nextKey === targetKey && visited.size > 2) {
        // Prüfe ob der Eingang des Start-Tiles mit unserer Ankunftsrichtung übereinstimmt
        const startTile = faceTiles[targetKey];
        const entranceDir = (direction + 2) % 4; // Umgekehrte Richtung
        const startExits = getTileExits(startTile.type, startTile.rotation);
        return startExits.includes(entranceDir);
    }
    
    // Prüfe ob Position bereits besucht wurde (aber nicht der Startpunkt)
    if (visited.has(nextKey)) {
        return false;
    }
    
    // Prüfe ob ein Tile an dieser Position existiert
    const nextTile = faceTiles[nextKey];
    if (!nextTile) {
        return false;
    }
    
    // Prüfe ob wir in dieses Tile eintreten können
    const entranceDir = (direction + 2) % 4; // Umgekehrte Richtung
    const exits = getTileExits(nextTile.type, nextTile.rotation);
    
    if (!exits.includes(entranceDir)) {
        return false; // Kein Eingang in diese Richtung
    }
    
    // Finde den Ausgang (der andere Ausgang)
    const exitDir = exits.find(dir => dir !== entranceDir);
    
    if (exitDir === undefined) {
        return false; // Sackgasse
    }
    
    // Markiere als besucht und folge weiter
    visited.add(nextKey);
    return followPath(nextX, nextY, exitDir, faceTiles, visited, targetKey);
}

// Gibt die Ausgänge eines Tiles zurück (als Array von Richtungen 0-3)
function getTileExits(type, rotation) {
    if (type === TileType.STRAIGHT) {
        // Gerade Linie: 2 gegenüberliegende Ausgänge
        // Rotation 0: oben/unten, 1: rechts/links, 2: oben/unten, 3: rechts/links
        if (rotation % 2 === 0) {
            return [0, 2]; // Oben und Unten
        } else {
            return [1, 3]; // Rechts und Links
        }
    } else if (type === TileType.CURVE) {
        // 90° Kurve: 2 angrenzende Ausgänge
        // Rotation 0: unten/rechts, 1: links/unten, 2: oben/links, 3: rechts/oben
        switch (rotation) {
            case 0: return [2, 1]; // Unten, Rechts
            case 1: return [3, 2]; // Links, Unten
            case 2: return [0, 3]; // Oben, Links
            case 3: return [1, 0]; // Rechts, Oben
            default: return [];
        }
    }
    return [];
}

export function triggerGlowAnimation(cube, faceIndex, duration = 2500) {
    const material = cube.material[faceIndex];
    
    // Speichere ursprüngliche Werte
    const originalEmissive = material.emissive.clone();
    const originalEmissiveIntensity = material.emissiveIntensity || 0;
    
    // Pastellfarbe der Fläche als Glow-Farbe verwenden
    const glowColor = material.color.clone();
    material.emissive.copy(glowColor);
    material.emissiveIntensity = 0.8;
    
    const startTime = Date.now();
    
    function animate() {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;
        
        if (progress < 1) {
            // Easing: Smooth fade-out (cubic ease-out)
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            material.emissiveIntensity = 0.8 * (1 - easeProgress);
            
            requestAnimationFrame(animate);
        } else {
            // Animation beendet, zurücksetzen
            material.emissive.copy(originalEmissive);
            material.emissiveIntensity = originalEmissiveIntensity;
        }
    }
    
    animate();
    console.log(`✨ Glow-Animation gestartet für Fläche ${faceIndex} (${duration}ms)`);
}

