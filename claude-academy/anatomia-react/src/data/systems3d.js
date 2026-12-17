// Systems of the 3D model (the ones in the geometry files) and how the layer
// buttons group them. Names are shown to users, so they stay in Portuguese.

export const SYSTEMS_3D = {
  skeletal: { name: 'Esqueleto', color: '#e6dcc0' },
  muscular: { name: 'Músculos', color: '#a85b50' },
  connective: { name: 'Ligamentos, fáscias e cartilagens', color: '#d9ceb4' },
  cardiac: { name: 'Coração', color: '#b96760' },
  respiratory: { name: 'Sistema respiratório', color: '#b98991' },
  digestive: { name: 'Sistema digestório', color: '#b8916b' },
  urinary: { name: 'Sistema urinário', color: '#b47961' },
  reproductive: { name: 'Sistema reprodutor', color: '#bda098' },
  endocrine: { name: 'Sistema endócrino', color: '#c5a09a' },
  lymphatic: { name: 'Linfático e imune', color: '#879f7c' },
  sensory: { name: 'Órgãos dos sentidos', color: '#b0c8ce' },
  nervous: { name: 'Sistema nervoso', color: '#d8b565' },
  arterial: { name: 'Artérias', color: '#c05245' },
  venous: { name: 'Veias', color: '#527c9f' },
  integumentary: { name: 'Pele e pelos', color: '#ba9b7d' },
};

// Layer buttons in the 3D toolbar. Each one turns several systems on or off.
export const LAYERS = [
  { id: 'skin', label: 'Pele', systems: ['integumentary'], defaultOn: false },
  { id: 'muscles', label: 'Músculos', systems: ['muscular', 'connective'], defaultOn: true },
  { id: 'skeleton', label: 'Esqueleto', systems: ['skeletal'], defaultOn: true },
  {
    id: 'organs',
    label: 'Órgãos',
    systems: ['cardiac', 'respiratory', 'digestive', 'urinary', 'reproductive', 'endocrine', 'lymphatic', 'sensory'],
    defaultOn: false,
  },
  { id: 'vessels', label: 'Vasos', systems: ['arterial', 'venous'], defaultOn: false },
  { id: 'nerves', label: 'Nervos e encéfalo', systems: ['nervous'], defaultOn: false },
];

export function layerOfSystem(system) {
  return LAYERS.find((layer) => layer.systems.includes(system));
}

// Boxes (in the model's meters, Y up) the camera frames when a region button
// is pressed. The body is about 1.73 m tall and the arms hang slightly apart.
export const BODY_REGIONS = [
  { id: 'all', label: 'Tudo' },
  { id: 'head', label: 'Cabeça', box: [[-0.15, 1.45, -0.15], [0.15, 1.73, 0.15]] },
  { id: 'trunk', label: 'Tronco', box: [[-0.22, 0.85, -0.12], [0.22, 1.47, 0.12]] },
  { id: 'arms', label: 'Braços', box: [[-0.34, 0.8, -0.1], [0.34, 1.45, 0.1]] },
  { id: 'legs', label: 'Pernas', box: [[-0.2, 0, -0.1], [0.2, 0.92, 0.1]] },
];
