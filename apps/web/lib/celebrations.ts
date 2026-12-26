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
  "crescent",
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

const dateFormatter = new Intl.DateTimeFormat("en", {
  timeZone: celebrationTimeZone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})

/** MM-DD repeats annually; YYYY-MM-DD matches only that date. */
export function getScheduledAnimation(now: Date): CelebrationAnimation | null {
  const parts = Object.fromEntries(
    dateFormatter.formatToParts(now).map(({ type, value }) => [type, value])
  )
  const monthDay = `${parts.month}-${parts.day}`
  const fullDate = `${parts.year}-${monthDay}`
  const event =
    schedule.events.find(({ date }) => date === fullDate) ??
    schedule.events.find(({ date }) => date === monthDay)

  return (
    celebrationAnimations.find((animation) => animation === event?.animation) ??
    null
  )
}
