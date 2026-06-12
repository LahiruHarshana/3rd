import { useRef, useMemo } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import FadeIn from './FadeIn'

interface Project {
  num: string
  year: string
  category: string
  name: string
  col1img1: string
  col1img2: string
  col2img: string
  alt1: string
  alt2: string
  alt3: string
}

const PROJECTS: Project[] = [
  {
    num: '01',
    year: '2023',
    category: 'The Beginning',
    name: 'Our First Chapter',
    col1img1:
      'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&dpr=1',
    col1img2:
      'https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&dpr=1',
    col2img:
      'https://images.pexels.com/photos/1024960/pexels-photo-1024960.jpeg?auto=compress&cs=tinysrgb&w=1280&h=960&dpr=1',
    alt1: 'Cherry blossoms',
    alt2: 'Red roses',
    alt3: 'Romantic moment',
  },
  {
    num: '02',
    year: '2024',
    category: 'Growing Together',
    name: 'Deeper Every Day',
    col1img1:
      'https://images.pexels.com/photos/2253879/pexels-photo-2253879.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&dpr=1',
    col1img2:
      'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&dpr=1',
    col2img:
      'https://images.pexels.com/photos/1024967/pexels-photo-1024967.jpeg?auto=compress&cs=tinysrgb&w=1280&h=960&dpr=1',
    alt1: 'Pink roses bouquet',
    alt2: 'Flower bouquet',
    alt3: 'Couple love',
  },
  {
    num: '03',
    year: '2025 — ∞',
    category: 'Forever & Always',
    name: 'Three Years of Love',
    col1img1:
      'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1',
    col1img2:
      'https://images.pexels.com/photos/573299/pexels-photo-573299.jpeg?auto=compress&cs=tinysrgb&w=1280&h=720&dpr=1',
    col2img:
      'https://images.pexels.com/photos/1024975/pexels-photo-1024975.jpeg?auto=compress&cs=tinysrgb&w=1280&h=960&dpr=1',
    alt1: 'Spring blossoms',
    alt2: 'Romantic sunset',
    alt3: 'Forever together',
  },
]

const TOTAL = PROJECTS.length

