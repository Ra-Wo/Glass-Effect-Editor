"use client"

import { useState, useEffect } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"
import hljs from "highlight.js"
import "highlight.js/styles/atom-one-dark.css"

export interface CodeBlockProps {
  code: string
  language?: string
  showLineNumbers?: boolean
  className?: string
}

export function CodeBlock({
  code,
  language = "bash",
  showLineNumbers = true,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const [highlightedCode, setHighlightedCode] = useState("")

  useEffect(() => {
    try {
      const highlighted = hljs.highlight(code, { language, ignoreIllegals: true }).value
      setHighlightedCode(highlighted)
    } catch {
      setHighlightedCode(code)
    }
  }, [code, language])

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  const lines = highlightedCode.split("\n")

  return (
    <div className={cn("relative group rounded-lg overflow-hidden", className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card">
        <span className="text-xs font-mono text-muted-foreground">{language}</span>
        <button
          onClick={copyToClipboard}
          className="inline-flex items-center justify-center w-8 h-8 rounded text-foreground hover:text-foreground hover:bg-muted transition-colors"
          title={copied ? "Copied!" : "Copy"}
        >
          {copied ? (
            <Check className="w-4 h-4" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Code Content */}
      <pre className="p-4 overflow-x-auto bg-card">
        <code className={cn("text-sm font-mono", {
          "flex": showLineNumbers,
        })}>
          {showLineNumbers ? (
            <>
              <div className="mr-4 flex flex-col select-none text-zinc-600 border-r dark:border-zinc-700 pr-4">
                {lines.map((_, i) => (
                  <span className="text-muted-foreground" key={i}>{i + 1}</span>
                ))}
              </div>
              <div>
                {lines.map((line, i) => (
                  <div key={i} dangerouslySetInnerHTML={{ __html: line }} />
                ))}
              </div>
            </>
          ) : (
            <div dangerouslySetInnerHTML={{ __html: highlightedCode }} />
          )}
        </code>
      </pre>
    </div>
  )
}
