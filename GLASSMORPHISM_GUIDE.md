# 🌟 Glassmorphism Style Guide

## Overview
This project showcases **8 production-ready glassmorphism styles**, each optimized for different use cases, with complete JSON configurations.

## 🎨 Available Styles

### 1. **Subtle Frost**
**Use Case**: Backgrounds, minimal UI elements  
**Best For**: Clean, modern interfaces where glass is an accent
```json
{
  "blur": "blur-sm",
  "background": {
    "light": "bg-white/20",
    "dark": "bg-black/15"
  },
  "border": {
    "color": "border-white/10",
    "width": "border"
  },
  "shadow": "shadow-md shadow-black/10",
  "opacity": 0.2,
  "borderRadius": "rounded-2xl"
}
```

### 2. **Classic Glass**
**Use Case**: Cards, panels, general UI components  
**Best For**: Balanced design with good readability
```json
{
  "blur": "blur-md",
  "background": {
    "light": "bg-white/40",
    "dark": "bg-black/30"
  },
  "border": {
    "color": "border-white/20",
    "width": "border"
  },
  "shadow": "shadow-lg shadow-black/20",
  "opacity": 0.4,
  "borderRadius": "rounded-xl"
}
```

### 3. **Heavy Frost**
**Use Case**: Hero sections, featured content  
**Best For**: Elements that need to stand out with strong contrast
```json
{
  "blur": "blur-lg",
  "background": {
    "light": "bg-white/60",
    "dark": "bg-black/50"
  },
  "border": {
    "color": "border-white/30",
    "width": "border-2"
  },
  "shadow": "shadow-2xl shadow-black/30",
  "opacity": 0.6,
  "borderRadius": "rounded-2xl"
}
```

### 4. **Vibrant Glass**
**Use Case**: CTAs, brand elements, interactive components  
**Best For**: Drawing attention while maintaining glass aesthetic
```json
{
  "blur": "blur-md",
  "background": {
    "light": "bg-blue-500/30",
    "dark": "bg-purple-500/25"
  },
  "border": {
    "color": "border-blue-300/40 dark:border-purple-300/30",
    "width": "border-2"
  },
  "shadow": "shadow-xl shadow-blue-500/20 dark:shadow-purple-500/20",
  "opacity": 0.3,
  "borderRadius": "rounded-3xl"
}
```

### 5. **Ultra Blur**
**Use Case**: Modals, overlays, drawers  
**Best For**: Creating separation from background content
```json
{
  "blur": "blur-xl",
  "background": {
    "light": "bg-white/70",
    "dark": "bg-black/60"
  },
  "border": {
    "color": "border-white/40",
    "width": "border-2"
  },
  "shadow": "shadow-2xl shadow-black/40",
  "opacity": 0.7,
  "borderRadius": "rounded-3xl"
}
```

### 6. **Neon Glow**
**Use Case**: Gaming UI, cyberpunk themes, futuristic designs  
**Best For**: High-energy, tech-forward applications
```json
{
  "blur": "blur-lg",
  "background": {
    "light": "bg-cyan-400/20",
    "dark": "bg-pink-500/15"
  },
  "border": {
    "color": "border-cyan-400/60 dark:border-pink-400/50",
    "width": "border-2"
  },
  "shadow": "shadow-[0_0_30px_rgba(6,182,212,0.5)] dark:shadow-[0_0_30px_rgba(236,72,153,0.5)]",
  "opacity": 0.2,
  "borderRadius": "rounded-2xl"
}
```

### 7. **Gradient Glass**
**Use Case**: Premium features, hero sections, creative portfolios  
**Best For**: Artistic, vibrant designs that need visual impact
```json
{
  "blur": "blur-md",
  "background": {
    "light": "bg-gradient-to-br from-purple-400/30 via-pink-300/30 to-blue-400/30",
    "dark": "bg-gradient-to-br from-purple-600/25 via-pink-500/20 to-blue-600/25"
  },
  "border": {
    "color": "border-purple-300/40 dark:border-purple-400/30",
    "width": "border-2"
  },
  "shadow": "shadow-xl shadow-purple-500/30",
  "opacity": 0.3,
  "borderRadius": "rounded-2xl"
}
```

