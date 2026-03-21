

## Transição Fluida do Jogo para a Página de Saque

### Problema
Quando o utilizador clica em "SACAR", a navegação é abrupta — `window.top.location.href = '/withdraw'` causa um carregamento completo de página, resultando numa transição brusca (tela branca/preta instantânea).

### Solução
Adicionar uma animação de fade-out no `game.html` antes de redirecionar, criando uma transição suave e natural. Simultaneamente, adicionar uma animação de fade-in na `WithdrawPage` ao carregar.

### Alterações

**1. `public/game.html` — Overlay de transição + animação de saída**
- Adicionar um `<div id="transition-overlay">` fixo, inicialmente invisível (opacity 0, pointer-events none), com fundo preto e z-index alto
- Adicionar CSS de transição: `transition: opacity 0.6s ease-in-out`
- Modificar `goToWithdraw()` para:
  1. Ativar o overlay (opacity → 1)
  2. Aguardar 600ms (duração da animação)
  3. Só então redirecionar para `/withdraw`
- Aplicar a mesma lógica ao `goToMenu()` para consistência

**2. `src/pages/WithdrawPage.tsx` — Animação de entrada**
- Envolver o conteúdo principal num wrapper com classe de animação fade-in
- O container principal começa com `opacity-0` e transiciona para `opacity-100` via `animate-fade-in` ou transição CSS de ~500ms
- Resultado: overlay escuro no jogo → fade-in do modal de saque = transição cinematográfica

### Resultado Esperado
Jogo → fade escuro suave (0.6s) → página de saque aparece gradualmente (0.5s). Sem cortes abruptos.

