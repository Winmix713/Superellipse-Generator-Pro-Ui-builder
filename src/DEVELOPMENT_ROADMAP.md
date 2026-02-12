
# 🚀 Superellipse Generator – Fejlesztési Útiterv & Design Audit
## Összehasonlítás: Figma · Photoshop · Framer · Superellipse Pro (v10)

> **Dokumentum célja:** Azonosítani a jelenlegi alkalmazásunk (SuperellipseGen v7) gyengeségeit
> a nagy design rendszerek (Figma, Photoshop, Framer) és a konkurens Superellipse Pro v10
> felületéhez képest, majd priorizált, implementálható fejlesztési tervet adni.

---

## 📋 TARTALOMJEGYZÉK

1. [Jelenlegi állapot audit](#1-jelenlegi-állapot-audit)
2. [Benchmark összehasonlítás](#2-benchmark-összehasonlítás)
3. [Kritikus fejlesztési területek (P0)](#3-kritikus-fejlesztési-területek-p0)
4. [Fontos fejlesztések (P1)](#4-fontos-fejlesztések-p1)
5. [Nice-to-have fejlesztések (P2)](#5-nice-to-have-fejlesztések-p2)
6. [Implementációs terv – fájlok és scope](#6-implementációs-terv)
7. [Design nyelv evolúció](#7-design-nyelv-evolúció)

---

## 1. JELENLEGI ÁLLAPOT AUDIT

### ✅ Erősségeink (megtartandó)
| Funkció | Leírás | Fájl |
|---|---|---|
| OKLCH vizuális picker | Hue ring + 2D L/C picker – jobb mint a konkurens slider-only megoldás | `OklchPicker.tsx` |
| Multi-shadow rendszer | Max 5 shadow layer, inset támogatás, reorder | `FxTab.tsx` |
| Animáció rendszer | 8 animáció típus (pulse, rotate, float, bounce, shake, fade-in, scale-up, slide-in) | `FxTab.tsx` |
| Code Preview | Élő CSS/SVG/JSX kód előnézet | `CodePreview.tsx` |
| 3D Transform | Perspective, rotateX/Y, skewX/Y | `FxTab.tsx` |
| Gradient editor | Multi-stop gradient, 4 típus (solid/linear/radial/conic) | `DesignTab.tsx` |
| Export sokféleség | SVG, PNG (1x/2x/4x), CSS, JSON, JSX, Share URL | `TitleBar.tsx`, `useExportActions.ts` |
| Billentyűparancsok | 30+ shortcut, modal dokumentációval | `useKeyboardShortcuts.ts`, `ShortcutsModal.tsx` |
| Undo/Redo | Teljes history stack | `useHistoryState.ts` |
| Per-corner exponents | Egyedi sarok-görbületek | `DesignTab.tsx` |
| Effect presetek | Glass, Frosted, Neon, Hologram, Clay, Outline | `LayerPanel.tsx` |

### ❌ Kritikus gyengeségek
| Probléma | Súlyosság | Érintett fájl |
|---|---|---|
| **Dekoratív Dock** – Finder/Safari/Messages ikonok nem csinálnak semmit | 🔴 KRITIKUS | `Dock.tsx` |
| **Nincs preset keresés** – sok preset esetén nem skálázódik | 🔴 KRITIKUS | `LayerPanel.tsx` |
| **Nincs Favorites/Recent** – nincs gyors hozzáférés a kedvencekhez | 🟠 FONTOS | `LayerPanel.tsx` |
| **"Exponent (n)" elnevezés** – technikai, nem felhasználóbarát | 🟠 FONTOS | `DesignTab.tsx` |
| **Nincs Fill preset gombok** – nincs gyors szín/gradient váltás | 🟠 FONTOS | `DesignTab.tsx` |
| **Nincs alsó státuszsor** – Reset/Copy SVG/Export nem mindig elérhető | 🟠 FONTOS | Nincs (új) |
| **Canvas HUD alul van** – ütközik a Dock-kal, nem optimális pozíció | 🟡 KÖZEPES | `CanvasHUD.tsx` |
| **Jobb panel túl sok scroll** – 4 külön tab, sok tartalom | 🟡 KÖZEPES | `ControlPanel.tsx` |

---

## 2. BENCHMARK ÖSSZEHASONLÍTÁS

### 2.1 Design nyelv összehasonlítás

| Jellemző | Figma | Photoshop | Framer | SE Pro v10 | **Mi (v7)** |
|---|---|---|---|---|---|
| **Stílus** | Invisible UI | Industrial density | Content-first builder | Refined dark pro | **Expressive dark chrome** |
| **Akcentus szín** | Kék (minimális) | Nincs (semleges) | Többszínű | Arany/sárga | **Fuchsia (erős)** ⚠️ |
| **Háttér** | #2C2C2C | #535353 | #1a1a1a | #000000 | **#0f172a + gradient** ⚠️ |
| **Panel háttér** | #2C2C2C | #535353 | #252525 | #171717 | **#171717** ✅ |
| **Sűrűség** | Közepes-magas | Nagyon magas | Közepes | Közepes | **Közepes** ✅ |
| **Toolbar típus** | Floating alsó | Vertikális bal + felső | Felső tab-ok + floating | Funkcionális alsó | **Dekoratív Dock** ❌ |
| **Font méret** | 11-13px | 10-11px | 12-14px | 11-12px | **9-13px** ✅ |

### 2.2 Funkcionális összehasonlítás

| Funkció | Figma | Photoshop | Framer | SE Pro v10 | **Mi (v7)** |
|---|---|---|---|---|---|
| Keresés | ✅ Cmd+/ | ✅ Szűrők | ✅ Cmd+K | ✅ Preset search | ❌ **Nincs** |
| Favorites/Recent | ✅ Recent files | ✅ Recent | ✅ Templates | ✅ Favorites + Recent | ❌ **Nincs** |
| Funkcionális toolbar | ✅ Floating | ✅ Vertikális | ✅ Felső + floating | ✅ Alsó funkcionális | ❌ **Dekoratív** |
| Fill presets | ✅ Styles | ✅ Swatches | ✅ Color styles | ✅ 6 preset gomb | ❌ **Nincs** |
| Státuszsor | ✅ Alsó | ✅ Alsó | ✅ Alsó | ✅ Alsó (Reset/Copy/Export) | ❌ **Nincs** |
| AI integráció | ✅ (korlátozott) | ✅ Generative Fill | ✅ AI sections | ✅ v0app chat | ❌ **Nincs** |
| Corner smoothing label | N/A | N/A | N/A | ✅ "Corner Smoothing" | ❌ **"Exponent (n)"** |
| Eszközválasztó | ✅ Bal toolbar | ✅ Bal toolbar | ✅ Felső tab-ok | ✅ Felső 3 ikon | ❌ **Nincs** |

### 2.3 Közös tanulságok a nagy rendszerekből

> **#1 szabály: A toolbar MINDIG funkcionális, SOHA nem dekoratív.**
> Figma, Photoshop, Framer és SE Pro v10 – mind valódi eszközöket kínálnak a toolbar-ban.

> **#2 szabály: A keresés MINDIG elérhető.**
> Minden nagy rendszer kínál keresési lehetőséget (Cmd+K, Cmd+/, szűrők).

> **#3 szabály: A legfontosabb műveletek MINDIG láthatók.**
> Export, Copy, Reset – nem rejthetők el menük mögé.

> **#4 szabály: A felület nyelve felhasználóbarát, nem technikai.**
> "Corner Smoothing" vs "Exponent (n)" – a felhasználó nem matematikus.

---

## 3. KRITIKUS FEJLESZTÉSI TERÜLETEK (P0)

> Ezek a fejlesztések **kötelezően** implementálandók, mert alapvető UX-problémákat oldanak meg.

### P0-1: 🛠️ Dock → Funkcionális Toolbar csere
**Probléma:** A jelenlegi Dock (Finder, Safari, Messages, VS Code ikonok) tisztán dekoratív – egyetlen gomb sem csinál semmit. Ez a legnagyobb UX-hitelességi probléma.

**Megoldás:** Cseréljük le valódi eszközökre, Figma floating toolbar mintájára.

**Új toolbar tartalma:**
| Ikon | Funkció | Shortcut |
|---|---|---|
| `MousePointer2` | Select/Move tool (alapértelmezett) | `V` |
| `Hand` | Pan tool (kézi görgetés) | `H` / Space |
| `Square` | Shape preset gyorsválasztó | `S` |
| `Type` | Text tool (szöveg szerkesztés indítása) | `T` |
| `---` | Szeparátor | |
| `ZoomIn` | Zoom in | `+` |
| `ZoomOut` | Zoom out | `-` |
| `Maximize2` | Fit to view / Reset zoom | `Ctrl+0` |
| `---` | Szeparátor | |
| `RotateCcw` | Reset to defaults | |
| `Copy` | Copy SVG | `Ctrl+Shift+C` |
| `Download` | Quick Export (SVG) | `Ctrl+E` |

**Érintett fájlok:**
- `components/generator/Dock.tsx` → **TELJES ÚJRAÍRÁS**
- `pages/Index.tsx` → Props átadás a Dock-nak
- `hooks/useUIState.ts` → Aktív tool state hozzáadása

**Vizuális stílus:** Megtartjuk a floating pill formát és a backdrop-blur-t, de a tartalom funkcionális lesz.

---

### P0-2: 🔍 Preset keresés + Favorites/Recent rendszer
**Probléma:** A LayerPanel preset szekciója nem skálázódik – nincs keresés, nincs kedvencek, nincs "legutóbbi" lista.

**Megoldás:** Hozzáadni a bal panel tetejéhez:
1. **Keresőmező** – "Search presets..." placeholder, real-time szűrés
2. **FAVORITES szekció** – csillag ikon, kattintásra kedvencekhez adás
3. **RECENT szekció** – automatikusan frissül preset betöltéskor (max 10)

**Új adatstruktúra:**
```typescript
// types/index.ts - bővítés
interface Preset {
  id: string
  name: string
  state: Partial<SuperellipseState>
  thumbnail?: string
  isFavorite?: boolean      // ÚJ
  lastUsedAt?: number       // ÚJ (timestamp)
  category?: 'shapes' | 'icons' | 'effects' | 'custom'  // ÚJ
}
```

**Érintett fájlok:**
- `components/generator/LayerPanel.tsx` → **JELENTŐS MÓDOSÍTÁS** (keresés, favorites, recent UI)
- `hooks/useSuperellipse.ts` → Favorite toggle, recent tracking logika
- `types/index.ts` → Preset interface bővítés

---

### P0-3: 📏 "Exponent (n)" → "Corner Smoothing" átnevezés
**Probléma:** Az "Exponent (n)" technikai/matematikai terminus – a felhasználók nem értik.

**Megoldás:** Átnevezés "Corner Smoothing"-ra, százalékos megjelenítéssel.

**Konverzió logika:**
- n=1 (diamond) → 0% smoothing
- n=2 (circle) → 20% smoothing  
- n=4 (squircle) → 62% smoothing
- n=10 (near-rect) → 100% smoothing
- Képlet: `smoothing% = Math.round(((n - 1) / 9) * 100)`

**Érintett fájlok:**
- `components/generator/tabs/DesignTab.tsx` → Label és formatValue módosítás
- `components/generator/canvas/CanvasHUD.tsx` → "CURVE" megjelenítés hozzáadása (mint SE Pro v10)

---

## 4. FONTOS FEJLESZTÉSEK (P1)

> Ezek a fejlesztések **erősen ajánlottak** és jelentősen javítják a felhasználói élményt.

### P1-1: 🎨 Fill Preset gombok
**Probléma:** Nincs gyors szín/gradient váltás – minden manuális.

**Megoldás:** 6 vizuális preset gomb a DesignTab Fill szekciójában (mint SE Pro v10).

**Preset gombok:**
| # | Típus | Érték |
|---|---|---|
| 1 | Solid | Indigo (#6366f1) |
| 2 | Solid | Fuchsia (#d946ef) |
| 3 | Linear | Indigo → Purple (135°) |
| 4 | Linear | Cyan → Blue (180°) |
| 5 | Radial | Pink → Orange |
| 6 | Solid | Neutral (#404040) |

**Érintett fájlok:**
- `components/generator/tabs/DesignTab.tsx` → Fill preset gombok UI hozzáadása

---

### P1-2: 📊 Alsó státuszsor (Status Bar)
**Probléma:** A Reset/Copy SVG/Export műveletek csak a TitleBar-ban érhetők el – nem mindig láthatók.

**Megoldás:** Állandó alsó státuszsor a fő ablak alján (mint SE Pro v10 és Photoshop).

**Tartalma (bal → jobb):**
| Pozíció | Tartalom |
|---|---|
| Bal | `PRO v7` verzió badge + ⚙️ Settings ikon |
| Közép | Méret info: `512 × 512` · Exponent: `n=4.00` |
| Jobb | `Reset` · `Copy SVG` · `Export ▾` gombok |

**Érintett fájlok:**
- **ÚJ:** `components/generator/StatusBar.tsx`
- `pages/Index.tsx` → StatusBar beillesztése a layout-ba

---

### P1-3: 📐 Canvas HUD áthelyezés felülre
**Probléma:** A jelenlegi HUD a canvas aljánál van – ütközik a Dock-kal és nehezen olvasható.

**Megoldás:** Áthelyezés a canvas tetejére (mint SE Pro v10: WIDTH / HEIGHT / CURVE).

**Új HUD formátum:**
```
┌─────────────────────────────────────┐
│  WIDTH    HEIGHT    CURVE    ROT    │
│  512px    512px     62%      0°     │
└─────────────────────────────────────┘
```

**Érintett fájlok:**
- `components/generator/canvas/CanvasHUD.tsx` → Pozíció és tartalom módosítás

---

### P1-4: 🏷️ Preset ikonok színesítése + n-érték megjelenítés
**Probléma:** A preset ikonok (Circle, Squircle, Diamond stb.) Lucide ikonokat használnak – nem olyan vizuálisak mint SE Pro v10 színes ikonjai.

**Megoldás:** Színes háttér + n-érték felirat minden preset gombhoz.

**Érintett fájlok:**
- `components/generator/LayerPanel.tsx` → Preset grid vizuális frissítés

---

## 5. NICE-TO-HAVE FEJLESZTÉSEK (P2)

> Ezek a fejlesztések **opcionálisak**, de tovább javítanák a professzionális megjelenést.

### P2-1: 🎯 Eszközválasztó toolbar (felső)
**Leírás:** Select/Edit/Pen eszközválasztó a canvas felett (mint SE Pro v10 felső 3 ikon).
**Érintett:** `components/generator/TitleBar.tsx` vagy új komponens

### P2-2: 💬 AI Chat widget
**Leírás:** v0-szerű chat widget a jobb panelben ("Ask a follow-up...").
**Előfeltétel:** OpenAI API integráció szükséges
**Érintett:** Új komponens + OpenAI integráció

### P2-3: 🎨 Háttér gradient finomhangolás
**Leírás:** A jelenlegi `#0f172a` + radial gradient háttér túl "vibráns" a nagy rendszerekhez képest. Visszafogottabb, semlegesebb háttér opció.
**Érintett:** `pages/Index.tsx` háttér stílusok

### P2-4: 📱 Responsive layout
**Leírás:** Tablet/mobil nézet támogatás – a nagy rendszerek mind desktop-first, de a Framer már responsive.
**Érintett:** Teljes layout rendszer

### P2-5: 🔄 Jobb panel kompaktálás
**Leírás:** A 4 tab (DESIGN/GLOW/FX/TEXT) összevonása 2-3 tab-ra a kevesebb scrollolás érdekében.
**Érintett:** `components/generator/ControlPanel.tsx` + tab komponensek

---

## 6. IMPLEMENTÁCIÓS TERV

### Fázis 1 – P0 (Kritikus) – ~3-4 implementációs kör
| # | Feladat | Érintett fájlok | Becsült méret |
|---|---|---|---|
| P0-1 | Dock → Funkcionális Toolbar | `Dock.tsx` (újraírás), `Index.tsx`, `useUIState.ts` | Nagy |
| P0-2 | Preset keresés + Favorites/Recent | `LayerPanel.tsx`, `useSuperellipse.ts`, `types/index.ts` | Nagy |
| P0-3 | "Corner Smoothing" átnevezés | `DesignTab.tsx`, `CanvasHUD.tsx` | Kicsi |

### Fázis 2 – P1 (Fontos) – ~3-4 implementációs kör
| # | Feladat | Érintett fájlok | Becsült méret |
|---|---|---|---|
| P1-1 | Fill preset gombok | `DesignTab.tsx` | Közepes |
| P1-2 | Alsó státuszsor | **ÚJ:** `StatusBar.tsx`, `Index.tsx` | Közepes |
| P1-3 | Canvas HUD áthelyezés | `CanvasHUD.tsx` | Kicsi |
| P1-4 | Preset ikonok színesítés | `LayerPanel.tsx` | Közepes |

### Fázis 3 – P2 (Nice-to-have) – opcionális
| # | Feladat | Érintett fájlok | Becsült méret |
|---|---|---|---|
| P2-1 | Eszközválasztó toolbar | `TitleBar.tsx` vagy új | Közepes |
| P2-2 | AI Chat widget | Új komponens + integráció | Nagy |
| P2-3 | Háttér finomhangolás | `Index.tsx` | Kicsi |
| P2-4 | Responsive layout | Teljes layout | Nagy |
| P2-5 | Panel kompaktálás | `ControlPanel.tsx` + tab-ok | Közepes |

---

## 7. DESIGN NYELV EVOLÚCIÓ

### Jelenlegi: "Expressive Dark Chrome"
```
Háttér:     #0f172a + radial gradient (lila/kék/rózsaszín)
Panelek:    #171717 (neutral-900)
Akcentus:   #d946ef (fuchsia-500) – erős, vibráns
Szöveg:     neutral-200/400/500 hierarchia
Borderök:   neutral-800 (#262626)
Sliderek:   iOS-stílusú, fuchsia/indigo/blue akcentus
Ikonok:     Lucide React, 3.5-4px stroke
```

### Cél: "Refined Professional Dark"
```
Háttér:     #0a0a0a vagy #111111 (egyszerűbb, visszafogottabb)
Panelek:    #171717 (marad)
Akcentus:   #d946ef MARAD de kevesebb helyen – csak interaktív elemeknél
Szöveg:     Marad (jó hierarchia)
Borderök:   Marad (jó kontraszt)
Toolbar:    Funkcionális, nem dekoratív
Új elem:    Státuszsor alul
Új elem:    Keresőmező a preset panelben
Nyelv:      "Corner Smoothing" nem "Exponent (n)"
```

### Vizuális inspiráció mátrix
| Elem | Inspiráció forrás | Adaptáció |
|---|---|---|
| Floating toolbar | **Figma** | Pill forma, backdrop-blur, funkcionális ikonok |
| Státuszsor | **Photoshop + SE Pro v10** | Verzió + méret info + gyors műveletek |
| Preset keresés | **SE Pro v10** | Search mező a panel tetején |
| Favorites/Recent | **SE Pro v10 + Figma** | Csillag ikon + automatikus recent lista |
| Fill presets | **SE Pro v10** | 6 vizuális szín-gomb sor |
| Canvas HUD | **SE Pro v10** | Felső pozíció, WIDTH/HEIGHT/CURVE formátum |
| Panel sűrűség | **Figma** | Kompaktabb, kevesebb whitespace |

---

## 📌 ÖSSZEFOGLALÓ

### Top 3 legfontosabb változás (azonnal implementálandó):
1. **🛠️ Dock → Funkcionális Toolbar** – a legnagyobb hitelességi probléma
2. **🔍 Preset keresés + Favorites** – a skálázhatóság alapja
3. **📏 "Corner Smoothing" átnevezés** – azonnali UX-javulás, minimális effort

### Verzió cél:
- **v7.5** → P0 fejlesztések (Dock, keresés, átnevezés)
- **v8.0** → P1 fejlesztések (Fill presets, státuszsor, HUD, ikonok)
- **v9.0** → P2 fejlesztések (AI, responsive, kompaktálás)

---

*Dokumentum készült: 2026. február 11.*
*Alapja: Figma, Adobe Photoshop, Framer és Superellipse Pro v10 összehasonlító elemzés*
