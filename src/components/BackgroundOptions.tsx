"use client"

import React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface BackgroundOptionsProps {
  selectedPreset: string
  onSelectPreset: (preset: string) => void
}

const BACKGROUND_OPTIONS = [
  {
    id: "gradient1",
    name: "Purple Blend",
    class: "bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600",
  },
  {
    id: "gradient2",
    name: "Sunset",
    class: "bg-gradient-to-br from-orange-500 via-pink-500 to-red-500",
  },
  {
    id: "gradient3",
    name: "Midnight",
    class: "bg-gradient-to-br from-slate-700 to-slate-900",
  },
  {
    id: "gradient4",
    name: "Rainbow",
    class: "bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600",
  },
  {
    id: "gradient5",
    name: "Ocean",
    class: "bg-gradient-to-br from-cyan-500 to-blue-900",
  },
  {
    id: "solid",
    name: "Solid Gray",
    class: "bg-slate-600",
  },
]

export default function BackgroundOptions({ selectedPreset, onSelectPreset }: BackgroundOptionsProps) {
  return (
    <Card className="bg-slate-800 border-slate-700 mb-6">
      <CardHeader>
        <CardTitle className="text-white">Background Presets</CardTitle>
        <CardDescription>Choose a background to showcase your glass effect</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {BACKGROUND_OPTIONS.map((bg) => (
            <button
              key={bg.id}
              onClick={() => onSelectPreset(bg.id)}
              className={`relative group cursor-pointer transition-all duration-200 ${
                selectedPreset === bg.id ? "ring-2 ring-cyan-400" : ""
              }`}
            >
              <div className={`w-full h-24 rounded-lg ${bg.class} border-2 ${
                selectedPreset === bg.id ? "border-cyan-400" : "border-slate-600"
              } transition-all duration-200 group-hover:border-cyan-300 group-hover:ring-1 group-hover:ring-cyan-300`} />
              <p className="text-xs text-slate-300 mt-2 text-center">{bg.name}</p>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
