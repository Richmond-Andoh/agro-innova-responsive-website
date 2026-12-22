import CountUp from './CountUp'
import Reveal from './Reveal'

const points = [
  { value: '25,000+', label: 'Farmers supported' },
  { value: '2,000+', label: 'Young women reached through AkokoSika in Volta Region' },
  { value: '68%', label: 'Women and youth representation in farmer reach' },
  { value: '70+', label: 'Staff across the organisation' },
]

export default function ImpactSection() {
  return (
    <section id="impact" className="section">
      <div className="container-site grid grid-cols-[.8fr_1.2fr] items-center gap-[60px] to900:gap-[35px] to680:grid-cols-1 to680:gap-[35px]">
        <Reveal as="figure" className="impact-figure">
          <div
            className="impact-visual min-h-[450px] overflow-hidden rounded-card to680:min-h-[300px]"
            role="img"
            aria-label="Community members in Tabali, Northern Ghana, benefiting from agricultural support"
          ></div>
        </Reveal>

        <div>
          <Reveal delay={100}>
            <div className="mb-[13px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid">
              Our impact
            </div>
            <h2 className="max-w-[700px] text-[clamp(30px,4vw,46px)] text-forest">
              More opportunity for farmers, women and young people.
            </h2>
            <p className="max-w-[680px] text-[15px] text-muted">
              Our last-mile approach reaches rural communities, including areas where access to
              roads, inputs, finance and markets can be challenging. We support farmers to build
              viable enterprises and strengthen household livelihoods.
            </p>
          </Reveal>

          <div className="mt-[30px] grid grid-cols-2 gap-5">
            {points.map((point, index) => (
              <Reveal
                key={point.label}
                delay={250 + index * 80}
                className="impact-stat premium-impact-stat pt-[14px]"
              >
                <strong className="block font-display text-[25px] font-black leading-[normal] text-forest">
                  <CountUp
                    value={point.value}
                    delay={index * 80}
                    showProgress
                    progressPosition="top"
                  />
                </strong>
                <span className="text-[12px] text-muted">{point.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
