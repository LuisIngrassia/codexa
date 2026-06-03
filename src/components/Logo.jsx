export default function Logo({ size = 36 }) {
  return (
    <div className="flex items-center" style={{ gap: size * 0.28 }}>
      <span
        className="font-display font-extrabold leading-none text-slate-900"
        style={{ fontSize: size * 0.75, letterSpacing: '-0.03em' }}
      >
        <span className="text-blue-600">K</span>
        <span>REARG</span>
      </span>
    </div>
  )
}
