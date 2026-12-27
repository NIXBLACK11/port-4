"use client"

import type { CSSProperties, ReactNode } from "react"

import type { CelebrationAnimation } from "@/lib/celebrations"
import { FestivalEmblem } from "./festival-scenes"
import styles from "./seasonal-sides.module.css"

type SideFestival = Exclude<CelebrationAnimation, "sleigh" | "new-year">
type Particle =
  | "petals"
  | "stars"
  | "powder"
  | "embers"
  | "hearts"
  | "leaves"
  | "paper"
  | "feathers"
  | "coins"
  | "bats"
type SideScene = {
  colors: string[]
  particles: Particle
  left: ReactNode
  right: ReactNode
}

export function FestivalSides({
  animation,
  paused = false,
}: {
  animation: SideFestival
  paused?: boolean
}) {
  const scene = scenes[animation]
  return (
    <div
      className={`${styles.scenery} ${styles.festivalSides}`}
      data-festival={animation}
      data-paused={paused}
      aria-hidden="true"
      style={{ "--festival-color": scene.colors[0] } as CSSProperties}
    >
      {(["left", "right"] as const).map((side) => (
        <div key={side} className={`${styles.side} ${styles[side]}`}>
          <FestivalCrown scene={scene} />
          <AmbientParticles scene={scene} offset={side === "left" ? 0 : 11} />
          <div className={styles.character}>
            <svg
              className={styles.illustration}
              viewBox="0 0 220 300"
              fill="none"
            >
              <ellipse
                cx="110"
                cy="282"
                rx="88"
                ry="8"
                fill={scene.colors[0]}
                opacity=".1"
              />
              {side === "left" ? scene.left : scene.right}
            </svg>
          </div>
        </div>
      ))}
    </div>
  )
}

function AmbientParticles({
  scene,
  offset,
}: {
  scene: SideScene
  offset: number
}) {
  const rising = scene.particles === "embers" || scene.particles === "hearts"
  const floating = scene.particles === "powder" || scene.particles === "stars"
  return (
    <div className={styles.ambient}>
      {Array.from({ length: 18 }, (_, index) => {
        const i = index + offset
        return (
          <span
            key={i}
            className={`${styles.festivalParticle} ${rising ? styles.risingParticle : floating ? styles.floatingParticle : ""}`}
            style={
              {
                left: `${5 + ((i * 37) % 90)}%`,
                top: floating ? `${7 + ((i * 19) % 78)}%` : undefined,
                color: scene.colors[i % scene.colors.length],
                width: `${scene.particles === "powder" ? 16 : 5 + (i % 5)}px`,
                height: `${scene.particles === "powder" ? 16 : 5 + (i % 5)}px`,
                "--duration": `${11 + (i % 10)}s`,
                "--delay": `${-((i * 1.7) % 24)}s`,
                "--drift": `${-22 + ((i * 17) % 44)}px`,
                "--rotation": `${90 + i * 31}deg`,
              } as CSSProperties
            }
          >
            <ParticleMark kind={scene.particles} />
          </span>
        )
      })}
    </div>
  )
}

function ParticleMark({ kind }: { kind: Particle }) {
  return (
    <svg
      x="-10"
      y="-10"
      width="20"
      height="20"
      viewBox="-10 -10 20 20"
      fill="none"
    >
      {kind === "petals" && (
        <path d="M-6 6Q-12-6 0-8 12-6 6 6L0 10Z" fill="currentColor" />
      )}
      {kind === "stars" && (
        <path
          d="M-7 0H7M0-7V7m-4-4 8 8m-8 0 8-8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      )}
      {kind === "powder" && (
        <>
          <circle r="7" fill="currentColor" opacity=".35" />
          <circle cx="4" cy="-3" r="4" fill="currentColor" opacity=".3" />
        </>
      )}
      {kind === "embers" && (
        <path d="M0-9C0-3-8 0-5 6S6 10 6 3C6-2 1-4 0-9Z" fill="currentColor" />
      )}
      {kind === "hearts" && (
        <path d="M0 8C-17-2-7-14 0-6 7-14 17-2 0 8Z" fill="currentColor" />
      )}
      {kind === "leaves" && (
        <>
          <path d="M-7 8Q-12-8 7-9 13 6-7 8Z" fill="currentColor" />
          <path d="m-6 7 11-13" stroke="#f4e8c8" strokeWidth="1" />
        </>
      )}
      {kind === "paper" && (
        <path d="m-6-8 12 3-4 13-10-3Z" fill="currentColor" />
      )}
      {kind === "feathers" && (
        <>
          <path d="M-5 8Q-12-7 3-9 13 0-5 8Z" fill="currentColor" />
          <path d="m-5 8 7-13" stroke="#e9d79f" strokeWidth="1.3" />
        </>
      )}
      {kind === "coins" && (
        <>
          <circle r="7" fill="currentColor" />
          <circle r="4" stroke="#ffedbc" strokeWidth="1" />
        </>
      )}
      {kind === "bats" && (
        <path
          d="M0-2Q-5-11-10-4l4 8 3-3 3 5 3-5 3 3 4-8Q5-11 0-2Z"
          fill="currentColor"
        />
      )}
    </svg>
  )
}

function FestivalCrown({ scene }: { scene: SideScene }) {
  return (
    <svg className={styles.festivalCrown} viewBox="0 0 240 70" fill="none">
      <path
        d="M-8 7q128 65 256 0"
        stroke={scene.colors[0]}
        strokeWidth="1"
        opacity=".35"
      />
      {Array.from({ length: 7 }, (_, i) => (
        <g
          key={i}
          transform={`translate(${15 + i * 35} ${19 + [0, 14, 23, 26, 23, 14, 0][i]!})`}
        >
          <g
            className={styles.partyTwinkle}
            style={
              {
                color: scene.colors[i % scene.colors.length],
                "--delay": `${i * -0.7}s`,
              } as CSSProperties
            }
          >
            <path
              d="M0-5v7"
              stroke="currentColor"
              strokeWidth="1"
              opacity=".6"
            />
            <g transform="translate(0 8) scale(.6)">
              <ParticleMark
                kind={scene.particles === "powder" ? "paper" : scene.particles}
              />
            </g>
          </g>
        </g>
      ))}
    </svg>
  )
}

function Emblem({
  animation,
  x = 110,
  y = 160,
  scale = 2.3,
}: {
  animation: Exclude<SideFestival, "rocket">
  x?: number
  y?: number
  scale?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className={styles.motifFloat}>
        <FestivalEmblem animation={animation} />
      </g>
    </g>
  )
}

function Flower({
  x,
  y,
  scale = 1,
  color = "#dd9b99",
}: {
  x: number
  y: number
  scale?: number
  color?: string
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className={styles.flowerDrift}>
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse
            key={i}
            cy="-10"
            rx="5"
            ry="8"
            fill={color}
            transform={`rotate(${i * 45})`}
          />
        ))}
        <circle r="6" fill="#e9c17a" />
        <circle r="2.5" fill="#fae6b7" />
      </g>
    </g>
  )
}

