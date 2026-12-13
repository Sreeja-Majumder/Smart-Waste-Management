export default function SectionHeader({ eyebrow, title, text, centered = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className="text-xs font-black uppercase tracking-[0.22em] text-lagoon">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-night md:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-7 text-ink/68">{text}</p>}
    </div>
  )
}
