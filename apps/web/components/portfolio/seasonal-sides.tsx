"use client"

import { useEffect, useId, useState, type CSSProperties } from "react"

import {
  getScheduledAnimation,
  type CelebrationAnimation,
} from "@/lib/celebrations"
import styles from "./seasonal-sides.module.css"
import { useCelebrationPreview } from "./celebration-preview"
import { FestivalSides } from "./festival-side-scenes"

export function SeasonalSides() {
  const preview = useCelebrationPreview()
  const [season, setSeason] = useState<{
    animation: CelebrationAnimation | null
    paused: boolean
  }>({ animation: null, paused: false })

  useEffect(() => {
    function update() {
      setSeason({
        animation: getScheduledAnimation(new Date()),
        paused: document.visibilityState !== "visible",
      })
    }

    update()
    const interval = window.setInterval(update, 30_000)
    document.addEventListener("visibilitychange", update)
    return () => {
      window.clearInterval(interval)
      document.removeEventListener("visibilitychange", update)
    }
  }, [])

  const animation = preview?.animation ?? season.animation
  const paused = season.paused || preview?.paused === true
  if (animation === "sleigh") return <ChristmasSides paused={paused} />
  if (animation === "new-year") return <NewYearSides paused={paused} />
  return animation ? (
    <FestivalSides key={animation} animation={animation} paused={paused} />
  ) : null
}

export function NewYearSides({ paused = false }: { paused?: boolean }) {
  return (
    <div
      className={`${styles.scenery} ${styles.newYear}`}
      data-paused={paused}
      aria-hidden="true"
    >
      {(["left", "right"] as const).map((side) => (
        <div className={`${styles.side} ${styles[side]}`} key={side}>
          <HangingLights party />
          <FallingConfetti offset={side === "left" ? 0 : 9} />
          <div className={styles.character}>
            {side === "left" ? <PartyBalloons /> : <PartyFireworks />}
          </div>
        </div>
      ))}
    </div>
  )
}

export function ChristmasSides({ paused = false }: { paused?: boolean }) {
  return (
    <div className={styles.scenery} data-paused={paused} aria-hidden="true">
      {(["left", "right"] as const).map((side) => (
        <div className={`${styles.side} ${styles[side]}`} key={side}>
          <HangingLights />
          <Snowfall offset={side === "left" ? 0 : 7} />
          <div className={styles.ground} />
          <div className={styles.character}>
            {side === "left" ? <Snowman /> : <ChristmasTree />}
          </div>
        </div>
      ))}
    </div>
  )
}

function Snowfall({ offset }: { offset: number }) {
  return (
    <div className={styles.snowfall}>
      {Array.from({ length: 28 }, (_, index) => {
        const i = index + offset
        const detailed = index % 7 === 0
        return (
          <span
            className={`${styles.flake} ${detailed ? styles.crystal : ""}`}
            key={index}
            style={
              {
                left: `${3 + ((i * 37) % 94)}%`,
                "--size": `${detailed ? 9 : 2 + (i % 3)}px`,
                "--duration": `${10 + (i % 9)}s`,
                "--delay": `${-((i * 1.73) % 25)}s`,
                "--drift": `${-20 + ((i * 13) % 40)}px`,
                "--opacity": 0.3 + (i % 5) * 0.11,
              } as CSSProperties
            }
          >
            {detailed && (
              <svg viewBox="-8 -8 16 16" fill="none">
                {[0, 60, 120].map((angle) => (
                  <path
                    key={angle}
                    d="M0-7V7m-3-12 3 2 3-2m-6 10 3-2 3 2"
                    transform={`rotate(${angle})`}
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                ))}
              </svg>
            )}
          </span>
        )
      })}
    </div>
  )
}

function HangingLights({ party = false }: { party?: boolean }) {
  const colors = party
    ? ["#e6bd68", "#ba9ddc", "#e9a38b", "#e6bd68", "#8bbfae", "#e6bd68"]
    : ["#ef786c", "#f4c75e", "#69b79b", "#f4c75e", "#ef786c", "#69b79b"]
  return (
    <svg className={styles.lights} viewBox="0 0 240 75" fill="none">
      <path
        d="M-8 5Q120 62 248 5"
        stroke="#86a793"
        strokeWidth="1.3"
        opacity=".65"
      />
      {colors.map((color, i) => (
        <g
          key={i}
          transform={`translate(${20 + i * 40} ${16 + [0, 12, 18, 18, 12, 0][i]!})`}
        >
          <path d="M0-2v8" stroke="#86a793" strokeWidth="1.3" />
          <g
            className={styles.bulb}
            style={{ color, "--delay": `${i * -0.65}s` } as CSSProperties}
          >
            <rect x="-2.5" y="5" width="5" height="4" rx="1" fill="#78988a" />
            <ellipse cy="13" rx="4" ry="6" fill="currentColor" />
            <path
              d="M-1 11v3"
              stroke="#fff3cf"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity=".8"
            />
          </g>
        </g>
      ))}
    </svg>
  )
}

