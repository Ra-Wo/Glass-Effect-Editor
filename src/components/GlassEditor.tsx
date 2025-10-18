"use client"

import React, { useState } from "react"
import { cn } from "@/lib/utils"

type GlassConfig = {
  blur: number
  backgroundOpacity: number
  borderOpacity: number
  borderWidth: number
  borderRadius: number
  backgroundColor: string
}

/**
 * GlassEditor - Interactive glassmorphism style editor
 * Allows real-time modification of all glass properties with live preview and JSON export
 */
export default function GlassEditor() {
  const [config, setConfig] = useState<GlassConfig>({
    blur: 12,
    backgroundOpacity: 15,
    borderOpacity: 20,
    borderWidth: 1,
    borderRadius: 16,
    backgroundColor: "#ffffff"
  })

  const [copiedJson, setCopiedJson] = useState(false)
  const [copiedCss, setCopiedCss] = useState(false)

  // Generate CSS string from config
  const generateCSS = () => {
    return `backdrop-filter: blur(${config.blur}px);
background: ${hexToRgba(config.backgroundColor, config.backgroundOpacity / 100)};
border: ${config.borderWidth}px solid ${hexToRgba(config.backgroundColor, config.borderOpacity / 100)};
border-radius: ${config.borderRadius}px;`
  }

  // Generate Tailwind classes
  const generateTailwindClasses = () => {
    const blurClass = `blur-[${config.blur}px]`
    const bgClass = `bg-[${hexToRgba(config.backgroundColor, config.backgroundOpacity / 100)}]`
    const borderClass = `border-[${config.borderWidth}px] border-[${hexToRgba(config.backgroundColor, config.borderOpacity / 100)}]`
    const radiusClass = `rounded-[${config.borderRadius}px]`
    
    return {
      className: `${bgClass} backdrop-${blurClass} ${borderClass} ${radiusClass}`,
      individual: {
        blur: blurClass,
        background: bgClass,
        border: borderClass,
        borderRadius: radiusClass
      }
    }
  }

  // Generate JSON config
  const generateJSON = () => {
    return JSON.stringify({
      blur: `${config.blur}px`,
      background: hexToRgba(config.backgroundColor, config.backgroundOpacity / 100),
      border: {
        width: `${config.borderWidth}px`,
        color: hexToRgba(config.backgroundColor, config.borderOpacity / 100)
      },
      borderRadius: `${config.borderRadius}px`,
      css: generateCSS(),
      tailwind: generateTailwindClasses()
    }, null, 2)
  }

  // Copy to clipboard helper
  const copyToClipboard = async (text: string, type: 'json' | 'css') => {
    try {
      await navigator.clipboard.writeText(text)
      if (type === 'json') {
        setCopiedJson(true)
        setTimeout(() => setCopiedJson(false), 2000)
      } else {
        setCopiedCss(true)
        setTimeout(() => setCopiedCss(false), 2000)
      }
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
          🎨 Glass Effect Editor
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Design your perfect glassmorphism style. Adjust properties in real-time and export the code.
        </p>
      </div>

      {/* Main Editor Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Controls */}
        <div className="space-y-6">
          <div className="p-6 rounded-xl bg-white/60 dark:bg-white/10 backdrop-blur-md border border-white/50 dark:border-white/20 shadow-lg">
            <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Controls</h2>
            
            <div className="space-y-6">
              {/* Blur Control */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    Backdrop Blur
                  </label>
                  <span className="text-sm text-gray-600 dark:text-gray-400 font-mono">
                    {config.blur}px
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  step="1"
                  value={config.blur}
                  onChange={(e) => setConfig({ ...config, blur: Number(e.target.value) })}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Background Opacity */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    Background Opacity
                  </label>
                  <span className="text-sm text-gray-600 dark:text-gray-400 font-mono">
                    {config.backgroundOpacity}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={config.backgroundOpacity}
                  onChange={(e) => setConfig({ ...config, backgroundOpacity: Number(e.target.value) })}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Background Color */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  Background Color
                </label>
                <div className="flex gap-3 items-center">
                  <input
                    type="color"
                    value={config.backgroundColor}
                    onChange={(e) => setConfig({ ...config, backgroundColor: e.target.value })}
                    className="w-16 h-10 rounded-lg cursor-pointer bg-transparent border-2 border-gray-400 dark:border-white/20"
                  />
                  <input
                    type="text"
                    value={config.backgroundColor}
                    onChange={(e) => setConfig({ ...config, backgroundColor: e.target.value })}
                    className="flex-1 px-3 py-2 rounded-lg bg-white/40 dark:bg-white/10 border border-gray-400 dark:border-white/20 text-gray-900 dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-gray-500 dark:focus:ring-white/40"
                    placeholder="#ffffff"
                  />
                </div>
              </div>

              {/* Border Opacity */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    Border Opacity
                  </label>
                  <span className="text-sm text-gray-600 dark:text-gray-400 font-mono">
                    {config.borderOpacity}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={config.borderOpacity}
                  onChange={(e) => setConfig({ ...config, borderOpacity: Number(e.target.value) })}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Border Width */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    Border Width
                  </label>
                  <span className="text-sm text-gray-600 dark:text-gray-400 font-mono">
                    {config.borderWidth}px
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="8"
                  step="1"
                  value={config.borderWidth}
                  onChange={(e) => setConfig({ ...config, borderWidth: Number(e.target.value) })}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Border Radius */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-gray-800 dark:text-gray-200">
                    Border Radius
                  </label>
                  <span className="text-sm text-gray-600 dark:text-gray-400 font-mono">
                    {config.borderRadius}px
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="48"
                  step="1"
                  value={config.borderRadius}
                  onChange={(e) => setConfig({ ...config, borderRadius: Number(e.target.value) })}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              {/* Preset Buttons */}
              <div className="pt-4 space-y-2">
                <label className="text-sm font-medium text-gray-800 dark:text-gray-200">Quick Presets</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setConfig({
                      blur: 8,
                      backgroundOpacity: 10,
                      borderOpacity: 10,
                      borderWidth: 1,
                      borderRadius: 16,
                      backgroundColor: "#ffffff"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    ✨ Subtle
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 6,
                      backgroundOpacity: 5,
                      borderOpacity: 8,
                      borderWidth: 1,
                      borderRadius: 12,
                      backgroundColor: "#ffffff"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    🌫️ Ultra Light
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 12,
                      backgroundOpacity: 15,
                      borderOpacity: 20,
                      borderWidth: 1,
                      borderRadius: 16,
                      backgroundColor: "#ffffff"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    🪟 Classic
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 16,
                      backgroundOpacity: 20,
                      borderOpacity: 30,
                      borderWidth: 2,
                      borderRadius: 24,
                      backgroundColor: "#ffffff"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    ❄️ Heavy Frost
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 12,
                      backgroundOpacity: 15,
                      borderOpacity: 50,
                      borderWidth: 2,
                      borderRadius: 20,
                      backgroundColor: "#a855f7"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    💜 Purple Vibe
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 14,
                      backgroundOpacity: 18,
                      borderOpacity: 45,
                      borderWidth: 2,
                      borderRadius: 20,
                      backgroundColor: "#3b82f6"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    💎 Blue Glass
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 20,
                      backgroundOpacity: 8,
                      borderOpacity: 60,
                      borderWidth: 2,
                      borderRadius: 16,
                      backgroundColor: "#ec4899"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    🌸 Pink Neon
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 18,
                      backgroundOpacity: 12,
                      borderOpacity: 55,
                      borderWidth: 2,
                      borderRadius: 18,
                      backgroundColor: "#06b6d4"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    🌊 Cyan Glow
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 10,
                      backgroundOpacity: 25,
                      borderOpacity: 35,
                      borderWidth: 1,
                      borderRadius: 14,
                      backgroundColor: "#10b981"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    🌿 Emerald
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 15,
                      backgroundOpacity: 22,
                      borderOpacity: 40,
                      borderWidth: 2,
                      borderRadius: 22,
                      backgroundColor: "#f59e0b"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    🔥 Amber Warm
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 24,
                      backgroundOpacity: 30,
                      borderOpacity: 45,
                      borderWidth: 2,
                      borderRadius: 28,
                      backgroundColor: "#ffffff"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    🌐 Ultra Blur
                  </button>
                  <button
                    onClick={() => setConfig({
                      blur: 0,
                      backgroundOpacity: 40,
                      borderOpacity: 30,
                      borderWidth: 1,
                      borderRadius: 12,
                      backgroundColor: "#ffffff"
                    })}
                    className="px-3 py-2 rounded-lg bg-white/30 dark:bg-white/10 hover:bg-white/50 dark:hover:bg-white/20 text-gray-900 dark:text-white text-sm transition-all"
                  >
                    🚫 No Blur
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Preview & Code */}
        <div className="space-y-6">
          {/* Live Preview */}
          <div className="p-6 rounded-xl bg-white/60 dark:bg-white/10 backdrop-blur-md border border-white/50 dark:border-white/20 shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Live Preview</h2>
            
            {/* Preview Card */}
            <div className="relative min-h-[300px] rounded-xl overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 dark:from-purple-500/30 dark:via-pink-500/30 dark:to-blue-500/30 p-8 flex items-center justify-center">
              <div
                className={cn("p-8 transition-all duration-300")}
                style={{
                  backdropFilter: `blur(${config.blur}px)`,
                  WebkitBackdropFilter: `blur(${config.blur}px)`,
                  background: hexToRgba(config.backgroundColor, config.backgroundOpacity / 100),
                  border: `${config.borderWidth}px solid ${hexToRgba(config.backgroundColor, config.borderOpacity / 100)}`,
                  borderRadius: `${config.borderRadius}px`
                }}
              >
                <div className="space-y-3 text-center">
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">Glass Effect</h3>
                  <p className="text-white drop-shadow-md max-w-xs">
                    This is your custom glassmorphism style. Adjust the controls to see real-time changes.
                  </p>
                  <div className="flex gap-2 justify-center pt-2">
                    <span className="px-3 py-1 rounded-full text-xs bg-black/30 dark:bg-white/20 text-white font-medium backdrop-blur-sm">
                      Blur: {config.blur}px
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs bg-black/30 dark:bg-white/20 text-white font-medium backdrop-blur-sm">
                      Opacity: {config.backgroundOpacity}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Context Previews */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 mb-4">
              {/* Card Preview */}
              <div className="relative h-48 rounded-lg overflow-hidden bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 p-4 flex items-center justify-center">
                <div
                  className="relative w-full transition-all duration-300 z-10 space-y-3"
                  style={{
                    backdropFilter: `blur(${config.blur}px)`,
                    WebkitBackdropFilter: `blur(${config.blur}px)`,
                    background: hexToRgba(config.backgroundColor, config.backgroundOpacity / 100),
                    border: `${config.borderWidth}px solid ${hexToRgba(config.backgroundColor, config.borderOpacity / 100)}`,
                    borderRadius: `${config.borderRadius}px`,
                    padding: '1rem'
                  }}
                >
                  {/* Menu Item 1 */}
                  <div className="flex items-center gap-3 cursor-pointer hover:translate-x-1 transition-transform">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-white">New Liquid Glass Design</span>
                  </div>
                  
                  {/* Menu Item 2 */}
                  <div className="flex items-center gap-3 cursor-pointer hover:translate-x-1 transition-transform">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-white">UI Designer</span>
                  </div>
                  
                  {/* Menu Item 3 */}
                  <div className="flex items-center gap-3 cursor-pointer hover:translate-x-1 transition-transform">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-white">Dribbble</span>
                  </div>
                </div>
              </div>

              {/* Image Background Preview */}
              <div className="relative h-48 rounded-lg overflow-hidden bg-gradient-to-br from-orange-400 via-rose-400 to-purple-600 p-4 flex items-center justify-center">
                {/* Simulate texture */}
                <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIgLz48L3N2Zz4=')]"></div>
                <div
                  className="transition-all duration-300 px-6 py-4"
                  style={{
                    backdropFilter: `blur(${config.blur}px)`,
                    WebkitBackdropFilter: `blur(${config.blur}px)`,
                    background: hexToRgba(config.backgroundColor, config.backgroundOpacity / 100),
                    border: `${config.borderWidth}px solid ${hexToRgba(config.backgroundColor, config.borderOpacity / 100)}`,
                    borderRadius: `${config.borderRadius}px`
                  }}
                >
                  <p className="text-sm font-medium text-white text-center">Over Texture</p>
                </div>
              </div>

              {/* Success Modal Preview */}
              <div className="relative h-80 rounded-lg overflow-hidden bg-gradient-to-br from-teal-400 via-cyan-500 to-blue-500 p-8 flex items-center justify-center">
                {/* Decorative blurred orbs */}
                <div className="absolute top-4 left-4 w-24 h-24 bg-yellow-300/40 rounded-full blur-2xl"></div>
                <div className="absolute bottom-4 right-4 w-32 h-32 bg-green-300/30 rounded-full blur-3xl"></div>
                
                <div
                  className="relative transition-all duration-300 p-8 flex flex-col items-center text-center space-y-4 min-w-[200px]"
                  style={{
                    backdropFilter: `blur(${config.blur}px)`,
                    WebkitBackdropFilter: `blur(${config.blur}px)`,
                    background: hexToRgba(config.backgroundColor, config.backgroundOpacity / 100),
                    border: `${config.borderWidth}px solid ${hexToRgba(config.backgroundColor, config.borderOpacity / 100)}`,
                    borderRadius: `${config.borderRadius}px`
                  }}
                >
                  {/* Success Icon */}
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{
                      backdropFilter: `blur(${Math.max(config.blur * 0.8, 6)}px)`,
                      WebkitBackdropFilter: `blur(${Math.max(config.blur * 0.8, 6)}px)`,
                      background: hexToRgba('#ffffff', Math.min(config.backgroundOpacity * 1.8, 100) / 100),
                      border: `1px solid ${hexToRgba('#ffffff', 0.3)}`
                    }}
                  >
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-white drop-shadow-lg">Success!</h4>
                    <p className="text-sm text-white/90 drop-shadow-md">Your task is completed</p>
                  </div>
                  
                  <button
                    className="px-6 py-2 rounded-full text-white text-sm font-medium transition-all hover:scale-105"
                    style={{
                      backdropFilter: `blur(${Math.max(config.blur * 0.8, 6)}px)`,
                      WebkitBackdropFilter: `blur(${Math.max(config.blur * 0.8, 6)}px)`,
                      background: hexToRgba('#ffffff', Math.min(config.backgroundOpacity * 2, 100) / 100),
                      border: `1px solid ${hexToRgba('#ffffff', Math.min(config.borderOpacity * 1.5, 100) / 100)}`
                    }}
                  >
                    Continue
                  </button>
                </div>
              </div>

              {/* Error Modal Preview */}
              <div className="relative h-80 rounded-lg overflow-hidden bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 p-8 flex items-center justify-center">
                {/* Decorative blurred orbs */}
                <div className="absolute top-4 right-4 w-28 h-28 bg-orange-400/40 rounded-full blur-2xl"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 bg-pink-400/30 rounded-full blur-3xl"></div>
                
                <div
                  className="relative transition-all duration-300 p-8 flex flex-col items-center text-center space-y-4 min-w-[200px]"
                  style={{
                    backdropFilter: `blur(${config.blur}px)`,
                    WebkitBackdropFilter: `blur(${config.blur}px)`,
                    background: hexToRgba(config.backgroundColor, config.backgroundOpacity / 100),
                    border: `${config.borderWidth}px solid ${hexToRgba(config.backgroundColor, config.borderOpacity / 100)}`,
                    borderRadius: `${config.borderRadius}px`
                  }}
                >
                  {/* Error Icon */}
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center"
                    style={{
                      backdropFilter: `blur(${Math.max(config.blur * 0.8, 6)}px)`,
                      WebkitBackdropFilter: `blur(${Math.max(config.blur * 0.8, 6)}px)`,
                      background: hexToRgba('#ffffff', Math.min(config.backgroundOpacity * 1.8, 100) / 100),
                      border: `1px solid ${hexToRgba('#ffffff', 0.3)}`
                    }}
                  >
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-white drop-shadow-lg">Oh No!</h4>
                    <p className="text-sm text-white/90 drop-shadow-md">Something went wrong<br />please try again</p>
                  </div>
                  
                  <button
                    className="px-6 py-2 rounded-full text-white text-sm font-medium transition-all hover:scale-105"
                    style={{
                      backdropFilter: `blur(${Math.max(config.blur * 0.8, 6)}px)`,
                      WebkitBackdropFilter: `blur(${Math.max(config.blur * 0.8, 6)}px)`,
                      background: hexToRgba('#ffffff', Math.min(config.backgroundOpacity * 2, 100) / 100),
                      border: `1px solid ${hexToRgba('#ffffff', Math.min(config.borderOpacity * 1.5, 100) / 100)}`
                    }}
                  >
                    Try Again
                  </button>
                </div>
              </div>

              {/* Navigation Bar Preview */}
              <div className="relative h-48 rounded-lg overflow-hidden bg-gradient-to-b from-indigo-600 to-purple-700 sm:col-span-2 p-4">
                <div
                  className="w-full flex items-center justify-between px-6 py-3 transition-all duration-300"
                  style={{
                    backdropFilter: `blur(${config.blur}px)`,
                    WebkitBackdropFilter: `blur(${config.blur}px)`,
                    background: hexToRgba(config.backgroundColor, config.backgroundOpacity / 100),
                    border: `${config.borderWidth}px solid ${hexToRgba(config.backgroundColor, config.borderOpacity / 100)}`,
                    borderRadius: `${config.borderRadius}px`
                  }}
                >
                  <span className="text-white font-semibold text-sm">Navigation Bar</span>
                  <div className="flex gap-4">
                    <span className="text-white/90 text-xs cursor-pointer hover:text-white">Home</span>
                    <span className="text-white/90 text-xs cursor-pointer hover:text-white">About</span>
                    <span className="text-white/90 text-xs cursor-pointer hover:text-white">Contact</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CSS Code */}
          <div className="p-6 rounded-xl bg-white/60 dark:bg-white/10 backdrop-blur-md border border-white/50 dark:border-white/20 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">CSS</h2>
              <button
                onClick={() => copyToClipboard(generateCSS(), 'css')}
                className="px-4 py-2 rounded-lg bg-white/60 dark:bg-white/20 hover:bg-white/80 dark:hover:bg-white/30 text-gray-900 dark:text-white text-sm transition-all border border-white/40 dark:border-white/20"
              >
                {copiedCss ? '✓ Copied!' : 'Copy CSS'}
              </button>
            </div>
            <pre className="p-4 rounded-lg bg-gray-950/50 overflow-x-auto">
              <code className="text-sm text-gray-100 font-mono whitespace-pre">
                {generateCSS()}
              </code>
            </pre>
          </div>

          {/* JSON Config */}
          <div className="p-6 rounded-xl bg-white/60 dark:bg-white/10 backdrop-blur-md border border-white/50 dark:border-white/20 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">JSON Configuration</h2>
              <button
                onClick={() => copyToClipboard(generateJSON(), 'json')}
                className="px-4 py-2 rounded-lg bg-white/60 dark:bg-white/20 hover:bg-white/80 dark:hover:bg-white/30 text-gray-900 dark:text-white text-sm transition-all border border-white/40 dark:border-white/20"
              >
                {copiedJson ? '✓ Copied!' : 'Copy JSON'}
              </button>
            </div>
            <pre className="p-4 rounded-lg bg-gray-950/50 overflow-x-auto max-h-[400px]">
              <code className="text-sm text-gray-100 font-mono whitespace-pre">
                {generateJSON()}
              </code>
            </pre>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="p-6 rounded-xl bg-white/50 dark:bg-white/8 backdrop-blur-lg border border-white/40 dark:border-white/20 shadow-lg">
        <h3 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-3">
          <span className="text-lg">💡</span>
          Pro Tips
        </h3>
        <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-2 list-disc list-inside">
          <li>Lower blur (4-12px) works best for subtle effects and better performance</li>
          <li>Keep background opacity between 10-30% for optimal glass effect visibility</li>
          <li>Higher border opacity (30-50%) helps define the glass boundaries</li>
          <li>Test your design on different background colors and images</li>
          <li>For dark mode, use white backgrounds with low opacity instead of black</li>
        </ul>
      </div>
    </div>
  )
}

// Helper function to convert hex to rgba
function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
