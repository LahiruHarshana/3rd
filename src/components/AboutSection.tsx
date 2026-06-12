import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from './FadeIn'
import AnimatedText from './AnimatedText'
import HeartButton from './HeartButton'

const DECO = {
  topLeft: 'https://images.unsplash.com/photo-1490750967868-88df5691cc04?w=400&q=85',
  bottomLeft: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=400&q=85',
  topRight: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=400&q=85',
  bottomRight: 'https://images.unsplash.com/photo-1511285605577-4d62fb50d2f7?w=400&q=85',
}

const LOVE_TEXT =
  'Through every sunrise and every storm, through laughter and the most tender quiet moments, our love has grown deeper with every passing day. Three years of choosing each other, of building something rare and beautiful together — a love story written in whispered words and grand adventures, in ordinary days made extraordinary simply because we share them.'

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const topLeftY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const bottomLeftY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const topRightY = useTransform(scrollYProgress, [0, 1], [0, -100])
  const bottomRightY = useTransform(scrollYProgress, [0, 1], [0, 80])

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        background: 'linear-gradient(180deg, #FFF5F7 0%, #FAF0FF 100%)',
        padding: 'clamp(5rem, 10vw, 8rem) clamp(1.25rem, 5vw, 2.5rem)',
        overflow: 'hidden',
      }}
    >
      {/* Decorative corner images with parallax */}
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
        <motion.img
          src={DECO.topLeft}
          alt="cherry blossoms"
          className="petal-drift"
          style={{
            y: topLeftY,
            position: 'absolute',
            top: '4%',
            left: 'clamp(4px, 2vw, 40px)',
            borderRadius: '16px',
            objectFit: 'cover',
            opacity: 0.85,
          }}
          width={210}
          height={160}
          loading="lazy"
        />
      </FadeIn>

      <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
        <motion.img
          src={DECO.bottomLeft}
          alt="red roses"
          className="petal-drift-alt"
          style={{
            y: bottomLeftY,
            position: 'absolute',
            bottom: '8%',
            left: 'clamp(12px, 5vw, 80px)',
            borderRadius: '16px',
            objectFit: 'cover',
            opacity: 0.8,
          }}
          width={180}
          height={140}
          loading="lazy"
        />
      </FadeIn>

      <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
        <motion.img
          src={DECO.topRight}
          alt="pink petals"
          className="petal-drift-alt"
          style={{
            y: topRightY,
            position: 'absolute',
            top: '4%',
            right: 'clamp(4px, 2vw, 40px)',
            borderRadius: '16px',
            objectFit: 'cover',
            opacity: 0.85,
          }}
          width={210}
          height={160}
          loading="lazy"
        />
      </FadeIn>

      <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
        <motion.img
          src={DECO.bottomRight}
          alt="love letters"
          className="petal-drift"
          style={{
            y: bottomRightY,
            position: 'absolute',
            bottom: '8%',
            right: 'clamp(12px, 5vw, 80px)',
            borderRadius: '16px',
            objectFit: 'cover',
            opacity: 0.8,
          }}
          width={220}
          height={160}
          loading="lazy"
        />
      </FadeIn>

      {/* Main content */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'clamp(2.5rem, 5vw, 4rem)',
          position: 'relative',
          zIndex: 5,
          maxWidth: '680px',
          width: '100%',
        }}
      >
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight"
            style={{
              fontSize: 'clamp(3.5rem, 13vw, 160px)',
              textAlign: 'center',
            }}
          >
            Our Love Story
          </h2>
        </FadeIn>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'clamp(4rem, 8vw, 6rem)',
          }}
        >
          <AnimatedText
            text={LOVE_TEXT}
            style={{
              color: '#4A1942',
              fontWeight: 500,
              textAlign: 'center',
              lineHeight: 1.7,
              maxWidth: '580px',
              fontSize: 'clamp(1rem, 2vw, 1.35rem)',
              fontFamily: 'Kanit, sans-serif',
            }}
          />

          <HeartButton label="Send My Love ♥" />
        </div>
      </div>
    </section>
  )
}
