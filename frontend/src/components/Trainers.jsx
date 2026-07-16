const trainers = [
  { initials: "AH", name: "Ahmed Hassan", role: "Head Strength Coach" },
  { initials: "SK", name: "Sara Khan", role: "Conditioning Coach" },
  { initials: "BM", name: "Bilal Malik", role: "Personal Trainer" },
];

export default function Trainers() {
  return (
    <section className="bg-chalk text-charcoal px-6 md:px-16 py-20 md:py-28">
      <p className="text-rust font-body font-semibold tracking-[0.3em] text-xs uppercase mb-4">
        Coaches
      </p>
      <h2 className="font-display text-3xl md:text-5xl uppercase mb-12">
        Trained By Professionals
      </h2>
      <div className="grid sm:grid-cols-3 gap-8">
        {trainers.map((t) => (
          <div key={t.name} className="flex flex-col items-start gap-3">
            <div className="w-20 h-20 bg-charcoal text-chalk flex items-center justify-center font-display text-lg">
              {t.initials}
            </div>
            <h3 className="font-body font-semibold">{t.name}</h3>
            <p className="text-steel text-sm font-body">{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
