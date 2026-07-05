export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-[1180px] mx-auto px-5 py-10 flex flex-col md:flex-row justify-between gap-5">
        <div>
          <h3 className="text-xl font-black">Karachi Korean Language Academy</h3>
          <p className="text-white/60 mt-2">
            Learn Korean. Build Your Future.
          </p>
        </div>

        <div className="text-white/60">
          <p>Phone: 03101022338</p>
          <p>Karachi | Narowal</p>
        </div>
      </div>
    </footer>
  );
}