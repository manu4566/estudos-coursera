# Anotações: como o código roda no navegador

No back-end, o fluxo costuma ser: chega uma request, a função roda, responde e acaba.
No front-end o fluxo é **orientado a eventos**: o navegador fica rodando e chama
as funções quando algo acontece.

## 1. Carga inicial (roda uma vez, de cima para baixo)

- Cria as variáveis e constantes.
- **Define** as funções. Definir não executa, só guarda na memória.
- Registra os listeners `keydown` e `keyup` ("quando apertar uma tecla, chame esta função").
- Executa `novoChocolate()` e `loop()`.

## 2. Depois disso, quem chama as funções é o navegador

- **Pelo loop:** `loop()` chama `atualizar()` e `desenhar()` e depois agenda a si mesma
  com `requestAnimationFrame(loop)`. A cada ~16 ms o navegador chama `loop` de novo.
- **Pelo teclado:** ao apertar ou soltar uma seta, o navegador chama a função do
  `keydown` ou do `keyup`, que muda o objeto `teclas`.

## Quem chama quem, na prática

```
carregou o script
 ├─ novoChocolate()                (1 vez)
 └─ loop()                         (1ª vez, chamada por mim)
       └─ agenda a si mesma ──► navegador chama loop() a cada quadro
                                    ├─ atualizar() ──► encostou()? ──► novoChocolate()
                                    └─ desenhar()

(em paralelo, quando mexo no teclado)
 navegador ──► função do keydown / keyup ──► muda o objeto `teclas`
```

`novoChocolate()` não roda só no início: roda de novo sempre que `encostou()` dá `true`.

## Pontos importantes

- O estado (`x`, `y`, `pontos`) fica vivo na memória enquanto a aba estiver aberta.
- `requestAnimationFrame(loop)` faz o papel de um `while`, mas sem travar a página.
  O JavaScript do navegador roda em uma thread só, e um `while(true)` congelaria tudo.
- `x` e `y` são a **posição**. `velocidade` é **quanto a posição muda por quadro**.
- A origem `(0, 0)` do canvas fica no canto superior esquerdo. O `y` cresce para baixo.
