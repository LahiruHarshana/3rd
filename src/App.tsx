import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Heart, Sparkles, X, ZoomIn } from 'lucide-react'
import LoveCounter from './components/LoveCounter'

const memories = [
  {
    year: '2023',
    image: '/memories/2023.png',
    label: 'After the lectures',
    title: 'We walked home and fell in love.',
    copy: 'When the lectures were over, we shared one umbrella and walked home through the rain. Somewhere along that road, without even knowing it, we began falling in love.',
    position: 'center 56%',
  },
  {
    year: '2024',
    image: '/memories/2024.jpeg',
    label: 'Growing together',
    title: 'Showing up, side by side.',
    copy: 'We became a team in all the ways that matter: celebrating the wins, carrying the hard days, and always making room for each other.',
    position: 'center 38%',
  },
  {
    year: '2025',
    image: '/memories/2025.jpeg',
    label: 'A date in Matara',
    title: 'Good food. My favorite company.',
    copy: 'Between shared plates, quiet smiles, and a photo we almost forgot to take, a simple meal in Matara became one of my favorite memories with you.',
    position: 'center 38%',
  },
  {
    year: '2026',
    image: '/memories/2026.png',
    label: 'Our Vesak journey',
    title: 'Following the lights, together.',
    copy: 'On our way to see Vesak in Thihagoda and Matara, even the journey became a memory worth keeping because I was sharing it with you.',
    position: 'center 34%',
  },
]

const galleryPhotos = [
  {
    image: '/gallery/01-beach-portrait.jpg',
    alt: 'Sachini and Lahiru standing together by the beach',
    label: 'The way you look at me',
    note: 'Galle, 2023',
    position: 'center 48%',
    depth: 54,
  },
  {
    image: '/gallery/02-garden-selfie.jpg',
    alt: 'Sachini and Lahiru taking a selfie on a garden path',
    label: 'Close, always',
    note: 'A sunny afternoon',
    position: 'center 44%',
    depth: 72,
  },
  {
    image: '/gallery/03-ocean-walk.jpg',
    alt: 'Sachini and Lahiru smiling beside the ocean',
    label: 'Blue skies, blue shirts',
    note: 'Beside the sea',
    position: 'center 48%',
    depth: 46,
  },
  {
    image: '/gallery/04-blue-selfie.jpg',
    alt: 'Sachini and Lahiru together on a leafy walkway',
    label: 'My favorite view',
    note: 'Just us',
    position: 'center 42%',
    depth: 64,
  },
  {
    image: '/gallery/05-pink-selfie.jpg',
    alt: 'Sachini and Lahiru taking a bright outdoor selfie',
    label: 'Color in every day',
    note: 'One happy afternoon',
    position: 'center 42%',
    depth: 48,
  },
  {
    image: '/gallery/06-station-selfie.jpg',
    alt: 'Sachini and Lahiru sitting together at a train station',
    label: 'Every journey with you',
    note: 'Between destinations',
    position: 'center 46%',
    depth: 68,
  },
  {
    image: '/gallery/07-hands.jpg',
    alt: 'Sachini and Lahiru holding hands',
    label: 'Hold on to me',
    note: 'The smallest promise',
    position: 'center 52%',
    depth: 58,
  },
  {
    image: '/gallery/08-beach-selfie.jpg',
    alt: 'Sachini and Lahiru smiling together at the beach',
    label: 'Where it all feels easy',
    note: 'Our beach days',
    position: 'center 43%',
    depth: 44,
  },
  {
    image: '/gallery/09-train-feet.jpg',
    alt: 'Sachini and Lahiru sitting side by side on a train journey',
    label: 'Side by side',
    note: 'The beginning of a journey',
    position: 'center 54%',
    depth: 76,
  },
]

const poem = 'You turned ordinary days into the memories I never want to forget. Every version of tomorrow feels more beautiful because you are in it.'

function scrollToSection(id: string) {
  const section = document.getElementById(id)
  if (!section) return

  const distance = Math.abs(section.getBoundingClientRect().top)
  section.scrollIntoView({ behavior: distance > window.innerHeight * 2 ? 'auto' : 'smooth' })
}

