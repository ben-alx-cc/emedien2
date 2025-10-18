// tiles.js - Tile-System (Phase 2)
import * as THREE from 'three';

// Tile-Typen
export const TileType = {
    STRAIGHT: 'straight',
    CURVE: 'curve'
};

// Grid-Konfiguration
export const GRID_SIZE = 5;
const TILE_SCALE = 0.35; // Größe eines einzelnen Tiles

// In-Memory State: Tiles für jede Würfelfläche
// Format: { faceIndex: { 'x,y': { type: TileType, rotation: 0-3, mesh: THREE.Object3D } } }
const tileState = {};
let parentCube = null;

export function initializeTileSystem(cube) {
    parentCube = cube;
    
    // Initialisiere State für alle 6 Flächen
    for (let i = 0; i < 6; i++) {
        tileState[i] = {};
    }
    console.log('✓ Tile-System initialisiert (5x5 Grid pro Fläche)');
}

export function placeTile(faceIndex, gridX, gridY) {
    const key = `${gridX},${gridY}`;
    const existingTile = tileState[faceIndex][key];
    
    if (existingTile) {
        // Rotiere existierendes Tile um 90°
        rotateTile(faceIndex, gridX, gridY);
    } else {
        // Platziere neues Tile (abwechselnd STRAIGHT und CURVE)
        const isEven = (gridX + gridY) % 2 === 0;
        const type = isEven ? TileType.STRAIGHT : TileType.CURVE;
        createTile(faceIndex, gridX, gridY, type, 0);
    }
}

function createTile(faceIndex, gridX, gridY, type, rotation) {
    const key = `${gridX},${gridY}`;
    
    // Erstelle Tile-Mesh
    const tileMesh = createTileMesh(type);
    
    // Positioniere Tile auf Würfelfläche
    positionTileOnFace(tileMesh, faceIndex, gridX, gridY, rotation);
    
    // Füge zur Szene hinzu
    parentCube.add(tileMesh);
    
    // Speichere im State
    tileState[faceIndex][key] = {
        type: type,
        rotation: rotation,
        mesh: tileMesh
    };
    
    console.log(`✓ Tile platziert: Fläche ${faceIndex}, Grid (${gridX}, ${gridY}), Type: ${type}, Rotation: ${rotation * 90}°`);
}

function createTileMesh(type) {
    const group = new THREE.Group();
    
    if (type === TileType.STRAIGHT) {
        // Gerade Linie (vertikal)
        const geometry = new THREE.PlaneGeometry(0.08, TILE_SCALE * 0.8);
        const material = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            side: THREE.DoubleSide
        });
        const line = new THREE.Mesh(geometry, material);
        line.position.z = 0.01; // Leicht über der Oberfläche
        group.add(line);
        
        // Schwarze Kontur
        const edgeGeometry = new THREE.EdgesGeometry(geometry);
        const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x000000, linewidth: 2 });
        const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
        edges.position.z = 0.011;
        group.add(edges);
        
    } else if (type === TileType.CURVE) {
        // 90° Kurve (von unten nach rechts)
        const curve = new THREE.CurvePath();
        const start = new THREE.Vector3(0, -TILE_SCALE * 0.4, 0);
        const end = new THREE.Vector3(TILE_SCALE * 0.4, 0, 0);
        const control = new THREE.Vector3(TILE_SCALE * 0.4, -TILE_SCALE * 0.4, 0);
        
        curve.add(new THREE.QuadraticBezierCurve3(start, control, end));
        
        const points = curve.getPoints(20);
        const tubeGeometry = new THREE.TubeGeometry(curve, 20, 0.04, 8, false);
        const material = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            side: THREE.DoubleSide
        });
        const tube = new THREE.Mesh(tubeGeometry, material);
        tube.position.z = 0.01;
        group.add(tube);
        
        // Schwarze Kontur für Kurve
        const edgeGeometry = new THREE.EdgesGeometry(tubeGeometry);
        const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x000000, linewidth: 2 });
        const edges = new THREE.LineSegments(edgeGeometry, edgeMaterial);
        edges.position.z = 0.011;
        group.add(edges);
    }
    
    return group;
}

function positionTileOnFace(tileMesh, faceIndex, gridX, gridY, rotation) {
    // Berechne lokale Position im Grid (-1 bis +1)
    const localX = (gridX - (GRID_SIZE - 1) / 2) * (2 / GRID_SIZE);
    const localY = (gridY - (GRID_SIZE - 1) / 2) * (2 / GRID_SIZE);
    
    // Position und Rotation basierend auf Fläche
    const faceOffset = 1.001; // Leicht außerhalb des Würfels
    
    switch (faceIndex) {
        case 0: // Rechts (+X)
            tileMesh.position.set(faceOffset, localY, -localX);
            tileMesh.rotation.set(0, Math.PI / 2, 0);
            break;
        case 1: // Links (-X)
            tileMesh.position.set(-faceOffset, localY, localX);
            tileMesh.rotation.set(0, -Math.PI / 2, 0);
            break;
        case 2: // Oben (+Y)
            tileMesh.position.set(localX, faceOffset, localY);
            tileMesh.rotation.set(-Math.PI / 2, 0, 0);
            break;
        case 3: // Unten (-Y)
            tileMesh.position.set(localX, -faceOffset, -localY);
            tileMesh.rotation.set(Math.PI / 2, 0, 0);
            break;
        case 4: // Vorne (+Z)
            tileMesh.position.set(localX, localY, faceOffset);
            tileMesh.rotation.set(0, 0, 0);
            break;
        case 5: // Hinten (-Z)
            tileMesh.position.set(-localX, localY, -faceOffset);
            tileMesh.rotation.set(0, Math.PI, 0);
            break;
    }
    
    // Zusätzliche Rotation für Tile-Orientierung
    tileMesh.rotateOnAxis(new THREE.Vector3(0, 0, 1), rotation * Math.PI / 2);
}

function rotateTile(faceIndex, gridX, gridY) {
    const key = `${gridX},${gridY}`;
    const tile = tileState[faceIndex][key];
    
    if (!tile) return;
    
    // Entferne altes Mesh
    parentCube.remove(tile.mesh);
    
    // Neue Rotation (0-3)
    const newRotation = (tile.rotation + 1) % 4;
    
    // Erstelle neues Tile mit neuer Rotation
    createTile(faceIndex, gridX, gridY, tile.type, newRotation);
    
    console.log(`🔄 Tile rotiert: Fläche ${faceIndex}, Grid (${gridX}, ${gridY}), Neue Rotation: ${newRotation * 90}°`);
}

export function getTileAt(faceIndex, gridX, gridY) {
    const key = `${gridX},${gridY}`;
    return tileState[faceIndex]?.[key] || null;
}

export function getTileState() {
    return tileState;
}

// Hilfsfunktion: Konvertiere 3D-Hit-Position zu Grid-Koordinaten
export function worldToGrid(localPoint) {
    // localPoint ist bereits in lokalen Würfel-Koordinaten (-1 bis +1)
    const gridX = Math.floor((localPoint.x + 1) * GRID_SIZE / 2);
    const gridY = Math.floor((localPoint.y + 1) * GRID_SIZE / 2);
    
    // Clamping auf 0 bis GRID_SIZE-1
    return {
        x: Math.max(0, Math.min(GRID_SIZE - 1, gridX)),
        y: Math.max(0, Math.min(GRID_SIZE - 1, gridY))
    };
}

