# Anotações: seletores CSS

Um seletor diz **quais elementos** recebem o estilo. O estilo vai para o
**último** item do seletor (em `.label + .low`, quem muda é o `.low`).

## Tipos básicos

| Seletor | O que pega |
|---|---|
| `*` | Todos os elementos da página |
| `b` | Todas as tags `<b>` (pelo nome da tag) |
| `.label` | Elementos com `class="label"`, qualquer que seja a tag |
| `#menu` | O elemento com `id="menu"` |
| `.menu, .ll` | A vírgula aplica a regra a **cada um** dos seletores |

Regra: sem prefixo é o nome da tag, `.` é classe e `#` é id.

> `.label` **não** pega a tag `<label>`. Pega o que tem `class="label"`.

## Relação entre elementos

Considere este HTML:

```html
<div>
  <h3>Título</h3>
  <p class="label">Texto A</p>
  <p class="low">Texto B</p>
  <p>Texto C</p>
  <section>
    <h3>Outro</h3>
  </section>
</div>
```

| Seletor | Nome | O que pega no exemplo |
|---|---|---|
| `div > h3` | Filho direto | "Título" (o "Outro" é neto, está dentro da `section`) |
| `div h3` | Descendente (espaço) | "Título" e "Outro" (qualquer nível) |
| `.label + .low` | Irmão imediato | Só o "Texto B" (vem colado no `.label`) |
| `.label ~ p` | Irmãos seguintes | "Texto B" e "Texto C" (todos que vêm depois) |

## Resumo

- `>` filho direto, não pega os netos.
- `+` só o irmão que vem **logo depois**.
- `~` **todos** os irmãos que vêm depois.
- espaço: descendente em qualquer nível.

## Como ver na prática

Abra o `index.html` no navegador. Cada regra do `style.css` tem um
efeito visual diferente (cor, fundo, borda), então dá para ver
exatamente quais elementos cada seletor pegou. Experimente trocar `+` por `~`
e ver o que muda.