function FlowerBed({
  y = 265,
  color = "#dd9b99",
}: {
  y?: number
  color?: string
}) {
  return (
    <>
      {[40, 74, 110, 146, 180].map((x, i) => (
        <g key={x}>
          <path
            d={`M${x} 282v-22m0 10q-14-12-16-3 5 8 16 3m0-4q15-12 17-2-7 6-17 2`}
            stroke="#8aad91"
            strokeWidth="1.3"
            fill="#91b198"
          />
          <Flower
            x={x}
            y={y - (i % 2) * 10}
            scale={0.45 + (i % 2) * 0.1}
            color={color}
          />
        </g>
      ))}
    </>
  )
}

function Garland({ y = 78 }: { y?: number }) {
  return (
    <>
      <path d={`M24 ${y}q86 68 172 0`} stroke="#92aa82" strokeWidth="2" />
      {Array.from({ length: 9 }, (_, i) => (
        <Flower
          key={i}
          x={28 + i * 20.5}
          y={y + Math.sin((i / 8) * Math.PI) * 31}
          scale={0.38}
          color={i % 2 ? "#deb56b" : "#d89072"}
        />
      ))}
    </>
  )
}

function Diya({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="17" rx="34" ry="5" fill="#c9a262" opacity=".12" />
      <circle cy="-16" r="28" fill="#e9bf6d" opacity=".06" />
      <g className={styles.lampFlame}>
        <path
          d="M0-48C-1-32-15-24-10-13 3 4 19-15 9-28 5-35 1-40 0-48Z"
          fill="#edc16c"
        />
        <path d="M0-29C-1-20-7-17-3-10 5-5 10-14 4-21Z" fill="#fff0be" />
      </g>
      <path d="M-33 0q5 30 33 30T33 0Z" fill="#bb8060" />
      <ellipse rx="33" ry="7" fill="#d4a070" />
      <ellipse rx="25" ry="4" fill="#956a51" />
      <path
        d="M0-1v-8"
        stroke="#f3dfaf"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="m-18 12 6 5 6-5 6 5 6-5 6 5 6-5"
        stroke="#edc17b"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  )
}

