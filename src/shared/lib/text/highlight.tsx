export function highlightText(
  text: string,
  keywords: string[],
  maxLength?: number
) {
  if (!text) return ""
  
  let displayText = text
  if (maxLength && text.length > maxLength) {
    displayText = text.slice(0, maxLength).trim() + '…'
  }

  if (!keywords.length) return displayText

  const regex = new RegExp(`(${keywords.join("|")})`, "gi")
  const parts = displayText.split(regex)
  return parts.map((part, i) =>
    keywords.some(k => k.toLowerCase() === part.toLowerCase()) ? (
      <span key={i} style={{ backgroundColor: "yellow" }}>{part}</span>
    ) : (
      part
    )
  )
}
