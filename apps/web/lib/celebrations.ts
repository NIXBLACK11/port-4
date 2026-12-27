import schedule from "../data/celebrations.json"

export const celebrationAnimations = [
  "sleigh",
  "rocket",
  "new-year",
  "holi",
  "bonfire",
  "kites",
  "tricolor",
  "lanterns",
  "flowers",
  "hearts",
  "candles",
  "easter",
  "harvest",
  "bow",
  "lotus",
  "chariot",
  "rakhi",
  "flute",
  "ganesha",
  "boat",
  "dandiya",
  "coins",
  "sunrise",
  "halloween",
] as const

export type CelebrationAnimation = (typeof celebrationAnimations)[number]
export const celebrationTimeZone = schedule.timeZone
export const celebrationModeAvailable = schedule.preview.enabled
export const celebrationPreviewInterval = Math.max(
  500,
  schedule.preview.intervalMs
)

export const celebrationNames: Record<CelebrationAnimation, string> = {
  sleigh: "Christmas sleigh",
  rocket: "Diwali rocket",
  "new-year": "New Year",
  holi: "Holi colours",
  bonfire: "Lohri bonfire",
  kites: "Sankranti kites",
  tricolor: "Tricolour flag",
  lanterns: "Lunar New Year",
  flowers: "Flower garland",
  hearts: "Valentine hearts",
  candles: "Candles",
  easter: "Easter bunny",
  harvest: "Harvest pot",
  bow: "Bow and arrow",
  lotus: "Lotus",
  chariot: "Rath Yatra",
  rakhi: "Rakhi",
  flute: "Janmashtami flute",
  ganesha: "Ganesha",
  boat: "Onam boat",
  dandiya: "Dandiya sticks",
  coins: "Dhanteras coins",
  sunrise: "Chhath sunrise",
  halloween: "Halloween pumpkin",
}

const dateFormatter = new Intl.DateTimeFormat("en", {
  timeZone: celebrationTimeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})

export function getCelebrationDate(now: Date): string {
  const parts = Object.fromEntries(
    dateFormatter.formatToParts(now).map(({ type, value }) => [type, value])
  )
  return `${parts.year}-${parts.month}-${parts.day}`
}

/** MM-DD repeats annually; YYYY-MM-DD matches only that date. */
export function getScheduledAnimation(now: Date): CelebrationAnimation | null {
  const fullDate = getCelebrationDate(now)
  const monthDay = fullDate.slice(5)
  const event =
    schedule.events.find(({ date }) => date === fullDate) ??
    schedule.events.find(({ date }) => date === monthDay)

  return (
    celebrationAnimations.find((animation) => animation === event?.animation) ??
    null
  )
}

/** Remember one automatic introduction per browser, holiday date, and animation. */
export function claimCelebrationIntro(
  date: string,
  animation: CelebrationAnimation,
  getStorage: () => Pick<Storage, "getItem" | "setItem">
): boolean {
  try {
    const storage = getStorage()
    const key = "portfolio:celebration:last-intro"
    const visit = `${date}:${animation}`
    if (storage.getItem(key) === visit) return false
    storage.setItem(key, visit)
  } catch {
    // Storage restrictions should not prevent the visitor from seeing the scene.
  }
  return true
}
