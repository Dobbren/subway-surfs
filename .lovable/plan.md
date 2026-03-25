

## Fix: Progress Bar Not Appearing During Gameplay

### Root Cause

**Scope issue**: `runStarted` and `showHudIfNeeded()` are defined inside `applyCanvasTextOverride()` as local variables/functions. The `initCoinMonitor()` function runs in the global scope and tries to use them, but they are not accessible -- so the HUD activation from the engine state check silently fails.

The canvas text override path (detecting "Score" text) also calls `showHudIfNeeded()`, which works because it's in the same closure. But if the engine never renders the "Score" text (or renders it differently), the HUD never appears.

### Fix

Move `runStarted` and `showHudIfNeeded()` to the **global scope** (outside `applyCanvasTextOverride`), so both the canvas text detection and the engine state monitor can access them.

### Changes in `public/game.html`

1. **Move `var runStarted = false;`** from inside `applyCanvasTextOverride()` (line 594) to the global script scope (near line 498, alongside `var gameStarted`).

2. **Move `var hudVisible = false;` and the `showHudIfNeeded()` function** from inside `applyCanvasTextOverride()` (lines 593-606) to the global scope as well.

3. **Remove the duplicate declarations** from inside `applyCanvasTextOverride()` -- the canvas override will still call `showHudIfNeeded()` which now lives globally.

This is a ~10-line move with no logic changes. Both detection paths (canvas text + engine state polling) will then correctly show the HUD.

