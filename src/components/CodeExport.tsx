"use client"

import React, { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"
import { GlassState } from "./GlassEffectEditor"

interface CodeExportProps {
  glassState: GlassState
}

export default function CodeExport({ glassState }: CodeExportProps) {
  const [copied, setCopied] = useState(false)
  const [codeType, setCodeType] = useState<"css" | "tailwind">("css")

  const generateCSS = () => {
    return `/* Glass Effect CSS */
.glass-effect {
  background-color: ${glassState.backgroundColor};
  background-color: ${glassState.backgroundColor}${Math.round(glassState.opacity * 255).toString(16).padStart(2, '0')};
  border: ${glassState.borderWidth}px solid ${glassState.borderColor};
  border-color: ${glassState.borderColor}${Math.round(glassState.borderOpacity * 255).toString(16).padStart(2, '0')};
  border-radius: ${glassState.borderRadius}px;
  backdrop-filter: blur(${glassState.blur}px);
  -webkit-backdrop-filter: blur(${glassState.blur}px);
  box-shadow: 0 8px ${Math.min(glassState.shadowIntensity * 2, 100)}px rgba(0, 0, 0, ${(Math.min(glassState.shadowIntensity / 100, 0.5)).toFixed(2)});
}`
  }

  const generateTailwind = () => {
    // Convert values to approximate Tailwind classes where possible
    const blurMap: Record<number, string> = {
      0: "backdrop-blur-none",
      5: "backdrop-blur-sm",
      10: "backdrop-blur",
      15: "backdrop-blur-md",
      20: "backdrop-blur-lg",
      25: "backdrop-blur-xl",
      30: "backdrop-blur-2xl",
    }

    const radiusMap: Record<number, string> = {
      0: "rounded-none",
      5: "rounded-sm",
      10: "rounded",
      15: "rounded-md",
      20: "rounded-lg",
      25: "rounded-xl",
      30: "rounded-2xl",
      50: "rounded-3xl",
    }

    const blurClass = blurMap[glassState.blur] || `backdrop-blur-[${glassState.blur}px]`
    const radiusClass = radiusMap[glassState.borderRadius] || `rounded-[${glassState.borderRadius}px]`

    return `<!-- Glass Effect with Tailwind -->
<div class="${blurClass} ${radiusClass} border border-opacity-20 backdrop-blur shadow-lg"
     style="
       background-color: ${glassState.backgroundColor}${Math.round(glassState.opacity * 255).toString(16).padStart(2, '0')};
       border-color: ${glassState.borderColor};
       border-width: ${glassState.borderWidth}px;
     ">
  <!-- Your content here -->
</div>

<!-- Alternative with inline CSS -->
<div class="backdrop-blur rounded-lg"
     style="
       background-color: ${glassState.backgroundColor}${Math.round(glassState.opacity * 255).toString(16).padStart(2, '0')};
       border: ${glassState.borderWidth}px solid ${glassState.borderColor}${Math.round(glassState.borderOpacity * 255).toString(16).padStart(2, '0')};
       border-radius: ${glassState.borderRadius}px;
       box-shadow: 0 8px ${Math.min(glassState.shadowIntensity * 2, 100)}px rgba(0, 0, 0, ${(Math.min(glassState.shadowIntensity / 100, 0.5)).toFixed(2)});
     ">
</div>`
  }

  const code = codeType === "css" ? generateCSS() : generateTailwind()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-white">Code Export</CardTitle>
            <CardDescription>Copy the code to use in your project</CardDescription>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setCodeType("css")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                codeType === "css"
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
            >
              CSS
            </button>
            <button
              onClick={() => setCodeType("tailwind")}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                codeType === "tailwind"
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
            >
              Tailwind/HTML
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="bg-slate-900 rounded-lg p-4 mb-4 overflow-x-auto">
          <pre className="text-slate-300 text-sm font-mono">{code}</pre>
        </div>
        <Button
          onClick={handleCopy}
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white"
        >
          {copied ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="mr-2 h-4 w-4" />
              Copy Code
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
