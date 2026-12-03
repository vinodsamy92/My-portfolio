export const themes = [
  {
    id: 'drafting',
    name: 'Drafting Table',
    light: 'Paper',
    dark: 'Midnight ink',
    summary:
      'Warm paper and midnight ink, a vermilion mark, blueprint lines. Fraunces, Instrument Sans, and JetBrains Mono.',
  },
  {
    id: 'ledger',
    name: 'Field Ledger',
    light: 'Day book',
    dark: 'Night book',
    summary:
      'Kraft paper and pine ink, like a field notebook. Newsreader, Figtree, and IBM Plex Mono.',
  },
  {
    id: 'bench',
    name: 'Signal Bench',
    light: 'Shop light',
    dark: 'Night shift',
    summary:
      'Stone, steel, and cadmium, like an electronics bench. Bricolage Grotesque, Public Sans, and DM Mono.',
  },
] as const

export type ThemeId = (typeof themes)[number]['id']

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return themes.some((theme) => theme.id === value)
}
