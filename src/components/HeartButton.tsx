interface HeartButtonProps {
  label?: string
  onClick?: () => void
}

export default function HeartButton({ label = 'Send My Love', onClick }: HeartButtonProps) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'linear-gradient(123deg, #3D0030 7%, #C2185B 37%, #9C27B0 72%, #E65100 100%)',
        boxShadow:
          '0px 4px 4px rgba(194, 24, 91, 0.25), 4px 4px 12px #9C27B0 inset',
        outline: '2px solid rgba(249, 168, 201, 0.6)',
        outlineOffset: '-3px',
        borderRadius: '9999px',
        border: 'none',
        cursor: 'pointer',
        color: '#ffffff',
        fontFamily: 'Kanit, sans-serif',
        fontWeight: 500,
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
      }}
      className="px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform hover:scale-105 active:scale-95"
    >
      {label}
    </button>
  )
}