function FallingConfetti({ offset }: { offset: number }) {
  const colors = ["#dfb969", "#bb9ade", "#e7a18c", "#83baa9"]
  return (
    <div className={styles.snowfall}>
      {Array.from({ length: 20 }, (_, index) => {
        const i = index + offset
        return (
          <span
            className={styles.confetti}
            key={index}
            style={
              {
                left: `${4 + ((i * 37) % 92)}%`,
                backgroundColor: colors[i % colors.length],
                width: `${3 + (i % 3)}px`,
                height: `${5 + (i % 4)}px`,
                borderRadius: i % 3 === 0 ? "50%" : "1px",
                "--duration": `${11 + (i % 8)}s`,
                "--delay": `${-((i * 1.9) % 25)}s`,
                "--drift": `${-20 + ((i * 13) % 40)}px`,
                "--rotation": `${180 + i * 27}deg`,
              } as CSSProperties
            }
          />
        )
      })}
    </div>
  )
}

function PartyBalloons() {
  return (
    <svg className={styles.illustration} viewBox="0 0 210 270" fill="none">
      <ellipse cx="110" cy="254" rx="53" ry="6" fill="#bfa77e" opacity=".12" />
      <g className={styles.balloons}>
        <path
          d="M62 113q-16 45 43 123m43-128q17 41-43 128m2-164q-19 73-2 164"
          stroke="#cab18a"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <g transform="rotate(-12 60 85)">
          <ellipse cx="60" cy="84" rx="30" ry="39" fill="#b49bd1" />
          <path d="m60 121-5 8h10Z" fill="#a08ac0" />
          <path
            d="M46 60q-8 10-7 19"
            stroke="#dfd2eb"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
        <g transform="rotate(11 149 85)">
          <ellipse cx="149" cy="85" rx="31" ry="40" fill="#e6a08a" />
          <path d="m149 123-5 8h10Z" fill="#d48e7c" />
          <path
            d="M134 59q-8 9-8 19"
            stroke="#f4d3c3"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
        <ellipse cx="107" cy="49" rx="33" ry="43" fill="#e4bf71" />
        <path d="m107 90-5 8h10Z" fill="#d0a65c" />
        <path
          d="M93 20q-9 9-10 22"
          stroke="#f8e7b5"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="m107 29 4.7 9.5 10.5 1.5-7.6 7.4 1.8 10.5-9.4-5-9.4 5 1.8-10.5-7.6-7.4 10.5-1.5Z"
          stroke="#fff0c8"
          strokeWidth="1.3"
        />
      </g>
      <path
        d="m104 234-12 9 13-2 8 7 1-12m-9 4q-14 8-6 16m8-16q13 8 6 17"
        stroke="#c3a172"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [34, 166],
        [167, 175],
        [73, 200],
      ].map(([x, y], i) => (
        <path
          className={styles.partyTwinkle}
          key={i}
          d="M-4 0h8M0-4v8"
          transform={`translate(${x} ${y})`}
          stroke="#d7b66c"
          strokeWidth="1.5"
          strokeLinecap="round"
          style={{ "--delay": `${i * -0.8}s` } as CSSProperties}
        />
      ))}
    </svg>
  )
}

function PartyFireworks() {
  const colors = ["#e3b96b", "#b497ce", "#d99583"]
  return (
    <svg className={styles.illustration} viewBox="0 0 220 290" fill="none">
      {[
        [70, 64],
        [158, 115],
        [69, 158],
      ].map(([x, y], i) => (
        <g transform={`translate(${x} ${y})`} key={i}>
          <g
            className={styles.partyBurst}
            style={
              { color: colors[i], "--delay": `${i * -1.4}s` } as CSSProperties
            }
          >
            {Array.from({ length: 12 }, (_, ray) => (
              <path
                key={ray}
                d="M0-12v-13m0-5v-2"
                transform={`rotate(${ray * 30})`}
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ))}
            <circle r="3" fill="currentColor" />
          </g>
        </g>
      ))}
      <ellipse cx="117" cy="274" rx="63" ry="6" fill="#bfa77e" opacity=".12" />
      <g transform="rotate(-15 104 236)">
        <path d="m73 269 12-73 48 49Z" fill="#ad96ca" />
        <path d="m82 218 31 22m-36-1 17 12" stroke="#e5c786" strokeWidth="6" />
        <ellipse
          cx="109"
          cy="220"
          rx="34"
          ry="7"
          transform="rotate(45 109 220)"
          fill="#d5c3e6"
        />
        <path
          d="M108 206q-6-30 6-27t7-16m4 57q16-22 23-13t15-5m-33 32q22-5 23 6"
          stroke="#d5b16e"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
      <path
        className={styles.partyTwinkle}
        d="M169 40h10m-5-5v10m-12 149h8m-4-4v8"
        stroke="#dfbe79"
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ "--delay": "-.8s" } as CSSProperties}
      />
    </svg>
  )
}