function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: `${(i * 3.7) % 100}%`,
        top: `${(i * 7.1) % 100}%`,
        delay: `${(i * 1.1) % 8}s`,
        duration: `${4 + (i * 1.7) % 6}s`,
        size: `${2 + (i % 4)}px`,
        opacity: 0.08 + (i % 6) * 0.025,
      })),
    [],
  )

  return (
    <>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="orb-drift"
          aria-hidden
          style={{
            position: 'absolute',
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: '#F9A8C9',
            opacity: p.opacity,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </>
  )
}

function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const targetScale = 1 - (TOTAL - 1 - index) * 0.035
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  const stickyTop = 96 + index * 28

  return (
    <div
      ref={containerRef}
      style={{ height: '85vh', position: 'relative' }}
    >
      <div
        style={{
          position: 'sticky',
          top: `${stickyTop}px`,
        }}
      >
        <motion.div
          style={{
            scale,
            borderRadius: 'clamp(32px, 5vw, 60px)',
            border: '1px solid rgba(249,168,201,0.2)',
            background: 'rgba(22, 10, 28, 0.85)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            padding: 'clamp(1rem, 2vw, 2rem)',
            transformOrigin: 'top center',
            willChange: 'transform',
          }}
        >
          {/* Top row */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 'clamp(0.75rem, 1.5vw, 1.25rem)',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '16px' }}>
              <span
                style={{
                  fontWeight: 900,
                  fontSize: 'clamp(2.5rem, 8vw, 120px)',
                  lineHeight: 0.85,
                  fontFamily: 'Kanit, sans-serif',
                  letterSpacing: '-0.03em',
                  opacity: 0.15,
                  color: '#F9A8C9',
                  userSelect: 'none',
                }}
              >
                {project.num}
              </span>
              <div>
                <p
                  style={{
                    fontWeight: 300,
                    fontSize: 'clamp(0.6rem, 1.2vw, 0.85rem)',
                    color: '#CE93D8',
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    fontFamily: 'Kanit, sans-serif',
                  }}
                >
                  {project.year} · {project.category}
                </p>
                <p
                  style={{
                    fontWeight: 700,
                    fontSize: 'clamp(1rem, 2.5vw, 2.2rem)',
                    color: '#F9E0EC',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    fontFamily: 'Kanit, sans-serif',
                    lineHeight: 1.1,
                  }}
                >
                  {project.name}
                </p>
              </div>
            </div>

            {/* Ghost button */}
            <button
              style={{
                borderRadius: '9999px',
                border: '1px solid rgba(249,168,201,0.3)',
                color: '#F9A8C9',
                background: 'rgba(249,168,201,0.08)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                fontFamily: 'Kanit, sans-serif',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                cursor: 'pointer',
                transition: 'background 200ms',
                fontSize: 'clamp(0.6rem, 1vw, 0.85rem)',
              }}
              className="px-6 py-2.5 sm:px-8 sm:py-3 hover:bg-[rgba(249,168,201,0.18)]"
            >
              Relive Memory ♥
            </button>
          </div>

          {/* Image grid */}
          <div style={{ display: 'flex', gap: 'clamp(8px, 1.5vw, 16px)', alignItems: 'stretch' }}>
            {/* Left column 40% */}
            <div
              style={{
                width: '40%',
                display: 'flex',
                flexDirection: 'column',
                gap: 'clamp(8px, 1.5vw, 16px)',
              }}
            >
              <img
                src={project.col1img1}
                alt={project.alt1}
                loading="lazy"
                style={{
                  width: '100%',
                  height: 'clamp(120px, 16vw, 230px)',
                  objectFit: 'cover',
                  borderRadius: 'clamp(24px, 4vw, 52px)',
                }}
              />
              <img
                src={project.col1img2}
                alt={project.alt2}
                loading="lazy"
                style={{
                  width: '100%',
                  height: 'clamp(150px, 22vw, 340px)',
                  objectFit: 'cover',
                  borderRadius: 'clamp(24px, 4vw, 52px)',
                }}
              />
            </div>

            {/* Right column 60% */}
            <div style={{ width: '60%' }}>
              <img
                src={project.col2img}
                alt={project.alt3}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  borderRadius: 'clamp(24px, 4vw, 52px)',
                  minHeight: 'clamp(280px, 40vw, 580px)',
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default function MilestonesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const headingY = useTransform(scrollYProgress, [0, 1], [0, -50])

  return (
    <section
      id="milestones"
      ref={sectionRef}
      style={{
        background: '#0A0514',
        borderRadius: 'clamp(40px, 6vw, 60px) clamp(40px, 6vw, 60px) 0 0',
        marginTop: 'clamp(-40px, -3vw, -56px)',
        position: 'relative',
        zIndex: 10,
        padding: 'clamp(5rem, 8vw, 8rem) clamp(1.25rem, 5vw, 2.5rem) clamp(4rem, 6vw, 6rem)',
        overflow: 'hidden',
      }}
    >
      {/* Floating particles */}
      <FloatingParticles />

      <motion.div style={{ y: headingY, position: 'relative', zIndex: 2 }}>
        <FadeIn y={40} delay={0}>
          <h2
            className="dark-heading font-black uppercase leading-none tracking-tight"
            style={{
              fontSize: 'clamp(3rem, 12vw, 160px)',
              textAlign: 'center',
              marginBottom: 'clamp(3rem, 5vw, 5rem)',
              fontFamily: 'Kanit, sans-serif',
            }}
          >
            Our Journey
          </h2>
        </FadeIn>
      </motion.div>

      <div style={{ position: 'relative', zIndex: 2 }}>
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.num} project={project} index={index} />
        ))}
      </div>

      {/* Footer */}
      <footer
        style={{
          marginTop: 'clamp(4rem, 8vw, 8rem)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          alignItems: 'center',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: '60px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, rgba(249,168,201,0.5), transparent)',
            marginBottom: '8px',
          }}
        />
        <p
          className="anniversary-badge"
          style={{
            fontFamily: 'Kanit, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(1.5rem, 5vw, 4rem)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            lineHeight: 1,
          }}
        >
          Sachini &amp; Lahiru
        </p>
        <p
          style={{
            fontFamily: 'Kanit, sans-serif',
            fontWeight: 300,
            fontSize: 'clamp(0.75rem, 1.5vw, 1rem)',
            color: 'rgba(249,168,201,0.5)',
            textTransform: 'uppercase',
            letterSpacing: '0.3em',
          }}
        >
          June 13, 2023 — Always &amp; Forever ♥
        </p>
      </footer>
    </section>
  )
}
