import { stats } from "@/data/landing";

export default function Stats() {
  return (
    <section className="bg-white border-y">
      <div className="max-w-[1180px] mx-auto px-5 py-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div key={item.label} className="text-center">
            <h3 className="text-3xl font-black text-[#0f6c7b]">
              {item.value}
            </h3>
            <p className="text-slate-500 font-semibold">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}