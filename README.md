# 🎨 CSS Visuals — Interactive CSS Background Generator

Welcome to **CSS Visuals**! 🚀 A collection of 24 customizable CSS-only backgrounds with live preview, interactive controls, and one-click export. No external assets, no JavaScript animations — just pure CSS magic.

## 🚀 Demo

You can try the generator in action by [clicking here](https://good-gis.github.io/css-visuals/)

## 📋 Features

- 🎭 **24 presets** across 6 categories: gradients, geometry, waves, particles, noise, and patterns
- 🖌️ **Live constructor** with color pickers, sliders, and selectors for each background
- 📋 **One-click export** — copy CSS, copy HTML + CSS, or download as `.css` file
- 🔗 **Shareable URLs** — all control values are serialized in the URL, just copy the link
- 💾 **Collections** — save your customized backgrounds locally and revisit them anytime
- 🖥️ **Landing page preview** — see how backgrounds look in a full-page layout
- 📱 **Responsive design** — works on desktop and mobile
- ✨ **Zero dependencies on external assets** — everything is pure CSS

## 🛠️ Technologies Used

- **Angular 21**: UI framework with standalone components and signals
- **TypeScript 6**: Type-safe development
- **SCSS**: Modular styling with variables and mixins
- **HTML5 Canvas**: Custom color picker component
- **CSS Animations**: All backgrounds are animated with `@keyframes`

## 📦 Installation

To run this project locally, follow these steps:

1. Clone the repository:

   ```bash
   git clone https://github.com/good-gis/css-visuals.git
   ```

2. Navigate to the project directory:

   ```bash
   cd css-visuals
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm start
   ```

5. Open `http://localhost:4200/` in your browser.

## 📂 Project Structure

```
src/
├── app/
│   ├── components/          # Reusable UI components
│   │   ├── app-header/      # Navigation header
│   │   ├── bg-preview/      # Background live preview (landing + inline)
│   │   ├── color-picker/    # Custom HSL color picker
│   │   ├── control-slider/  # Range input control
│   │   ├── control-select/  # Dropdown select control
│   │   └── preset-card/     # Gallery preset card
│   ├── models/              # TypeScript interfaces and types
│   ├── pages/               # Route pages
│   │   ├── gallery-page/    # Home — browse all presets
│   │   ├── constructor-page/# Constructor — tweak and export
│   │   └── collection-page/ # Saved backgrounds
│   ├── presets/             # 24 background preset definitions
│   │   ├── gradients/       # 6 gradient presets
│   │   ├── geometry/        # 4 geometry presets
│   │   ├── waves/           # 4 wave presets
│   │   ├── particles/       # 4 particle presets
│   │   ├── noise/           # 3 noise presets
│   │   └── patterns/        # 3 pattern presets
│   └── services/            # Business logic
│       ├── css-builder/     # Template → CSS compiler
│       ├── export/          # Copy & download helpers
│       ├── collection/      # LocalStorage persistence
│       ├── preset-registry/ # Preset lookup
│       └── url-serializer/  # URL ↔ values serialization
└── styles/                  # Global SCSS (variables, mixins, reset)
```

## 🎛️ Preset Categories

| Category   | Count | Presets                                                              |
| ---------- | ----- | -------------------------------------------------------------------- |
| Gradients  | 6     | Mesh 1, Mesh 2, Flowing Gradient, Conic Sunset, Duo Tone, Rainbow Flow |
| Geometry   | 4     | Floating Triangles, Hex Grid, Rotating Squares, Morphing Circles      |
| Waves      | 4     | Sine Waves, Layered Waves, Gooey Blobs, Ocean Deep                    |
| Particles  | 4     | Stars Night, Snowfall, Confetti Party, Bubbles Rise                   |
| Noise      | 3     | Grain Texture, Aurora Borealis, Fog Mist                              |
| Patterns   | 3     | Polka Dots, Diagonal Stripes, Cross Hatch                             |

## 📈 Usage

1. **Browse** the gallery and click any preset to open it
2. **Tweak** colors, angles, speeds, and other parameters in real time
3. **Export** your customized background as CSS or HTML + CSS
4. **Save** favorites to your collection for later
5. **Share** the URL — anyone can open it and see the exact same background

Feel free to use the exported CSS in your own projects — no attribution required. 🎉

## 📬 Contact

If you have any questions, feel free to reach out:

- GitHub: [good-gis](https://github.com/good-gis)

---

Thanks for checking out CSS Visuals! Hope it saves you time on your next project. 😊