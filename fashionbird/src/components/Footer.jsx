export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black text-white">
      <div className="container-page flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-extrabold">Fashionbird</p>
          <p className="text-[9px] text-white/35">Your store. Your style. With you.</p>
        </div>

        <nav className="flex gap-5 text-[9px] text-white/45">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Use</a>
          <a href="#" className="hover:text-white">Contact Us</a>
        </nav>
      </div>

      <div className="border-t border-white/5 py-4 text-center text-[8px] text-white/25">
        © 2026 Fashionbird. All rights reserved.
      </div>
    </footer>
  );
}