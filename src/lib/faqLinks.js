// Delar upp ett FAQ-svar i text och länkar. Webbadresser blir klickbara; står
// ordet "här" direkt före adressen blir "här" själva länken och adressen döljs:
// "skicka ditt svar här https://the-wedding.se/?osa=1" → "skicka ditt svar [här]".

// Appens egna adresser öppnas inne i appen (utan omladdning) i stället för som
// extern länk. Då hamnar man inte heller i produktion när appen körs lokalt.
const OWN_HOSTS = new Set(['the-wedding.se', 'www.the-wedding.se', 'june5th.web.app', 'june5th.firebaseapp.com'])

// Grupp 1: tecknet före ("här" ska vara ett eget ord), grupp 2: "här", grupp 3: adressen.
// Ingen lookbehind, eftersom äldre Safari inte stöder det.
const LINK_PATTERN = /(^|[^\p{L}\p{N}])(?:(här)\s+)?(https?:\/\/[^\s<>]+)/giu

export function internalPath(url, currentHost) {
  try {
    const parsed = new URL(url)
    if (!OWN_HOSTS.has(parsed.hostname) && parsed.host !== currentHost) return null
    return parsed.pathname + parsed.search + parsed.hash
  } catch {
    return null
  }
}

export function parseFaqAnswer(text, currentHost) {
  const segments = []
  let last = 0
  for (const match of text.matchAll(LINK_PATTERN)) {
    const [whole, boundary, label, rawUrl] = match
    const start = match.index + boundary.length
    // Skiljetecken direkt efter adressen hör till meningen, inte till länken.
    const url = rawUrl.replace(/[.,!;:?)]+$/, '')
    if (start > last) segments.push({ type: 'text', text: text.slice(last, start) })
    segments.push({ type: 'link', href: url, label: label ?? url, path: internalPath(url, currentHost) })
    last = match.index + whole.length - (rawUrl.length - url.length)
  }
  if (last < text.length) segments.push({ type: 'text', text: text.slice(last) })
  return segments
}
