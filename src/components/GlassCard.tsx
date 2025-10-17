import React from "react"
import { cn } from "@/lib/utils"

type GlassCardProps = {
  children: React.ReactNode
  className?: string
  'aria-label'?: string
}

/**
 * GlassCard - a small, accessible glassmorphic card component.
 * Uses backdrop-filter for the frosted look and a subtle border/shadow for depth.
 * Falls back to a semi-opaque background on browsers that don't support backdrop-filter.
 */
export function GlassCard({ children, className, ...props }: GlassCardProps) {
  return (
    <div
      role="group"
      {...props}
      className={cn(
        "relative w-full max-w-xl rounded-xl border border-white/10",
        "bg-white/40 dark:bg-black/30",
        "backdrop-blur-md supports-backdrop-blur:backdrop-blur-md",
        "shadow-lg shadow-black/20",
        "p-6",
        className
      )}
    >
      {/* subtle highlight */}
      <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/5" />
      <div className="relative">{children}</div>
    </div>
  )
}

export default GlassCard
