/** Allow only same-origin relative paths for post-sign-in redirects. */
export function safeNextPath(raw: string | null | undefined): string | null {
  const value = raw?.trim()
  if (!value || !value.startsWith('/') || value.startsWith('//') || value.includes('\\'))
    return null
  if (Array.from(value).some((c) => c.charCodeAt(0) < 32)) return null
  return value
}
