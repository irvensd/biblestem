// The same decorative painting follows a series from the catalog into its lessons.
const studyCovers = [
  'connections',
  'history',
  'context',
  'manuscripts',
  'timeline',
  'maps',
  'investigations',
  'jerusalem',
] as const
export function studyCover(slug: string) {
  if (/^god-is-love$|rest-god|buried-and-raised|world-love/.test(slug)) return 'connections'
  if (/bible-came|scripture|reliability/.test(slug)) return 'manuscripts'
  if (/wilderness|way-back|journey/.test(slug)) return 'maps'
  if (/law-of-love|power-of-the-word|prophe/.test(slug)) return 'history'
  if (/judgment|suffering|heaven-broke/.test(slug)) return 'timeline'
  if (/when-death-died|atonement|sanctuary/.test(slug)) return 'jerusalem'
  if (/built-to-belong|faithful-witness/.test(slug)) return 'investigations'
  const index = [...slug].reduce((value, c) => (value * 31 + c.charCodeAt(0)) >>> 0, 0)
  return studyCovers[index % studyCovers.length]
}
