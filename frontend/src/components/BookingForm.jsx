import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    preferredClass: "Strength Training",
    preferredTime: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    try {
      const res = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Submission failed");
      setStatus("success");
      setForm({ name: "", phone: "", preferredClass: "Strength Training", preferredTime: "", message: "" });
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <section id="book" className="bg-charcoal text-chalk px-6 md:px-16 py-20 md:py-28">
      <p className="text-rust font-body font-semibold tracking-[0.3em] text-xs uppercase mb-4">
        Book Now
      </p>
      <h2 className="font-display text-3xl md:text-5xl uppercase mb-12">
        Claim Your Free Trial Class
      </h2>

      <div className="max-w-xl bg-chalk text-charcoal p-8 md:p-10 relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-rust" />

        {status === "success" ? (
          <div className="py-8 text-center">
            <h3 className="font-display text-2xl uppercase mb-3">You're In.</h3>
            <p className="text-steel font-body mb-6">
              We've received your request and will contact you within a few hours to confirm your slot.
            </p>
            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noreferrer"
              className="text-rust font-body font-semibold underline"
            >
              Or message us directly on WhatsApp →
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-xs font-body font-semibold uppercase tracking-wide mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full border border-steel/40 px-4 py-3 font-body focus:outline-none focus:border-rust"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label className="block text-xs font-body font-semibold uppercase tracking-wide mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                className="w-full border border-steel/40 px-4 py-3 font-body focus:outline-none focus:border-rust"
                placeholder="03XX-XXXXXXX"
              />
            </div>

            <div>
              <label className="block text-xs font-body font-semibold uppercase tracking-wide mb-1">
                Preferred Class
              </label>
              <select
                name="preferredClass"
                value={form.preferredClass}
                onChange={handleChange}
                className="w-full border border-steel/40 px-4 py-3 font-body focus:outline-none focus:border-rust bg-white"
              >
                <option>Strength Training</option>
                <option>Conditioning</option>
                <option>Personal Training</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-body font-semibold uppercase tracking-wide mb-1">
                Preferred Time
              </label>
              <input
                type="text"
                name="preferredTime"
                required
                value={form.preferredTime}
                onChange={handleChange}
                className="w-full border border-steel/40 px-4 py-3 font-body focus:outline-none focus:border-rust"
                placeholder="e.g. Weekday mornings"
              />
            </div>

            <div>
              <label className="block text-xs font-body font-semibold uppercase tracking-wide mb-1">
                Message (optional)
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                className="w-full border border-steel/40 px-4 py-3 font-body focus:outline-none focus:border-rust"
                placeholder="Any goals or injuries we should know about?"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="bg-rust hover:bg-rust-dark transition-colors text-chalk font-body font-semibold px-8 py-4 uppercase tracking-wide text-sm disabled:opacity-60"
            >
              {status === "submitting" ? "Submitting..." : "Book Free Trial Class"}
            </button>

            {status === "error" && (
              <p className="text-rust text-sm font-body">
                Something went wrong. Please try again or message us on WhatsApp.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
