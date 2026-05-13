# Known Bugs - Challenge Branch

Esta branch contem bugs propositalmente inseridos para o desafio.

## Bugs conhecidos

1. Carrinho duplica itens quando o usuario adiciona novamente o mesmo produto.
2. Cupom e validado de forma case-sensitive (ex.: `pm10` falha, `PM10` funciona).
3. Feedback de sucesso do cupom nao substitui mensagem antiga de erro.
4. Frete pode ficar desatualizado ao alterar CEP.
5. Total final soma o desconto em vez de subtrair.

## Missao do time

- Criar branch propria a partir de `ecommerce-challenge-bugs`.
- Corrigir os bugs com PR para `ecommerce-challenge-bugs`.
- Opcional: comparar implementacao final com `ecommerce-resolvido`.
