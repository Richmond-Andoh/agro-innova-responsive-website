import Reveal from './Reveal'

export default function CtaSection() {
  return (
    <section
      id="contact"
      className="premium-cta bg-[linear-gradient(110deg,#123b2b,#245c3e)] py-[70px] text-white"
    >
      <div className="container-site flex items-center justify-between gap-[30px] to680:flex-col to680:items-start">
        <Reveal>
          <div className="eyebrow">Let&apos;s grow together</div>
          <h2 className="max-w-[650px] text-[clamp(28px,4vw,42px)]">
            Partner with us to build stronger agricultural value chains.
          </h2>
          <p className="m-0 text-[#dce8df]">
            Connect with Agro Innova to explore farmer programmes, market partnerships and investment
            opportunities.
          </p>
        </Reveal>
        <Reveal
          as="a"
          delay={150}
          className="btn btn-light"
          href="https://www.agroinnovagh.com"
          target="_blank"
          rel="noopener"
        >
          Visit our website ↗
        </Reveal>
      </div>
    </section>
  )
}
