import Reveal from './Reveal'

const checklist = [
  'Farmer-centred financing',
  'Technical production support',
  'Processing and value addition',
  'Digital farm management',
]

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container-site grid grid-cols-2 items-center gap-[68px] to900:gap-[35px] to680:grid-cols-1 to680:gap-[35px]">
        <Reveal className="relative">
          <Reveal
            as="img"
            className="motion-image premium-image h-[470px] w-full rounded-card object-cover to680:h-[330px]"
            src="/hero-poultry.jpg"
            alt="Healthy poultry flock in a well-managed poultry house"
          />
          <div className="about-image-tag absolute bottom-[25px] right-[-18px] rounded-2xl bg-gold px-[23px] py-[19px] font-display font-extrabold text-forest shadow-soft to680:bottom-[12px] to680:right-[10px]">
            Established 2017
            <br />
            <small>Accra, Ghana</small>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="mb-[13px] text-[11px] font-extrabold uppercase tracking-[.15em] text-forest-mid">
            Who we are
          </div>
          <h2 className="max-w-[700px] text-[clamp(30px,4vw,46px)] text-forest">
            An integrated partner for the agricultural value chain.
          </h2>
          <p className="text-muted">
            Agro Innova Limited is a technology-enabled agribusiness company working to remove
            barriers that hold smallholder farmers back. We combine input financing, production
            support, aggregation, processing and market access to make agriculture more productive
            and commercially viable.
          </p>
          <p className="text-muted">
            Our work is rooted in poultry, with growing operations in maize and soybean production.
            We partner with farmers from the beginning of a production cycle through harvest and
            market delivery.
          </p>

          <div className="mb-[30px] mt-[25px] grid grid-cols-2 gap-3 to680:grid-cols-1">
            {checklist.map((item) => (
              <div key={item} className="flex items-start gap-[9px] text-[13px] font-bold">
                <b className="text-forest-mid">✓</b>
                {item}
              </div>
            ))}
          </div>

          <a className="btn btn-primary" href="#contact">
            Connect with Agro Innova ↗
          </a>
        </Reveal>
      </div>
    </section>
  )
}
