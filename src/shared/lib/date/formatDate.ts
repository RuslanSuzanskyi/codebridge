function getOrdinal(day: number) {
  if (day > 3 && day < 21) return 'th'

  switch (day % 10) {
    case 1:
      return 'st'
    case 2:
      return 'nd'
    case 3:
      return 'rd'
    default:
      return 'th'
  }
}

export function formatDateWithOrdinal(date: string) {
  const d = new Date(date)

  const day = d.getDate()
  const month = d.toLocaleString('en-US', { month: 'long' })
  const year = d.getFullYear()

  return `${month} ${day}${getOrdinal(day)}, ${year}`
}
