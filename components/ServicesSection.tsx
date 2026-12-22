import Reveal from './Reveal'

const services = [
  {
    icon: '🌱',
    title: 'Input financing',
    text: 'Farmers access essential inputs—including chicks, feed, medication, seeds and fertiliser—and repay through agreed harvested produce arrangements.',
  },
  {
    icon: '🐓',
    title: 'Poultry production',
    text: 'We support broiler and layer farmers with production inputs, practical guidance, monitoring and routes to market.',
  },
  {
    icon: '🥚',
    title: 'Egg aggregation',
    text: 'We work with layer farmers to organise the supply and marketing of table eggs for commercial customers.',
  },
  {
    icon: '🌽',
    title: 'Grain production',
    text: 'We support maize and soybean farmers, particularly in northern Ghana, with inputs and structured produce offtake.',
  },
  {
    icon: '🏭',
    title: 'Processing and value addition',
    text: 'We process and package harvested broilers under hygienic conditions for retailers, food-service businesses and households.',
  },
  {
    icon: '🚚',
    title: 'Aggregation and logistics',
    text: 'We coordinate farm collection, grain storage and distribution to connect production communities with organised markets.',
  },
]

export default function ServicesSection() {
  return (
    <section id="business" className="section svc-section bg-cream">
      <div className="container-site">
        <Reveal>
          <div className="mb-[13px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid">
            What we do
          </div>
          <h2 className="max-w-[700px] text-[clamp(30px,4vw,46px)] text-forest">
            Connecting every stage of agricultural production.
          </h2>
          <p className="max-w-[680px] text-[15px] text-muted">
            Our model brings together the services farmers need to produce confidently and the
            supply-chain capabilities buyers need to source reliably.
          </p>
        </Reveal>

        <div className="mt-[38px] grid grid-cols-3 gap-[18px] to900:grid-cols-2 to680:grid-cols-1">
          {services.map((service, index) => (
            <Reveal
              as="article"
              key={service.title}
              delay={index * 70}
              className="svc-card premium-card relative overflow-hidden rounded-[18px] border border-[#edf0e9] bg-white p-7"
            >
              <span className="svc-card-orbit" aria-hidden="true"></span>
              <span className="svc-pattern" aria-hidden="true" />
              <div className="svc-card-topline">
                <div className="svc-icon grid h-12 w-12 place-items-center rounded-[15px] bg-[#edf3e8] text-[23px] text-forest-mid">
                  {service.icon}
                </div>
                <span className="svc-card-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-[19px] text-forest">{service.title}</h3>
              <p className="mb-0 text-[13px] text-muted">{service.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