function Mandala({
  x = 110,
  y = 180,
  color = "#dfb66e",
  scale = 1,
}: {
  x?: number
  y?: number
  color?: string
  scale?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity=".65">
      <g className={styles.mandalaTurn}>
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 30})`}>
            <ellipse
              cy="-43"
              rx="12"
              ry="24"
              stroke={color}
              strokeWidth="1.1"
            />
            <circle cy="-73" r="2.5" fill={color} />
          </g>
        ))}
        <circle r="22" stroke={color} strokeWidth="1.3" />
        <circle r="28" stroke={color} strokeWidth=".8" strokeDasharray="2 5" />
      </g>
    </g>
  )
}

function Firework({
  x,
  y,
  delay = 0,
  color = "#ddbb76",
}: {
  x: number
  y: number
  delay?: number
  color?: string
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g
        className={styles.partyBurst}
        style={{ color, "--delay": `${delay}s` } as CSSProperties}
      >
        {Array.from({ length: 14 }, (_, i) => (
          <path
            key={i}
            d="M0-13v-20m0-5v-2"
            transform={`rotate(${(i * 360) / 14})`}
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        ))}
        <circle r="3" fill="currentColor" />
      </g>
    </g>
  )
}

function Wheat({
  x,
  y,
  scale = 1,
  angle = 0,
}: {
  x: number
  y: number
  scale?: number
  angle?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <g className={styles.grainSway}>
        <path d="M0 47v-70" stroke="#c7a363" strokeWidth="2" />
        {[-14, -3, 8, 19].map((cy) => (
          <g key={cy}>
            <ellipse
              cx="-6"
              cy={cy}
              rx="4"
              ry="8"
              transform={`rotate(-35 -6 ${cy})`}
              fill="#dbb777"
            />
            <ellipse
              cx="6"
              cy={cy}
              rx="4"
              ry="8"
              transform={`rotate(35 6 ${cy})`}
              fill="#e8c68a"
            />
          </g>
        ))}
      </g>
    </g>
  )
}

function Pot({
  x = 110,
  y = 228,
  gold = false,
  butter = false,
  patterned = false,
}: {
  x?: number
  y?: number
  gold?: boolean
  butter?: boolean
  patterned?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M-27-25q-6 15-15 26-12 38 15 48h54q27-10 15-48-9-11-15-26Z"
        fill={gold ? "#d1ad67" : "#bf8a6b"}
      />
      <ellipse cy="-24" rx="29" ry="7" fill={gold ? "#e7cb8d" : "#d5ab85"} />
      <ellipse cy="-25" rx="23" ry="4" fill={gold ? "#a78b54" : "#947058"} />
      <path
        d="M-38 13h76m-69 16h62"
        stroke={gold ? "#f0dba7" : "#e3ba8d"}
        strokeWidth="3"
      />
      {butter && (
        <path
          d="M-24-26q-4-12 8-9 4-13 15-5 10-8 14 4 14-3 12 11-6 13-14 6-8 14-12 1-9 12-12-3-10 5-11-5Z"
          fill="#f3e9c9"
        />
      )}
      {patterned &&
        [-21, 0, 21].map((cx) => (
          <path key={cx} d={`m${cx} -4 5 7-5 7-5-7Z`} fill="#e8c17a" />
        ))}
      <path
        d="M-23 43q23 4 46 0"
        stroke={gold ? "#b99553" : "#a87860"}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </g>
  )
}

function Gift({
  x = 110,
  y = 228,
  color = "#c49bb8",
}: {
  x?: number
  y?: number
  color?: string
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-46" y="-25" width="92" height="69" rx="5" fill={color} />
      <rect x="-50" y="-30" width="100" height="14" rx="3" fill={color} />
      <path d="M-4-30h8v74H-4Z" fill="#edcf9a" />
      <path
        d="M0-30q-39-29-35-6 4 16 35 6 42-11 33-24-11-11-33 24Z"
        stroke="#edcf9a"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="m-3-28-18 25 15-4 2 12 9-33m0 0 18 22-15-1-2 12"
        fill="#e9c893"
      />
    </g>
  )
}

function SweetPlate({ x = 110, y = 265 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cy="12" rx="59" ry="9" fill="#d5b576" />
      <ellipse cy="9" rx="53" ry="6" fill="#ecd6a9" />
      {[-32, -10, 12, 34].map((cx, i) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy={i % 2 ? 0 : 2}
            r="11"
            fill={i % 2 ? "#e1b97b" : "#e9c994"}
          />
          <path
            d={`m${cx - 2} -5 4 3m-5 3 2 2`}
            stroke="#b5aa73"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  )
}

function Feather({
  x,
  y,
  scale = 1,
  angle = 0,
}: {
  x: number
  y: number
  scale?: number
  angle?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <g className={styles.grainSway}>
        <path d="M0 66Q-47-4 0-38 47-4 0 66Z" fill="#8bb5a0" />
        <ellipse cy="-5" rx="20" ry="27" fill="#89b4ca" />
        <ellipse cy="-5" rx="12" ry="18" fill="#9790bb" />
        <ellipse cy="-6" rx="5" ry="9" fill="#657e9b" />
        <path
          d="M0-12v100m0-42-16-14M0 29l16-13"
          stroke="#d4c595"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>
    </g>
  )
}

function Bell({ x = 110, y = 150 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0-74v24" stroke="#bea371" strokeWidth="2" />
      <g className={styles.bellSwing}>
        <circle cy="-42" r="6" stroke="#d9b76e" strokeWidth="3" />
        <path d="M-25 8q9-9 8-27-1-33 17-33T17-19q-1 18 8 27Z" fill="#daba79" />
        <ellipse cy="9" rx="29" ry="7" fill="#c5a065" />
        <circle cy="15" r="5" fill="#ac8d59" />
        <path
          d="M-9-33q-3 13-4 23"
          stroke="#eed9a5"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </g>
  )
}

function LotusPool({ y = 262 }: { y?: number }) {
  return (
    <>
      <ellipse cx="110" cy={y} rx="91" ry="16" fill="#9bbfb9" opacity=".16" />
      <g className={styles.ripples}>
        <ellipse
          cx="110"
          cy={y}
          rx="70"
          ry="9"
          stroke="#99bbb6"
          strokeWidth="1"
          opacity=".6"
        />
        <ellipse
          cx="110"
          cy={y}
          rx="87"
          ry="13"
          stroke="#99bbb6"
          strokeWidth=".8"
          opacity=".35"
        />
      </g>
    </>
  )
}

function Basket({
  x = 110,
  y = 237,
  eggs = false,
  fruits = false,
}: {
  x?: number
  y?: number
  eggs?: boolean
  fruits?: boolean
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M-42 3v-20q0-44 42-44t42 44V3"
        stroke="#c6a77c"
        strokeWidth="5"
      />
      {eggs &&
        [-30, -10, 12, 32].map((cx, i) => (
          <g key={cx}>
            <ellipse
              cx={cx}
              cy={-8 - (i % 2) * 8}
              rx="15"
              ry="22"
              fill={["#baa6cf", "#dcafa1", "#a1c3b1", "#e1c58c"][i]}
            />
            <path
              d={`m${cx - 10} -10 10 4 10-4m-20 11 10 4 10-4`}
              stroke="#f0dfb6"
              strokeWidth="1.7"
            />
          </g>
        ))}
      {fruits && (
        <>
          <path
            d="M-35-9q29 24 48-19-4 45-44 36m9-24q25 18 45-13-7 37-38 28"
            fill="#e0c171"
          />
          <circle cx="28" cy="-5" r="16" fill="#d9a073" />
          <path d="M28-20q-1-12 8-13" stroke="#90a77f" strokeWidth="3" />
          <path d="m-20-23 14 9 4-16 8 15 13-12-2 15" fill="#a5b383" />
        </>
      )}
      <path d="M-53 0h106l-14 46h-78Z" fill="#c4a279" />
      <path
        d="M-48 11h96m-91 12h86m-82 12h78M-32 1l7 44M-9 1l2 44M14 1l-2 44M37 1l-8 44"
        stroke="#e4c79c"
        strokeWidth="1.6"
      />
      <path
        d="M-53 0H53"
        stroke="#b39169"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  )
}

function Dhol() {
  return (
    <g className={styles.motifFloat}>
      <g transform="rotate(-12 110 200)">
        <path d="M58 168q52-18 104 0v69q-52 18-104 0Z" fill="#c79678" />
        <ellipse
          cx="58"
          cy="202"
          rx="14"
          ry="35"
          fill="#e3c8a2"
          stroke="#ae8766"
          strokeWidth="2"
        />
        <ellipse
          cx="162"
          cy="202"
          rx="14"
          ry="35"
          fill="#ead4b1"
          stroke="#ae8766"
          strokeWidth="2"
        />
        <path
          d="m65 173 22 58 21-65 21 65 24-57m-87 49 87-43"
          stroke="#e7c993"
          strokeWidth="2"
        />
        <path
          d="M78 239v14m19-12v16m20-15v15m20-17v12"
          stroke="#bb8391"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="m71 148 19-23m51 27-11-28"
          stroke="#bca076"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
    </g>
  )
}

function Pinwheel() {
  return (
    <>
      <path d="M110 142v138" stroke="#b9aa90" strokeWidth="3" />
      <g transform="translate(110 137)">
        <g className={styles.pinwheelSpin}>
          {["#dda575", "#e9dfc6", "#96b99c", "#ddd9c6"].map((color, i) => (
            <path
              key={i}
              d="M0 0q-56-14-49-60 35-3 49 25Z"
              transform={`rotate(${i * 90})`}
              fill={color}
            />
          ))}
          <circle r="7" fill="#8797b2" />
          <circle r="3" fill="#dfe5ed" />
        </g>
      </g>
    </>
  )
}

function LanternGroup() {
  return (
    <>
      {[
        [65, 148, 0.9],
        [146, 183, 1.1],
      ].map(([x, y, size], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${size})`}>
          <path d="M0-98v51" stroke="#bea97c" strokeWidth="1.3" />
          <g className={styles.lanternSwing}>
            <ellipse rx="28" ry="42" fill={i ? "#d99a7c" : "#cc8c82"} />
            <ellipse rx="13" ry="42" stroke="#e7bf7b" strokeWidth="1.5" />
            <path
              d="M-15-42h30m-30 84h30M0 42v29m-6-17v14m12-14v14"
              stroke="#dfba72"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path d="m0-11 5 7-5 7-5-7Z" fill="#edcf8f" />
          </g>
        </g>
      ))}
    </>
  )
}

