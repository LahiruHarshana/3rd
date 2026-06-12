import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from './FadeIn'

const CHAPTERS = [
  {
    num: '01',
    name: 'Our First Hello',
    desc: 'The moment our worlds collided and everything changed — a simple meeting that quietly became the beautiful beginning of forever.',
  },
  {
    num: '02',
    name: 'Falling in Love',
    desc: 'In the gentle spaces between our conversations we discovered something rare — a love that felt like finally coming home to a place we never knew we were missing.',
  },
  {
    num: '03',
    name: 'Adventures Together',
    desc: 'From quiet coffee mornings to spontaneous road trips under open skies — every adventure tasted sweeter, brighter, and more alive simply because we shared it side by side.',
  },
  {
    num: '04',
    name: 'Growing Together',
    desc: 'We have grown not just as lovers but as each other\'s best friends — learning, evolving, and becoming the very best versions of ourselves for one another.',
  },
  {
    num: '05',
    name: 'Forever & Always',
    desc: 'Three years down, a lifetime still to go — our story is still being written, one beautiful, ordinary, extraordinary day at a time. Together.',
  },
]

export default function MemoriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgGlowY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const bgGlow2Y = useTransform(scrollYProgress, [0, 1], [0, 80])

  return (
    <section
      id="memories"
      ref={sectionRef}
      style={{
        background: '#FFFFFF',
        borderRadius: 'clamp(40px, 6vw, 60px) clamp(40px, 6vw, 60px) 0 0',
        padding:
          'clamp(5rem, 8vw, 8rem) clamp(1.25rem, 5vw, 2.5rem) clamp(5rem, 8vw, 8rem)',
        marginTop: '-2px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Parallax background glows */}
      <motion.div
        aria-hidden
        style={{
          y: bgGlowY,
          position: 'absolute',
          top: '10%',
          left: '-10%',
          width: 'clamp(300px, 40vw, 600px)',
          height: 'clamp(300px, 40vw, 600px)',
          background:
            'radial-gradient(circle, rgba(249,168,201,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <motion.div
        aria-hidden
        style={{
          y: bgGlow2Y,
          position: 'absolute',
          bottom: '5%',
          right: '-5%',
          width: 'clamp(250px, 35vw, 500px)',
          height: 'clamp(250px, 35vw, 500px)',
          background:
            'radial-gradient(circle, rgba(206,147,216,0.05) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <FadeIn y={40} delay={0}>
        <h2
          style={{
            color: '#1A0814',
            fontWeight: 900,
            textTransform: 'uppercase',
            textAlign: 'center',
            fontSize: 'clamp(3rem, 12vw, 160px)',
            lineHeight: 1,
            letterSpacing: '-0.02em',
            marginBottom: 'clamp(4rem, 7vw, 7rem)',
            fontFamily: 'Kanit, sans-serif',
            position: 'relative',
            zIndex: 1,
          }}
        >
          Our Chapters
        </h2>
      </FadeIn>

      <div
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {CHAPTERS.map((ch, i) => (
          <FadeIn key={ch.num} delay={i * 0.1} y={30}>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 'clamp(1rem, 3vw, 2.5rem)',
                padding: 'clamp(2rem, 3.5vw, 3rem) 0',
                borderBottom:
                  i < CHAPTERS.length - 1
                    ? '1px solid rgba(26,8,20,0.12)'
                    : 'none',
                borderTop: i === 0 ? '1px solid rgba(26,8,20,0.12)' : 'none',
              }}
            >
              {/* Number */}
              <span
                style={{
                  fontWeight: 900,
                  fontSize: 'clamp(3rem, 10vw, 140px)',
                  color: '#1A0814',
                  lineHeight: 0.85,
                  letterSpacing: '-0.03em',
                  fontFamily: 'Kanit, sans-serif',
                  flexShrink: 0,
                  opacity: 0.08,
                  userSelect: 'none',
                  minWidth: 'clamp(2.5rem, 8vw, 120px)',
                }}
              >
                {ch.num}
              </span>

              {/* Text */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  paddingTop: 'clamp(0.4rem, 1vw, 0.8rem)',
                }}
              >
                <span
                  style={{
                    fontWeight: 500,
                    textTransform: 'uppercase',
                    fontSize: 'clamp(1rem, 2.2vw, 2.1rem)',
                    color: '#BE185D',
                    fontFamily: 'Kanit, sans-serif',
                    letterSpacing: '0.04em',
                    lineHeight: 1.1,
                  }}
                >
                  {ch.name}
                </span>
                <p
                  style={{
                    fontWeight: 300,
                    lineHeight: 1.7,
                    maxWidth: '680px',
                    fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)',
                    opacity: 0.65,
                    color: '#1A0814',
                    fontFamily: 'Kanit, sans-serif',
                  }}
                >
                  {ch.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
