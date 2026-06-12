export default function Footer() {
  return (
    <footer className="bg-black/30 py-10 border-t border-[#D4A843]/20">

      <div className="max-w-7xl mx-auto px-6 text-center">

        <p className="italic text-slate-400 mb-4">
          "Empowering businesses through relationships, technology, and strategic growth."
        </p>

        <p className="text-[#D4A843] font-semibold">
          — Subodh Singh Bhadauria
        </p>

        <p className="text-sm text-slate-500 mt-6">
          © {new Date().getFullYear()} All Rights Reserved
        </p>

      </div>

    </footer>
  );
}