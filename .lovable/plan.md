

## Fix: Barra de Progresso Não Aparece no Jogo

### Causa Raiz

A detecção do estado do jogo está errada. O código atual verifica strings como `'run'`, `'running'`, `'playing'`, mas o motor do jogo usa **números**:
- `0` = IDLE
- `1` = RUNNING  
- `2` = PAUSED
- `3` = GAMEOVER

Por isso `showHudIfNeeded()` nunca é chamado pelo monitor de estado.

### Correção em `public/game.html`

**1. Corrigir a detecção de estado na função `initCoinMonitor`** (~linha 913-916):

Substituir:
```javascript
var state = app.game.state || app.game._state || '';
var isRunning = (state === 'run' || state === 'running' || state === 'playing' || app.game.isRunning === true);
```

Por:
```javascript
var state = app.game.state;
var isRunning = (state === 1 || app.game.isRunning === true);
```

**2. Adicionar fallback extra**: Se `app.game.stats` existir e tiver `time > 0`, também considerar como "running" — garantia dupla:

```javascript
var isRunning = (state === 1) || (app.game.isRunning === true) || (app.game.stats && app.game.stats.time > 0);
```

Isso vai fazer a barra de progresso aparecer imediatamente quando a corrida começar.

