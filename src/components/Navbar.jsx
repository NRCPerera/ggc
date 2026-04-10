import { useState } from 'react';
import { HiBars3BottomRight, HiXMark } from 'react-icons/hi2';
import { motion } from 'framer-motion';
import Container from './Container';
import { navLinks } from '../data/siteData';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-forest/5 bg-white/80 backdrop-blur-xl">
      <Container className="flex items-center justify-between py-4">
        <a href="#top" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-forest via-emerald to-green-400 text-sm font-bold text-white shadow-glow">
            GG
          </div>
          <div>
            <p className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-forest">
              Global Green
            </p>
            <p className="text-xs font-medium text-slate/70">Consultants LLC</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate/75 transition hover:text-emerald"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald"
          >
            Book Consultation
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/10 text-forest lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {isOpen ? <HiXMark className="text-2xl" /> : <HiBars3BottomRight className="text-2xl" />}
        </button>
      </Container>

      {isOpen ? (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-forest/5 bg-white lg:hidden"
        >
          <Container className="flex flex-col gap-4 py-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate/80 transition hover:text-emerald"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="inline-flex w-fit rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white"
              onClick={() => setIsOpen(false)}
            >
              Book Consultation
            </a>
          </Container>
        </motion.div>
      ) : null}
    </header>
  );
}

export default Navbar;
