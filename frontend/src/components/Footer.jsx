export default function Footer() {
  return (
    <footer className="bg-chalk text-steel px-6 md:px-16 py-10 border-t border-steel/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <p className="font-display uppercase text-charcoal text-lg">IRONCORE GYM</p>
      <div className="text-sm font-body">
        <p>Gulberg, Lahore · Open 6AM – 11PM</p>
        <a href="https://wa.me/923000000000" className="text-rust font-semibold">
          WhatsApp: 0300-0000000
        </a>
      </div>
    </footer>
  );
}