function Fan() {
  return (
    <g transform="translate(110 236)">
      <path d="M-79-42a91 91 0 0 1 158 0L0 0Z" fill="#d5a18d" />
      <path d="M-79-42a91 91 0 0 1 158 0" stroke="#e7c58b" strokeWidth="6" />
      {[-60, -40, -20, 0, 20, 40, 60].map((angle) => (
        <path
          key={angle}
          d="M0 0v-84"
          transform={`rotate(${angle})`}
          stroke="#eacba2"
          strokeWidth="1.2"
        />
      ))}
      <path d="M-3 0v32m6-32v32" stroke="#c19f72" strokeWidth="3" />
    </g>
  )
}

function Envelope() {
  return (
    <g transform="rotate(-7 110 228)">
      <rect x="52" y="181" width="116" height="85" rx="5" fill="#e8d1bd" />
      <path
        d="m53 183 57 45 57-45m-114 81 43-37m71 37-43-37"
        stroke="#cbaa99"
        strokeWidth="1.4"
      />
      <circle cx="110" cy="228" r="14" fill="#d7989e" />
      <path d="M110 235c-21-14-7-24 0-15 7-9 21 1 0 15Z" fill="#f3c5bc" />
    </g>
  )
}

function CandleStand() {
  return (
    <>
      <path
        d="M110 166v99m-25 0h50M67 182v-17q0-17 21-17h44q21 0 21 17v17"
        stroke="#c6a367"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {[
        [67, 138],
        [110, 111],
        [153, 138],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <rect
            x="-10"
            width="20"
            height="42"
            rx="4"
            fill={i === 1 ? "#ead2a5" : "#dfb48e"}
          />
          <path
            d="M-5 8v21"
            stroke="#f6e8c6"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <g className={styles.lampFlame}>
            <path d="M0-26C-1-13-13-5-7 3 7 14 17-5 0-26Z" fill="#e7bb69" />
            <path d="M0-12C-1-5-5 0 0 3 8 1 2-7 0-12Z" fill="#fff0bc" />
          </g>
        </g>
      ))}
    </>
  )
}

