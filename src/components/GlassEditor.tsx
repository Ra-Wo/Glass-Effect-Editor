"use client";

import React, { useState } from "react";
import Image from "next/image";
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
  const [mode, setMode] = useState<"light" | "dark">("light");
  const [lightConfig, setLightConfig] = useState<GlassConfig>({
    blur: 12,
    backgroundOpacity: 15,
    borderOpacity: 20,
    borderWidth: 1,
    borderRadius: 16,
    backgroundColor: "#ffffff",
  });

  const [darkConfig, setDarkConfig] = useState<GlassConfig>({
    blur: 12,
    backgroundOpacity: 15,
    borderOpacity: 20,
    borderWidth: 1,
    borderRadius: 16,
    backgroundColor: "#1a1a1a",
  });

  const config = mode === "light" ? lightConfig : darkConfig;
  const setConfig = mode === "light" ? setLightConfig : setDarkConfig;

  const defaultLightConfig: GlassConfig = {
    blur: 12,
    backgroundOpacity: 15,
    borderOpacity: 20,
    borderWidth: 1,
    borderRadius: 16,
    backgroundColor: "#ffffff",
  };

  const defaultDarkConfig: GlassConfig = {
    blur: 12,
    backgroundOpacity: 15,
    borderOpacity: 20,
    borderWidth: 1,
    borderRadius: 16,
    backgroundColor: "#1a1a1a",
  };

  const handleReset = () => {
    if (mode === "light") {
      setLightConfig(defaultLightConfig);
    } else {
      setDarkConfig(defaultDarkConfig);
    }
  };

  // Generate CSS string from config
  const generateCSS = (cfg: GlassConfig = config) => {
    return `backdrop-filter: blur(${cfg.blur}px);
background: ${hexToRgba(
      cfg.backgroundColor,
      cfg.backgroundOpacity / 100
    )};
border: ${cfg.borderWidth}px solid ${hexToRgba(
      cfg.backgroundColor,
      cfg.borderOpacity / 100
    )};
border-radius: ${cfg.borderRadius}px;`;
  };

  // Generate JSON config
  const generateJSON = () => {
    return JSON.stringify(
      {
        light: {
          blur: `${lightConfig.blur}px`,
          background: hexToRgba(
            lightConfig.backgroundColor,
            lightConfig.backgroundOpacity / 100
          ),
          border: {
            width: `${lightConfig.borderWidth}px`,
            color: hexToRgba(lightConfig.backgroundColor, lightConfig.borderOpacity / 100),
          },
          borderRadius: `${lightConfig.borderRadius}px`,
          css: generateCSS(lightConfig),
        },
        dark: {
          blur: `${darkConfig.blur}px`,
          background: hexToRgba(
            darkConfig.backgroundColor,
            darkConfig.backgroundOpacity / 100
          ),
          border: {
            width: `${darkConfig.borderWidth}px`,
            color: hexToRgba(darkConfig.backgroundColor, darkConfig.borderOpacity / 100),
          },
          borderRadius: `${darkConfig.borderRadius}px`,
          css: generateCSS(darkConfig),
        },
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
        
        {/* Mode Toggle */}
        <div className="flex justify-center gap-2">
          <Button
            variant={mode === "light" ? "default" : "outline"}
            onClick={() => setMode("light")}
            className="gap-2"
          >
            ☀️ Light Mode
          </Button>
          <Button
            variant={mode === "dark" ? "default" : "outline"}
            onClick={() => setMode("dark")}
            className="gap-2"
          >
            🌙 Dark Mode
          </Button>
        </div>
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
            <CardContent className="space-y-6">
              {/* Main Preview - Visa Card */}
              <div className="relative min-h-[300px] rounded-lg overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-blue-600 p-8 flex items-center justify-center">
                <div
                  className={cn("w-full max-w-sm h-56 transition-all duration-300 flex flex-col justify-between p-6")}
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
                  {/* Card Header with Visa Logo */}
                  <div className="flex justify-between items-start">
                    <div className="w-16 h-12 flex items-center justify-center">
                      <Image 
                        src="/visa-logo.svg" 
                        alt="Visa" 
                        width={64}
                        height={48}
                        className="drop-shadow-lg"
                      />
                    </div>
                  </div>

                  {/* Card Number */}
                  <div className="space-y-4">
                    <div className="text-white drop-shadow-lg">
                      <p className="text-xs opacity-70 mb-2">Card Number</p>
                      <p className="text-2xl font-mono tracking-widest">4532 •••• •••• 1234</p>
                    </div>

                    {/* Card Details */}
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-white/70 drop-shadow">CARDHOLDER</p>
                        <p className="text-sm font-semibold text-white drop-shadow-lg">JOHN DOE</p>
                      </div>
                      <div>
                        <p className="text-xs text-white/70 drop-shadow">EXPIRES</p>
                        <p className="text-sm font-semibold text-white drop-shadow-lg">12/28</p>
                      </div>
                      <div>
                        <p className="text-xs text-white/70 drop-shadow">CVV</p>
                        <p className="text-sm font-semibold text-white drop-shadow-lg">•••</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Component Showcase Grid */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold">Component Examples</h4>
                <div className="grid grid-cols-2 gap-3">
                  {/* Card Component */}
                  <div className="relative h-24 rounded-lg overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-3 flex flex-col justify-center">
                    <div
                      className="p-3 rounded h-full flex flex-col justify-center"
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
                      <p className="text-xs font-semibold text-white drop-shadow">Card</p>
                      <p className="text-xs text-white/80 drop-shadow">Glass style</p>
                    </div>
                  </div>

                  {/* Button Component */}
                  <div className="relative h-24 rounded-lg overflow-hidden bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 p-3 flex items-center justify-center">
                    <button
                      className="px-4 py-2 text-xs font-medium text-white transition-all duration-300"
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
                      Glass Button
                    </button>
                  </div>

                  {/* Modal Component */}
                  <div className="relative h-24 rounded-lg overflow-hidden bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 p-3 flex items-center">
                    <div
                      className="p-2 w-full rounded"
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
                      <p className="text-xs font-semibold text-white drop-shadow">Modal</p>
                      <p className="text-xs text-white/80 drop-shadow">Dialog content</p>
                    </div>
                  </div>

                  {/* Navigation Component */}
                  <div className="relative h-24 rounded-lg overflow-hidden bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 p-3 flex items-end">
                    <nav
                      className="w-full p-2 rounded flex gap-2 justify-around"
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
                      <span className="text-xs text-white drop-shadow">Home</span>
                      <span className="text-xs text-white drop-shadow">About</span>
                      <span className="text-xs text-white drop-shadow">Contact</span>
                    </nav>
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
