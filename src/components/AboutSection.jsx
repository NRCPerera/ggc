import { motion } from 'framer-motion';
import { HiCheckBadge } from 'react-icons/hi2';
import Container from './Container';
import SectionHeading from './SectionHeading';

const highlights = [
  'California-based strategy and advisory perspective',
  'Built for startups, enterprises, and investor ecosystems',
  'Focused on future-facing sectors with real commercial momentum',
];

function AboutSection() {
  return (
    <section id="about" className="section-shell bg-white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SectionHeading
            eyebrow="Who We Are"
            title="Research-driven advisory for the next era of resilient business."
            description="Global Green Consultants LLC is a California-based consulting and investment advisory firm helping startups, enterprises, and investors identify profitable opportunities in sustainability, green technology, AI, robotics, climate resilience, and AgriTech."
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-[2rem] border border-forest/8 bg-mist p-8 shadow-soft sm:p-10"
          >
            <p className="text-lg leading-8 text-slate/80">
              We help clients evaluate where the green economy is heading, which innovation themes
              are investable, and how to align growth with climate-era market demand. Our approach
              blends structured research, commercial insight, and mission-aligned strategy.
            </p>

            <div className="mt-8 grid gap-4">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-4 rounded-2xl border border-white bg-white/80 p-4 shadow-sm"
                >
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald/10 text-emerald">
                    <HiCheckBadge className="text-xl" />
                  </div>
                  <p className="text-sm leading-7 text-slate/80">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default AboutSection;
