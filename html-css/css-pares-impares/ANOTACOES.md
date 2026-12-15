# Anotações: pares e ímpares com `:nth-child`

## O que o exercício ensina

Aplicar estilos em elementos conforme a **posição** deles dentro do pai,
sem precisar criar uma classe para cada um.

## `:nth-child()`

| Seletor | O que pega |
|---|---|
| `p:nth-child(odd)` | Posições ímpares: 1, 3, 5, 7... |
| `p:nth-child(even)` | Posições pares: 2, 4, 6... |
| `p:nth-child(3)` | Só a 3ª posição |
| `p:nth-child(3n)` | A cada 3: 3ª, 6ª, 9ª... (`n` vai de 0 em diante) |
| `p:first-child` | O primeiro filho |
| `p:last-child` | O último filho |

A contagem começa em **1**, e não em 0.

## Hover no pai, efeito no filho

```css
.letters:hover p:nth-child(odd) { ... }
```

Lê-se: "quando o mouse estiver sobre `.letters`, aplique o estilo nos `p`
ímpares que estão dentro dela". O `:hover` está no **pai**, então passar o mouse
em qualquer lugar da área anima todos os filhos de uma vez.

## `transform` e `transition`

- `transform` muda a forma ou a posição: `rotateX`, `rotateY`, `translateY`, `scale`...
- `transition` faz a mudança acontecer aos poucos, em vez de pular de uma vez.

Dica: coloque a `transition` no elemento **normal** (sem o `:hover`).
Se ela ficar só dentro do `:hover`, a animação acontece quando o mouse entra,
mas na saída o elemento volta de uma vez, sem animar.

## Cuidados

- `:nth-child` conta **todos** os filhos do pai, de qualquer tag. Se o pai tem
  um `<h2>` e depois quatro `<p>`, o primeiro `<p>` é o 2º filho.
  Para contar só um tipo de tag, use `:nth-of-type`.
- A especificidade soma: `.letters:hover p:nth-child(odd)` tem 1 classe + 2 pseudoclasses
  + 1 elemento = 31.

## Como ver na prática

Abra o `index.html` com o Live Server e passe o mouse sobre as letras.
Experimente trocar `odd` por `even`, ou `3n` por `2n`.
