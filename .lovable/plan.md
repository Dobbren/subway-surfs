

## Fix: Rota `/withdraw` Mostra 404

### Problema
A rota `/withdraw` não existe no router. A app usa `/?step=withdraw`, mas alguém pode aceder diretamente a `/withdraw` e vê o erro 404.

### Correção em `src/App.tsx`

Adicionar uma rota `/withdraw` que redireciona para `/?step=withdraw` usando `Navigate`:

```tsx
import { Navigate } from "react-router-dom";

// Na lista de Routes, adicionar antes do "*":
<Route path="/withdraw" element={<Navigate to="/?step=withdraw" replace />} />
```

Isso é uma única linha de mudança. Qualquer acesso a `/withdraw` será redirecionado automaticamente para a rota correta.

