export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#eaf7f9] to-white">
      <div className="section grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block mb-5 px-4 py-2 rounded-full bg-[#0f6c7b]/10 text-[#0f6c7b] font-bold">
            Korean Language Academy
          </span>

          <h2 className="text-5xl md:text-7xl font-black leading-tight">
            Learn <span className="text-[#0f6c7b]">Korean.</span>
            <br />
            Build Your <span className="text-[#0f6c7b]">Future.</span>
          </h2>

          <p className="mt-6 text-lg text-slate-600 max-w-xl">
            Join Karachi Korean Language Academy and start your journey towards
            Korean fluency, TOPIK success and global opportunities.
          </p>

          <div className="mt-8 flex gap-4">
            <a href="#courses" className="btn-primary">
              Explore Courses
            </a>
            <a href="#contact" className="btn-outline">
              Apply Now
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[36px] bg-white p-6 shadow-2xl border">
            <div className="h-[430px] rounded-[28px] bg-gradient-to-br from-[#0f6c7b] to-[#d4af37] flex items-center justify-center text-white text-center p-10">
              <div>
                <h3 className="text-4xl font-black">KK Academy</h3>
                <p className="mt-4 text-lg">
                  Korean Language Courses TOPIK 1 to TOPIK 6
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}