function Quiver() {
  return (
    <g transform="rotate(13 108 208)">
      {[83, 106, 129].map((x, i) => (
        <g key={x}>
          <path
            d={`M${x} ${100 + i * 7}v118`}
            stroke="#c9ab75"
            strokeWidth="3"
          />
          <path d={`m${x} ${102 + i * 7}-10 13 10-3 10 3Z`} fill="#c99783" />
          <path
            d={`m${x} ${197}-8-14m8 14 8-14`}
            stroke="#c99783"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ))}
      <path d="M74 178h66l-9 93H83Z" fill="#b88e75" />
      <path d="M79 190h56m-53 63h50" stroke="#dbbb82" strokeWidth="3" />
      <path d="m91 218 16 14 16-14-16-14Z" stroke="#dabc89" strokeWidth="2" />
    </g>
  )
}

function Stones() {
  return (
    <>
      <ellipse cx="111" cy="261" rx="58" ry="15" fill="#b3beb9" />
      <ellipse cx="107" cy="238" rx="46" ry="13" fill="#c9d1c7" />
      <ellipse cx="114" cy="218" rx="34" ry="11" fill="#a5b7b1" />
      <path
        d="M88 216q23-5 48 0m-64 20q29-5 69-1"
        stroke="#e0e5da"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </>
  )
}

function TempleArch() {
  return (
    <>
      <path
        d="M42 274V135q0-72 68-88 68 16 68 88v139"
        stroke="#c7b38b"
        strokeWidth="4"
      />
      <path
        d="M53 275V137q0-61 57-76 57 15 57 76v138"
        stroke="#dfcba6"
        strokeWidth="1.5"
      />
      <Garland y={112} />
      <Bell x={110} y={178} />
      <Diya x={110} y={250} scale={0.65} />
    </>
  )
}

function PeacockPot() {
  return (
    <>
      <Feather x={105} y={129} scale={0.9} angle={-15} />
      <Feather x={135} y={151} scale={0.7} angle={15} />
      <Pot y={230} butter />
      <path d="M75 247q35 19 70 0" stroke="#e8c184" strokeWidth="2" />
    </>
  )
}

function Modaks() {
  return (
    <>
      <ellipse cx="110" cy="263" rx="71" ry="12" fill="#d2b885" />
      <ellipse cx="110" cy="259" rx="64" ry="8" fill="#e6d1a5" />
      {[
        [71, 246],
        [110, 245],
        [149, 246],
        [94, 218],
        [127, 219],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path
            d="M0-25C-3-11-19-6-17 7q17 12 34 0C19-6 3-11 0-25Z"
            fill="#ead6b2"
          />
          <path
            d="M0-18v27M-7-10l-4 16m18-16 4 16"
            stroke="#d1b98e"
            strokeWidth="1"
          />
        </g>
      ))}
      <path
        d="M171 276q15-16 24-4l4 5h-28m26-1q15-13 13 2"
        stroke="#a89a8c"
        strokeWidth="2"
        strokeLinecap="round"
        fill="#b6aa9a"
      />
      <circle cx="191" cy="270" r="4" fill="#b6aa9a" />
    </>
  )
}

function Umbrella() {
  return (
    <>
      <path d="M110 76v173" stroke="#bba16b" strokeWidth="3" />
      <path d="M40 98q70-86 140 0Z" fill="#dfbd7b" />
      <path
        d="M40 98q17-12 35 0 17-12 35 0 17-12 35 0 17-12 35 0"
        stroke="#f2dbab"
        strokeWidth="3"
      />
      {[43, 75, 110, 145, 177].map((x) => (
        <path key={x} d={`M${x} 99v11`} stroke="#c49f66" strokeWidth="1.5" />
      ))}
      <path
        d="M110 58q-24 10-35 40m35-40q24 10 35 40"
        stroke="#c7a567"
        strokeWidth="1"
      />
    </>
  )
}

