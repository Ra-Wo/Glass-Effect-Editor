"use client"

import GlassEditor from "@/components/GlassEditor"
import ThemeToggle from "@/components/ThemeToggle"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <main className="flex flex-col gap-8 items-center w-full p-4 sm:p-8 pb-20">
        <div className="w-full max-w-7xl flex justify-between items-center">
          {/* Tab Navigation */}
          <Tabs defaultValue="editor" className="w-auto">
            <TabsList>
              <TabsTrigger value="editor">🎨 Editor</TabsTrigger>
            </TabsList>
          </Tabs>

          <ThemeToggle />
        </div>
        
        {/* Content */}
        <Tabs defaultValue="editor" className="w-full max-w-7xl">
          <TabsContent value="editor" className="w-full">
            <GlassEditor />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
