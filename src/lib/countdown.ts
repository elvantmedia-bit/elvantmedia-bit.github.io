export type CountdownParts = {
  days: string
  hours: string
  minutes: string
  seconds: string
  totalMs: number
}

function pad(value: number) {
  return String(Math.max(0, value)).padStart(2, '0')
}

export function getCountdown(targetIso: string, now = Date.now()): CountdownParts {
  const totalMs = Math.max(0, new Date(targetIso).getTime() - now)
  const totalSeconds = Math.floor(totalMs / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return {
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    totalMs,
  }
}

export function formatReleaseDate(iso: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
    timeZoneName: 'short',
  }).format(new Date(iso))
}
