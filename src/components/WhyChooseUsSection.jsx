import { motion } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi2';
import Container from './Container';
import SectionHeading from './SectionHeading';
import { trustPoints } from '../data/siteData';

function WhyChooseUsSection() {
  return (
    <section id="why-us" className="section-shell bg-gradient-to-br from-forest to-slate">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="A trusted partner for leaders navigating sustainability-led transformation."
            description="We combine premium strategic thinking with practical sector understanding, helping clients move with clarity in complex and fast-evolving markets."
            theme="dark"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            {trustPoints.map((point, index) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="rounded-[1.75rem] border border-white/10 bg-white/10 p-6 shadow-soft backdrop-blur-md"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-green-200">
                    <HiCheckCircle className="text-2xl" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{point}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">
                      Strategic insight grounded in credibility, disciplined research, and
                      ecosystem awareness.
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default WhyChooseUsSection;
