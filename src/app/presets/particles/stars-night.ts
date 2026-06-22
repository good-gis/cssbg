import { BgPreset } from '../../models/preset.model';

export const starsNight: BgPreset = {
  id: 'stars-night',
  name: 'Starry Night',
  category: 'particles',
  tags: ['stars', 'night', 'twinkle', 'sky', 'animated'],
  description: 'Night sky with twinkling stars using multiple box-shadows',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: {{starSize}}px;\n  height: {{starSize}}px;\n  border-radius: 50%;\n  background: {{starColor}};\n  box-shadow:\n    {{shadow1}},\n    {{shadow2}},\n    {{shadow3}},\n    {{shadow4}},\n    {{shadow5}};\n  animation: twinkle {{twinkleSpeed}}s ease-in-out infinite alternate;\n}\n.bg-layer::after {\n  content: '';\n  position: absolute;\n  width: {{starSizeSmall}}px;\n  height: {{starSizeSmall}}px;\n  border-radius: 50%;\n  background: {{starColor}};\n  box-shadow:\n    {{shadow6}},\n    {{shadow7}},\n    {{shadow8}},\n    {{shadow9}},\n    {{shadow10}};\n  bottom: 0;\n  animation: twinkle {{twinkleSpeed2}}s ease-in-out infinite alternate-reverse;\n}\n@keyframes twinkle {\n  0% { opacity: 0.2; transform: scale(0.8); }\n  100% { opacity: 1; transform: scale(1.2); }\n}`,
  controls: [
    { type: 'color', key: 'bg', label: 'Sky Color' },
    { type: 'color', key: 'starColor', label: 'Star Color' },
    { type: 'range', key: 'starSize', label: 'Big Star Size', min: 2, max: 8, step: 1 },
    { type: 'range', key: 'starSizeSmall', label: 'Small Star Size', min: 1, max: 4, step: 1 },
    { type: 'range', key: 'twinkleSpeed', label: 'Twinkle Speed', min: 2, max: 10, step: 1 },
    { type: 'range', key: 'twinkleSpeed2', label: 'Twinkle Speed 2', min: 2, max: 10, step: 1 },
    { type: 'range', key: 'starCount', label: 'Star Density', min: 2, max: 8, step: 1 },
  ],
  defaults: { bg: '#0a0a2e', starColor: '#ffffff', starSize: 3, starSizeSmall: 2, twinkleSpeed: 4, twinkleSpeed2: 6, starCount: 5 },
};