function Pumpkin({
  x = 110,
  y = 232,
  scale = 1,
}: {
  x?: number
  y?: number
  scale?: number
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M0-28q-4-15 9-18"
        stroke="#8fa281"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <ellipse rx="42" ry="35" fill="#d6a174" />
      <ellipse rx="26" ry="35" stroke="#c38d67" strokeWidth="2" />
      <path
        d="m-25-4 11-11 6 14m33-3-11-11-6 14M-24 13l10 4 6-7 8 9 8-9 6 7 10-4q-24 25-48 0"
        fill="#84717b"
      />
    </g>
  )
}

function Ghost() {
  return (
    <g className={styles.ghostFloat}>
      <path
        d="M69 198v-52q0-57 41-57t41 57v69l-16-12-13 10-13-10-13 10-13-10-14 12Z"
        fill="#e5e1df"
        stroke="#c6c3cd"
        strokeWidth="1"
      />
      <ellipse cx="96" cy="143" rx="5" ry="8" fill="#a295ad" />
      <ellipse cx="124" cy="143" rx="5" ry="8" fill="#a295ad" />
      <ellipse cx="111" cy="163" rx="6" ry="8" fill="#b9aabf" />
      <path
        d="M81 127q1-20 10-27"
        stroke="#f4efea"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  )
}

