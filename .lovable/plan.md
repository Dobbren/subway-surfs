

## Corrigir Persistência de Moedas ao Jogar Novamente

### Problema
Quando o jogador morre e clica "JOGAR DE NOVO", as moedas da sessão anterior podem não estar a ser guardadas/acumuladas corretamente, fazendo com que o saldo não reflita o progresso real.

### Causa Raiz
Há um risco de duplicação ou perda de moedas porque:
1. `showGameOverModal` guarda as moedas, mas se for chamada múltiplas vezes (detector por intervalo + canvas trigger), pode duplicar o valor
2. Quando o jogo reinicia via `closeGameOver()`, não há garantia de que o save já foi feito antes do reset do engine

### Alterações em `public/game.html`

**1. Adicionar flag anti-duplicação no save**
- Adicionar variável `sessionAlreadySaved = false` que é setada `true` após o primeiro save em `showGameOverModal`
- Resetar para `false` em `closeGameOver()` quando o jogador recomeça
- Assim, mesmo que `showGameOverModal` seja chamada 2x (canvas + intervalo), as moedas só são adicionadas uma vez

**2. Guardar moedas ANTES de mostrar o modal**
- Mover a lógica de `saveCoins(totalCoins)` para o início de `showGameOverModal`, antes de qualquer UI update
- Garantir que mesmo que o utilizador feche a página, as moedas ficam salvas

**3. Registar as moedas da sessão separadamente**
- Guardar `subway_last_session_coins` com o valor da sessão atual para debug
- No `closeGameOver()`, confirmar que o save foi feito antes de reiniciar

**4. Prevenir que o Score label no canvas mostre valor errado**
- No canvas override, usar `getSavedCoins()` que já tem o total acumulado — quando o jogo reinicia e o engine mostra `0` moedas, o override mostra `0 + savedTotal = savedTotal`

### Resultado
- Sessão 1: coleta 50 moedas → morre → salva 50 → HUD mostra 50
- Sessão 2: começa com HUD a mostrar 50, coleta mais 30 → morre → salva 80 → HUD mostra 80
- Saldo nunca se perde nem duplica

