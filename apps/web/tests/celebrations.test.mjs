import { describe, expect, test } from "bun:test"

import schedule from "../data/celebrations.json"
import {
  celebrationAnimations,
  claimCelebrationIntro,
  getCelebrationDate,
  getScheduledAnimation,
} from "../lib/celebrations.ts"

describe("celebration schedule", () => {
  test("Christmas runs from December 25 through 30 every year", () => {
    for (const year of [2026, 2027, 2028]) {
      for (let day = 25; day <= 30; day++) {
        expect(
          getScheduledAnimation(new Date(`${year}-12-${day}T12:00:00+05:30`))
        ).toBe("sleigh")
      }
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
    expect(getScheduledAnimation(new Date("2026-12-30T18:29:59Z"))).toBe(
      "sleigh"
    )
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

  test("Christmas does not start before December 25", () => {
    expect(
      getScheduledAnimation(new Date("2026-12-24T12:00:00+05:30"))
    ).toBeNull()
    expect(
      getScheduledAnimation(new Date("2027-12-24T12:00:00+05:30"))
    ).toBeNull()
  })

  test("ordinary dates have no animation", () => {
    expect(
      getScheduledAnimation(new Date("2027-12-23T12:00:00+05:30"))
    ).toBeNull()
    expect(
      getScheduledAnimation(new Date("2026-07-01T12:00:00+05:30"))
    ).toBeNull()
  })

  test("starts and stops at India midnight even when UTC has a different date", () => {
    expect(getScheduledAnimation(new Date("2027-12-24T18:29:59Z"))).toBeNull()
    expect(getScheduledAnimation(new Date("2027-12-24T18:30:00Z"))).toBe(
      "sleigh"
    )
    expect(getScheduledAnimation(new Date("2027-12-30T18:29:59Z"))).toBe(
      "sleigh"
    )
    expect(getScheduledAnimation(new Date("2027-12-30T18:30:00Z"))).toBe(
      "new-year"
    )
  })
})

describe("first-visit celebration", () => {
  function browserStorage() {
    const values = new Map()
    return {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    }
  }

  test("plays once and remembers the visit across reloads", () => {
    const storage = browserStorage()
    expect(claimCelebrationIntro("2027-12-25", "sleigh", () => storage)).toBe(
      true
    )
    expect(claimCelebrationIntro("2027-12-25", "sleigh", () => storage)).toBe(
      false
    )
  })

  test("each visitor gets their own first play", () => {
    const firstVisitor = browserStorage()
    const secondVisitor = browserStorage()
    expect(
      claimCelebrationIntro("2027-03-22", "holi", () => firstVisitor)
    ).toBe(true)
    expect(
      claimCelebrationIntro("2027-03-22", "holi", () => secondVisitor)
    ).toBe(true)
  })

  test("resets on the next India date even for consecutive days with the same animation", () => {
    const storage = browserStorage()
    const beforeMidnight = getCelebrationDate(new Date("2026-12-31T18:29:59Z"))
    const afterMidnight = getCelebrationDate(new Date("2026-12-31T18:30:00Z"))
    expect(beforeMidnight).toBe("2026-12-31")
    expect(afterMidnight).toBe("2027-01-01")
    expect(
      claimCelebrationIntro(beforeMidnight, "new-year", () => storage)
    ).toBe(true)
    expect(
      claimCelebrationIntro(afterMidnight, "new-year", () => storage)
    ).toBe(true)
    expect(
      claimCelebrationIntro(afterMidnight, "new-year", () => storage)
    ).toBe(false)
  })

  test("still allows a first play when browser storage is blocked", () => {
    expect(
      claimCelebrationIntro("2027-10-29", "rocket", () => {
        throw new Error("Storage blocked")
      })
    ).toBe(true)
    expect(
      claimCelebrationIntro("2027-10-29", "rocket", () => ({
        getItem: () => null,
        setItem: () => {
          throw new Error("Storage full")
        },
      }))
    ).toBe(true)
  })
})
