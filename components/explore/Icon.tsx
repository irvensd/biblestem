const paths = {
  mail: 'M4 4.5h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2ZM2 7l10 7 10-7',
  lock: 'M6 10h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Zm1 0V8a5 5 0 0 1 10 0v2m-5 4v3',
  person: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
  eye: 'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  eyeOff: 'M3 3l18 18M6 7q-2 1.5-4 5 6 10 14 7M10 5q7-2 12 7l-3 4M9 9q-2 6 6 6',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  left: 'm15 6-6 6 6 6',
  right: 'm9 6 6 6-6 6',
  close: 'M6 6l12 12M6 18 18 6',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0zm-2 5 6 6',
  compass: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16.8 7.2l-3 6.6-6.6 3 3-6.6zM12 12h.01',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  timeline: 'M3 10a9.1 9.1 0 1 1 .8 6M3 4v6h6m3-3v5l3.5 2',
  maps: 'm2 6 7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15',
  manuscripts:
    'M5 3h13a2 2 0 0 1 2 2v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-2h11v2a3 3 0 0 0 3 3M6 16V5a2 2 0 0 0-4 0v2h4m4 1h6m-6 4h4',
  connections:
    'M14.5 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM7 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zm15 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM10.6 7 6 16M13.4 7 18 16M7 18h10',
  evidence: 'M3 9 12 3l9 6H3Zm2 3v6m5-6v6m4-6v6m5-6v6M2 21h20',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  discuss: 'M8 16H7l-4 4v-7a8 8 0 0 1 16-3M21 16v5l-3-2a5 5 0 1 1 3-3Z',
  check: 'm5 12 4 4 10-10',
  external: 'M6 18 18 6M7 6h11v11',
  layers: 'm2 7 10-5 10 5-10 5zm0 5 10 5 10-5M2 17l10 5 10-5',
}
export type IconName = keyof typeof paths
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
export function Wordmark() {
  return (
    <span className="bs-wordmark">
      <svg aria-hidden width="42" height="42" viewBox="0 0 48 48" fill="currentColor">
        <path d="M23 39C17 34 13 32 5 32V14c7 0 13 4 18 10zm2 0c6-5 10-7 18-7V14c-7 0-13 4-18 10z" />
        <path d="M1 20v16q12 0 22 6Q15 34 3 34V20zm46 0v16q-12 0-22 6 8-8 20-8V20z" />
        <path d="M24 19Q22 6 38 4q-1 13-14 15m-2 0Q11 17 11 9q11 0 11 10" fill="#a0783b" />
      </svg>
      BibleStem
    </span>
  )
}
