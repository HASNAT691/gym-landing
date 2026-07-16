import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function OwnerDashboard({ isOpen, onClose }) {
  const [bookings, setBookings] = useState([]);
  const [dbMode, setDbMode] = useState("memory");
  const [loading, setLoading] = useState(false);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/bookings`);
      const data = await res.json();
      setBookings(data.bookings || []);
      setDbMode(data.dbMode || "memory");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function exportCSV() {
    if (bookings.length === 0) return;
    const headers = ["Name", "Phone", "Class", "Preferred Time", "Message", "Submitted"];
    const rows = bookings.map((b) => [
      b.name,
      b.phone,
      b.preferredClass,
      b.preferredTime,
      b.message || "",
      new Date(b.createdAt).toLocaleString(),
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const link = document.createElement("a");
    link.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
    link.download = `gym_leads_${Date.now()}.csv`;
    link.click();
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-chalk text-charcoal w-full max-w-3xl max-h-[85vh] overflow-y-auto p-6 md:p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-steel hover:text-rust font-body text-2xl leading-none"
        >
          ×
        </button>

        <p className="text-rust font-body font-semibold tracking-[0.3em] text-xs uppercase mb-2">
          Owner View
        </p>
        <h2 className="font-display text-2xl md:text-3xl uppercase mb-1">Leads Dashboard</h2>
        <p className="text-steel text-sm font-body mb-6">
          Every booking submitted on the site lands here instantly —{" "}
          <span className={dbMode === "mongodb" ? "text-rust font-semibold" : "text-steel"}>
            {dbMode === "mongodb" ? "connected to live database" : "demo mode, resets on restart"}
          </span>
        </p>

        <div className="flex gap-3 mb-6">
          <button
            onClick={refresh}
            disabled={loading}
            className="border border-steel/40 px-4 py-2 text-xs font-body font-semibold uppercase tracking-wide hover:border-rust"
          >
            {loading ? "Loading..." : "Refresh"}
          </button>
          <button
            onClick={exportCSV}
            disabled={bookings.length === 0}
            className="bg-rust text-chalk px-4 py-2 text-xs font-body font-semibold uppercase tracking-wide disabled:opacity-40"
          >
            Export CSV
          </button>
        </div>

        {bookings.length === 0 ? (
          <p className="text-steel text-sm font-body py-8 text-center">
            No leads yet — click Refresh, or submit the booking form to test it live.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-body">
              <thead>
                <tr className="border-b border-steel/30 text-left text-xs uppercase tracking-wide text-steel">
                  <th className="py-2 pr-4">Name</th>
                  <th className="py-2 pr-4">Phone</th>
                  <th className="py-2 pr-4">Class</th>
                  <th className="py-2 pr-4">Time</th>
                  <th className="py-2">Submitted</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b._id} className="border-b border-steel/10">
                    <td className="py-2 pr-4 font-semibold">{b.name}</td>
                    <td className="py-2 pr-4">{b.phone}</td>
                    <td className="py-2 pr-4">{b.preferredClass}</td>
                    <td className="py-2 pr-4">{b.preferredTime}</td>
                    <td className="py-2 text-steel">{new Date(b.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