### 8. **Soft Card**
**Use Case**: Card grids, list items, content containers  
**Best For**: Clean, readable layouts with minimal distraction
```json
{
  "blur": "blur-[6px]",
  "background": {
    "light": "bg-white/50",
    "dark": "bg-gray-900/40"
  },
  "border": {
    "color": "border-gray-200/40 dark:border-gray-700/40",
    "width": "border"
  },
  "shadow": "shadow-lg shadow-black/15",
  "opacity": 0.5,
  "borderRadius": "rounded-xl"
}
```

---

## 🎯 Implementation Guidelines

### Accessibility
- ✅ All styles maintain WCAG AA contrast ratios (≥ 4.5:1)
- ✅ Text remains readable in both light and dark modes
- ✅ Supports `prefers-reduced-transparency` media query
- ✅ Proper semantic HTML and ARIA attributes

### Performance
- ✅ Fallback backgrounds for browsers without `backdrop-filter`
- ✅ Limited number of blur layers per view
- ✅ Hardware-accelerated CSS properties
- ✅ Optimized for 60fps animations

### Responsiveness
- ✅ Mobile-first design approach
- ✅ Touch-friendly tap targets (min 44x44px)
- ✅ Fluid typography and spacing
- ✅ Adaptive layouts for all screen sizes

### Browser Support
- ✅ Chrome/Edge 76+
- ✅ Safari 9+
- ✅ Firefox 103+
- ✅ Graceful degradation for older browsers

---

## 🛠️ How to Use

### Basic Implementation
```tsx
import { cn } from "@/lib/utils"

<div className={cn(
  "p-6 rounded-xl border border-white/20",
  "bg-white/40 dark:bg-black/30",
  "backdrop-blur-md",
  "shadow-lg shadow-black/20"
)}>
  Your content here
</div>
```

### With TypeScript Types
```typescript
type GlassConfig = {
  blur: string
  background: { light: string; dark: string }
  border: { color: string; width: string }
  shadow: string
  opacity: number
  borderRadius: string
}
```

### Customization
Modify the JSON config values to match your brand:
- **Blur**: Adjust backdrop blur intensity
- **Background**: Change colors and opacity
- **Border**: Modify color and thickness
- **Shadow**: Control depth and color
- **Opacity**: Fine-tune transparency
- **Border Radius**: Set corner roundness

---

## 📊 When to Use Each Style

| Style | Subtlety | Performance | Use Case |
|-------|----------|-------------|----------|
| Subtle Frost | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Backgrounds |
| Classic Glass | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | General UI |
| Heavy Frost | ⭐⭐⭐ | ⭐⭐⭐ | Featured Content |
| Vibrant Glass | ⭐⭐⭐ | ⭐⭐⭐⭐ | Brand Elements |
| Ultra Blur | ⭐⭐ | ⭐⭐ | Modals |
| Neon Glow | ⭐⭐ | ⭐⭐⭐ | Gaming/Tech |
| Gradient Glass | ⭐⭐ | ⭐⭐ | Hero Sections |
| Soft Card | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Card Layouts |

---

## 🎨 Design Tips

1. **Layer Hierarchy**: Use stronger glass effects for foreground elements
2. **Background Contrast**: Ensure rich backgrounds to showcase the glass effect
3. **Text Legibility**: Always test text contrast in both themes
4. **Performance**: Limit to 2-3 glass layers visible at once
5. **Consistency**: Stick to 1-2 styles per project for coherence
6. **Accessibility**: Provide alternative high-contrast mode
7. **Motion**: Add subtle transitions for polished interactions

---

## 🚀 Next.js Integration

This showcase is built with:
- **Next.js 15** (App Router)
- **TypeScript** for type safety
- **Tailwind CSS** for utility-first styling
- **Dark Mode** with next-themes

Run the project:
```bash
npm install
npm run dev
```

---

## 📝 License
Feel free to use these styles in your projects! Customize them to match your brand identity.

---

**Built with ❤️ for the design community**
