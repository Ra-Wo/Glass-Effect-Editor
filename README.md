# 🎨 Glass Effect Editor

An interactive web-based glassmorphism style editor built with Next.js, React, and Tailwind CSS. Design your perfect glass effect in real-time with live preview and export your configurations as CSS or JSON.

## ✨ Features

- **Real-Time Preview** - See your changes instantly on multiple UI components
- **Dual Mode Support** - Customize separate glass effects for light and dark modes
- **Interactive Controls** - Adjust blur, opacity, colors, borders, and radius with smooth sliders
- **Color Picker** - Integrated hex color picker for precise color selection
- **Quick Presets** - 12 pre-configured glass effect styles for quick inspiration
- **Code Export** - Export configurations as CSS or JSON with a single click
- **Live Component Showcase** - See your glass effect applied to cards, buttons, modals, and navigation
- **Responsive Design** - Works seamlessly on desktop and mobile devices
- **Dark Mode Support** - Full theme support with next-themes

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Ra-Wo/Glass-Effect-Editor.git
cd Glass-Effect-Editor
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Available Scripts

- `npm run dev` - Start the development server with Turbopack
- `npm run build` - Build the production bundle with Turbopack
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check code quality

## 🎮 How to Use

### Basic Workflow

1. **Choose a Mode** - Select between Light Mode and Dark Mode
2. **Adjust Controls** - Use sliders to customize:
   - **Backdrop Blur** (0-40px) - Controls the blur intensity
   - **Background Opacity** (0-100%) - Controls background transparency
   - **Background Color** - Pick a color with the hex color picker
   - **Border Opacity** (0-100%) - Controls border transparency
   - **Border Width** (0-8px) - Controls border thickness
   - **Border Radius** (0-48px) - Controls corner roundness

3. **Preview** - Watch the live preview update with your changes on:
   - Visa card mockup
   - Card component
   - Button component
   - Modal component
   - Navigation bar

4. **Use Presets** - Click any quick preset to instantly apply pre-configured styles:
   - ✨ Subtle
   - 🌫️ Ultra Light
   - 🪟 Classic
   - ❄️ Heavy Frost
   - 💜 Purple Vibe
   - 💎 Blue Glass
   - 🌸 Pink Neon
   - 🌊 Cyan Glow
   - 🌿 Emerald
   - 🔥 Amber Warm
   - 🌐 Ultra Blur
   - 🚫 No Blur

5. **Export Code** - Copy the generated CSS or JSON configuration for use in your projects

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) - React framework with server-side rendering
- **UI Library**: [React 19](https://react.dev/) - JavaScript library for building UIs
- **Styling**: 
  - [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework
  - [PostCSS 4](https://postcss.org/) - CSS transformer
- **Components**: [shadcn/ui](https://ui.shadcn.com/) - High-quality React components
- **Color Picker**: [react-colorful](https://github.com/omgovich/react-colorful) - Colorful color picker
- **Theme Support**: [next-themes](https://github.com/pacocoursey/next-themes) - Light/dark mode support
- **Animation**: [Framer Motion](https://www.framer.com/motion/) - Animation library
- **Icons**: [Lucide React](https://lucide.dev/) - Icon library
- **Code Highlighting**: [highlight.js](https://highlightjs.org/) - Syntax highlighting
- **Utilities**:
  - [clsx](https://github.com/lukeed/clsx) - Utility for constructing className
  - [tailwind-merge](https://github.com/dcastil/tailwind-merge) - Merge Tailwind CSS classes

## 📂 Project Structure

```
├── public/              # Static assets
├── src/
│   ├── app/
│   │   ├── globals.css         # Global styles
│   │   ├── layout.tsx          # Root layout
│   │   └── page.tsx            # Home page
│   ├── components/
│   │   ├── GlassEditor.tsx     # Main editor component
│   │   ├── ThemeToggle.tsx     # Theme toggle button
│   │   ├── theme-provider.tsx  # Theme provider
│   │   └── ui/                 # UI components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── code-block.tsx
│   │       ├── input.tsx
│   │       ├── label.tsx
│   │       ├── select.tsx
│   │       ├── slider.tsx
│   │       └── tabs.tsx
│   └── lib/
│       └── utils.ts            # Utility functions
├── components.json             # shadcn/ui configuration
├── next.config.ts             # Next.js configuration
├── tailwind.config.cjs        # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies
```

## 🎨 Glass Configuration Object

The editor generates configurations in the following format:

```json
{
  "light": {
    "blur": "12px",
    "background": "rgba(255, 255, 255, 0.15)",
    "border": {
      "width": "1px",
      "color": "rgba(255, 255, 255, 0.2)"
    },
    "borderRadius": "16px",
    "css": "/* CSS string */"
  },
  "dark": {
    "blur": "12px",
    "background": "rgba(26, 26, 26, 0.15)",
    "border": {
      "width": "1px",
      "color": "rgba(26, 26, 26, 0.2)"
    },
    "borderRadius": "16px",
    "css": "/* CSS string */"
  }
}
```

## 💡 Usage in Your Project

### CSS Implementation

```css
.glass-light {
  backdrop-filter: blur(12px);
  background: rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
}

.glass-dark {
  backdrop-filter: blur(12px);
  background: rgba(26, 26, 26, 0.15);
  border: 1px solid rgba(26, 26, 26, 0.2);
  border-radius: 16px;
}
```

### React/Tailwind Implementation

```tsx
const glassConfig = { /* from editor */ };

<div
  style={{
    backdropFilter: `blur(${glassConfig.light.blur})`,
    background: glassConfig.light.background,
    border: `${glassConfig.light.border.width} solid ${glassConfig.light.border.color}`,
    borderRadius: glassConfig.light.borderRadius,
  }}
>
  Your content here
</div>
```

## 🌐 Browser Support

Glass morphism effects are supported in modern browsers that support the `backdrop-filter` CSS property:
- Chrome 76+
- Firefox 103+
- Safari 9+
- Edge 17+

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## 📧 Contact

Created by [Ra-Wo](https://github.com/Ra-Wo)

---

**Made with ❤️ for beautiful glassmorphism designs**
