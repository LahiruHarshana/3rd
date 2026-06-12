import { useEffect, useState } from 'react'

const START = new Date('2023-06-13T00:00:00')

function computeDiff(now: Date) {
  let years = now.getFullYear() - START.getFullYear()
  let months = now.getMonth() - START.getMonth()
  let days = now.getDate() - START.getDate()

  if (days < 0) {
    months -= 1
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate()
  }
  if (months < 0) {
    years -= 1
    months += 12
  }

  const elapsed = now.getTime() - START.getTime()
  return {
    years,
    months,
    days,
    hours: Math.floor((elapsed / 3_600_000) % 24),
    minutes: Math.floor((elapsed / 60_000) % 60),
    seconds: Math.floor((elapsed / 1_000) % 60),
  }
}

export default function LoveCounter() {
  const [time, setTime] = useState(() => computeDiff(new Date()))

  useEffect(() => {
    const timer = window.setInterval(() => setTime(computeDiff(new Date())), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const values = [
    [time.years, 'years'],
    [time.months, 'months'],
    [time.days, 'days'],
    [String(time.hours).padStart(2, '0'), 'hours'],
    [String(time.minutes).padStart(2, '0'), 'minutes'],
    [String(time.seconds).padStart(2, '0'), 'seconds'],
  ]

  return (
    <div className="love-counter" aria-label="Time together">
      {values.map(([value, label]) => (
        <div className="counter-unit" key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}
