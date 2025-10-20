"use client"

import React, { useState, useCallback } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { RotateCcw, Sparkles } from "lucide-react"
import GlassPreview from "./GlassPreview"
import BackgroundOptions from "./BackgroundOptions"
import CodeExport from "./CodeExport"
import PresetsPanel from "./PresetsPanel"

export interface GlassState {
  blur: number
  opacity: number
  backgroundColor: string
  borderWidth: number
  borderColor: string
  borderOpacity: number
  borderRadius: number
  shadowIntensity: number
  backgroundPreset: string
}

const DEFAULT_STATE: GlassState = {
  blur: 10,
  opacity: 0.1,
  backgroundColor: "#ffffff",
  borderWidth: 1,
  borderColor: "#ffffff",
  borderOpacity: 0.2,
  borderRadius: 20,
  shadowIntensity: 20,
  backgroundPreset: "gradient1",
}

const PRESETS = {
  frosted: {
    name: "Frosted",
    state: {
      blur: 20,
      opacity: 0.15,
      backgroundColor: "#ffffff",
      borderWidth: 1,
      borderColor: "#ffffff",
      borderOpacity: 0.3,
      borderRadius: 20,
      shadowIntensity: 25,
      backgroundPreset: "gradient1",
    },
  },
  crystalClear: {
    name: "Crystal Clear",
    state: {
      blur: 5,
      opacity: 0.05,
      backgroundColor: "#ffffff",
      borderWidth: 2,
      borderColor: "#ffffff",
      borderOpacity: 0.1,
      borderRadius: 15,
      shadowIntensity: 10,
      backgroundPreset: "gradient2",
    },
  },
  darkGlass: {
    name: "Dark Glass",
    state: {
      blur: 15,
      opacity: 0.2,
      backgroundColor: "#000000",
      borderWidth: 1,
      borderColor: "#666666",
      borderOpacity: 0.15,
      borderRadius: 20,
      shadowIntensity: 30,
      backgroundPreset: "gradient3",
    },
  },
  colorfulBlur: {
    name: "Colorful Blur",
    state: {
      blur: 25,
      opacity: 0.12,
      backgroundColor: "#ff00ff",
      borderWidth: 1.5,
      borderColor: "#00ffff",
      borderOpacity: 0.25,
      borderRadius: 25,
      shadowIntensity: 35,
      backgroundPreset: "gradient4",
    },
  },
  premium: {
    name: "Premium",
    state: {
      blur: 12,
      opacity: 0.08,
      backgroundColor: "#f0f0f0",
      borderWidth: 2,
      borderColor: "#e0e0e0",
      borderOpacity: 0.2,
      borderRadius: 30,
      shadowIntensity: 15,
      backgroundPreset: "gradient1",
    },
  },
  neon: {
    name: "Neon",
    state: {
      blur: 18,
      opacity: 0.1,
      backgroundColor: "#1a1a2e",
      borderWidth: 2,
      borderColor: "#00ffff",
      borderOpacity: 0.4,
      borderRadius: 12,
      shadowIntensity: 40,
      backgroundPreset: "gradient5",
    },
  },
}

