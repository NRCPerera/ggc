import { FaInstagram, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import Container from './Container';
import { footerServices, quickLinks } from '../data/siteData';

const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: FaLinkedinIn },
  { label: 'X', href: 'https://x.com/', icon: FaXTwitter },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: FaInstagram },
];

function Footer() {
  return (
    <footer className="bg-slate py-16 text-white">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_0.7fr_0.8fr]">
          <div>
            <a href="#top" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald to-green-300 text-sm font-bold text-forest">
                GG
              </div>
              <div>
                <p className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-white">
                  Global Green
                </p>
                <p className="text-xs font-medium text-white/70">Consultants LLC</p>
              </div>
            </a>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/70">
              Premium consulting and investment advisory for organizations building within the
              clean, intelligent, and sustainable economy.
            </p>
            <p className="mt-6 text-sm font-semibold text-green-200">
              Sustainability statement: We champion strategies that create measurable commercial
              value while supporting a more resilient future.
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold">Quick Links</h3>
            <div className="mt-5 grid gap-3">
              {quickLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-sm text-white/70 transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold">Services</h3>
            <div className="mt-5 grid gap-3">
              {footerServices.map((service) => (
                <p key={service} className="text-sm text-white/70">
                  {service}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold">Connect</h3>
            <div className="mt-5 flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:-translate-y-1 hover:border-green-200/40 hover:text-green-200"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/50">
          Copyright © {new Date().getFullYear()} Global Green Consultants LLC. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
