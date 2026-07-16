const classes = [
  { weight: "20KG", name: "Strength Training", desc: "Barbell fundamentals, progressive overload, real coaching." },
  { weight: "15KG", name: "Conditioning", desc: "High-intensity circuits built for endurance and fat loss." },
  { weight: "10KG", name: "Personal Training", desc: "One-on-one sessions built entirely around your goals." },
];

export default function Classes() {
  return (
    <section className="bg-charcoal text-chalk px-6 md:px-16 py-20 md:py-28">
      <p className="text-rust font-body font-semibold tracking-[0.3em] text-xs uppercase mb-4">
        Classes
      </p>
      <h2 className="font-display text-3xl md:text-5xl uppercase mb-12">
        Pick Your Weight
      </h2>
      <div className="grid md:grid-cols-3 gap-6">
        {classes.map((c) => (
          <div
            key={c.name}
            className="border border-steel/30 p-8 flex flex-col gap-4 hover:border-rust transition-colors"
          >
            <div className="w-16 h-16 rounded-full border-4 border-rust flex items-center justify-center font-display text-sm">
              {c.weight}
            </div>
            <h3 className="font-display text-xl uppercase">{c.name}</h3>
            <p className="text-steel text-sm font-body leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
