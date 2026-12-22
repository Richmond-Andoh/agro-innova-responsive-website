import Reveal from './Reveal'

const partners = [
  'GIZ',
  'MEST Africa',
  'Kosmos Innovation Center',
  'Mastercard Foundation',
  'USAID',
  'CrossBoundary',
  'AV Ventures',
  'ComCashew',
  'FNB',
  'GNAPF',
  'Melcom Ghana',
  'Jobberman',
]

export default function PartnersSection() {
  return (
    <section className="section partners-section bg-cream">
      <div className="container-site">
        <Reveal className="partners-heading">
          <div>
            <div className="mb-[13px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid">
              Working together
            </div>
            <h2 className="mb-0 max-w-[650px] text-[clamp(30px,4vw,46px)] text-forest">
              Partnerships that move agriculture forward.
            </h2>
          </div>
          <p className="mb-1 max-w-[430px] text-[15px] text-muted">
            We value collaboration across the agricultural, financial, development and innovation
            ecosystems.
          </p>
        </Reveal>

        <div className="partners-grid" role="list" aria-label="Agro Innova partners">
          {partners.map((partner, index) => (
            <Reveal
              key={partner}
              delay={index * 55}
              className="partner-card"
              role="listitem"
            >
              <span className="partner-wordmark">{partner}</span>
              <span className="partner-accent" aria-hidden="true"></span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
