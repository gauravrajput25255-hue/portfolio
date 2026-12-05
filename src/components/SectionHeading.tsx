import Reveal from './Reveal'

type Props = {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }: Props) {
  const centered = align === 'center'
  return (
    <Reveal className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <span className="eyebrow">{eyebrow}</span>
      <h2
        className={`heading-accent mt-5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl ${
          centered ? '[&::after]:mx-auto' : ''
        }`}
      >
        {title}
      </h2>
      {subtitle && <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{subtitle}</p>}
    </Reveal>
  )
}
