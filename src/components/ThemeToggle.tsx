"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const isDark = (resolvedTheme ?? theme) === "dark"

  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={className}
    >
      <Sun className="h-4 w-4" style={{ display: isDark ? "none" : "block" }} />
      <Moon className="h-4 w-4" style={{ display: !isDark ? "none" : "block" }} />
    </Button>
  )
}

export default ThemeToggle

