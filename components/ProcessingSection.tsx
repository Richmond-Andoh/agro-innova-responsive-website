import Reveal from './Reveal'

const steps = [
  {
    number: '01',
    title: 'Farmer coordination',
    text: 'Production support and harvest planning across our farmer network.',
  },
  {
    number: '02',
    title: 'Hygienic processing',
    text: 'Internal processing and packaging to serve commercial and household customers.',
  },
  {
    number: '03',
    title: 'Market distribution',
    text: 'Supply to grocery retailers, restaurants, butcheries, schools and local cold stores.',
  },
]

export default function ProcessingSection() {
  return (
    <section className="section">
      <div className="container-site grid grid-cols-2 items-center gap-[58px] to900:gap-[35px] to680:grid-cols-1 to680:gap-[35px]">
        <div>
          <Reveal>
            <div className="mb-[13px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid">
              Poultry processing
            </div>
            <h2 className="max-w-[700px] text-[clamp(30px,4vw,46px)] text-forest">
              From the farm to the customer—with care at every step.
            </h2>
            <p className="max-w-[680px] text-[15px] text-muted">
              Agro Innova coordinates the collection of mature broilers, processing, packaging and
              distribution of freshly processed Ghanaian chicken to a growing customer base.
            </p>
          </Reveal>

          <div className="mt-[27px] grid gap-[18px]">
            {steps.map((step, index) => (
              <Reveal
                key={step.number}
                delay={200 + index * 90}
                className="process-step flex gap-[15px]"
              >
                <span className="grid h-[38px] flex-[0_0_38px] place-items-center rounded-full bg-[#edf3e8] font-extrabold text-forest">
                  {step.number}
                </span>
                <div>
                  <h3 className="mb-[5px] text-[16px] text-forest">{step.title}</h3>
                  <p className="mb-0 text-[13px] text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal
          as="img"
          delay={120}
          className="motion-image premium-image h-[470px] w-full rounded-card object-cover to680:h-[330px]"
          src="/poultry-processing.jpg"
          alt="Fresh poultry product prepared for food distribution"
        />
      </div>
    </section>
  )
}
