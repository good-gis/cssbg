import { BgPreset } from '../models/preset.model';

// Gradients (6)
import { mesh1 } from './gradients/mesh-1';
import { mesh2 } from './gradients/mesh-2';
import { animatedGradient } from './gradients/animated-gradient';
import { conicSunset } from './gradients/conic-sunset';
import { duoTone } from './gradients/duo-tone';
import { rainbowFlow } from './gradients/rainbow-flow';

// Geometry (4)
import { floatingTriangles } from './geometry/floating-triangles';
import { hexGrid } from './geometry/hex-grid';
import { rotatingSquares } from './geometry/rotating-squares';
import { morphingCircles } from './geometry/morphing-circles';

// Waves (4)
import { sineWaves } from './waves/sine-waves';
import { layeredWaves } from './waves/layered-waves';
import { gooeyBlobs } from './waves/gooey-blobs';
import { oceanDeep } from './waves/ocean-deep';

// Particles (4)
import { starsNight } from './particles/stars-night';
import { snowfall } from './particles/snowfall';
import { confettiParty } from './particles/confetti-party';
import { bubblesRise } from './particles/bubbles-rise';

// Noise (3)
import { grainTexture } from './noise/grain-texture';
import { auroraBorealis } from './noise/aurora-borealis';
import { fogMist } from './noise/fog-mist';

// Patterns (3)
import { polkaDots } from './patterns/polka-dots';
import { diagonalStripes } from './patterns/diagonal-stripes';
import { crossHatch } from './patterns/cross-hatch';

export const ALL_PRESETS: BgPreset[] = [
  // Gradients
  mesh1,
  mesh2,
  animatedGradient,
  conicSunset,
  duoTone,
  rainbowFlow,

  // Geometry
  floatingTriangles,
  hexGrid,
  rotatingSquares,
  morphingCircles,

  // Waves
  sineWaves,
  layeredWaves,
  gooeyBlobs,
  oceanDeep,

  // Particles
  starsNight,
  snowfall,
  confettiParty,
  bubblesRise,

  // Noise
  grainTexture,
  auroraBorealis,
  fogMist,

  // Patterns
  polkaDots,
  diagonalStripes,
  crossHatch,
];
