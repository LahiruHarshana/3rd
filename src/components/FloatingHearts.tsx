import { useMemo } from 'react'

const HEARTS = ['♥', '♡', '❤', '💕', '✿']

export default function FloatingHearts() {
  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${4 + (i * 4.5) % 96}%`,
        delay: `${(i * 0.7) % 9}s`,
        duration: `${7 + (i * 1.3) % 7}s`,
        size: `${13 + (i * 3) % 18}px`,
        opacity: 0.08 + (i % 5) * 0.05,
        char: HEARTS[i % HEARTS.length],
        color: i % 3 === 0 ? '#E8749A' : i % 3 === 1 ? '#CE93D8' : '#F9A8C9',
      })),
    []
  )

  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className="animate-float-up"
          style={{
            position: 'absolute',
            left: p.left,
            bottom: '-40px',
            animationDelay: p.delay,
            animationDuration: p.duration,
            fontSize: p.size,
            opacity: p.opacity,
            color: p.color,
            userSelect: 'none',
          }}
        >
          {p.char}
        </span>
      ))}
    </div>
  )
}
