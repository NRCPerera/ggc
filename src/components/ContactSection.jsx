import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiEnvelope, HiMapPin, HiPhone } from 'react-icons/hi2';
import Container from './Container';
import SectionHeading from './SectionHeading';

function ContactSection() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const values = Object.fromEntries(formData.entries());

    const subject = encodeURIComponent(
      `Consultation Request - ${values.company || values.name || 'Global Green Inquiry'}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${values.name || ''}`,
        `Email: ${values.email || ''}`,
        `Company: ${values.company || ''}`,
        `Area of Interest: ${values.interest || ''}`,
        '',
        'Message:',
        values.message || '',
      ].join('\n'),
    );

    window.location.href = `mailto:info@globalgreenconsultants.com?subject=${subject}&body=${body}`;
    setStatus('Your message draft is ready in your email client.');
    event.currentTarget.reset();
  };

  return (
    <section id="contact" className="section-shell bg-mist">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Start the conversation about your next sustainable growth opportunity."
              description="Tell us what you are building, evaluating, or funding. We will follow up to explore how Global Green Consultants LLC can support your goals."
            />

            <div className="mt-10 grid gap-4">
              {[
                { icon: HiMapPin, title: 'Office', value: 'South Pasadena, California' },
                { icon: HiEnvelope, title: 'Email', value: 'info@globalgreenconsultants.com' },
                { icon: HiPhone, title: 'Phone', value: '+1 (626) 555-0148' },
              ].map(({ icon: Icon, title, value }) => (
                <div
                  key={title}
                  className="flex items-start gap-4 rounded-[1.5rem] border border-white bg-white/80 p-5 shadow-sm"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald/10 text-emerald">
                    <Icon className="text-xl" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate/50">
                      {title}
                    </p>
                    <p className="mt-2 text-base font-medium text-forest">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="rounded-[2rem] border border-white bg-white p-8 shadow-soft sm:p-10"
            onSubmit={handleSubmit}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-forest">Name</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  required
                  className="w-full rounded-2xl border border-forest/10 bg-mist px-4 py-3.5 text-sm text-slate outline-none transition focus:border-emerald/40 focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-forest">Email</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  required
                  className="w-full rounded-2xl border border-forest/10 bg-mist px-4 py-3.5 text-sm text-slate outline-none transition focus:border-emerald/40 focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-forest">Company</span>
                <input
                  type="text"
                  name="company"
                  placeholder="Company name"
                  className="w-full rounded-2xl border border-forest/10 bg-mist px-4 py-3.5 text-sm text-slate outline-none transition focus:border-emerald/40 focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-forest">
                  Area of Interest
                </span>
                <input
                  type="text"
                  name="interest"
                  placeholder="Advisory, research, investment, partnerships"
                  className="w-full rounded-2xl border border-forest/10 bg-mist px-4 py-3.5 text-sm text-slate outline-none transition focus:border-emerald/40 focus:bg-white"
                />
              </label>
            </div>

            <label className="mt-5 block">
              <span className="mb-2 block text-sm font-semibold text-forest">Message</span>
              <textarea
                name="message"
                rows="6"
                placeholder="Share a brief overview of your goals or project."
                required
                className="w-full rounded-2xl border border-forest/10 bg-mist px-4 py-3.5 text-sm text-slate outline-none transition focus:border-emerald/40 focus:bg-white"
              />
            </label>

            {status ? <p className="mt-4 text-sm font-medium text-emerald">{status}</p> : null}

            <button
              type="submit"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:bg-emerald hover:shadow-glow"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}

export default ContactSection;
