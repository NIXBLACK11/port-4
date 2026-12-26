import { describe, expect, test } from "bun:test"

import schedule from "../data/celebrations.json"
import {
  celebrationAnimations,
  getScheduledAnimation,
} from "../lib/celebrations.ts"

describe("celebration schedule", () => {
  test("Christmas repeats annually", () => {
    for (const year of [2026, 2027, 2028]) {
      expect(
        getScheduledAnimation(new Date(`${year}-12-25T12:00:00+05:30`))
      ).toBe("sleigh")
    }
  })

  test("Diwali uses configured dates instead of repeating on the same solar date", () => {
    expect(getScheduledAnimation(new Date("2027-10-29T12:00:00+05:30"))).toBe(
      "rocket"
    )
    expect(
      getScheduledAnimation(new Date("2028-10-29T12:00:00+05:30"))
    ).toBeNull()
    expect(
      getScheduledAnimation(new Date("2027-11-08T12:00:00+05:30"))
    ).toBeNull()
  })

  test("New Year's Eve rolls into New Year's Day at India midnight", () => {
    expect(getScheduledAnimation(new Date("2026-12-30T18:29:59Z"))).toBeNull()
    expect(getScheduledAnimation(new Date("2026-12-30T18:30:00Z"))).toBe(
      "new-year"
    )
    expect(getScheduledAnimation(new Date("2026-12-31T18:30:00Z"))).toBe(
      "new-year"
    )
    expect(getScheduledAnimation(new Date("2027-01-01T18:30:00Z"))).toBeNull()
  })

  test("Holi covers the festival and public holiday without repeating the lunar date annually", () => {
    expect(getScheduledAnimation(new Date("2027-03-22T12:00:00+05:30"))).toBe(
      "holi"
    )
    expect(getScheduledAnimation(new Date("2027-03-23T12:00:00+05:30"))).toBe(
      "holi"
    )
    expect(
      getScheduledAnimation(new Date("2027-03-24T12:00:00+05:30"))
    ).toBeNull()
    expect(
      getScheduledAnimation(new Date("2028-03-22T12:00:00+05:30"))
    ).toBeNull()
  })

  test("every configured date is valid, unique, and points to a supported animation", () => {
    const dates = new Set()

    for (const event of schedule.events) {
      expect(dates.has(event.date)).toBe(false)
      dates.add(event.date)
      expect(celebrationAnimations).toContain(event.animation)
      expect(event.date).toMatch(/^(?:\d{4}-)?\d{2}-\d{2}$/)
      const fullDate =
        event.date.length === 5 ? `2027-${event.date}` : event.date
      const parsed = new Date(`${fullDate}T12:00:00Z`)
      expect(parsed.toISOString().slice(0, 10)).toBe(fullDate)
    }
  })

  test("the existing one-off preview stays confined to its configured year", () => {
    expect(getScheduledAnimation(new Date("2026-12-26T12:00:00+05:30"))).toBe(
      "rocket"
    )
    expect(
      getScheduledAnimation(new Date("2027-12-26T12:00:00+05:30"))
    ).toBeNull()
  })

  test("ordinary dates have no animation", () => {
    expect(
      getScheduledAnimation(new Date("2027-12-26T12:00:00+05:30"))
    ).toBeNull()
    expect(
      getScheduledAnimation(new Date("2026-07-01T12:00:00+05:30"))
    ).toBeNull()
  })

  test("starts and stops at India midnight even when UTC has a different date", () => {
    expect(getScheduledAnimation(new Date("2027-12-23T18:29:59Z"))).toBeNull()
    expect(getScheduledAnimation(new Date("2027-12-23T18:30:00Z"))).toBe(
      "sleigh"
    )
    expect(getScheduledAnimation(new Date("2027-12-25T18:29:59Z"))).toBe(
      "sleigh"
    )
    expect(getScheduledAnimation(new Date("2027-12-25T18:30:00Z"))).toBeNull()
  })
})
