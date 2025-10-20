"use client"

import React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GlassState } from "./GlassEffectEditor"

const BACKGROUNDS = {
  gradient1: "bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600",
  gradient2: "bg-gradient-to-br from-orange-500 via-pink-500 to-red-500",
  gradient3: "bg-gradient-to-br from-slate-700 to-slate-900",
  gradient4: "bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600",
  gradient5: "bg-gradient-to-br from-cyan-500 to-blue-900",
  solid: "bg-slate-600",
}

interface GlassPreviewProps {
  glassState: GlassState
}

export default function GlassPreview({ glassState }: GlassPreviewProps) {
  const bgClass = BACKGROUNDS[glassState.backgroundPreset as keyof typeof BACKGROUNDS] || BACKGROUNDS.gradient1

  const glassStyle: React.CSSProperties = {
    backgroundColor: glassState.backgroundColor,
    opacity: glassState.opacity,
    borderWidth: `${glassState.borderWidth}px`,
    borderColor: glassState.borderColor,
    borderStyle: "solid",
    borderRadius: `${glassState.borderRadius}px`,
    backdropFilter: `blur(${glassState.blur}px)`,
    WebkitBackdropFilter: `blur(${glassState.blur}px)`,
    boxShadow: `0 8px ${Math.min(glassState.shadowIntensity * 2, 100)}px rgba(0, 0, 0, ${Math.min(glassState.shadowIntensity / 100, 0.5)})`,
  }

  const borderStyle: React.CSSProperties = {
    borderWidth: `${glassState.borderWidth}px`,
    borderColor: glassState.borderColor,
    borderRadius: `${glassState.borderRadius}px`,
    opacity: glassState.borderOpacity,
  }

  return (
    <Card className="bg-slate-800 border-slate-700 overflow-hidden">
      <CardHeader>
        <CardTitle className="text-white">Live Preview</CardTitle>
        <CardDescription>Watch your glass effect come to life</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Preview Section */}
        <div className={`relative w-full h-96 rounded-lg overflow-hidden ${bgClass}`}>
          {/* Background blur overlay */}
          <div className="absolute inset-0 bg-black/20" />

          {/* Center preview card */}
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div className="relative w-full max-w-xs">
              {/* Glass card background with blur */}
              <div
                style={glassStyle}
                className="absolute inset-0 rounded-lg"
              />

              {/* Glass card border highlight */}
              <div
                style={borderStyle}
                className="absolute inset-0 rounded-lg pointer-events-none"
              />

              {/* Content inside glass card */}
              <div className="relative z-10 p-6 text-center">
                <h3 className="text-xl font-bold text-white mb-2">Glass Effect</h3>
                <p className="text-sm text-gray-300 mb-4">
                  Blur: {glassState.blur}px | Opacity: {(glassState.opacity * 100).toFixed(0)}%
                </p>
                <div className="flex gap-2 justify-center mt-4">
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse delay-100" />
                  <div className="w-2 h-2 rounded-full bg-pink-400 animate-pulse delay-200" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Multiple Sizes Preview */}
        <div>
          <h4 className="text-white font-semibold mb-3">Different Sizes</h4>
          <div className="grid grid-cols-3 gap-4">
            {[1, 0.8, 1.2].map((scale, idx) => (
              <div key={idx} className="flex justify-center">
                <div className="relative" style={{ width: `${120 * scale}px`, height: `${120 * scale}px` }}>
                  <div
                    style={{
                      ...glassStyle,
                      boxShadow: `0 4px ${Math.min(glassState.shadowIntensity, 50)}px rgba(0, 0, 0, ${Math.min(glassState.shadowIntensity / 100, 0.3)})`,
                    }}
                    className="absolute inset-0 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-white text-xs font-semibold"
                  >
                    {scale === 1 ? "Normal" : scale > 1 ? "Large" : "Small"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Button Component */}
        <div>
          <h4 className="text-white font-semibold mb-3">Button Component</h4>
          <div className={`relative p-8 rounded-lg overflow-hidden ${bgClass}`}>
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10 flex gap-3 justify-center">
              <button
                style={glassStyle}
                className="px-6 py-2 text-white font-semibold transition-all hover:opacity-80"
              >
                Primary
              </button>
              <button
                style={glassStyle}
                className="px-6 py-2 text-white font-semibold transition-all hover:opacity-80"
              >
                Secondary
              </button>
            </div>
          </div>
        </div>

        {/* Form Component */}
        <div>
          <h4 className="text-white font-semibold mb-3">Form Component</h4>
          <div className={`relative p-8 rounded-lg overflow-hidden ${bgClass}`}>
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10 space-y-4 max-w-sm">
              {/* Input */}
              <div>
                <label className="block text-white text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  style={glassStyle}
                  className="w-full px-4 py-2 text-white placeholder-gray-400 outline-none transition-all"
                />
              </div>

              {/* Select */}
              <div>
                <label className="block text-white text-sm font-medium mb-2">Option</label>
                <select
                  style={glassStyle}
                  className="w-full px-4 py-2 text-white outline-none transition-all"
                >
                  <option>Select an option</option>
                  <option>Option 1</option>
                  <option>Option 2</option>
                </select>
              </div>

              {/* Checkbox */}
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="agree"
                  style={glassStyle}
                  className="w-4 h-4 outline-none cursor-pointer"
                />
                <label htmlFor="agree" className="text-white text-sm">
                  I agree to terms
                </label>
              </div>

              {/* Submit Button */}
              <button
                style={glassStyle}
                className="w-full py-2 px-4 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold rounded-lg transition-all hover:opacity-80 mt-4"
              >
                Submit
              </button>
            </div>
          </div>
        </div>

        {/* Card Grid Component */}
        <div>
          <h4 className="text-white font-semibold mb-3">Card Grid</h4>
          <div className={`relative p-8 rounded-lg overflow-hidden ${bgClass}`}>
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10 grid grid-cols-3 gap-4">
              {[1, 2, 3].map((card) => (
                <div
                  key={card}
                  style={glassStyle}
                  className="p-4 text-center transition-all hover:opacity-80"
                >
                  <div className="text-2xl font-bold text-cyan-400 mb-2">{card}</div>
                  <p className="text-white text-sm">Card {card}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Box Component */}
        <div>
          <h4 className="text-white font-semibold mb-3">Info Box</h4>
          <div className={`relative p-8 rounded-lg overflow-hidden ${bgClass}`}>
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10">
              <div
                style={glassStyle}
                className="p-6 flex gap-4 transition-all hover:opacity-80"
              >
                <div className="text-4xl">💡</div>
                <div>
                  <h5 className="text-white font-semibold mb-1">Pro Tip</h5>
                  <p className="text-gray-300 text-sm">
                    Glass morphism works best with vibrant backgrounds and subtle blur effects.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
