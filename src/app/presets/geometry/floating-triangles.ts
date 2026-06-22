import { BgPreset } from '../../models/preset.model';

export const floatingTriangles: BgPreset = {
  id: 'floating-triangles',
  name: 'Floating Triangles',
  category: 'geometry',
  tags: ['triangles', 'floating', 'geometric', 'modern'],
  description: 'Geometric triangles floating and rotating gently',
  cssTemplate: `.bg-layer {\n  position: absolute;\n  inset: 0;\n  background: {{bg}};\n  overflow: hidden;\n}\n.bg-layer::before {\n  content: '';\n  position: absolute;\n  width: 0;\n  height: 0;\n  border-left: {{size1}}px solid transparent;\n  border-right: {{size1}}px solid transparent;\n  border-bottom: {{size2}}px solid {{primary}};\n  top: 20%;\n  left: 15%;\n  animation: float-tri-1 {{speed}}s ease-in-out infinite;\n  opacity: {{opacity}};\n}\n.bg-layer::after {\n  content: '';\n  position: absolute;\n  width: 0;\n  height: 0;\n  border-left: {{size3}}px solid transparent;\n  border-right: {{size3}}px solid transparent;\n  border-bottom: {{size4}}px solid {{secondary}};\n  top: 50%;\n  right: 20%;\n  animation: float-tri-2 {{speed}}s ease-in-out infinite reverse;\n  opacity: {{opacity}};\n}\n@keyframes float-tri-1 {\n  0%, 100% { transform: translate(0, 0) rotate(0deg); }\n  50% { transform: translate(40px, -30px) rotate(15deg); }\n}\n@keyframes float-tri-2 {\n  0%, 100% { transform: translate(0, 0) rotate(0deg); }\n  50% { transform: translate(-30px, 40px) rotate(-15deg); }\n}`,
  controls: [
    { type: 'color', key: 'primary', label: 'Triangle 1' },
    { type: 'color', key: 'secondary', label: 'Triangle 2' },
    { type: 'color', key: 'bg', label: 'Background' },
    { type: 'range', key: 'size1', label: 'Size 1 Width', min: 20, max: 200, step: 5 },
    { type: 'range', key: 'size2', label: 'Size 1 Height', min: 30, max: 300, step: 5 },
    { type: 'range', key: 'size3', label: 'Size 2 Width', min: 20, max: 200, step: 5 },
    { type: 'range', key: 'size4', label: 'Size 2 Height', min: 30, max: 300, step: 5 },
    { type: 'range', key: 'speed', label: 'Speed', min: 2, max: 20, step: 1 },
    { type: 'range', key: 'opacity', label: 'Opacity', min: 0.1, max: 1, step: 0.05 },
  ],
  defaults: { primary: '#6c5ce7', secondary: '#00cec9', bg: '#0d0d0d', size1: 80, size2: 120, size3: 60, size4: 90, speed: 8, opacity: 0.6 },
};
