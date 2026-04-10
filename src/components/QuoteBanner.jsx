import { motion } from 'framer-motion';
import Container from './Container';

function QuoteBanner() {
  return (
    <section className="section-shell bg-white py-14 sm:py-16">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-r from-forest via-emerald to-green-500 px-8 py-12 text-white shadow-soft sm:px-12"
        >
          <div className="absolute -right-10 top-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-forest/20 blur-3xl" />
          <p className="relative mx-auto max-w-4xl text-center font-display text-2xl font-extrabold leading-relaxed sm:text-3xl lg:text-4xl">
            "The greatest investment opportunity of our lifetime is the transition to a clean,
            intelligent, and sustainable economy."
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

export default QuoteBanner;