function Snowman() {
  const id = useId()
  return (
    <svg className={styles.illustration} viewBox="0 0 210 270" fill="none">
      <defs>
        <linearGradient
          id={`${id}-snow`}
          x1="64"
          y1="118"
          x2="155"
          y2="244"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#fffdfa" />
          <stop offset="1" stopColor="#dcebf4" />
        </linearGradient>
        <linearGradient
          id={`${id}-scarf`}
          x1="82"
          y1="142"
          x2="142"
          y2="166"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#e98b7c" />
          <stop offset="1" stopColor="#cc655c" />
        </linearGradient>
      </defs>
      <ellipse cx="108" cy="251" rx="83" ry="13" className={styles.snowBank} />
      <ellipse cx="110" cy="250" rx="49" ry="5" fill="#7c9dac" opacity=".12" />
      <path
        d="m68 180-29-22m6 5-7-15m7 15-17 1m115 16 29-27m-8 8 1-16m-1 16 17-2"
        stroke="#a28064"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse
        cx="109"
        cy="207"
        rx="51"
        ry="43"
        fill={`url(#${id}-snow)`}
        stroke="#c5dce7"
        strokeWidth="1.3"
      />
      <ellipse
        cx="109"
        cy="170"
        rx="39"
        ry="33"
        fill={`url(#${id}-snow)`}
        stroke="#c5dce7"
        strokeWidth="1.3"
      />
      <circle
        cx="109"
        cy="125"
        r="31"
        fill={`url(#${id}-snow)`}
        stroke="#c5dce7"
        strokeWidth="1.3"
      />
      <path
        d="M81 113q28-10 56 0"
        stroke="#d4e4ec"
        strokeWidth="1.5"
        opacity=".6"
      />
      <g transform="rotate(-8 109 101)">
        <path d="M88 96V64q21-5 42 0v32" fill="#536b72" />
        <path d="M88 83h42v9H88Z" fill="#d67b6b" />
        <ellipse cx="109" cy="97" rx="36" ry="6" fill="#425b64" />
        <path
          d="M91 64q18-5 36-1"
          stroke="#f2f7f8"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M81 96q8-3 14-2"
          stroke="#eff5f7"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="m119 81 4-7 4 7m-3-5 6-3"
          stroke="#8bb49b"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="127" cy="80" r="2.2" fill="#efaa7b" />
      </g>
      <g className={styles.eyes}>
        <circle cx="100" cy="120" r="2.8" fill="#4b6672" />
        <circle cx="119" cy="119" r="2.8" fill="#4b6672" />
        <circle cx="99.3" cy="119.2" r=".8" fill="#fffdfa" />
        <circle cx="118.3" cy="118.2" r=".8" fill="#fffdfa" />
      </g>
      <path d="m108 126 22 4-21 4q-5-4-1-8Z" fill="#e9a16b" />
      <circle cx="92" cy="132" r="4" fill="#e6a89b" opacity=".45" />
      <circle cx="126" cy="132" r="3.5" fill="#e6a89b" opacity=".35" />
      {[
        [-9, 0],
        [-5, 3],
        [0, 4],
        [5, 3],
        [9, 0],
      ].map(([x, y], i) => (
        <circle key={i} cx={109 + x!} cy={137 + y!} r="1.35" fill="#6d8790" />
      ))}
      <g className={styles.scarf}>
        <path d="m92 151-4 35 13 4 7-39" fill="#db7d6e" />
        <path d="m90 173 13 3m-14 5 13 3" stroke="#f2b295" strokeWidth="2" />
        <path
          d="m88 186-1 6m5-5-1 6m5-5-1 6m5-5-1 6"
          stroke="#c96d62"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M82 147q27 14 54-1l2 11q-30 16-58 0Z"
        fill={`url(#${id}-scarf)`}
      />
      <path
        d="M85 151q24 10 46 0"
        stroke="#f1b398"
        strokeWidth="2"
        strokeLinecap="round"
        opacity=".65"
      />
      {[173, 192, 213].map((cy) => (
        <g key={cy}>
          <circle cx="111" cy={cy} r="3.2" fill="#6b838b" />
          <path
            d={`m110 ${cy - 1} 2 2m-2 0 2-2`}
            stroke="#afc5cc"
            strokeWidth=".7"
          />
        </g>
      ))}
      <path
        d="M64 239q9 8 21 5m47 2q14-1 20-7"
        stroke="#fffdfa"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <g transform="translate(37 145)">
        <path d="M-9 1q4-12 14-9l7 7-12 7Z" fill="#d98271" />
        <path d="m7-5 7 3-7 2" fill="#e8b16c" />
        <circle cx="4" cy="-4" r="1" fill="#526974" />
        <path d="M-5 5q6 3 10-1" stroke="#ba6c62" strokeWidth="1.2" />
      </g>
    </svg>
  )
}