/* Exhaustive mapping: a new clock animation must also get both side scenes. */
const scenes: Record<SideFestival, SideScene> = {
  rocket: {
    colors: ["#d8b16b", "#c9948a", "#a89ac7"],
    particles: "stars",
    left: (
      <>
        <Mandala y={156} scale={0.85} />
        <Diya x={110} y={212} scale={1.25} />
        <Diya x={43} y={255} scale={0.65} />
        <Diya x={178} y={255} scale={0.65} />
      </>
    ),
    right: (
      <>
        <Firework x={76} y={70} delay={0} />
        <Firework x={157} y={130} delay={-1.5} color="#b3a1cf" />
        <Mandala y={235} scale={0.65} />
        <Diya x={110} y={253} scale={0.7} />
      </>
    ),
  },
  holi: {
    colors: ["#cc8da9", "#b2a0ce", "#91bcb3", "#d9b77c"],
    particles: "powder",
    left: (
      <>
        <Emblem animation="holi" y={178} scale={2.3} />
        <Pot x={73} y={238} />
        <path d="m47 211 26-28 26 28" fill="#b7a2ce" />
        <Pot x={150} y={251} />
        <path d="m125 224 25-28 25 28" fill="#d7a1ad" />
      </>
    ),
    right: (
      <>
        <g className={styles.powderPuffs}>
          <circle cx="76" cy="139" r="38" fill="#c9b7df" opacity=".35" />
          <circle cx="138" cy="154" r="44" fill="#deafbb" opacity=".4" />
          <circle cx="108" cy="105" r="32" fill="#b4d0c6" opacity=".4" />
        </g>
        <Emblem animation="holi" x={108} y={219} scale={1.7} />
        <SweetPlate />
      </>
    ),
  },
  bonfire: {
    colors: ["#d6a06b", "#e1ba7b", "#bb8a79"],
    particles: "embers",
    left: (
      <>
        <Wheat x={47} y={225} angle={-21} />
        <Wheat x={173} y={228} angle={20} />
        <Emblem animation="bonfire" y={205} scale={2.8} />
      </>
    ),
    right: (
      <>
        <Dhol />
        <Wheat x={42} y={210} angle={-15} scale={0.65} />
        <SweetPlate y={273} />
      </>
    ),
  },
  kites: {
    colors: ["#cda17f", "#a4bca9", "#b2a2ca", "#dfbe7e"],
    particles: "paper",
    left: (
      <>
        <Emblem animation="kites" x={88} y={120} scale={2.2} />
        <path
          className={styles.ripples}
          d="M88 195q-44 21-15 41t-23 39"
          stroke="#c5ad8b"
          strokeWidth="1.3"
        />
      </>
    ),
    right: (
      <>
        <Wheat x={51} y={229} scale={0.8} angle={-12} />
        <Wheat x={165} y={228} scale={0.8} angle={12} />
        <Emblem animation="harvest" y={219} scale={1.9} />
        <g transform="rotate(-20 119 123)">
          <path d="M81 123h76" stroke="#bca374" strokeWidth="4" />
          <ellipse cx="103" cy="123" rx="9" ry="27" fill="#cba27f" />
          <ellipse cx="135" cy="123" rx="9" ry="27" fill="#cba27f" />
          <path d="M105 104h28v38h-28Z" fill="#e0c497" />
          <path
            d="M107 108h24m-24 7h24m-24 7h24m-24 7h24m-24 7h24"
            stroke="#c49e76"
            strokeWidth="1"
          />
        </g>
      </>
    ),
  },
  tricolor: {
    colors: ["#d9a573", "#9fb798", "#9bacca"],
    particles: "paper",
    left: (
      <>
        <Emblem animation="tricolor" y={151} scale={2.8} />
        <FlowerBed color="#ddb47b" />
      </>
    ),
    right: (
      <>
        <Pinwheel />
        <FlowerBed color="#c2c39d" />
      </>
    ),
  },
  lanterns: {
    colors: ["#cb9685", "#dfba76", "#be9da4"],
    particles: "stars",
    left: (
      <>
        <LanternGroup />
        <FlowerBed color="#cda082" />
      </>
    ),
    right: (
      <>
        <Emblem animation="lanterns" y={107} scale={1.2} />
        <Fan />
        <Firework x={45} y={80} delay={-1.3} color="#dfbf85" />
      </>
    ),
  },
  flowers: {
    colors: ["#d8b36e", "#cb9c9f", "#a6b89b"],
    particles: "petals",
    left: (
      <>
        <path
          d="M110 237V111m0 83-33-42m33 64 36-45"
          stroke="#9eb293"
          strokeWidth="3"
        />
        <Flower x={109} y={104} scale={1.5} color="#dbc080" />
        <Flower x={73} y={151} scale={0.9} />
        <Flower x={150} y={168} scale={1.05} color="#d8b77b" />
        <Pot y={246} />
      </>
    ),
    right: (
      <>
        <Garland />
        <Bell y={158} />
        <FlowerBed color="#daba79" />
      </>
    ),
  },
  hearts: {
    colors: ["#d49da9", "#ddbbb2", "#bc9bb6"],
    particles: "hearts",
    left: (
      <>
        <path
          d="M83 143q-25 46 22 117m42-110q15 48-42 110"
          stroke="#c6a9ac"
          strokeWidth="1.2"
        />
        <Emblem animation="hearts" x={106} y={110} scale={2.35} />
        <path
          d="m103 258-13 12 15-4 10 10-2-17"
          stroke="#c69ca6"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </>
    ),
    right: (
      <>
        <Flower x={73} y={143} scale={1.1} color="#d3a0a7" />
        <Flower x={143} y={132} scale={0.85} color="#dcb6b7" />
        <path d="m74 156 30 48m38-59-28 55" stroke="#9fb49b" strokeWidth="2" />
        <Envelope />
      </>
    ),
  },
  candles: {
    colors: ["#d6b47a", "#d3a78a", "#b8ab91"],
    particles: "stars",
    left: (
      <>
        <Mandala y={155} scale={0.85} color="#d9c293" />
        <CandleStand />
        <FlowerBed color="#dfbf85" />
      </>
    ),
    right: (
      <>
        <TempleArch />
      </>
    ),
  },
  easter: {
    colors: ["#b5a4cb", "#d8b0ad", "#acc2a6", "#dcc78e"],
    particles: "petals",
    left: (
      <>
        <ellipse cx="100" cy="220" rx="40" ry="50" fill="#eadfd2" />
        <ellipse cx="72" cy="263" rx="24" ry="12" fill="#f0e5d7" />
        <ellipse cx="122" cy="263" rx="24" ry="12" fill="#f0e5d7" />
        <Emblem animation="easter" x={102} y={143} scale={2.3} />
        <FlowerBed y={274} color="#c9b4cc" />
      </>
    ),
    right: (
      <>
        <Basket eggs />
        <FlowerBed y={280} color="#d7b5b9" />
      </>
    ),
  },
  harvest: {
    colors: ["#d4b779", "#b6bc90", "#cd9d7b"],
    particles: "leaves",
    left: (
      <>
        <Wheat x={48} y={185} angle={-18} scale={1.3} />
        <Wheat x={171} y={182} angle={16} scale={1.3} />
        <Emblem animation="harvest" y={217} scale={2.1} />
      </>
    ),
    right: (
      <>
        <circle cx="110" cy="92" r="27" fill="#dfc387" opacity=".5" />
        {[-22, -10, 0, 10, 22].map((angle) => (
          <Wheat key={angle} x={110} y={181} angle={angle} scale={1.25} />
        ))}
        <path
          d="M85 225h50m-25 0q-42-32-35-7 5 17 35 7 43-13 32-28-12-6-32 28Z"
          stroke="#c99782"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <SweetPlate y={276} />
      </>
    ),
  },
  bow: {
    colors: ["#d7b57a", "#c89b7e", "#acae8e"],
    particles: "stars",
    left: (
      <>
        <Mandala y={164} scale={1.05} />
        <Emblem animation="bow" y={164} scale={2.45} />
        <FlowerBed color="#d4ad7a" />
      </>
    ),
    right: (
      <>
        <Garland y={74} />
        <Quiver />
        <Flower x={47} y={266} scale={0.65} color="#d1a07b" />
      </>
    ),
  },
  lotus: {
    colors: ["#cfaaac", "#a9c0b4", "#c7bca1"],
    particles: "petals",
    left: (
      <>
        <LotusPool />
        <Emblem animation="lotus" y={215} scale={2.3} />
      </>
    ),
    right: (
      <>
        <LotusPool y={277} />
        <Stones />
        <Emblem animation="lotus" y={168} scale={1.5} />
      </>
    ),
  },
  chariot: {
    colors: ["#ce9c83", "#daba7e", "#b4aa8d"],
    particles: "petals",
    left: (
      <>
        <Emblem animation="chariot" y={181} scale={2.65} />
        <FlowerBed y={282} color="#d3ac7f" />
      </>
    ),
    right: (
      <>
        <TempleArch />
      </>
    ),
  },
  rakhi: {
    colors: ["#d09b8e", "#dbbb81", "#c4a5b4"],
    particles: "petals",
    left: (
      <>
        <Mandala y={156} scale={1.12} color="#dfc795" />
        <Emblem animation="rakhi" y={155} scale={2.3} />
        <SweetPlate y={274} />
      </>
    ),
    right: (
      <>
        <Gift y={223} color="#c69ba5" />
        <Flower x={110} y={192} scale={0.72} color="#d7b77d" />
        <FlowerBed y={283} color="#d6a6a1" />
      </>
    ),
  },
  flute: {
    colors: ["#95b5a5", "#99b8c7", "#c8b477"],
    particles: "feathers",
    left: (
      <>
        <Mandala y={161} scale={0.9} color="#c4bea0" />
        <Emblem animation="flute" y={162} scale={2.4} />
        <Diya x={110} y={261} scale={0.65} />
      </>
    ),
    right: (
      <>
        <PeacockPot />
      </>
    ),
  },
  ganesha: {
    colors: ["#d4a27a", "#ddbc7c", "#a9b48c"],
    particles: "petals",
    left: (
      <>
        <Mandala y={159} scale={1.12} />
        <Emblem animation="ganesha" y={163} scale={2.25} />
        <FlowerBed color="#d9ae78" />
      </>
    ),
    right: (
      <>
        <Garland y={105} />
        <Modaks />
      </>
    ),
  },
  boat: {
    colors: ["#a1beb4", "#d4bd81", "#c9a17f"],
    particles: "petals",
    left: (
      <>
        <LotusPool y={279} />
        <Emblem animation="boat" y={219} scale={2.1} />
        <circle cx="159" cy="92" r="24" fill="#ddc996" opacity=".4" />
      </>
    ),
    right: (
      <>
        <Umbrella />
        <Mandala y={255} scale={0.9} color="#d5b77c" />
        <Flower x={110} y={255} scale={0.9} color="#d3a284" />
      </>
    ),
  },
  dandiya: {
    colors: ["#ca9ba9", "#9fbcb2", "#d5b47b", "#b4a2ca"],
    particles: "paper",
    left: (
      <>
        <Mandala y={162} scale={1.07} color="#d3b88e" />
        <Emblem animation="dandiya" y={163} scale={2.3} />
        <FlowerBed color="#d1a4ac" />
      </>
    ),
    right: (
      <>
        <Garland y={78} />
        <Pot y={224} patterned />
        <Diya x={110} y={190} scale={0.5} />
        <FlowerBed color="#d3b47d" />
      </>
    ),
  },
  coins: {
    colors: ["#d5b370", "#dfc790", "#b6b190"],
    particles: "coins",
    left: (
      <>
        <Emblem animation="coins" y={139} scale={1.7} />
        <Pot y={231} gold />
        <Flower x={110} y={232} scale={0.55} color="#e2c791" />
      </>
    ),
    right: (
      <>
        <Mandala y={166} scale={0.85} color="#ddc38e" />
        <Diya x={110} y={224} scale={1.2} />
        <Flower x={49} y={263} scale={0.7} color="#dab580" />
        <Flower x={173} y={263} scale={0.7} color="#cda18b" />
      </>
    ),
  },
  sunrise: {
    colors: ["#dcc18a", "#a2c0b8", "#c7ad88"],
    particles: "stars",
    left: (
      <>
        <Emblem animation="sunrise" y={173} scale={2.45} />
        <LotusPool y={267} />
        <Flower x={110} y={259} scale={0.8} color="#d3aeae" />
      </>
    ),
    right: (
      <>
        <Wheat x={58} y={201} scale={0.8} angle={-22} />
        <Wheat x={168} y={196} scale={0.8} angle={20} />
        <Basket fruits />
      </>
    ),
  },
  halloween: {
    colors: ["#b5a1c9", "#d1a47f", "#aeb597"],
    particles: "bats",
    left: (
      <>
        <Emblem animation="halloween" y={222} scale={2.25} />
        <path d="m58 166 46-96 51 99q-48 21-97-3Z" fill="#9f93b4" />
        <path d="m83 120 40 4 11 20-61-2Z" fill="#c8ad8d" />
        <ellipse cx="107" cy="168" rx="65" ry="10" fill="#8f83a5" />
      </>
    ),
    right: (
      <>
        <Ghost />
        <Pumpkin x={72} y={257} scale={0.67} />
        <Pumpkin x={155} y={265} scale={0.5} />
      </>
    ),
  },
}

export const festivalSideAnimations = Object.keys(scenes) as SideFestival[]
