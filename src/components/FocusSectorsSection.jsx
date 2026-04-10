import { motion } from 'framer-motion';
import Container from './Container';
import SectionHeading from './SectionHeading';
import { focusSectors } from '../data/siteData';

function FocusSectorsSection() {
  return (
    <section id="sectors" className="section-shell bg-mist">
      <Container>
        <SectionHeading
          eyebrow="Focus Sectors"
          title="Focused on the sectors shaping the intelligent, sustainable economy."
          description="We work across high-conviction themes where climate priorities, innovation, and commercial growth intersect."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {focusSectors.map(({ title, description, icon: Icon }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.06, ease: 'easeOut' }}
              whileHover={{ y: -8 }}
              className="group rounded-[2rem] border border-white bg-white p-7 shadow-card transition duration-300 hover:border-emerald/20 hover:shadow-soft"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-forest to-emerald text-white shadow-card">
                <Icon className="text-2xl" />
              </div>
              <h3 className="mt-6 font-display text-2xl font-bold text-forest">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-slate/75">{description}</p>
              <div className="mt-6 h-1.5 w-16 rounded-full bg-gradient-to-r from-emerald to-green-300 transition-all duration-300 group-hover:w-24" />
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FocusSectorsSection;
