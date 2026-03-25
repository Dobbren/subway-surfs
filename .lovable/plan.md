

## Proteção Server-Side do Link de Checkout

### Objetivo
Mover o link de checkout (`https://pay.clickpayon.com/...`) para uma Edge Function no Supabase, eliminando-o completamente do código cliente. O botão "LIBERAR MEU SAQUE AGORA" vai chamar a Edge Function, que devolve o link real apenas no momento do clique.

### Pré-requisitos
1. **Ativar Lovable Cloud** — necessário para criar Edge Functions e ter um backend Supabase
2. **Guardar o link de checkout como secret** — usando o nome `CHECKOUT_URL`, para que nunca esteja no código

### Passos

**1. Criar Edge Function `get-checkout-url`**
- Ficheiro: `supabase/functions/get-checkout-url/index.ts`
- Valida a origem do pedido (header `Origin` ou `Referer` deve ser do domínio permitido)
- Lê `CHECKOUT_URL` das variáveis de ambiente
- Devolve `{ url: "..." }` em JSON
- Inclui CORS headers obrigatórios

**2. Atualizar `WithdrawPage.tsx`**
- Remover o array de char codes (linha 337)
- No `onClick` do botão, fazer `fetch` à Edge Function via `supabase.functions.invoke('get-checkout-url')`
- Abrir o URL retornado com `window.open(data.url, '_blank')`

**3. Adicionar cliente Supabase**
- Criar `src/integrations/supabase/client.ts` com as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` (fornecidas automaticamente pelo Lovable Cloud)

### Resultado
- O link de checkout nunca aparece no código-fonte, bundle JS, ou network requests até o utilizador clicar
- A Edge Function pode validar domínio de origem, adicionar rate limiting futuro, ou trocar o link sem redeployar o frontend

