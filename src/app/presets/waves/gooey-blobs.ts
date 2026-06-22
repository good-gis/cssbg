import { BgPreset } from '../../models/preset.model';

export const gooeyBlobs: BgPreset = {
  id: 'gooey-blobs',
  name: 'Gooey Blobs',
  category: 'waves',
  tags: ['gooey', 'blobs', 'metaball', 'organic', 'animated'],
  description: 'Gooey metaball effect using blur and contrast filters on animated circles',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  filter: blur({{blur}}px) contrast({{contrast}});\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: {{size1}}px;\n  height: {{size1}}px;\n  background: {{primary}};\n  border-radius: 50%;\n  top: 30%;\n  left: 20%;\n  animation: blob-1 {{speed}}s ease-in-out infinite alternate;\n}\n.bg-layer::after {\n  content: '';\n  position: absolute;\n  width: {{size2}}px;\n  height: {{size2}}px;\n  background: {{secondary}};\n  border-radius: 50%;\n  top: 50%;\n  left: 60%;\n  animation: blob-2 {{speed}}s ease-in-out infinite alternate-reverse;\n}\n@keyframes blob-1 {\n  0% { transform: translate(0, 0) scale(1); }\n  100% { transform: translate(80px, 60px) scale(1.2); }\n}\n@keyframes blob-2 {\n  0% { transform: translate(0, 0) scale(1); }\n  100% { transform: translate(-60px, -40px) scale(1.3); }\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Blob 1' },
    { type: 'color', key: 'secondary', label: 'Blob 2' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'size1', label: 'Blob 1 Size', min: 80, max: 400, step: 10 },
    { type: 'range', key: 'size2', label: 'Blob 2 Size', min: 80, max: 400, step: 10 },
    { type: 'range', key: 'blur', label: 'Blur', min: 8, max: 40, step: 2 },
    { type: 'range', key: 'contrast', label: 'Contrast', min: 10, max: 30, step: 1 },
    { type: 'range', key: 'speed', label: 'Speed', min: 3, max: 20, step: 1 },
  ],
  defaults: { primary: '#6c5ce7', secondary: '#fd79a8', bg: '#000000', size1: 200, size2: 160, blur: 20, contrast: 18, speed: 8 },
};
