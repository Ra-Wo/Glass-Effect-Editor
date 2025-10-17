"use client"

import { useState } from "react"
import GlassStyleShowcase from "@/components/GlassStyleShowcase"
import GlassEditor from "@/components/GlassEditor"
import ThemeToggle from "@/components/ThemeToggle"
import { cn } from "@/lib/utils"

export default function Home() {
  const [activeTab, setActiveTab] = useState<"showcase" | "editor">("editor")

  return (
    <div className="font-sans min-h-screen p-4 sm:p-8 pb-20">
      {/* Background gradient for better glass effect visibility */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 dark:from-gray-800 dark:via-gray-900 dark:to-black" />
      
      <main className="flex flex-col gap-8 items-center w-full">
        <div className="w-full max-w-7xl flex justify-between items-center">
          {/* Tab Navigation */}
          <div className="flex gap-2 p-1 rounded-xl bg-white/30 dark:bg-white/10 backdrop-blur-md border border-white/30 dark:border-white/20">
            <button
              onClick={() => setActiveTab("editor")}
              className={cn(
                "px-6 py-2.5 rounded-lg text-sm font-medium transition-all",
                activeTab === "editor"
                  ? "bg-white/60 text-gray-900 dark:bg-white/25 dark:text-white"
                  : "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white/40 dark:hover:bg-white/10"
              )}
            >
              🎨 Editor
            </button>
            <button
              onClick={() => setActiveTab("showcase")}
              className={cn(
                "px-6 py-2.5 rounded-lg text-sm font-medium transition-all",
                activeTab === "showcase"
                  ? "bg-white/60 text-gray-900 dark:bg-white/25 dark:text-white"
                  : "text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white/40 dark:hover:bg-white/10"
              )}
            >
              ✨ Showcase
            </button>
          </div>

          <ThemeToggle />
        </div>
        
        {/* Content */}
        {activeTab === "editor" ? <GlassEditor /> : <GlassStyleShowcase />}
      </main>
    </div>
  );
}
