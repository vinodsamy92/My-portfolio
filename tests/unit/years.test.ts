import { describe, expect, it } from 'vitest'
import { CAREER_START, experienceLabel, yearsOfExperience } from '@/lib/years'

describe('yearsOfExperience', () => {
  it('reads the start from the repository, 2018, with the month unknown', () => {
    expect(CAREER_START.year).toBe(2018)
    expect(CAREER_START.monthKnown).toBe(false)
  })

  it('is zero during the start year', () => {
    expect(yearsOfExperience(new Date(2018, 11, 31))).toBe(0)
  })

  it('completes a year on the anniversary of 1 January', () => {
    expect(yearsOfExperience(new Date(2019, 0, 1))).toBe(1)
  })

  it('is 8 full years on 3 December 2026, not 9', () => {
    expect(yearsOfExperience(new Date(2026, 11, 3))).toBe(8)
    expect(experienceLabel(new Date(2026, 11, 3))).toBe('8+ years')
  })

  it('drops to 7 if the start is after 3 December 2018', () => {
    expect(
      yearsOfExperience(new Date(2026, 11, 3), {
        year: 2018,
        month: 12,
        day: 31,
        monthKnown: true,
      }),
    ).toBe(7)
  })

  it('does not return a negative span', () => {
    expect(yearsOfExperience(new Date(2017, 5, 1))).toBe(0)
  })
})
