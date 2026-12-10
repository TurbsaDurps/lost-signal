export const menu = {
  parallaxStrength: 3,
  fadeMs: 620, damping: 3.1, floatHeight: 5, floatPeriod: 4,
  planetParallax: 5, shipParallax: 11, seed: 'lost-signal-01',
  starLayers: [
    { count: 100, drift: 1.5, alpha: 0.32 },
    { count: 55, drift: 3, alpha: 0.50 },
    { count: 22, drift: 6, alpha: 0.67 },
  ],
  landscape: { planetX: 0.99, planetY: 0.48, planetSize: 0.95, shipX: 0.77, shipY: 0.53, shipWidth: 0.21 },
  portrait: { planetX: 1.02, planetY: 0.20, planetSize: 0.52, shipX: 0.72, shipY: 0.22, shipWidth: 0.30 },
};
