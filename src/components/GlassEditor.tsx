"use client";

import React, { useState } from "react";
import { HexColorPicker } from "react-colorful";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { CodeBlock } from "@/components/ui/code-block";

type GlassConfig = {
  blur: number;
  backgroundOpacity: number;
  borderOpacity: number;
  borderWidth: number;
  borderRadius: number;
  backgroundColor: string;
};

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
    backgroundColor: "#ffffff",
  });

  const defaultConfig: GlassConfig = {
    blur: 12,
    backgroundOpacity: 15,
    borderOpacity: 20,
    borderWidth: 1,
    borderRadius: 16,
    backgroundColor: "#ffffff",
  };

  const handleReset = () => {
    setConfig(defaultConfig);
  };

  // Generate CSS string from config
  const generateCSS = () => {
    return `backdrop-filter: blur(${config.blur}px);
background: ${hexToRgba(
      config.backgroundColor,
      config.backgroundOpacity / 100
    )};
border: ${config.borderWidth}px solid ${hexToRgba(
      config.backgroundColor,
      config.borderOpacity / 100
    )};
border-radius: ${config.borderRadius}px;`;
  };

  // Generate Tailwind classes
  const generateTailwindClasses = () => {
    const blurClass = `blur-[${config.blur}px]`;
    const bgClass = `bg-[${hexToRgba(
      config.backgroundColor,
      config.backgroundOpacity / 100
    )}]`;
    const borderClass = `border-[${config.borderWidth}px] border-[${hexToRgba(
      config.backgroundColor,
      config.borderOpacity / 100
    )}]`;
    const radiusClass = `rounded-[${config.borderRadius}px]`;

    return {
      className: `${bgClass} backdrop-${blurClass} ${borderClass} ${radiusClass}`,
      individual: {
        blur: blurClass,
        background: bgClass,
        border: borderClass,
        borderRadius: radiusClass,
      },
    };
  };

  // Generate JSON config
  const generateJSON = () => {
    return JSON.stringify(
      {
        blur: `${config.blur}px`,
        background: hexToRgba(
          config.backgroundColor,
          config.backgroundOpacity / 100
        ),
        border: {
          width: `${config.borderWidth}px`,
          color: hexToRgba(config.backgroundColor, config.borderOpacity / 100),
        },
        borderRadius: `${config.borderRadius}px`,
        css: generateCSS(),
        tailwind: generateTailwindClasses(),
      },
      null,
      2
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
          🎨 Glass Effect Editor
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
          Design your perfect glassmorphism style. Adjust properties in
          real-time and export the code.
        </p>
      </div>

      {/* Main Editor Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Controls */}
        <Card>
          <CardHeader>
            <CardTitle>Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Blur Control */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label>Backdrop Blur</Label>
                <span className="text-sm font-mono text-muted-foreground">
                  {config.blur}px
                </span>
              </div>
              <Slider
                value={[config.blur]}
                onValueChange={(val: number[]) =>
                  setConfig({ ...config, blur: val[0] })
                }
                min={0}
                max={40}
                step={1}
              />
            </div>

            {/* Background Opacity */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label>Background Opacity</Label>
                <span className="text-sm font-mono text-muted-foreground">
                  {config.backgroundOpacity}%
                </span>
              </div>
              <Slider
                value={[config.backgroundOpacity]}
                onValueChange={(val: number[]) =>
                  setConfig({ ...config, backgroundOpacity: val[0] })
                }
                min={0}
                max={100}
                step={1}
              />
            </div>

            {/* Background Color */}
            <div className="space-y-2">
              <Label>Background Color</Label>
              <div className="space-y-3 p-4 bg-muted rounded-lg">
                <HexColorPicker
                  color={config.backgroundColor}
                  onChange={(color) =>
                    setConfig({ ...config, backgroundColor: color })
                  }
                  style={{ width: "100%", height: "150px" }}
                />
                <Input
                  type="text"
                  value={config.backgroundColor}
                  onChange={(e) =>
                    setConfig({ ...config, backgroundColor: e.target.value })
                  }
                  placeholder="#ffffff"
                  className="font-mono text-sm"
                />
              </div>
            </div>

            {/* Border Opacity */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label>Border Opacity</Label>
                <span className="text-sm font-mono text-muted-foreground">
                  {config.borderOpacity}%
                </span>
              </div>
              <Slider
                value={[config.borderOpacity]}
                onValueChange={(val: number[]) =>
                  setConfig({ ...config, borderOpacity: val[0] })
                }
                min={0}
                max={100}
                step={1}
              />
            </div>

            {/* Border Width */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label>Border Width</Label>
                <span className="text-sm font-mono text-muted-foreground">
                  {config.borderWidth}px
                </span>
              </div>
              <Slider
                value={[config.borderWidth]}
                onValueChange={(val: number[]) =>
                  setConfig({ ...config, borderWidth: val[0] })
                }
                min={0}
                max={8}
                step={1}
              />
            </div>

            {/* Border Radius */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label>Border Radius</Label>
                <span className="text-sm font-mono text-muted-foreground">
                  {config.borderRadius}px
                </span>
              </div>
              <Slider
                value={[config.borderRadius]}
                onValueChange={(val: number[]) =>
                  setConfig({ ...config, borderRadius: val[0] })
                }
                min={0}
                max={48}
                step={1}
              />
            </div>

            {/* Preset Buttons */}
            <div className="pt-4 space-y-2">
              <Label>Quick Presets</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 8,
                      backgroundOpacity: 10,
                      borderOpacity: 10,
                      borderWidth: 1,
                      borderRadius: 16,
                      backgroundColor: "#ffffff",
                    })
                  }
                >
                  ✨ Subtle
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 6,
                      backgroundOpacity: 5,
                      borderOpacity: 8,
                      borderWidth: 1,
                      borderRadius: 12,
                      backgroundColor: "#ffffff",
                    })
                  }
                >
                  🌫️ Ultra Light
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 12,
                      backgroundOpacity: 15,
                      borderOpacity: 20,
                      borderWidth: 1,
                      borderRadius: 16,
                      backgroundColor: "#ffffff",
                    })
                  }
                >
                  🪟 Classic
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 16,
                      backgroundOpacity: 20,
                      borderOpacity: 30,
                      borderWidth: 2,
                      borderRadius: 24,
                      backgroundColor: "#ffffff",
                    })
                  }
                >
                  ❄️ Heavy Frost
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 12,
                      backgroundOpacity: 15,
                      borderOpacity: 50,
                      borderWidth: 2,
                      borderRadius: 20,
                      backgroundColor: "#a855f7",
                    })
                  }
                >
                  💜 Purple Vibe
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 14,
                      backgroundOpacity: 18,
                      borderOpacity: 45,
                      borderWidth: 2,
                      borderRadius: 20,
                      backgroundColor: "#3b82f6",
                    })
                  }
                >
                  💎 Blue Glass
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 20,
                      backgroundOpacity: 8,
                      borderOpacity: 60,
                      borderWidth: 2,
                      borderRadius: 16,
                      backgroundColor: "#ec4899",
                    })
                  }
                >
                  🌸 Pink Neon
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 18,
                      backgroundOpacity: 12,
                      borderOpacity: 55,
                      borderWidth: 2,
                      borderRadius: 18,
                      backgroundColor: "#06b6d4",
                    })
                  }
                >
                  🌊 Cyan Glow
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 10,
                      backgroundOpacity: 25,
                      borderOpacity: 35,
                      borderWidth: 1,
                      borderRadius: 14,
                      backgroundColor: "#10b981",
                    })
                  }
                >
                  🌿 Emerald
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 15,
                      backgroundOpacity: 22,
                      borderOpacity: 40,
                      borderWidth: 2,
                      borderRadius: 22,
                      backgroundColor: "#f59e0b",
                    })
                  }
                >
                  🔥 Amber Warm
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 24,
                      backgroundOpacity: 30,
                      borderOpacity: 45,
                      borderWidth: 2,
                      borderRadius: 28,
                      backgroundColor: "#ffffff",
                    })
                  }
                >
                  🌐 Ultra Blur
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setConfig({
                      blur: 0,
                      backgroundOpacity: 40,
                      borderOpacity: 30,
                      borderWidth: 1,
                      borderRadius: 12,
                      backgroundColor: "#ffffff",
                    })
                  }
                >
                  🚫 No Blur
                </Button>
              </div>
            </div>

            {/* Reset Button */}
            <div className="pt-2">
              <Button
                variant="destructive"
                className="w-full"
                onClick={handleReset}
              >
                ↻ Reset to Default
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Right: Preview & Code */}
        <div className="space-y-6">
          {/* Live Preview */}
          <Card>
            <CardHeader>
              <CardTitle>Live Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative min-h-[300px] rounded-lg overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 p-8 flex items-center justify-center">
                <div
                  className={cn("p-8 transition-all duration-300")}
                  style={{
                    backdropFilter: `blur(${config.blur}px)`,
                    WebkitBackdropFilter: `blur(${config.blur}px)`,
                    background: hexToRgba(
                      config.backgroundColor,
                      config.backgroundOpacity / 100
                    ),
                    border: `${config.borderWidth}px solid ${hexToRgba(
                      config.backgroundColor,
                      config.borderOpacity / 100
                    )}`,
                    borderRadius: `${config.borderRadius}px`,
                  }}
                >
                  <div className="space-y-3 text-center">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg">
                      Glass Effect
                    </h3>
                    <p className="text-white drop-shadow-md max-w-xs">
                      This is your custom glassmorphism style.
                    </p>
                    <div className="flex gap-2 justify-center pt-2">
                      <span className="px-3 py-1 rounded-full text-xs bg-black/30 text-white font-medium backdrop-blur-sm">
                        Blur: {config.blur}px
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs bg-black/30 text-white font-medium backdrop-blur-sm">
                        Opacity: {config.backgroundOpacity}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CSS Code */}
          <CodeBlock code={generateCSS()} language="css" className="border"/>

          {/* JSON Config */}
          <CodeBlock code={generateJSON()} language="json" className="border"/>
        </div>
      </div>
    </div>
  );
}

// Helper function to convert hex to rgba
function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