function ChristmasTree() {
  const id = useId()
  return (
    <svg className={styles.illustration} viewBox="0 0 220 290" fill="none">
      <defs>
        <linearGradient
          id={`${id}-pine`}
          x1="78"
          y1="60"
          x2="143"
          y2="232"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#75b093" />
          <stop offset="1" stopColor="#3c816d" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="270" rx="97" ry="14" className={styles.snowBank} />
      <ellipse cx="111" cy="265" rx="63" ry="6" fill="#7c9dac" opacity=".13" />
      <path d="M104 225h15v37h-15Z" fill="#a98062" />
      <path d="M105 230h4v28" stroke="#c09a78" strokeWidth="2" />
      <g className={styles.evergreen}>
        <path
          d="m111 47 38 68h-15l31 51h-18l33 66q-69 24-138 0l33-66H57l31-51H73Z"
          fill={`url(#${id}-pine)`}
        />
        <path d="m111 47 29 53q-31 10-58 0Z" fill="#8abca2" />
        <path d="m111 93 39 63q-41 13-78 0Z" fill="#619f87" />
        <path
          d="M75 115q36 13 72 0m-86 51q50 17 100 0m-110 62q60 21 120 0"
          stroke="#a6ceb8"
          strokeWidth="2"
          strokeLinecap="round"
          opacity=".5"
        />
        <path
          d="M86 108q25 21 49 5m-61 38q40 25 76 10m-91 53q55 25 103 3"
          stroke="#e4c987"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="m111 27 5.7 11.5 12.7 1.9-9.2 9 2.2 12.6-11.4-6-11.4 6 2.2-12.6-9.2-9 12.7-1.9Z"
          fill="#eccb78"
          className={styles.treeStar}
        />
        <path
          d="m111 34 3.2 7.5 8 1.4-5.9 5.5 1.3 8-6.6-3.8"
          stroke="#fff0bc"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          [103, 92],
          [123, 119],
          [89, 142],
          [128, 163],
          [76, 183],
          [110, 204],
          [146, 216],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <path d={`M${cx} ${cy! - 5}v-3`} stroke="#d8c28c" strokeWidth="1" />
            <circle
              cx={cx}
              cy={cy}
              r={i % 3 === 0 ? 4.7 : 3.7}
              fill={["#e9957c", "#f0ce82", "#c7dceb"][i % 3]}
              className={styles.ornament}
              style={{ "--delay": `${i * -0.6}s` } as CSSProperties}
            />
            <circle
              cx={cx! - 1.2}
              cy={cy! - 1.3}
              r="1"
              fill="#fff2db"
              opacity=".7"
            />
          </g>
        ))}
        <path
          d="M84 100q7 4 15 2m35 54q7 0 12-2m-83 75q9 4 18 3m62-1q11 0 19-4"
          stroke="#e7f1ee"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <g transform="rotate(-5 74 253)">
        <rect x="56" y="238" width="34" height="29" rx="3" fill="#d99581" />
        <path d="M72 238v29m-16-19h34" stroke="#f2d8a7" strokeWidth="3" />
        <path
          d="M72 238q-15-11-13-2 2 5 13 2 13-2 11-7-4-4-11 7Z"
          stroke="#f2d8a7"
          strokeWidth="2"
        />
      </g>
      <g transform="rotate(4 147 254)">
        <rect x="128" y="243" width="38" height="25" rx="3" fill="#ddb97b" />
        <path d="M147 243v25m-19-15h38" stroke="#bc7c71" strokeWidth="3" />
        <path
          d="M147 243q-12-11-12-3 1 5 12 3 14-3 11-8-4-3-11 8Z"
          stroke="#bc7c71"
          strokeWidth="2"
        />
      </g>
    </svg>
  )
}
