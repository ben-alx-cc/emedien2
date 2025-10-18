# 3D Cube Tiles - Minimalistische Web-App

Eine meditative, traumartige 3D-Web-App zum Platzieren von Tiles auf einem Würfel und Erkennen geschlossener Schleifen.

![Three.js](https://img.shields.io/badge/Three.js-r160-black?style=flat-square&logo=three.js)
![ES6](https://img.shields.io/badge/ES6-Modules-yellow?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

## 🎨 Features

### Phase 1 - Basis
- ✨ Three.js Scene mit Camera und Renderer (Anti-Aliasing)
- 🎮 OrbitControls mit Damping für sanfte Rotation
- 🎨 Würfel mit 6 Pastellfarben (Mintgrün, Lavendel, Rosa, Hellblau, Gelb, Pfirsich)
- ⚫ Schwarze Kanten für bessere Sichtbarkeit
- 👆 Raycaster mit Click/Touch-Support und visuellem Feedback
- 💡 Soft Lighting (Ambient + Directional Lights)

### Phase 2 - Tile-System
- 🎯 5x5 Grid-System auf jeder Würfelfläche
- 📐 Zwei Tile-Typen: Gerade Linien & 90°-Kurven
- 🔄 Rotation durch wiederholtes Klicken (90° Schritte)
- ⚪ Weiße Tiles mit schwarzen Konturen
- 💾 In-Memory State Management

### Phase 3 - Schleifen-Erkennung
- 🔍 Depth-First Search Algorithmus
- ✨ Automatische Erkennung geschlossener Schleifen
- 🌟 Glow-Animation mit 2.5s Fade-Out
- 📊 Console Logging für Debugging

### Phase 4 - Hintergrund-Animation
- 🌊 Animiertes Wireframe-Gitternetz
- 🫧 Vertex-Displacement mit Sine-Wellen
- 💫 Organische "Atmung" (sehr langsam & subtil)
- 🔄 Sanfte Rotation für zusätzliche Dynamik

## 🚀 Live Demo

Einfach die `index.html` in einem modernen Browser öffnen oder einen lokalen Server starten:

```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (mit http-server)
npx http-server -p 8000
```

Dann öffne: **http://localhost:8000**

## 📁 Projekt-Struktur

```
emedien2/
├── index.html              # HTML mit Three.js CDN
├── css/
│   └── style.css          # Minimalistisches Styling
└── js/
    ├── main.js            # Scene Setup, Rendering Loop
    ├── cube.js            # Würfel-Logik
    ├── tiles.js           # Tile-System (5x5 Grid)
    ├── raycaster.js       # Maus/Touch-Interaktion
    ├── loopDetection.js   # Schleifen-Algorithmus
    └── background.js      # Hintergrund-Animation
```

## 🎮 Bedienung

1. **Würfel rotieren:** Mit Maus/Touch ziehen
2. **Tile platzieren:** Auf Würfelfläche klicken
3. **Tile rotieren:** Erneut auf dieselbe Grid-Position klicken
4. **Schleife erstellen:** Verbinde Tiles zu einem geschlossenen Pfad → Fläche leuchtet auf! ✨

## 🎨 Visueller Stil

- 🌸 Pastellfarben (meditativ, entschleunigend)
- ⚫ Schwarze Konturen auf allen Objekten
- 💡 Soft Lighting
- 🌊 Animierter, "atmender" Hintergrund
- 🚫 Keine UI-Elemente
- 🌙 Traumartige Ästhetik

## 💻 Technische Details

- **Three.js r160** via CDN
- **ES6 Modules** (import/export)
- **In-Memory State** (kein localStorage)
- **Clean Code** mit Kommentaren
- **Console Logs** für Debugging
- **Mobile-optimiert** (Touch-Support)

## 📦 Dependencies

Keine Installation nötig! Alle Dependencies werden via CDN geladen:

- Three.js r160
- OrbitControls (Three.js Addon)

## 🧠 Algorithmus-Details

### Tile-Exits
- **Gerade Linie:** 2 gegenüberliegende Ausgänge (vertikal oder horizontal)
- **Kurve:** 2 angrenzende Ausgänge (90° Bogen)

### Schleifen-Erkennung
1. Starte bei einem beliebigen Tile
2. Folge dem Pfad via Depth-First Search
3. Prüfe ob der Pfad zum Startpunkt zurückkehrt
4. Validiere dass Ein-/Ausgänge korrekt verbunden sind

## 🤝 Entwicklung

```bash
# Repository klonen
git clone https://github.com/DEIN-USERNAME/emedien2.git

# In Verzeichnis wechseln
cd emedien2

# Lokalen Server starten
python3 -m http.server 8000
```

## 📝 Lizenz

MIT License - Frei verwendbar für private und kommerzielle Projekte.

## 🙏 Credits

Entwickelt mit ❤️ und Three.js

---

**Viel Spaß beim Erkunden der 3D-Welt!** 🚀✨

