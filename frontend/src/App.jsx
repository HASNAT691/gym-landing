import { useState } from "react";
import Hero from "./components/Hero";
import About from "./components/About";
import Classes from "./components/Classes";
import Trainers from "./components/Trainers";
import BookingForm from "./components/BookingForm";
import Footer from "./components/Footer";
import OwnerDashboard from "./components/OwnerDashboard";

function App() {
  const [dashboardOpen, setDashboardOpen] = useState(false);

  return (
    <div>
      <Hero />
      <About />
      <Classes />
      <Trainers />
      <BookingForm />
      <Footer />

      {/* Demo-only: lets you show a gym owner what THEY would see.
          In a real client deliverable, this would be a password-protected
          route, not an open button on the public page. */}
      <button
        onClick={() => setDashboardOpen(true)}
        className="fixed bottom-4 right-4 bg-charcoal text-chalk text-xs font-body px-4 py-2 uppercase tracking-wide opacity-70 hover:opacity-100"
      >
        View Owner Dashboard (Demo)
      </button>

      <OwnerDashboard isOpen={dashboardOpen} onClose={() => setDashboardOpen(false)} />
    </div>
  );
}

export default App;
