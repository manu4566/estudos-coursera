# Lucky Shrub: projeto final do curso

Site criado para a Lucky Shrub, empresa fictícia de design de jardins. No briefing original ela fica em Tucson, Arizona;
aqui adaptei para o Brasil (Curitiba, PR), com preços em reais.
Telefone, e-mail, endereço e preços das páginas são fictícios.

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Banner promocional e três seções de serviços |
| `historia.html` | Nossa História |
| `produtos.html` | Plantas do viveiro |
| `contato.html` | Telefone, e-mail, endereço e horário |

Todas compartilham o mesmo `style.css`, cabeçalho, menu e rodapé.

## Estrutura

Segue o wireframe do projeto ([imagens/wireframe.png](imagens/wireframe.png)):
logo, menu com 4 links, conteúdo e rodapé.

| Parte | Elemento semântico | Layout |
|---|---|---|
| Logo | `<header>` | Centralizado |
| Menu | `<nav>` | Flexbox |
| Banner e seções de conteúdo | `<main>` com `<section>` | Grid (3 colunas) |
| Rodapé | `<footer>` | Flexbox (2 colunas) |

## Decisões

- Unidades em `rem`, para facilitar a manutenção.
- Paleta natural: verdes escuros no cabeçalho e rodapé, creme no fundo e terracota (o vermelho do logo) nos destaques.
- Logo branco sobre fundo verde escuro.
- Estados interativos com `:hover`, `:focus` e `transition` no menu, no botão e nos cartões.
- `aria-current="page"` marca a página atual no menu.
- `prefers-reduced-motion` desliga as transições para quem prefere menos movimento.
- Layout responsivo: no celular, as colunas empilham.

## Fundamentação do projeto

A Lucky Shrub é uma empresa fictícia de design de jardins, manutenção, paisagismo e viveiro de plantas, fundada por Jason e Maria. O público-alvo são pessoas que querem transformar casas e áreas externas em espaços agradáveis e valorizam o cuidado profissional com plantas.

Usei Flexbox e Grid. O Flexbox organiza o menu e o rodapé, que são linhas de itens em um só eixo. O Grid organiza as três colunas de conteúdo, porque controla linhas e colunas e empilha com facilidade em telas pequenas.

As cores reforçam a identidade: verdes escuros e creme remetem à natureza, e a terracota vem do vermelho do logotipo. O logo branco sobre o verde escuro tem bom contraste, e as fotos de plantas mostram o que a empresa faz.

A pseudoclasse `:hover`, junto com `:focus`, marca o link do menu com um sublinhado, e a transição de 0,3 segundo faz a mudança acontecer aos poucos. Os cartões também sobem levemente. Isso mostra o que é clicável e deixa a navegação agradável sem distrair.

Para acessibilidade, usei tags semânticas, texto alternativo descritivo nas imagens, `aria-current` para marcar a página atual e `prefers-reduced-motion`, que desliga as animações para quem prefere menos movimento.
