import { sources, type Source } from '../lib/explore/exhibits'

// Check the response content too. A few hosts return a branded error with HTTP 200.
const markers: Partial<Record<Source, RegExp>> = {
  siege: /Siege of Lachish Wall Relief/i,
  palace: /Lachish relief/i,
  chronology: /chronology of the Hebrew kings/i,
  witnesses: /Masoretic Text/i,
  museum: /Great Isaiah Scroll/i,
  canon: /Torah, Prophets and Writings/i,
  codex: /Codex Sinaiticus/i,
  press: /Gutenberg Bible/i,
  english: /King James/i,
}

async function check(key: Source) {
  const [name, url] = sources[key]
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) })
    if (!response.ok) throw new Error('HTTP ' + response.status)
    if (new URL(response.url).protocol !== 'https:') throw new Error('Insecure redirect')
    if (key === 'scroll') {
      if (!response.headers.get('content-type')?.includes('application/pdf'))
        throw new Error('Expected PDF')
      await response.body?.cancel()
    } else {
      const page = await response.text()
      const marker = markers[key]
      const match = marker
        ? marker.test(page)
        : page.match(/<title>\s*([^<]+)/i)?.[1].startsWith(name.split(' · ')[0])
      if (!match) throw new Error('Expected source content missing')
    }
    console.log('OK', name)
  } catch (err) {
    process.exitCode = 1
    console.error('Check', name, url, err instanceof Error ? err.message : err)
  }
}

const keys = Object.keys(sources) as Source[]
for (let i = 0; i < keys.length; i += 3) await Promise.all(keys.slice(i, i + 3).map(check))
