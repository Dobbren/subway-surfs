

## Melhorar Visualmente a Barra de Progresso e Mover Saldo para a Direita

### Layout Atual
```text
[💰 Saldo: 0 Kz]  [===== barra de progresso =====]
```

### Layout Novo
```text
[===== barra de progresso melhorada =====]  [💰 SALDO 0 Kz]
```

### Mudanças em `public/game.html`

**1. Reorganizar o HTML do HUD (linhas 445-463)**
- Mover o badge de saldo para **depois** da barra de progresso (à direita)
- Manter o estilo premium do badge (gradiente escuro + borda dourada) conforme a imagem de referência

**2. Melhorar visualmente a barra de progresso (CSS, linhas 79-115)**
- Aumentar altura da track de 10px para 14px
- Gradiente mais vibrante na fill: verde → amarelo → laranja (representando progresso)
- Borda mais definida na track com glow sutil
- Adicionar animação de brilho (shimmer) na barra preenchida
- Labels (0 Kz / valor atual / 110.000 Kz) com fonte ligeiramente maior e mais legível
- Background da track mais escuro e com mais contraste

**3. Badge de saldo à direita**
- Design conforme a imagem de referência: ícone de saco de dinheiro, label "SALDO", valor em verde
- Fundo gradiente escuro com borda dourada/laranja arredondada
- Compacto e alinhado verticalmente com a barra

