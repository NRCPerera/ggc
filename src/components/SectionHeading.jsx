import { motion } from 'framer-motion';

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

function SectionHeading({ eyebrow, title, description, align = 'left', theme = 'light' }) {
  const alignment = align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl';
  const isDark = theme === 'dark';

  return (
    <motion.div
      className={alignment}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={reveal}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {eyebrow ? (
        <span
          className={`mb-4 inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] ${
            isDark
              ? 'border border-white/15 bg-white/10 text-green-200'
              : 'border border-emerald/20 bg-emerald/10 text-emerald'
          }`}
        >
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
          isDark ? 'text-white' : 'text-forest'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-base leading-8 sm:text-lg ${isDark ? 'text-white/75' : 'text-slate/80'}`}>
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}

export default SectionHeading;
