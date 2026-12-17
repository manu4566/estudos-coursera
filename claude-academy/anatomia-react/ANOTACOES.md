# Anotações

Registro do que pedi, do que mudou e do que aprendi.

## Iteração 1: migrar para React + Vite e completar o corpo em 3D

**O que pedi**
- Mover o atlas para React com Vite, dividindo o código em componentes e *features* (em vez de scripts soltos).
- Dados do 3D e do 2D compartilhados onde as estruturas se repetem.
- Corpo inteiro no 3D, com carregamento por sistema para não pesar.
- Botão "Como usar" em vez de instruções sempre abertas, 2D|3D que não muda de lugar e melhor navegação.

**O que foi feito**
- Projeto novo em Vite 8 + React 19, mantendo a versão estática em `anatomia-interativa`.
- Painel, índice, abas, tooltip e cabeçalho viraram componentes. O painel é o mesmo para 2D e 3D, graças a um formato comum (*entry*).
- A cena Three.js ficou fora do React (`lib/scene3d.js`) e é controlada por um componente fino.
- Corpo inteiro: 2.234 peças viraram 1.444 estruturas com lado esquerdo e direito, malhas simplificadas (2,29 → 1,33 milhão de triângulos) e um arquivo por sistema.
- Ligação 2D ↔ 3D por uma tabela (`links.js`), com os botões "Ver em 3D" e "Ver no 2D", e reaproveitamento do texto do 2D.
- Textos novos: 101 estruturas do membro inferior (já existiam) e 49 do tronco, ombro, braço, antebraço, pescoço e crânio.
- 14 testes de dados (Vitest) e 43 verificações no navegador (Puppeteer).

**Bugs que apareceram e como foram achados**
- O esmaecimento do 3D não funcionava: no three.js, trocar um material de opaco para transparente exige `needsUpdate = true`, senão a opacidade é ignorada. Só apareceu olhando uma captura de tela, e os testes automáticos passavam.
- O botão "Ver em 3D" ficava dentro da aba Resumo e sumia nas outras abas. Achado porque o teste de navegador não conseguia clicá-lo.
- O simplificador de malha quase não reduzia nada, porque os vértices duplicados nas costuras eram tratados como bordas.
- A base BodyParts3D classifica algumas peças no sistema errado (ventrículos do cérebro como "cardíacos").

**Conceitos que apareceram (para estudar)**
- Componente x *feature*, e por que o painel pode ser um só para 2D e 3D (um formato comum de dados).
- Estado no `App` e estado local nos componentes (o que precisa ser compartilhado sobe).
- `useEffect` para sincronizar o React com algo de fora (a cena 3D), com limpeza ao sair.
- `ref` e `useImperativeHandle` para dar comandos (a câmera) sem passar tudo por props.
- Por que uma classe fora do React é melhor para a cena 3D.
- `React.lazy` e `Suspense` para carregar o three.js só quando necessário.
- Modo estrito do React: efeitos rodam duas vezes em desenvolvimento, e por isso precisam de limpeza.
- Malha 3D (vértices, normais, índices), simplificação e raycasting.
- Testar de ponta a ponta com um navegador automatizado, e por que olhar as capturas importa.

**O que aprendi**
-

## Ideias para as próximas iterações

- Escrever os textos que faltam (1.131 estruturas ainda estão só em inglês), começando por vasos e nervos principais e músculos da cabeça e do dorso.
- Quiz de fixação ("clique no sartório").
- Tradução automática assistida dos nomes em inglês, revisada por mim.
- Medir o desempenho em uma placa de vídeo real e, se precisar, juntar as peças de cada sistema em uma malha só.
- Poses: exige um esqueleto articulado (rigging).
- Corrigir mais classificações erradas da base de dados.
