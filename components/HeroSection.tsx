import CountUp from './CountUp'
import MotionItem from './MotionItem'

const heroStats = [
  { value: '25,000+', label: 'Farmers supported' },
  { value: '11', label: 'Regions of Ghana' },
  { value: '70+', label: 'Team members' },
]

export default function HeroSection() {
  return (
    <section
      id="home"
      className="hero-bg relative flex min-h-[650px] items-center overflow-hidden py-[94px] text-white to680:min-h-[620px] to680:py-[68px]"
    >
      <div className="container-site relative z-[1]">
        <div className="hero-copy max-w-[720px] pb-[115px] pt-[100px] to680:pb-[90px] to680:pt-[85px]">
          <MotionItem as="div" delay={0.05} className="eyebrow hero-eyebrow-line">
            Integrated agribusiness · Ghana
          </MotionItem>
          <h1 className="mb-6 text-[clamp(42px,6vw,72px)]">
            <MotionItem as="span" delay={0.16} className="block">
              Growing opportunity.
            </MotionItem>
            <MotionItem as="span" delay={0.29} className="block text-gold">
              Transforming agriculture.
            </MotionItem>
          </h1>
          <MotionItem
            as="p"
            delay={0.42}
            className="mb-8 max-w-[590px] text-[17px] text-[#e1eae3] to680:text-[15px]"
          >
            We connect agricultural financing, smallholder production, processing and structured
            markets through technology and practical partnerships—building stronger food systems for
            Ghana and West Africa.
          </MotionItem>
          <div className="flex flex-wrap gap-3">
            <MotionItem as="a" delay={0.55} className="btn btn-light" href="#business">
              Explore our work&nbsp; ↗
            </MotionItem>
            <MotionItem
              as="a"
              delay={0.66}
              className="btn border-[rgba(255,255,255,.55)] text-white"
              href="#contact"
            >
              Talk to our team
            </MotionItem>
          </div>
          <div className="hero-stats mt-[55px] flex flex-wrap gap-7 text-[12px] text-[#d4e1d7]">
            {heroStats.map((stat, index) => (
              <MotionItem
                as="div"
                key={stat.label}
                delay={0.78 + index * 0.1}
                className="hero-stat"
              >
                <strong className="block font-display text-[21px] font-black leading-[normal] text-white">
                  <CountUp value={stat.value} delay={800 + index * 100} />
                </strong>
                {stat.label}
              </MotionItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
