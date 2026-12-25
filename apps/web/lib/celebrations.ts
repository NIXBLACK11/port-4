import schedule from "../data/celebrations.json"

export type CelebrationAnimation = "sleigh" | "rocket"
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

  if (event?.animation === "sleigh" || event?.animation === "rocket") {
    return event.animation
  }

  return null
}
