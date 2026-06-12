import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from './FadeIn'
import Magnet from './Magnet'
import HeartButton from './HeartButton'
import FloatingHearts from './FloatingHearts'
import LoveCounter from './LoveCounter'

const navLinks = ['Our Story', 'Memories', 'Moments', 'Forever']

const PORTRAIT =
  'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=600&q=85'

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const headingY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const bottomY = useTransform(scrollYProgress, [0, 1], [0, 40])

  const handleNav = (link: string) => {
    const map: Record<string, string> = {
      'Our Story': 'about',
      Memories: 'memories',
      Moments: 'milestones',
      Forever: 'about',
    }
    document.getElementById(map[link])?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'clip',
        position: 'relative',
        background:
          'linear-gradient(135deg, #FFF0F5 0%, #FAF0FF 45%, #FFF8F0 100%)',
      }}
    >
      <FloatingHearts />

      {/* Parallax background depths */}
      <motion.div
        aria-hidden
        style={{
          y: bgY,
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '80vw',
          height: '80vw',
          background:
            'radial-gradient(ellipse at center, rgba(249,168,201,0.2) 0%, rgba(206,147,216,0.1) 40%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <motion.div
        aria-hidden
        style={{
          y: useTransform(scrollYProgress, [0, 1], [0, -100]),
          position: 'absolute',
          bottom: '10%',
          right: '-5%',
          width: 'clamp(200px, 30vw, 500px)',
          height: 'clamp(200px, 30vw, 500px)',
          background:
            'radial-gradient(circle, rgba(206,147,216,0.12) 0%, transparent 65%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <motion.div
        aria-hidden
        style={{
          y: useTransform(scrollYProgress, [0, 1], [0, -140]),
          position: 'absolute',
          top: '5%',
          right: '10%',
          width: 'clamp(120px, 18vw, 300px)',
          height: 'clamp(120px, 18vw, 300px)',
          background:
            'radial-gradient(circle, rgba(232,116,154,0.08) 0%, transparent 60%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Navbar */}
      <FadeIn delay={0} y={-20}>
        <nav
          className="glass"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative',
            zIndex: 10,
            margin: 'clamp(0.75rem, 2vw, 1.5rem) clamp(1rem, 4vw, 2.5rem)',
            padding: '0.6rem clamp(1rem, 3vw, 2rem)',
            borderRadius: '9999px',
          }}
        >
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => handleNav(link)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#6B2D5E',
                fontFamily: 'Kanit, sans-serif',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                transition: 'opacity 200ms',
              }}
              className="text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70"
            >
              {link}
            </button>
          ))}
        </nav>
      </FadeIn>

      {/* Hero heading */}
      <div style={{ overflow: 'hidden', position: 'relative', zIndex: 5 }}>
        <motion.div style={{ y: headingY }}>
          <FadeIn delay={0.15} y={40}>
            <h1
              className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[13vw] sm:text-[14vw] md:text-[15vw] lg:text-[16.5vw] mt-4 sm:mt-2 md:-mt-3"
              style={{ textAlign: 'center' }}
            >
              Sachini &amp; Lahiru
            </h1>
          </FadeIn>
        </motion.div>
      </div>

      {/* Anniversary badge */}
      <motion.div style={{ y: badgeY }}>
        <FadeIn delay={0.28} y={20}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '10px',
              marginTop: '6px',
              position: 'relative',
              zIndex: 5,
            }}
          >
            <span
              style={{
                width: '60px',
                height: '1px',
                background: 'linear-gradient(90deg, transparent, #E8749A)',
                display: 'inline-block',
              }}
            />
            <span
              className="anniversary-badge"
              style={{
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.25em',
                fontSize: 'clamp(0.65rem, 1.6vw, 1rem)',
              }}
            >
              ♥ 3rd Anniversary · June 13, 2023 ♥
            </span>
            <span
              style={{
                width: '60px',
                height: '1px',
                background: 'linear-gradient(90deg, #E8749A, transparent)',
                display: 'inline-block',
              }}
            />
          </div>
        </FadeIn>
      </motion.div>

      {/* Portrait centred absolutely */}
      <motion.div style={{ y: portraitY }}>
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 10,
            top: '50%',
            marginTop: '-18vw',
          }}
          className="w-[240px] sm:w-[300px] md:w-[360px] lg:w-[420px]"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            className="heartbeat"
            style={{
              borderRadius: '50%',
              overflow: 'hidden',
              aspectRatio: '1 / 1',
              border: '4px solid rgba(249,168,201,0.5)',
              boxShadow:
                '0 0 40px rgba(232,116,154,0.25), 0 0 80px rgba(206,147,216,0.15)',
            }}
          >
            <img
              src={PORTRAIT}
              alt="roses — symbol of love"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="eager"
            />
          </motion.div>
        </Magnet>
      </motion.div>

      {/* Bottom bar */}
      <motion.div
        style={{ y: bottomY }}
        className="px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 mt-auto"
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            position: 'relative',
            zIndex: 10,
          }}
        >
          {/* Left text */}
          <FadeIn delay={0.35} y={20}>
            <p
              style={{
                color: '#6B2D5E',
                fontWeight: 300,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                lineHeight: 1.4,
                fontSize: 'clamp(0.7rem, 1.4vw, 1.1rem)',
              }}
              className="max-w-[140px] sm:max-w-[200px] md:max-w-[240px]"
            >
              three beautiful years of laughter, adventures &amp; infinite love
            </p>
          </FadeIn>

          {/* Love Counter in the middle-bottom */}
          <FadeIn delay={0.42} y={20}>
            <LoveCounter />
          </FadeIn>

          {/* Right button */}
          <FadeIn delay={0.5} y={20}>
            <HeartButton label="Our Promise ♥" />
          </FadeIn>
        </div>
      </motion.div>
    </section>
  )
}
