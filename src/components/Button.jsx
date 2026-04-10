function Button({ href, children, variant = 'primary' }) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold transition duration-300 focus:outline-none focus:ring-2 focus:ring-emerald/40 focus:ring-offset-2';

  const variants = {
    primary:
      'bg-forest text-white shadow-card hover:-translate-y-0.5 hover:bg-emerald hover:shadow-glow',
    secondary:
      'border border-forest/15 bg-white/80 text-forest shadow-soft hover:-translate-y-0.5 hover:border-emerald/40 hover:text-emerald',
  };

  return (
    <a href={href} className={`${baseClasses} ${variants[variant]}`}>
      {children}
    </a>
  );
}

export default Button;
