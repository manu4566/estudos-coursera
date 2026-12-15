# Anotações: componentes, props e children

## Um componente por arquivo

Cada componente fica em seu próprio arquivo, com `export default`, e é importado onde for usado:

```jsx
import Nav from './components/Nav';
```

- O nome do componente começa com letra maiúscula.
- Com `export default`, o import é feito sem chaves.
- Em projetos Vite, arquivos com JSX usam a extensão `.jsx` (com `.js` o build dá erro).

## Props

Props são passadas como atributos na tag JSX e chegam ao componente como propriedades do objeto `props`:

```jsx
<Apples color="yellow" number="5" />
```

Dentro do componente: `props.color` e `props.number`.

## children

Tudo que é colocado entre as tags de abertura e fechamento de um componente chega a ele em `props.children`:

```jsx
<Bag>
  <Apples color="yellow" number="5" />
</Bag>
```

`<Example>Hello</Example>` é equivalente a `<Example children="Hello" />`.

### Quando usar `children`

Quando o componente é uma moldura e o conteúdo varia: `Card`, `Modal`, `Container`, `Layout`, `Sidebar`, Providers e `ErrorBoundary`.

### Quando não usar

- Quando a estrutura é fixa e só os dados mudam. Props normais deixam claro o que o componente espera (`<UserCard name="Ana" age={30} />`).
- Quando há várias áreas (cabeçalho, corpo, rodapé). Nesse caso, use props que recebem JSX: `<Modal header={<h2>Aviso</h2>} footer={<button>OK</button>}>`.

## Prop drilling

É passar um dado por vários componentes intermediários que não o usam, só repassam, até chegar no componente que precisa dele.

```jsx
<Layout user={user} />      // só repassa
  <Header user={user} />    // só repassa
    <Avatar user={user} />  // usa de verdade
```

Se o dado mudar ou ganhar um campo novo, todos os componentes do caminho precisam ser alterados.

### Como evitar

1. **Composição com `children`:** o componente que tem o dado monta o filho e o entrega pronto.

   ```jsx
   <Layout>
     <Header>
       <Avatar user={user} />
     </Header>
   </Layout>
   ```

2. **Context:** para dados realmente globais (tema, usuário logado, idioma).

### Regra prática

| Situação | Escolha |
|---|---|
| Dado simples, 1 ou 2 níveis | Props normais |
| Componente é moldura, conteúdo varia | `children` |
| Dado passa por muitos níveis sem ser usado | `children` (composição) ou Context |
| Dado global | Context |

Prop drilling em 1 ou 2 níveis não é problema. Só vira dor quando o dado atravessa vários componentes que não se importam com ele.

## Quiz

- Um componente pode ser definido em um arquivo e importado em outro: **verdadeiro** (vale para qualquer tipo de componente, com ou sem props).
- Props são passadas como atributos na tag JSX e viram propriedades do objeto `props`.
