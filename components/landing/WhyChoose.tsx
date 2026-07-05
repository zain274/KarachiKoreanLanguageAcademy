import { features } from "@/data/landing";

export default function WhyChoose() {
  return (
    <section className="section pt-0">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black">Why Choose KKLA?</h2>
        <p className="text-slate-500 mt-3">
          Best environment and professional Korean language training.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {features.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="bg-white border rounded-3xl p-6 text-center shadow-sm"
            >
              <Icon className="mx-auto text-[#0f6c7b]" size={34} />
              <h3 className="font-black mt-4">{item.title}</h3>
              <p className="text-sm text-slate-500 mt-3">
                Professional learning experience with modern academy support.
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}