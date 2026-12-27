"use client"

import { useEffect, useRef, useState, type CSSProperties } from "react"

import { usePortfolioLanguage } from "@/components/portfolio/shell"
import {
  claimCelebrationIntro,
  celebrationNames,
  type CelebrationAnimation,
} from "@/lib/celebrations"
import { FestivalScene } from "./festival-scenes"
import { useCelebrationPreview } from "./celebration-preview"
import styles from "./celebrations.module.css"

const labels = {
  en: "India time. Hover or tap for today's celebration.",
  hi: "Bharat ka samay. Aaj ke celebration ke liye hover ya tap karein.",
  ja: "インド時間。ホバーまたはタップで今日のお祝い。",
}

export function TimeCelebration({
  time,
  date,
  animation,
}: {
  time: string
  date: string
  animation: CelebrationAnimation | null
}) {
  const { language } = usePortfolioLanguage()
  const preview = useCelebrationPreview()
  const previewing = preview !== null
  const next = useRef(0)
  const introduced = useRef<string | null>(null)
  const [celebration, setCelebration] = useState<{
    animation: CelebrationAnimation
    id: number
  } | null>(null)

  useEffect(() => {
    if (previewing) {
      const frame = window.requestAnimationFrame(() => setCelebration(null))
      return () => window.cancelAnimationFrame(frame)
    }
    if (!animation || !date) return
    const activeAnimation = animation
    const visit = `${date}:${animation}`
    let frame: number | undefined

    function introduce() {
      if (
        document.visibilityState !== "visible" ||
        introduced.current === visit
      )
        return
      if (frame !== undefined) window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(() => {
        if (
          document.visibilityState !== "visible" ||
          introduced.current === visit
        )
          return
        introduced.current = visit
        if (
          !claimCelebrationIntro(
            date,
            activeAnimation,
            () => window.localStorage
          )
        )
          return
        setCelebration({ animation: activeAnimation, id: next.current++ })
      })
    }

    introduce()
    document.addEventListener("visibilitychange", introduce)
    return () => {
      document.removeEventListener("visibilitychange", introduce)
      if (frame !== undefined) window.cancelAnimationFrame(frame)
    }
  }, [animation, date, previewing])

  function celebrate() {
    if (!animation || previewing) return
    introduced.current = `${date}:${animation}`
    claimCelebrationIntro(date, animation, () => window.localStorage)
    const id = next.current++
    setCelebration({ animation, id })
  }

  const activeAnimation =
    preview?.animation ??
    (celebration?.animation === animation ? animation : null)

  if (!animation && !preview) {
    return <span suppressHydrationWarning>{time}</span>
  }

  return (
    <span
      className={styles.anchor}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") celebrate()
      }}
    >
      <button
        type="button"
        className={styles.time}
        aria-label={`${time}. ${preview ? `Celebration mode: ${celebrationNames[preview.animation]}` : labels[language]}`}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) celebrate()
        }}
        onClick={celebrate}
        onKeyDown={(event) => {
          if (event.key === "Escape") setCelebration(null)
          if (event.key === "Escape") preview?.stop()
        }}
      >
        <span suppressHydrationWarning>{time}</span>
      </button>
      {activeAnimation && (
        <span
          key={preview ? `preview-${preview.index}` : celebration?.id}
          className={`${styles.celebration} ${preview ? styles.previewPlayback : ""}`}
          data-paused={preview?.paused}
          aria-hidden="true"
          onAnimationEnd={(event) => {
            if (!preview && event.target === event.currentTarget)
              setCelebration(null)
          }}
        >
          <CelebrationArtwork animation={activeAnimation} />
        </span>
      )}
    </span>
  )
}

export function CelebrationArtwork({
  animation,
}: {
  animation: CelebrationAnimation
}) {
  if (animation === "sleigh") return <Sleigh />
  if (animation === "rocket") return <Rocket />
  return <FestivalScene animation={animation} />
}

function Sleigh() {
  return (
    <svg className={styles.art} viewBox="-60 -36 300 72" fill="none">
      {Array.from({ length: 16 }, (_, i) => (
        <circle
          key={i}
          className={styles.snow}
          cx={40 + ((i * 17) % 180)}
          cy={-12 + ((i * 7) % 24)}
          r={i % 3 === 0 ? 2 : 1.2}
          fill={i % 3 === 0 ? "#d5b66f" : "#91bdb7"}
          style={{ "--delay": `${0.15 + i * 0.07}s` } as CSSProperties}
        />
      ))}
      <g className={styles.sleigh}>
        <path
          d="M-48 7q-18 4-25 0m20 9-13 3m7-23-13-3"
          stroke="#d8bc79"
          strokeWidth="1.5"
          strokeLinecap="round"
          className={styles.trail}
        />
        <text x="-32" y="-14" fontSize="28">
          🎅
        </text>
        <text x="-49" y="-6" fontSize="18">
          🎁
        </text>
        <path d="M-47-6h34l8-9h7L-4 4q-1 7-12 7h-24z" fill="#ed7068" />
        <path
          d="M-44-5h29M-34 14v6m22-9v9m-35 0h40q9 0 12-7"
          stroke="#ffd063"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M0-3q13 6 25-8"
          stroke="#c49e63"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <text x="19" y="-5" fontSize="29" className={styles.reindeer}>
          🦌
        </text>
        <path
          d="m-3-31 2 4 4 1-3 3 .7 4-3.7-2-4 2 .8-4-3-3 4.2-1z"
          fill="#e6c775"
          className={styles.star}
        />
      </g>
    </svg>
  )
}

function Rocket() {
  return (
    <svg className={styles.art} viewBox="-60 -36 300 72" fill="none">
      <g className={styles.rocket}>
        <path
          className={styles.fuse}
          d="M0 1q9 12 3 22"
          stroke="#d6aa6a"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path d="M-7-21h14V1H-7z" fill="#f17f86" />
        <path d="M-7-21 0-33l7 12z" fill="#ffcb55" />
        <path d="m-7-16 14 7m-14 2 14 7" stroke="#f4d9a2" strokeWidth="3" />
        <path
          d="M0 2v20"
          stroke="#aa7959"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          className={styles.flame}
          d="M-4 4Q-8 12 0 20 8 12 4 4Z"
          fill="#ffca4b"
        />
      </g>
      {[
        [110, 0, "#ffca57", 0.95],
        [165, 0, "#fb88ac", 1.25],
        [215, 0, "#b295ff", 1.55],
      ].map(([x, y, color, delay], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <g
            className={styles.firework}
            style={{ color, "--delay": `${delay}s` } as CSSProperties}
          >
            {Array.from({ length: 12 }, (_, ray) => (
              <path
                key={ray}
                d="M0-9v-12m0-4v-2"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                transform={`rotate(${ray * 30})`}
              />
            ))}
            <circle r="3" fill="currentColor" />
          </g>
        </g>
      ))}
      <text className={styles.diya} x="-13" y="10" fontSize="28">
        🪔
      </text>
      {[185, 225].map((x, i) => (
        <text
          key={x}
          className={styles.sparkle}
          x={x}
          y="8"
          fontSize="20"
          style={{ "--delay": `${1.2 + i * 0.3}s` } as CSSProperties}
        >
          ✨
        </text>
      ))}
    </svg>
  )
}