export default function GlassEffectEditor() {
  const [glassState, setGlassState] = useState<GlassState>(DEFAULT_STATE)

  const handleStateChange = useCallback((key: keyof GlassState, value: string | number) => {
    setGlassState((prev) => ({ ...prev, [key]: value }))
  }, [])

  const handleReset = useCallback(() => {
    setGlassState(DEFAULT_STATE)
  }, [])

  const handleRandomize = useCallback(() => {
    const presetKeys = Object.keys(PRESETS) as Array<keyof typeof PRESETS>
    const randomPreset = PRESETS[presetKeys[Math.floor(Math.random() * presetKeys.length)]]
    setGlassState({ ...randomPreset.state, backgroundPreset: glassState.backgroundPreset })
  }, [glassState.backgroundPreset])

  const handleApplyPreset = useCallback((presetKey: string) => {
    const preset = PRESETS[presetKey as keyof typeof PRESETS]
    if (preset) {
      setGlassState(preset.state)
    }
  }, [])

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Glass Effect Editor</h1>
          <p className="text-slate-400">Design stunning glassmorphism effects in real-time</p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Preview Panel */}
          <div className="lg:col-span-2">
            <GlassPreview glassState={glassState} />
          </div>

          {/* Quick Controls */}
          <div className="flex flex-col gap-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white border-slate-600"
                >
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
                <Button
                  onClick={handleRandomize}
                  variant="outline"
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white border-slate-600"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  Randomize
                </Button>
              </CardContent>
            </Card>

            {/* Presets */}
            <PresetsPanel presets={PRESETS} onApplyPreset={handleApplyPreset} />
          </div>
        </div>

        {/* Controls Panel */}
        <Card className="bg-slate-800 border-slate-700 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Controls</CardTitle>
            <CardDescription>Adjust glass effect parameters</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Blur */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="text-white">Blur</Label>
                  <span className="text-sm text-slate-400">{glassState.blur}px</span>
                </div>
                <Slider
                  value={[glassState.blur]}
                  onValueChange={(val) => handleStateChange("blur", val[0])}
                  min={0}
                  max={50}
                  step={1}
                />
              </div>

              {/* Opacity */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="text-white">Opacity</Label>
                  <span className="text-sm text-slate-400">{(glassState.opacity * 100).toFixed(0)}%</span>
                </div>
                <Slider
                  value={[glassState.opacity * 100]}
                  onValueChange={(val) => handleStateChange("opacity", val[0] / 100)}
                  min={0}
                  max={100}
                  step={1}
                />
              </div>

              {/* Border Width */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="text-white">Border Width</Label>
                  <span className="text-sm text-slate-400">{glassState.borderWidth}px</span>
                </div>
                <Slider
                  value={[glassState.borderWidth]}
                  onValueChange={(val) => handleStateChange("borderWidth", val[0])}
                  min={0}
                  max={10}
                  step={0.5}
                />
              </div>

              {/* Border Opacity */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="text-white">Border Opacity</Label>
                  <span className="text-sm text-slate-400">{(glassState.borderOpacity * 100).toFixed(0)}%</span>
                </div>
                <Slider
                  value={[glassState.borderOpacity * 100]}
                  onValueChange={(val) => handleStateChange("borderOpacity", val[0] / 100)}
                  min={0}
                  max={100}
                  step={1}
                />
              </div>

              {/* Border Radius */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="text-white">Border Radius</Label>
                  <span className="text-sm text-slate-400">{glassState.borderRadius}px</span>
                </div>
                <Slider
                  value={[glassState.borderRadius]}
                  onValueChange={(val) => handleStateChange("borderRadius", val[0])}
                  min={0}
                  max={50}
                  step={1}
                />
              </div>

              {/* Shadow Intensity */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label className="text-white">Shadow</Label>
                  <span className="text-sm text-slate-400">{glassState.shadowIntensity}</span>
                </div>
                <Slider
                  value={[glassState.shadowIntensity]}
                  onValueChange={(val) => handleStateChange("shadowIntensity", val[0])}
                  min={0}
                  max={100}
                  step={5}
                />
              </div>

              {/* Background Color */}
              <div className="space-y-2">
                <Label className="text-white">BG Color</Label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={glassState.backgroundColor}
                    onChange={(e) => handleStateChange("backgroundColor", e.target.value)}
                    className="w-12 h-9 rounded cursor-pointer border border-slate-600"
                  />
                  <span className="text-sm text-slate-400 flex items-center">{glassState.backgroundColor}</span>
                </div>
              </div>

              {/* Border Color */}
              <div className="space-y-2">
                <Label className="text-white">Border Color</Label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={glassState.borderColor}
                    onChange={(e) => handleStateChange("borderColor", e.target.value)}
                    className="w-12 h-9 rounded cursor-pointer border border-slate-600"
                  />
                  <span className="text-sm text-slate-400 flex items-center">{glassState.borderColor}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Background Selection */}
        <BackgroundOptions
          selectedPreset={glassState.backgroundPreset}
          onSelectPreset={(preset: string) => handleStateChange("backgroundPreset", preset)}
        />

        {/* Code Export */}
        <CodeExport glassState={glassState} />
      </div>
    </div>
  )
}
