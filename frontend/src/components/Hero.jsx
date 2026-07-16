export default function Hero({ gymName = "IRONCORE GYM" }) {
  return (
    <section className="bg-charcoal text-chalk min-h-[90vh] flex flex-col justify-center px-6 md:px-16 relative overflow-hidden">
      <div className="absolute -right-20 -top-20 text-[220px] font-display text-white/5 select-none pointer-events-none leading-none">
        45
      </div>
      <p className="font-body text-rust tracking-[0.3em] text-sm md:text-base mb-4 uppercase">
        {gymName} · Lahore
      </p>
      <h1 className="font-display text-5xl md:text-8xl leading-[0.95] uppercase max-w-4xl">
        Train Like It's<br />Non-Negotiable.
      </h1>
      <p className="text-steel text-base md:text-lg mt-6 max-w-xl font-body">
        Strength, conditioning, and coaching built for people who actually show up.
        Your first class is free — no contracts, no pressure.
      </p>
      <a
        href="#book"
        className="mt-8 inline-block w-fit bg-rust hover:bg-rust-dark transition-colors text-chalk font-body font-semibold px-8 py-4 uppercase tracking-wide text-sm"
      >
        Book a Free Trial Class
      </a>
    </section>
  );
}
