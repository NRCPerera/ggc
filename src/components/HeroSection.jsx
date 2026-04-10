import { motion } from 'framer-motion';
import {
  HiArrowTrendingUp,
  HiBolt,
  HiCpuChip,
  HiGlobeAlt,
  HiSparkles,
} from 'react-icons/hi2';
import Button from './Button';
import Container from './Container';

const metrics = [
  { value: 'Sustainability', label: 'Growth systems shaped for the green economy' },
  { value: 'AI + Climate', label: 'Advisory at the edge of intelligent industry' },
  { value: 'Investor-Ready', label: 'Strategy informed by market opportunity and capital' },
];

const orbitIcons = [
  { icon: HiGlobeAlt, position: 'left-[6%] top-[18%]' },
  { icon: HiCpuChip, position: 'right-[10%] top-[16%]' },
  { icon: HiBolt, position: 'left-[12%] bottom-[20%]' },
  { icon: HiSparkles, position: 'right-[14%] bottom-[18%]' },
];

function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-hero pb-20 pt-16 sm:pb-24 lg:pb-28 lg:pt-20"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-12 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-forest/10 blur-3xl" />
        <div className="absolute bottom-10 left-0 h-80 w-80 rounded-full bg-green-200/40 blur-3xl" />
        {orbitIcons.map(({ icon: Icon, position }) => (
          <div
            key={position}
            className={`absolute ${position} hidden h-14 w-14 animate-drift items-center justify-center rounded-2xl border border-white/50 bg-white/70 text-emerald shadow-soft backdrop-blur-xl md:flex`}
          >
            <Icon className="text-2xl" />
          </div>
        ))}
      </div>

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center rounded-full border border-emerald/20 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-emerald shadow-soft backdrop-blur-sm">
              Sustainability-led strategy and innovation advisory
            </span>
            <h1 className="mt-8 font-display text-5xl font-extrabold leading-tight tracking-tight text-forest sm:text-6xl lg:text-7xl">
              A Strategic Partner for <span className="text-gradient">Purposeful Growth</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate/80 sm:text-xl">
              Global Green Consultants LLC helps businesses grow through sustainability,
              clean technology, AI, green economy strategy, and climate innovation.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="#contact">Book Consultation</Button>
              <Button href="#services" variant="secondary">
                Explore Services
              </Button>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {metrics.map((item, index) => (
                <motion.div
                  key={item.value}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * 0.1, duration: 0.55 }}
                  className="glass-panel rounded-3xl p-5 shadow-soft"
                >
                  <p className="font-display text-lg font-extrabold text-forest">{item.value}</p>
                  <p className="mt-2 text-sm leading-6 text-slate/75">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut', delay: 0.1 }}
            className="relative"
          >
            <div className="glass-panel relative overflow-hidden rounded-[2rem] p-6 shadow-soft sm:p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-emerald/10" />
              <div className="relative">
                <div className="flex items-center justify-between rounded-3xl bg-forest px-5 py-4 text-white shadow-card">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/70">
                      Market intelligence
                    </p>
                    <p className="mt-1 font-display text-2xl font-extrabold">Green Growth Radar</p>
                  </div>
                  <HiArrowTrendingUp className="text-3xl text-green-200" />
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-emerald/10 bg-white p-5 shadow-card">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald">
                      Sector mapping
                    </p>
                    <p className="mt-3 text-sm leading-7 text-slate/75">
                      Pinpointing profitable themes across decarbonization, industrial AI, and
                      resilient infrastructure.
                    </p>
                  </div>
                  <div className="rounded-3xl border border-forest/10 bg-gradient-to-br from-forest to-slate p-5 text-white shadow-card">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-green-200">
                      Opportunity lens
                    </p>
                    <p className="mt-3 text-sm leading-7 text-white/80">
                      Linking research, capital, and innovation to build durable market advantage.
                    </p>
                  </div>
                </div>

                <div className="mt-6 rounded-[1.75rem] bg-gradient-to-r from-emerald/10 via-white to-forest/10 p-6">
                  <div className="grid gap-4 sm:grid-cols-3">
                    {['Climate resilience', 'AgriTech', 'Clean technology'].map((tag) => (
                      <div
                        key={tag}
                        className="rounded-2xl border border-white/70 bg-white/80 px-4 py-4 text-center text-sm font-semibold text-forest shadow-sm"
                      >
                        {tag}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
