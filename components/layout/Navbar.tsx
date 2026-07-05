import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
      <div className="max-w-[1180px] mx-auto px-5 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/logo.jpg" alt="KK Academy" width={56} height={56} />
          <div>
            <h1 className="font-black text-lg leading-tight">KARACHI KOREAN</h1>
            <p className="text-sm font-semibold text-slate-500">
              LANGUAGE ACADEMY
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <a href="#">Home</a>
          <a href="#courses">Courses</a>
          <a href="#branches">Branches</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="btn-primary">
          Apply Now
        </a>
      </div>
    </header>
  );
}