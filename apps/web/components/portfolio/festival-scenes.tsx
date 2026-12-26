"use client"

import type { CSSProperties, ReactNode } from "react"

import type { CelebrationAnimation } from "@/lib/celebrations"
import styles from "./celebrations.module.css"

type FestivalAnimation = Exclude<CelebrationAnimation, "sleigh" | "rocket">

const colors = ["#ff4f98", "#ffca36", "#28cdb0", "#9c78ff", "#ff7945"]

export function FestivalScene({ animation }: { animation: FestivalAnimation }) {
  return (
    <svg className={styles.art} viewBox="-60 -36 300 72" fill="none">
      <g className={styles.procession}>
        <g className={styles.bob}>{artwork[animation]}</g>
      </g>
      {animation === "holi" ? (
        <ColorClouds />
      ) : animation === "new-year" ? (
        <Confetti />
      ) : (
        <FestivalSparks animation={animation} />
      )}
    </svg>
  )
}

function Confetti() {
  return (
    <>
      {Array.from({ length: 22 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${65 + ((i * 19) % 155)} ${-16 + ((i * 13) % 32)})`}
        >
          <g
            className={styles.confetti}
            style={{ "--delay": `${0.35 + (i % 7) * 0.1}s` } as CSSProperties}
          >
            {i % 3 === 0 ? (
              <path
                d="M-3-3q6 0 3 5t3 4"
                stroke={colors[i % colors.length]}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            ) : (
              <rect
                x="-2"
                y="-4"
                width="4"
                height="8"
                rx="1"
                fill={colors[i % colors.length]}
                transform={`rotate(${i * 37})`}
              />
            )}
          </g>
        </g>
      ))}
    </>
  )
}

function ColorClouds() {
  return (
    <>
      {colors.map((color, i) => (
        <g
          key={color}
          transform={`translate(${100 + i * 25} ${i % 2 ? -3 : 3})`}
        >
          <g
            className={styles.powder}
            fill={color}
            style={{ "--delay": `${0.5 + i * 0.22}s` } as CSSProperties}
          >
            <circle r="12" opacity=".6" />
            <circle cx="-9" cy="-6" r="8" opacity=".65" />
            <circle cx="8" cy="5" r="9" opacity=".7" />
            <circle cx="14" cy="-10" r="3" />
            <circle cx="-16" cy="7" r="2" />
          </g>
        </g>
      ))}
    </>
  )
}

function FestivalSparks({ animation }: { animation: FestivalAnimation }) {
  const palette =
    animation === "tricolor"
      ? ["#ff943d", "#4999ff", "#26bf78"]
      : animation === "crescent"
        ? ["#ffce54", "#49d6ba", "#ffd877"]
        : colors
  return (
    <>
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} transform={`translate(${100 + i * 19} ${i % 2 ? -12 : 12})`}>
          <path
            className={styles.festivalSpark}
            d="M-4 0h8M0-4v8"
            stroke={palette[i % palette.length]}
            strokeWidth="1.7"
            strokeLinecap="round"
            style={{ "--delay": `${0.6 + i * 0.16}s` } as CSSProperties}
          />
        </g>
      ))}
    </>
  )
}

function Bloom({ color = "#ff688f" }: { color?: string }) {
  return (
    <>
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse
          key={i}
          cy="-12"
          rx="6"
          ry="10"
          fill={color}
          transform={`rotate(${i * 45})`}
        />
      ))}
      <circle r="7" fill="#ffce51" />
      <circle r="3" fill="#ffe9a8" />
    </>
  )
}

function Lotus() {
  return (
    <>
      <path d="M0 18C-19 17-30 6-29-7-14-7-3 1 0 18Z" fill="#ff8ca7" />
      <path d="M0 18C19 17 30 6 29-7 14-7 3 1 0 18Z" fill="#ff8ca7" />
      <path d="M0 18C-19 9-20-8-14-20-1-14 6 3 0 18Z" fill="#f95b97" />
      <path d="M0 18C19 9 20-8 14-20 1-14-6 3 0 18Z" fill="#f95b97" />
      <path d="M0 18C-10 4-10-12 0-26 10-12 10 4 0 18Z" fill="#ffb4cc" />
      <path
        d="M-29 20q29 12 58 0"
        stroke="#42c5a2"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  )
}

function Flame() {
  return (
    <g className={styles.flame}>
      <path
        d="M0-26C-1-14-14-8-10 2c4 9 17 9 20 0C15-9 3-14 0-26Z"
        fill="#ffb52f"
      />
      <path d="M0-12C-1-5-6-2-4 3c2 4 8 3 9-1 1-5-3-8-5-14Z" fill="#fff1a0" />
    </g>
  )
}

function Lantern({ x, color }: { x: number; color: string }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M0-28v7" stroke="#f8c252" strokeWidth="2" />
      <ellipse rx="15" ry="19" fill={color} />
      <ellipse rx="7" ry="19" stroke="#ffcf69" strokeWidth="1.5" />
      <path
        d="M-8-19H8M-8 19H8M0 19v9m-4-5v5m8-5v5"
        stroke="#ffd373"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </g>
  )
}

function Heart({ color }: { color: string }) {
  return <path d="M0 19C-39-5-18-33 0-14 18-33 39-5 0 19Z" fill={color} />
}

function Wheat() {
  return (
    <>
      <path d="M0 24V-20" stroke="#f6b632" strokeWidth="2" />
      {[-13, -4, 5].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <ellipse
            cx="-5"
            rx="4"
            ry="7"
            fill="#ffc843"
            transform="rotate(-35 -5 0)"
          />
          <ellipse
            cx="5"
            rx="4"
            ry="7"
            fill="#ffdc6c"
            transform="rotate(35 5 0)"
          />
        </g>
      ))}
    </>
  )
}

const artwork: Record<FestivalAnimation, ReactNode> = {
  "new-year": (
    <>
      <path d="m-27 21 10-37L9 10Z" fill="#a975ff" />
      <path d="m-21 0 17 9m-20 2 7 4" stroke="#ffd15e" strokeWidth="4" />
      <path
        d="M-9-16q12-20 17-9t12-7M4-6q18-12 21-3t11-4"
        stroke="#ff718f"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g className={styles.sway}>
        <path d="M37 2q-8 10-3 24" stroke="#baa2f3" strokeWidth="1.5" />
        <ellipse cx="37" cy="-11" rx="12" ry="16" fill="#ffc441" />
        <path d="m37 5-3 5h6z" fill="#e9a82f" />
        <path
          d="M31-20q-4 3-3 8"
          stroke="#fff3ba"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>
    </>
  ),
  holi: (
    <>
      <g transform="rotate(-8)">
        <rect x="-25" y="-7" width="42" height="14" rx="4" fill="#ff56ac" />
        <rect x="-12" y="-8" width="9" height="16" rx="2" fill="#ffda4f" />
        <path
          d="M-25 0H-37m-1-6V6"
          stroke="#37cbb5"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M17-3h12v6H17" fill="#ffbc42" />
        <path
          className={styles.colorJet}
          d="M30 0h29"
          stroke="#42d5e2"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
      <path d="M-23 17q10 14 20 0M7 17q10 14 20 0" fill="#ffc04c" />
      <path d="m-23 17 10-10 10 10" fill="#9c70ff" />
      <path d="m7 17 10-11 10 11" fill="#39d28f" />
    </>
  ),
  bonfire: (
    <>
      <path
        d="m-22 21 43-8m-41 0 42 8"
        stroke="#a86b3e"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <g transform="translate(0 7) scale(1.35)">
        <Flame />
      </g>
      <path
        className={styles.ember}
        d="M-14-9v-3M12-19v-3M-2-29v-3"
        stroke="#ffbd44"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  kites: (
    <>
      <g className={styles.sway}>
        <path d="M0 8q-13 12 0 18t-3 12" stroke="#ffb84d" strokeWidth="1.5" />
        <path d="M0-29 20-7 0 15-20-7Z" fill="#ff6f91" />
        <path d="M0-29v44L20-7Z" fill="#ffcc48" />
        <path d="M-20-7H20M0-29v44" stroke="#fff0bb" strokeWidth="1.2" />
        <path d="m-3 21 6 3-6 3" fill="#59d5ce" />
      </g>
      <g transform="translate(39 3) scale(.65)">
        <path d="m0-26 18 21L0 16-18-5Z" fill="#45cbbd" />
        <path d="M0-26v42L18-5Z" fill="#8d83ff" />
        <path d="M0 16q-12 14 0 24" stroke="#8d83ff" strokeWidth="2" />
      </g>
    </>
  ),
  tricolor: (
    <>
      <path
        d="M-23-29v57"
        stroke="#c3a26f"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <g className={styles.flagWave}>
        <path d="M-21-26q14-5 27 0t27 0v10H-21Z" fill="#ff963b" />
        <path d="M-21-16H33v10H-21Z" fill="#fff8e5" />
        <path d="M-21-6H33V4q-14 5-27 0t-27 0Z" fill="#27bf76" />
        <circle cx="6" cy="-11" r="4" stroke="#2859be" strokeWidth="1.3" />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d="M6-11v-4"
            stroke="#2859be"
            strokeWidth=".7"
            transform={`rotate(${i * 45} 6 -11)`}
          />
        ))}
      </g>
    </>
  ),
  lanterns: (
    <g className={styles.sway}>
      <Lantern x={-17} color="#ff574f" />
      <g transform="translate(0 5) scale(.8)">
        <Lantern x={30} color="#ff9453" />
      </g>
    </g>
  ),
  flowers: (
    <>
      <path d="M-34-7q34 35 68 0" stroke="#4bca92" strokeWidth="2" />
      {[-23, 0, 23].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? 8 : 0}) scale(.65)`}>
          <g className={styles.flowerSpin}>
            <Bloom color={i === 1 ? "#ffce4a" : "#ff769b"} />
          </g>
        </g>
      ))}
    </>
  ),
  hearts: (
    <>
      <g transform="translate(-10 0) scale(.85)">
        <g className={styles.heartbeat}>
          <Heart color="#ff5287" />
        </g>
      </g>
      <g transform="translate(27 4) scale(.55)">
        <g className={styles.heartbeat}>
          <Heart color="#ff9abb" />
        </g>
      </g>
    </>
  ),
  candles: (
    <>
      {[-23, 0, 23].map((x, i) => (
        <g
          key={x}
          transform={`translate(${x} ${i === 1 ? -3 : 5}) scale(${i === 1 ? 1 : 0.7})`}
        >
          <rect
            x="-7"
            y="0"
            width="14"
            height="23"
            rx="3"
            fill={i === 1 ? "#ffda79" : "#ffaa5d"}
          />
          <path
            d="M-3 4v12"
            stroke="#fff0c5"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <Flame />
        </g>
      ))}
    </>
  ),
  crescent: (
    <>
      <g className={styles.sway}>
        <path d="M9-24a25 25 0 1 0 15 43A23 23 0 0 1 9-24Z" fill="#ffd052" />
        <path
          d="m28-20 2.5 5 5.5.8-4 3.8 1 5.5-5-2.6-5 2.6 1-5.5-4-3.8 5.5-.8Z"
          fill="#ffe599"
        />
      </g>
      <path
        d="M-24 29q24-8 48 0"
        stroke="#48cfb3"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  easter: (
    <>
      <g className={styles.heartbeat}>
        <ellipse
          cx="-10"
          cy="-17"
          rx="5"
          ry="14"
          fill="#ffe0c9"
          transform="rotate(-15 -10 -17)"
        />
        <ellipse
          cx="3"
          cy="-18"
          rx="5"
          ry="14"
          fill="#ffe0c9"
          transform="rotate(10 3 -18)"
        />
        <ellipse cx="-4" cy="1" rx="17" ry="15" fill="#fff1e1" />
        <circle cx="-10" cy="-2" r="1.7" fill="#665271" />
        <circle cx="2" cy="-2" r="1.7" fill="#665271" />
        <path d="m-7 4 3 3 3-3" fill="#f997b2" />
      </g>
      <ellipse cx="26" cy="10" rx="11" ry="16" fill="#b18aff" />
      <path
        d="m17 6 9 4 9-4m-18 9 9 4 9-4"
        stroke="#ffd568"
        strokeWidth="2.5"
      />
    </>
  ),
  harvest: (
    <>
      <path d="M-20 0q-8 27 3 28H17Q28 27 20 0Z" fill="#e8874e" />
      <ellipse cy="0" rx="20" ry="6" fill="#ffce79" />
      <path d="M-18 0q-3-7 4-8t6-3 9 3 9-2 8 10" fill="#fff1bd" />
      <path d="M-16 13h32M-12 20h24" stroke="#ffcc5c" strokeWidth="2.5" />
      <g transform="translate(-31 -4) rotate(-15) scale(.8)">
        <Wheat />
      </g>
      <g transform="translate(32 -4) rotate(15) scale(.8)">
        <Wheat />
      </g>
      <path
        className={styles.ember}
        d="M-6-15q-4-4 0-8m12 8q-4-4 0-8"
        stroke="#ffdd91"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  bow: (
    <>
      <path
        d="M-14-28C20-18 20 18-14 28"
        stroke="#ffbc41"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="m-14-28 10 28-10 28" stroke="#f5dba0" strokeWidth="1.5" />
      <g className={styles.arrowFlight}>
        <path d="M-22 0H34" stroke="#e4ae56" strokeWidth="2.5" />
        <path
          d="m27-6 10 6-10 6M-19-1l-8-6m8 8-8 6"
          stroke="#ffbf4d"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </>
  ),
  lotus: <Lotus />,
  chariot: (
    <>
      <path d="m0-32 19 22H-19Z" fill="#ff6660" />
      <path d="M-12-10H12V13H-12Z" fill="#ffd057" />
      <path d="m-22 13 3 9h38l3-9Z" fill="#ed7950" />
      <path
        d="M0-33v-9m0 0 11 4L0-34"
        stroke="#ffcc58"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {[-14, 14].map((x) => (
        <g key={x} transform={`translate(${x} 25)`}>
          <g className={styles.wheel}>
            <circle r="7" fill="#b87648" stroke="#ffd573" strokeWidth="2" />
            <path d="M-5 0H5M0-5V5" stroke="#ffd573" strokeWidth="1.5" />
          </g>
        </g>
      ))}
    </>
  ),
  rakhi: (
    <>
      <path
        d="M-38 0H38m-76-4q8 4 0 8m76-8q-8 4 0 8"
        stroke="#ff637e"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g className={styles.flowerSpin}>
        <Bloom color="#ff7d49" />
      </g>
      <circle r="8" fill="#ffd049" />
      <circle r="4" fill="#ec5879" />
      {[-28, 28].map((x) => (
        <circle key={x} cx={x} r="3" fill="#ffcd52" />
      ))}
    </>
  ),
  flute: (
    <>
      <g transform="rotate(-12)">
        <rect x="-33" y="-4" width="66" height="9" rx="4" fill="#ffcb5c" />
        {[-19, -8, 3, 14, 25].map((x) => (
          <circle key={x} cx={x} cy="0" r="2" fill="#a9723c" />
        ))}
        <path d="M-28-5V6m7-11V6" stroke="#ff8c5a" strokeWidth="2" />
      </g>
      <g className={styles.sway}>
        <path d="M18-3q-21-19-9-29 24 2 9 29Z" fill="#45c99d" />
        <ellipse cx="14" cy="-21" rx="6" ry="8" fill="#529df1" />
        <ellipse cx="14" cy="-21" rx="3" ry="4" fill="#7359b8" />
        <path d="m14-20 4 18" stroke="#d6e87c" strokeWidth="1.4" />
      </g>
    </>
  ),
  ganesha: (
    <>
      <ellipse cx="-20" cy="-1" rx="13" ry="19" fill="#ffad68" />
      <ellipse cx="20" cy="-1" rx="13" ry="19" fill="#ffad68" />
      <path
        d="M-16-17q16-18 32 0v19q0 11-12 13v7q0 8 8 5"
        fill="#ffc285"
        stroke="#ff9c5a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="m-16-18 4-12 12 4 12-4 4 12Z" fill="#ffce51" />
      <circle cy="-26" r="3" fill="#ff6c77" />
      <path
        d="M-10-4h4m12 0h4M0-15v5"
        stroke="#b66c50"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="m-10 8-5 6m25-6 5 6"
        stroke="#fff0ca"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </>
  ),
  boat: (
    <>
      <path
        d="M-40 5q35 29 74 0l9-20-2 27q-34 28-77 1Z"
        fill="#bc7951"
        stroke="#f5bb4b"
        strokeWidth="2"
      />
      <path d="M-30 9H28" stroke="#ffd46a" strokeWidth="2" />
      {[-23, -5, 13].map((x) => (
        <g key={x} transform={`translate(${x} -1)`}>
          <circle cy="-8" r="4" fill="#efb985" />
          <path d="M0-3v10" stroke="#ffad4d" strokeWidth="5" />
          <path
            className={styles.paddle}
            d="m-4-1 12 22"
            stroke="#dcad62"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>
      ))}
      <path
        className={styles.waves}
        d="M-39 26q10-6 20 0t20 0 20 0 20 0"
        stroke="#3ccbc3"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </>
  ),
  dandiya: (
    <g className={styles.stickDance}>
      <g transform="rotate(38)">
        <rect x="-4" y="-30" width="8" height="60" rx="3" fill="#ff729a" />
        <path
          d="M-4-22h8m-8 13h8M-4 4h8m-8 13h8"
          stroke="#ffdc63"
          strokeWidth="4"
        />
      </g>
      <g transform="rotate(-38)">
        <rect x="-4" y="-30" width="8" height="60" rx="3" fill="#53d5bc" />
        <path
          d="M-4-22h8m-8 13h8M-4 4h8m-8 13h8"
          stroke="#a18aff"
          strokeWidth="4"
        />
      </g>
    </g>
  ),
  coins: (
    <>
      {[-21, 0, 21].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 1 ? -6 : 5})`}>
          <g className={styles.coin}>
            <circle r="14" fill="#ffc845" stroke="#eaa12c" strokeWidth="2" />
            <circle r="10" stroke="#fff09a" strokeWidth="1.5" />
            <path
              d="M-5-5H5m-10 4H5m-8-4q9 7-2 8l8 7"
              stroke="#c58725"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        </g>
      ))}
    </>
  ),
  sunrise: (
    <>
      <path d="M-24 5a24 24 0 0 1 48 0Z" fill="#ffbe41" />
      <path
        d="M0-24v-8m-22 13-6-6m50 6 6-6M-30 0h-8m68 0h8"
        stroke="#ffcf59"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        className={styles.waves}
        d="M-35 11q9-5 18 0t18 0 18 0 18 0M-26 20q9-5 18 0t18 0 18 0"
        stroke="#4bcfc5"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </>
  ),
  halloween: (
    <>
      <path
        d="M-2-13q-2-13 8-15"
        stroke="#59bf77"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse cy="4" rx="28" ry="23" fill="#ff9b35" />
      <ellipse cy="4" rx="16" ry="23" stroke="#ee7730" strokeWidth="2" />
      <path
        d="m-17 0 8-8 4 10Zm34 0-8-8-4 10ZM-15 11l7 3 3-4 5 5 5-5 3 4 7-3q-15 18-30 0"
        fill="#6d4a55"
      />
      <g className={styles.bat}>
        <path
          d="M32-20q-10-12-18-5l7 9 4-4 4 4 3-4q3 4 3 4l4-4 4 4 7-9q-8-7-18 5Z"
          fill="#8b72c4"
        />
      </g>
    </>
  ),
}
