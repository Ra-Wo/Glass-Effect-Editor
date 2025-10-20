"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ThemeToggle({ className }: { className?: string }) {
  const [mounted, setMounted] = React.useState(false)
  const { theme, setTheme, resolvedTheme } = useTheme()
  
  React.useEffect(() => {
    setMounted(true)
  }, [])
  
  const isDark = (resolvedTheme ?? theme) === "dark"

  // Render a placeholder with no theme-dependent styles until mounted
  if (!mounted) {
    return (
      <Button
        variant="outline"
        size="icon"
        aria-label="Toggle theme"
        disabled
        className={className}
      >
        <Sun className="h-4 w-4" />
        <Moon className="h-4 w-4" />
      </Button>
    )
  }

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

