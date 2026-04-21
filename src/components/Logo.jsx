export default function Logo({ size = 36 }) {
  return (
    <div className="flex items-center gap-3">
      <div
        style={{ width: size, height: size }}
        className="rounded-[9px] border border-orange-500 bg-[#1c1c1c] flex items-center justify-center flex-shrink-0"
      >
        <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 22 22" fill="none">
          <path d="M8 5 L3 11 L8 17" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 5 L19 11 L14 17" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="11" cy="11" r="2" fill="#f97316" />
        </svg>
      </div>
      <span style={{ fontFamily: 'var(--font-display)', fontSize: size * 0.5, fontWeight: 700, letterSpacing: '-0.3px', color: '#fff' }}>
        Codexa
      </span>
    </div>
  )
}
