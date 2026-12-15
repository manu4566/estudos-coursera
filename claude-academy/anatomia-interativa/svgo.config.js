// SVGO configuration to optimize the Anatomogram SVGs.
//
// Main rule: cleanupIds must stay OFF. The UBERON IDs
// (e.g. UBERON_0000948 = heart) are what we use to find each structure
// in JavaScript. If SVGO renamed or removed the IDs, the explorer
// would stop working.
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
    // The name of each structure comes from our data.js (in Portuguese),
    // so the English <title> elements would only create duplicate native tooltips.
    'removeTitle',
    // Size is now controlled by CSS; the viewBox stays.
    'removeDimensions',
  ],
};
