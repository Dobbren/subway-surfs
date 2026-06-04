

## Simplificar e Organizar o HUD do Jogo

### Problema
O HUD atual mostra informação redundante e confusa no topo:
- **"0 Kz"** (label esquerdo fixo)
- **"0 / 110.000 Kz"** (label central dinâmico)
- **"110.000 Kz"** (label direito fixo)
- **Badge SALDO "0 Kz"** (badge à direita)

São 4 elementos com valores sobrepostos num ecrã de 390px — confusão visual total.

### Solução: Layout Limpo e Compacto

Novo layout simplificado:
```text
[========= barra de progresso =========]  [💰 SALDO]
         0 Kz ——————————— 110.000 Kz       0 Kz
```

### Mudanças em `public/game.html`

**1. Eliminar o label central redundante** ("0 / 110.000 Kz")
- A barra de progresso JÁ mostra visualmente o progresso — não precisa de um label numérico duplicado
- O saldo real já está no badge à direita

**2. Manter apenas 2 marcadores na barra:**
- Esquerda: **"0 Kz"** (início, fixo, pequeno)
- Direita: **"110.000 Kz"** (meta, fixo, pequeno)
- Estes ficam por BAIXO da barra, em tamanho reduzido (9px), como legendas discretas

**3. Badge SALDO mostra o valor atual**
- É o único elemento que exibe o saldo dinâmico do jogador
- Manter o design premium atual (gradiente escuro + borda dourada)

**4. Atualizar `updateHUD()`**
- Remover a atualização do `hud-progress-label` (elemento eliminado)
- O `hud-balance` continua a ser o único campo dinâmico atualizado

### Resultado
De 4 números confusos → 3 informações claras e bem separadas:
- Barra visual = progresso
- Labels discretos = escala (0 → 110.000)
- Badge = saldo atual

