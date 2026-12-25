const allowedSchemes = ['http', 'https', 'mailto', 'tel']

// Link addresses come from the CMS. Relative addresses and the schemes above are
// allowed. Anything else, such as "javascript:", becomes "#".
export function safeUrl(url?: string | null): string {
  // Browsers ignore spaces and control characters here, so "java\nscript:" still runs.
  const compact = String(url ?? '').replace(/[\u0000-\u0020]/g, '')
  const scheme = compact.match(/^([^/?#:]*):/)?.[1]?.toLowerCase()

  if (!compact || (scheme !== undefined && !allowedSchemes.includes(scheme))) return '#'

  return String(url)
}
