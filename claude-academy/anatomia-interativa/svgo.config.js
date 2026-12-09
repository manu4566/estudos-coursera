// Configuração do SVGO para otimizar os SVGs do Anatomogram.
//
// Regra principal: cleanupIds precisa ficar DESLIGADO. Os IDs UBERON
// (ex.: UBERON_0000948 = coração) são o que usamos para encontrar cada
// estrutura no JavaScript. Se o SVGO renomeasse ou apagasse os IDs,
// o explorador deixaria de funcionar.
module.exports = {
  multipass: true,
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          cleanupIds: false,
        },
      },
    },
    // O nome de cada estrutura vem do nosso data.js (em português),
    // então os <title> em inglês só gerariam dicas nativas duplicadas.
    'removeTitle',
    // O tamanho passa a ser controlado pelo CSS; o viewBox continua.
    'removeDimensions',
  ],
};
