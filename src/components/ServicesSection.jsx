import { motion } from 'framer-motion';
import Container from './Container';
import SectionHeading from './SectionHeading';
import { services } from '../data/siteData';

function ServicesSection() {
  return (
    <section id="services" className="section-shell bg-white">
      <Container>
        <SectionHeading
          eyebrow="Core Services"
          title="Enterprise-grade strategy and research services built for modern growth."
          description="Our service model is designed to help clients move from opportunity identification to actionable strategic execution."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {services.map(({ title, description, icon: Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.07, ease: 'easeOut' }}
              className="group rounded-[2rem] border border-forest/8 bg-mist p-7 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-card"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-emerald shadow-card transition duration-300 group-hover:bg-forest group-hover:text-white">
                  <Icon className="text-2xl" />
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate/55">
                  Advisory
                </span>
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-forest">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate/75">{description}</p>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ServicesSection;
