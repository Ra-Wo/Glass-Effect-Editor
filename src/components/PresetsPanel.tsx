"use client"

import React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GlassState } from "./GlassEffectEditor"

interface PresetsPanelProps {
  presets: Record<
    string,
    {
      name: string
      state: GlassState
    }
  >
  onApplyPreset: (presetKey: string) => void
}

export default function PresetsPanel({ presets, onApplyPreset }: PresetsPanelProps) {
  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-white">Presets</CardTitle>
        <CardDescription>Quick-apply beautiful glass effects</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {Object.entries(presets).map(([key, preset]) => (
          <Button
            key={key}
            onClick={() => onApplyPreset(key)}
            variant="outline"
            className="w-full justify-start bg-slate-700 hover:bg-slate-600 text-white border-slate-600 h-auto py-3"
          >
            <div className="text-left">
              <div className="font-semibold">{preset.name}</div>
              <div className="text-xs text-slate-400 mt-1">
                Blur: {preset.state.blur}px • Opacity: {(preset.state.opacity * 100).toFixed(0)}%
              </div>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  )
}
