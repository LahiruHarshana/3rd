import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const px = (id: number, w = 840, h = 560) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&dpr=1`

const ROMANTIC_IMAGES = [
  { url: px(931177),  alt: 'Cherry blossoms' },
  { url: px(56866),   alt: 'Red roses' },
  { url: px(2253879), alt: 'Pink rose bouquet' },
  { url: px(1024993), alt: 'Flower bouquet' },
  { url: px(573299),  alt: 'Sunset' },
  { url: px(1366957), alt: 'Romantic bokeh' },
  { url: px(931177, 840, 560),  alt: 'Blossoms' },
  { url: px(56866, 840, 560),   alt: 'Roses close up' },
  { url: px(1024960), alt: 'Couple romantic' },
  { url: px(1024967), alt: 'Love moment' },
  { url: px(1024975), alt: 'Tender together' },
  { url: px(1024990), alt: 'Embrace' },
  { url: px(573299, 840, 560),  alt: 'Golden sunset' },
  { url: px(1366957, 840, 560), alt: 'Soft light' },
  { url: px(2253879, 840, 560), alt: 'Pale roses' },
  { url: px(931177, 840, 560),  alt: 'Flower path' },
  { url: px(56866, 840, 560),   alt: 'Bloom' },
  { url: px(1024993, 840, 560), alt: 'Petals' },
  { url: px(1024960, 840, 560), alt: 'Romance' },
  { url: px(1024967, 840, 560), alt: 'Warmth' },
  { url: px(573299),  alt: 'Horizon' },
]

const ROW1 = ROMANTIC_IMAGES.slice(0, 11)
const ROW2 = ROMANTIC_IMAGES.slice(11)

function MarqueeRow({
  images,
  offset,
  direction,
}: {
  images: typeof ROMANTIC_IMAGES
  offset: number
  direction: 1 | -1
}) {
  const tripled = [...images, ...images, ...images]
  const tx = direction === 1 ? offset - 200 : -(offset - 200)

  return (
    <div
      style={{
        display: 'flex',
        gap: '12px',
        transform: `translateX(${tx}px)`,
        willChange: 'transform',
      }}
    >
      {tripled.map((img, i) => (
        <img
          key={i}
          src={img.url}
          alt={img.alt}
          loading="lazy"
          style={{
            width: '420px',
            height: '270px',
            objectFit: 'cover',
            borderRadius: '16px',
            flexShrink: 0,
            border: '2px solid rgba(249,168,201,0.25)',
          }}
        />
      ))}
    </div>
  )
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const bgParallax = useTransform(scrollYProgress, [0, 1], [0, -40])

  useEffect(() => {
    const handle = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const sectionTop = rect.top + window.scrollY
      const newOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3
      setOffset(newOffset)
    }

    window.addEventListener('scroll', handle, { passive: true })
    handle()
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{
        background: '#FFF5F7',
        overflow: 'hidden',
        paddingTop: 'clamp(5rem, 10vw, 10rem)',
        paddingBottom: '2.5rem',
        position: 'relative',
      }}
    >
      {/* Parallax background glow */}
      <motion.div
        aria-hidden
        style={{
          y: bgParallax,
          position: 'absolute',
          top: '-20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '90vw',
          height: '60vh',
          background:
            'radial-gradient(ellipse at center, rgba(249,168,201,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Section label */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: '2.5rem',
          fontFamily: 'Kanit, sans-serif',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.25em',
          fontSize: 'clamp(0.65rem, 1.4vw, 0.9rem)',
          color: '#9D4C7A',
          position: 'relative',
          zIndex: 1,
        }}
      >
        ♥ &nbsp; A Gallery of Beautiful Things &nbsp; ♥
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', position: 'relative', zIndex: 1 }}>
        <MarqueeRow images={ROW1} offset={offset} direction={1} />
        <MarqueeRow images={ROW2} offset={offset} direction={-1} />
      </div>
    </section>
  )
}