function Petals() {
  return (
    <div className="petal-field" aria-hidden>
      {Array.from({ length: 18 }, (_, index) => (
        <i
          key={index}
          style={{
            '--left': `${(index * 17 + 5) % 100}%`,
            '--delay': `${(index * 0.83) % 8}s`,
            '--duration': `${8 + (index % 6) * 1.4}s`,
            '--drift': `${-45 + (index % 7) * 16}px`,
            '--size': `${7 + (index % 5) * 3}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

function Starlight() {
  return (
    <div className="starlight" aria-hidden>
      {Array.from({ length: 28 }, (_, index) => (
        <i
          key={index}
          style={{
            '--star-x': `${(index * 37 + 7) % 100}%`,
            '--star-y': `${(index * 61 + 13) % 100}%`,
            '--star-delay': `${(index * 0.37) % 4}s`,
            '--star-size': `${1 + (index % 3)}px`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

function OpeningSequence({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 3000)
    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div className="intro-screen" exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
      <motion.div className="intro-panel intro-panel-left" exit={{ x: '-102%' }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }} />
      <motion.div className="intro-panel intro-panel-right" exit={{ x: '102%' }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }} />
      <motion.div
        className="intro-content"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="intro-heart"><Heart size={15} fill="currentColor" /></span>
        <p className="intro-date">13 · 06 · 2026</p>
        <h1><span>Sachini</span><small>&amp;</small><span>Lahiru</span></h1>
        <div className="intro-rule"><i /></div>
        <p className="intro-whisper">Three years, one beautiful forever</p>
        <button onClick={onComplete}>Enter our story <ArrowDown size={13} /></button>
      </motion.div>
    </motion.div>
  )
}

function PoemWord({
  word,
  progress,
  start,
  end,
}: {
  word: string
  progress: MotionValue<number>
  start: number
  end: number
}) {
  const opacity = useTransform(progress, [start, end], [0.13, 1])
  const y = useTransform(progress, [start, end], [12, 0])

  return <motion.span style={{ opacity, y }}>{word}&nbsp;</motion.span>
}

function ScrollPoem() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 78%', 'end 45%'] })
  const words = poem.split(' ')

  return (
    <section ref={ref} className="poem section-pad" id="story">
      <div className="poem-meta">
        <span>01</span>
        <p>A note from my heart</p>
      </div>
      <p className="poem-copy">
        {words.map((word, index) => (
          <PoemWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            start={index / words.length}
            end={Math.min(index / words.length + 0.1, 1)}
          />
        ))}
      </p>
      <div className="poem-signoff">
        <span />
        <p>And I would choose you all over again.</p>
      </div>
    </section>
  )
}

function MemoryCard({ memory, index }: { memory: (typeof memories)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 82%', 'end 15%'] })
  const imageScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1.16, 1])
  const copyY = useTransform(scrollYProgress, [0, 0.55, 1], reduceMotion ? [0, 0, 0] : [70, 0, -25])
  const yearX = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [55, -25])

  return (
    <div ref={ref} className="memory-step">
      <article className={`memory-card memory-${index + 1}`}>
        <div className="memory-image">
          <motion.img
            src={memory.image}
            alt={`${memory.year} memory of Sachini and Lahiru`}
            loading={index === 0 ? 'eager' : 'lazy'}
            style={{ scale: imageScale, objectPosition: memory.position }}
          />
          <div className="memory-image-shade" />
          <motion.span className="memory-year" style={{ x: yearX }}>{memory.year}</motion.span>
        </div>
        <motion.div className="memory-copy" style={{ y: copyY }}>
          <p className="kicker"><span /> {memory.label}</p>
          <h3>{memory.title}</h3>
          <p>{memory.copy}</p>
          <div className="memory-index">0{index + 1} / 04</div>
        </motion.div>
      </article>
    </div>
  )
}

function GalleryPhoto({ photo, index, onOpen }: { photo: (typeof galleryPhotos)[number]; index: number; onOpen: () => void }) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const frameY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [photo.depth * 0.34, photo.depth * -0.34],
  )
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [-photo.depth, photo.depth],
  )
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], reduceMotion ? [1.06, 1.06, 1.06] : [1.17, 1.08, 1.17])
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : index % 2 === 0 ? [-0.8, 0.8] : [0.8, -0.8],
  )

  return (
    <motion.figure
      ref={ref}
      className={`gallery-photo gallery-photo-${index + 1}`}
      style={{ y: frameY, rotate }}
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.img
        src={photo.image}
        alt={photo.alt}
        loading={index < 2 ? 'eager' : 'lazy'}
        style={{ y: imageY, scale: imageScale, objectPosition: photo.position }}
      />
      <div className="gallery-photo-shade" />
      <button className="gallery-open" onClick={onOpen} aria-label={`Open photo: ${photo.label}`}>
        <ZoomIn size={18} />
      </button>
      <figcaption>
        <span>{photo.label}<small>{photo.note}</small></span>
        <b>{String(index + 1).padStart(2, '0')} / {String(galleryPhotos.length).padStart(2, '0')}</b>
      </figcaption>
    </motion.figure>
  )
}

function ParallaxGallery({ onOpenPhoto }: { onOpenPhoto: (index: number) => void }) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const headingY = useTransform(scrollYProgress, [0, 0.35], reduceMotion ? [0, 0] : [80, -20])
  const watermarkX = useTransform(scrollYProgress, [0, 1], reduceMotion ? ['-4%', '-4%'] : ['8%', '-24%'])

  return (
    <section ref={ref} className="gallery-section section-pad" id="gallery" aria-label="Our photographs in motion">
      <motion.p className="gallery-watermark" style={{ x: watermarkX }} aria-hidden>OURS · OURS · OURS</motion.p>
      <motion.div className="gallery-heading" style={{ y: headingY }}>
        <div>
          <p className="kicker light"><span /> Nine moments in motion</p>
          <h2>Every frame<br />leads back to <em>you.</em></h2>
        </div>
        <p>Little journeys, warm afternoons, familiar smiles, and the quiet comfort of your hand in mine. These are the moments I want to keep moving through forever.</p>
      </motion.div>
      <div className="parallax-gallery">
        {galleryPhotos.map((photo, index) => <GalleryPhoto key={photo.image} photo={photo} index={index} onOpen={() => onOpenPhoto(index)} />)}
      </div>
    </section>
  )
}

function LoveMarquee() {
  const line = ['YOU ARE MY HOME', 'MY FAVORITE HELLO', 'MY ALWAYS', 'MY BEST ADVENTURE']

  return (
    <section className="love-marquee" aria-label="Words for our love story">
      <p className="sr-only">You are my home, my favorite hello, my always, and my best adventure.</p>
      {[false, true].map((reverse) => (
        <div className={reverse ? 'marquee-row reverse' : 'marquee-row'} aria-hidden key={String(reverse)}>
          <div>
            {[...line, ...line].map((item, index) => (
              <span key={`${item}-${index}`}>{item} <Heart size={18} fill="currentColor" /></span>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

function PhotoLightbox({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (index: number) => void }) {
  const photo = galleryPhotos[index]

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onChange((index - 1 + galleryPhotos.length) % galleryPhotos.length)
      if (event.key === 'ArrowRight') onChange((index + 1) % galleryPhotos.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [index, onChange, onClose])

  return (
    <motion.div className="photo-lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true" aria-label={photo.label}>
      <button className="lightbox-close" onClick={onClose} aria-label="Close photo"><X size={20} /></button>
      <button className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); onChange((index - 1 + galleryPhotos.length) % galleryPhotos.length) }} aria-label="Previous photo"><ChevronLeft size={25} /></button>
      <AnimatePresence mode="wait">
        <motion.figure key={photo.image} initial={{ opacity: 0, scale: 0.94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 1.03 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} onClick={(event) => event.stopPropagation()}>
          <img src={photo.image} alt={photo.alt} />
          <figcaption><span>{photo.label}<small>{photo.note}</small></span><b>{String(index + 1).padStart(2, '0')} / {String(galleryPhotos.length).padStart(2, '0')}</b></figcaption>
        </motion.figure>
      </AnimatePresence>
      <button className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); onChange((index + 1) % galleryPhotos.length) }} aria-label="Next photo"><ChevronRight size={25} /></button>
    </motion.div>
  )
}

function LoveLetter({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="letter-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label="A love letter"
      onClick={onClose}
    >
      <motion.article
        className="letter-card"
        initial={{ opacity: 0, y: 40, rotate: -2, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 170, damping: 22 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="letter-close" onClick={onClose} aria-label="Close love letter"><X size={18} /></button>
        <p className="letter-date">June 13, 2026</p>
        <h2>My favorite love story is ours.</h2>
        <p>Thank you for the laughter, the patience, the adventures, and every small kindness that made these three years feel like home.</p>
        <p>I do not only love the life we have. I love who I am when I am beside you. Wherever the years take us, my favorite direction will always be toward you.</p>
        <div className="letter-signature">Always yours <Heart size={18} fill="currentColor" /></div>
      </motion.article>
    </motion.div>
  )
}

export default function App() {
  const heroRef = useRef<HTMLElement>(null)
  const revealRef = useRef<HTMLElement>(null)
  const finalRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const [introOpen, setIntroOpen] = useState(true)
  const [letterOpen, setLetterOpen] = useState(false)
  const [activePhoto, setActivePhoto] = useState<number | null>(null)
  const cursorX = useMotionValue(-400)
  const cursorY = useMotionValue(-400)
  const smoothCursorX = useSpring(cursorX, { stiffness: 80, damping: 22, mass: 0.35 })
  const smoothCursorY = useSpring(cursorY, { stiffness: 80, damping: 22, mass: 0.35 })

  useEffect(() => {
    const trackPointer = (event: PointerEvent) => {
      cursorX.set(event.clientX)
      cursorY.set(event.clientY)
    }
    window.addEventListener('pointermove', trackPointer)
    return () => window.removeEventListener('pointermove', trackPointer)
  }, [cursorX, cursorY])

  const { scrollYProgress } = useScroll()
  const pageProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.25 })
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const { scrollYProgress: revealProgress } = useScroll({ target: revealRef, offset: ['start start', 'end end'] })
  const { scrollYProgress: finalProgress } = useScroll({ target: finalRef, offset: ['start end', 'end end'] })

  const heroImageScale = useTransform(heroProgress, [0, 1], reduceMotion ? [1, 1] : [1.04, 1.18])
  const heroImageY = useTransform(heroProgress, [0, 1], reduceMotion ? [0, 0] : [0, 110])
  const heroCopyY = useTransform(heroProgress, [0, 1], reduceMotion ? [0, 0] : [0, -90])
  const heroOpacity = useTransform(heroProgress, [0, 0.78], [1, 0])

  const revealScale = useTransform(revealProgress, [0, 0.38, 0.85], reduceMotion ? [1, 1, 1] : [0.72, 1, 1.05])
  const revealRadius = useTransform(revealProgress, [0, 0.42], ['42px', '0px'])
  const revealImageScale = useTransform(revealProgress, [0, 1], reduceMotion ? [1, 1] : [1.22, 1.02])
  const revealTextOpacity = useTransform(revealProgress, [0.28, 0.52], [0, 1])
  const revealTextY = useTransform(revealProgress, [0.28, 0.58], reduceMotion ? [0, 0] : [60, 0])

  const finalScale = useTransform(finalProgress, [0, 1], reduceMotion ? [1, 1] : [1.17, 1])
  const finalCopyY = useTransform(finalProgress, [0, 1], reduceMotion ? [0, 0] : [100, 0])

  return (
    <main>
      <AnimatePresence>{introOpen && <OpeningSequence onComplete={() => setIntroOpen(false)} />}</AnimatePresence>
      <motion.div className="scroll-progress" style={{ scaleX: pageProgress }} />
      <motion.div className="cursor-glow" style={{ x: smoothCursorX, y: smoothCursorY }} aria-hidden />
      <div className="film-grain" aria-hidden />

      <header className="site-header">
        <button className="brand" onClick={() => scrollToSection('home')} aria-label="Back to the beginning">
          S <Heart size={10} fill="currentColor" /> L
        </button>
        <nav aria-label="Main navigation">
          <button onClick={() => scrollToSection('story')}>Love letter</button>
          <button onClick={() => scrollToSection('memories')}>Our years</button>
          <button onClick={() => scrollToSection('gallery')}>Gallery</button>
          <button onClick={() => scrollToSection('forever')}>Forever</button>
        </nav>
        <p>13 · 06 · 2026</p>
      </header>

      <section ref={heroRef} className="hero" id="home">
        <motion.div className="hero-photo" style={{ scale: heroImageScale, y: heroImageY }}>
          <img src="/memories/2026.png" alt="Sachini and Lahiru together in 2026" />
        </motion.div>
        <div className="hero-shade" />
        <Starlight />
        <div className="hero-aurora hero-aurora-one" aria-hidden />
        <div className="hero-aurora hero-aurora-two" aria-hidden />
        <Petals />
        <motion.div className="hero-content" style={{ y: heroCopyY, opacity: heroOpacity }}>
          <motion.p
            className="hero-kicker"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.8 }}
          >
            Three years of choosing each other
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Still.<br /><em>Always.</em><br />You.
          </motion.h1>
          <motion.div
            className="hero-bottomline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.8 }}
          >
            <p>Sachini <Heart size={13} fill="currentColor" /> Lahiru</p>
            <button onClick={() => scrollToSection('story')}>Begin our story <ArrowDown size={15} /></button>
          </motion.div>
        </motion.div>
        <div className="hero-year-mark" aria-hidden><span>0</span><span>3</span></div>
        <div className="hero-seal" aria-hidden><Heart size={18} fill="currentColor" /><span>THREE YEARS<br />OF US</span></div>
        <div className="hero-side-note" aria-hidden>One thousand, ninety-six days of us</div>
      </section>

      <ScrollPoem />

      <section ref={revealRef} className="reveal-scene">
        <div className="reveal-sticky">
          <motion.div className="reveal-frame" style={{ scale: revealScale, borderRadius: revealRadius }}>
            <motion.img
              src="/memories/2023.png"
              alt="The first year of Sachini and Lahiru's story"
              style={{ scale: revealImageScale }}
            />
            <div className="reveal-shade" />
            <motion.div className="reveal-copy" style={{ opacity: revealTextOpacity, y: revealTextY }}>
              <p>When the lectures were over</p>
              <h2>we walked home<br /><em>and fell in love.</em></h2>
            </motion.div>
            <div className="reveal-caption"><span>Galle, 2023</span><span>One umbrella, one beginning</span></div>
          </motion.div>
        </div>
      </section>

      <section className="memories section-pad" id="memories">
        <div className="memories-intro">
          <div>
            <p className="kicker light"><span /> The years that made us</p>
            <h2>Four chapters.<br /><em>One us.</em></h2>
          </div>
          <p>Not just anniversaries. A collection of little moments, brave beginnings, familiar smiles, and all the ways we grew closer.</p>
        </div>
        <div className="memory-stack">
          {memories.map((memory, index) => <MemoryCard key={memory.year} memory={memory} index={index} />)}
        </div>
      </section>

      <section className="counter-section section-pad">
        <div className="counter-heading">
          <p className="kicker"><span /> Every second, still you</p>
          <h2>Time looks good<br />on <em>us.</em></h2>
        </div>
        <div className="counter-card">
          <LoveCounter />
          <p>and a lifetime still to come</p>
        </div>
      </section>

      <LoveMarquee />

      <ParallaxGallery onOpenPhoto={setActivePhoto} />

      <section className="promise section-pad">
        <div className="promise-rings" aria-hidden><i /><i /><i /></div>
        <Sparkles className="promise-sparkle" size={28} />
        <p className="promise-small">For every life after this one</p>
        <h2>I would still<br />find my way to <em>you.</em></h2>
        <div className="promise-orbit" aria-hidden>
          <span>your laugh</span><span>your kindness</span><span>your hand in mine</span><span>our home</span>
        </div>
      </section>

      <section ref={finalRef} className="finale" id="forever">
        <motion.img src="/memories/2026.png" alt="Sachini and Lahiru, together in 2026" style={{ scale: finalScale }} />
        <div className="finale-shade" />
        <Starlight />
        <Petals />
        <motion.div className="finale-content" style={{ y: finalCopyY }}>
          <p className="kicker light centered"><span /> June 13, 2026 <span /></p>
          <h2>Happy third<br /><em>anniversary.</em></h2>
          <p>To the love we found, the life we are building, and every beautiful ordinary day still ahead of us.</p>
          <button className="letter-button" onClick={() => setLetterOpen(true)}>
            Open my heart <Heart size={15} fill="currentColor" />
          </button>
        </motion.div>
      </section>

      <footer>
        <p>Sachini <Heart size={12} fill="currentColor" /> Lahiru</p>
        <span>Made with all my love · 2026</span>
        <button onClick={() => scrollToSection('home')} aria-label="Back to top"><ArrowUp size={16} /> Back to our beginning</button>
      </footer>

      <AnimatePresence>{letterOpen && <LoveLetter onClose={() => setLetterOpen(false)} />}</AnimatePresence>
      <AnimatePresence>{activePhoto !== null && <PhotoLightbox index={activePhoto} onClose={() => setActivePhoto(null)} onChange={setActivePhoto} />}</AnimatePresence>
    </main>
  )
}
