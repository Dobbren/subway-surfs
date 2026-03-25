

## Limpar a Confusão Visual no Topo do Jogo

### Problema
Na parte superior do ecrã há **demasiados elementos sobrepostos**:
1. **Texto nativo do canvas** — "x1", "000035" (score/multiplicador), e labels "0 Kz" que não estão a ser suprimidos
2. **HUD customizado** — barra de progresso + badge de saldo (duplica informação com o canvas)
3. Resultado: números, saldos e labels repetidos e desalinhados

### Solução

**1. Suprimir TODOS os textos nativos do canvas durante a corrida** (`fillText` e `strokeText`)

Quando `runStarted === true`, bloquear completamente a renderização de texto no canvas. O motor do jogo desenha score, multiplicador, coins — tudo isso já está representado no HUD customizado. Em vez de tentar filtrar texto a texto com regex (o que falha), simplesmente:

```javascript
// Dentro de fillText override:
if (runStarted && !gameOverShown) {
  // Permitir apenas textos essenciais do jogo (tutorial, pause, etc.)
  // Suprimir números, labels de score/coins/meta
  if (/^[\d\s.,xX×]+$/.test(text.trim()) || 
      /score|coins|saldo|meta|kz/i.test(text.trim()) ||
      text.trim().length <= 8 && /\d/.test(text)) {
    return;
  }
}
```

**2. Abordagem mais agressiva — suprimir TODOS os textos do canvas durante a corrida**

Como o HUD HTML já mostra toda a informação relevante (progresso, saldo), podemos suprimir **todo** o `fillText`/`strokeText` do canvas quando `runStarted === true`:

```javascript
if (runStarted && !gameOverShown) {
  return; // Suprime tudo — o HUD HTML mostra a info necessária
}
```

Isto elimina por completo a confusão. O canvas apenas renderiza o jogo 3D, e toda a UI informativa vem do HUD HTML.

**3. Ajustar o HUD customizado**
- Subir o HUD de `top: 80px` para `top: 10px` — já que não há mais texto nativo por baixo
- Isto ocupa o espaço limpo no topo

### Ficheiro alterado
- `public/game.html` — ~10 linhas de mudança total

