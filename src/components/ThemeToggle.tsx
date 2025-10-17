"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const isDark = (resolvedTheme ?? theme) === "dark"

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-md",
        "border border-border/70",
        "bg-background/60 backdrop-blur supports-backdrop-blur:backdrop-blur",
        "shadow-sm hover:bg-foreground/5",
        "transition-colors",
        className
      )}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <Sun className={cn("h-4 w-4", isDark && "hidden")} />
      <Moon className={cn("h-4 w-4", !isDark && "hidden")} />
    </button>
  )
}

export default ThemeToggle
