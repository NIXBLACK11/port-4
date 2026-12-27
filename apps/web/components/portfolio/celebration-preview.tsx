"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import {
  PartyPopper,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from "lucide-react"

import {
  celebrationAnimations,
  celebrationModeAvailable,
  celebrationNames,
  celebrationPreviewInterval,
  type CelebrationAnimation,
} from "@/lib/celebrations"

type Preview = {
  animation: CelebrationAnimation
  index: number
  paused: boolean
  stop: () => void
}

type ModeContext = {
  preview: Preview | null
  enabled: boolean
  toggle: () => void
}

const PreviewContext = createContext<ModeContext | null>(null)

export function useCelebrationPreview() {
  return useContext(PreviewContext)?.preview ?? null
}

export function CelebrationModeToggle() {
  const mode = useContext(PreviewContext)
  if (!mode || !celebrationModeAvailable) return null

  return (
    <button
      id="celebration-mode-toggle"
      type="button"
      className={`line-solid flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg border px-2 text-xs transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring ${mode.enabled ? "bg-secondary text-foreground" : "bg-background text-muted-foreground"}`}
      aria-label="Celebration mode"
      aria-pressed={mode.enabled}
      aria-expanded={mode.enabled}
      aria-controls="celebration-mode-controls"
      title="Explore celebrations"
      onClick={mode.toggle}
    >
      <PartyPopper
        className={`size-3.5 ${mode.enabled ? "text-amber-500" : ""}`}
      />
    </button>
  )
}

export function CelebrationPreviewProvider({
  children,
}: {
  children: ReactNode
}) {
  const [enabled, setEnabled] = useState(false)
  const [playing, setPlaying] = useState(true)
  const [index, setIndex] = useState(0)
  const active = celebrationModeAvailable && enabled
  const animation = celebrationAnimations[index] ?? celebrationAnimations[0]

  function stop() {
    setEnabled(false)
    document
      .getElementById("celebration-mode-toggle")
      ?.focus({ preventScroll: true })
  }

  function toggle() {
    if (!celebrationModeAvailable) return
    setPlaying(true)
    setEnabled((current) => !current)
  }

  useEffect(() => {
    if (!active || !playing) return
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setIndex((current) => (current + 1) % celebrationAnimations.length)
      }
    }, celebrationPreviewInterval)
    return () => window.clearInterval(interval)
  }, [active, playing, index])

  return (
    <PreviewContext.Provider
      value={{
        preview: active ? { animation, index, paused: !playing, stop } : null,
        enabled: active,
        toggle,
      }}
    >
      {children}
      {active && (
        <div
          id="celebration-mode-controls"
          className="fixed bottom-4 left-1/2 z-[60] flex w-[calc(100vw_-_24px)] max-w-xl -translate-x-1/2 flex-col items-center gap-2 rounded-2xl border bg-popover px-3 py-2 text-popover-foreground shadow-lg sm:w-auto sm:max-w-[calc(100vw_-_24px)] sm:flex-row sm:gap-3 sm:rounded-full"
          role="region"
          aria-label="Celebration controls"
        >
          <div className="flex w-full min-w-0 items-center justify-between gap-3 sm:w-auto">
            <span className="min-w-0 truncate font-mono text-[11px]">
              {index + 1}/{celebrationAnimations.length} ·{" "}
              {celebrationNames[animation]}
            </span>
            <span className="shrink-0 text-[10px] text-muted-foreground">
              {celebrationPreviewInterval / 1000}s
            </span>
          </div>
          <div className="flex shrink-0 items-center justify-center gap-1.5">
            <button
              className="flex h-7 shrink-0 items-center gap-1 rounded-full px-2 text-[11px] hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
              type="button"
              aria-label="Previous animation"
              onClick={() =>
                setIndex(
                  (current) =>
                    (current - 1 + celebrationAnimations.length) %
                    celebrationAnimations.length
                )
              }
            >
              <SkipBack className="size-3.5" />
              Previous
            </button>
            <button
              className="flex size-7 shrink-0 items-center justify-center rounded-full hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
              type="button"
              aria-label={
                playing ? "Pause celebrations" : "Resume celebrations"
              }
              onClick={() => setPlaying((current) => !current)}
            >
              {playing ? (
                <Pause className="size-3.5" />
              ) : (
                <Play className="size-3.5" />
              )}
            </button>
            <button
              className="flex h-7 shrink-0 items-center gap-1 rounded-full px-2 text-[11px] hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
              type="button"
              aria-label="Next animation"
              onClick={() =>
                setIndex(
                  (current) => (current + 1) % celebrationAnimations.length
                )
              }
            >
              <SkipForward className="size-3.5" />
              Next
            </button>
            <button
              className="flex size-7 shrink-0 items-center justify-center rounded-full hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
              type="button"
              aria-label="Exit celebration mode"
              onClick={stop}
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>
      )}
    </PreviewContext.Provider>
  )
}
