import { describe, expect, test } from "bun:test"

import { getScheduledAnimation } from "../lib/celebrations.ts"

describe("celebration schedule", () => {
  test("Christmas repeats annually", () => {
    for (const year of [2026, 2027, 2028]) {
      expect(
        getScheduledAnimation(new Date(`${year}-12-25T12:00:00+05:30`))
      ).toBe("sleigh")
    }
  })

  test("Diwali uses configured dates instead of repeating on the same solar date", () => {
    expect(getScheduledAnimation(new Date("2026-11-08T12:00:00+05:30"))).toBe(
      "rocket"
    )
    expect(getScheduledAnimation(new Date("2027-10-29T12:00:00+05:30"))).toBe(
      "rocket"
    )
    expect(
      getScheduledAnimation(new Date("2027-11-08T12:00:00+05:30"))
    ).toBeNull()
  })

  test("ordinary dates have no animation", () => {
    expect(
      getScheduledAnimation(new Date("2026-12-26T12:00:00+05:30"))
    ).toBeNull()
    expect(
      getScheduledAnimation(new Date("2026-07-01T12:00:00+05:30"))
    ).toBeNull()
  })

  test("starts and stops at India midnight even when UTC has a different date", () => {
    expect(getScheduledAnimation(new Date("2026-12-24T18:29:59Z"))).toBeNull()
    expect(getScheduledAnimation(new Date("2026-12-24T18:30:00Z"))).toBe(
      "sleigh"
    )
    expect(getScheduledAnimation(new Date("2026-12-25T18:29:59Z"))).toBe(
      "sleigh"
    )
    expect(getScheduledAnimation(new Date("2026-12-25T18:30:00Z"))).toBeNull()
  })
})
