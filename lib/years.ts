/**
 * Career start taken from the portfolio source. The earliest role is 2018 at
 * Parallel Reality. No month or day is recorded, and nothing earlier than 2018
 * appears in the repository (including older commits).
 *
 * January 1 is the earliest reading of that year. It is an upper bound: a start
 * in late December 2018 would still be one year shorter on 3 December 2026.
 */
export type CareerStart = {
  year: number
  /** 1–12 */
  month: number
  day: number
  monthKnown: boolean
}

export const CAREER_START: CareerStart = {
  year: 2018,
  month: 1,
  day: 1,
  monthKnown: false,
}

export function yearsOfExperience(asOf: Date, start: CareerStart = CAREER_START): number {
  let years = asOf.getFullYear() - start.year
  const monthDiff = asOf.getMonth() - (start.month - 1)
  if (monthDiff < 0 || (monthDiff === 0 && asOf.getDate() < start.day)) {
    years -= 1
  }
  return Math.max(0, years)
}

/** Hero status, e.g. "8+ years". The level word "Senior" is composed by the caller. */
export function experienceLabel(asOf: Date, start?: CareerStart): string {
  return `${yearsOfExperience(asOf, start)}+ years`
}
