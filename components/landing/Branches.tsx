import { branches } from "@/data/landing";
import { MapPin, Phone } from "lucide-react";

export default function Branches() {
  return (
    <section id="branches" className="bg-[#063b43] text-white">
      <div className="section">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black">Our Branches</h2>
          <p className="text-white/70 mt-3">
            Karachi and Narowal branches available.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {branches.map((branch) => (
            <div
              key={branch.name}
              className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur p-8"
            >
              <h3 className="text-2xl font-black">{branch.name}</h3>

              <p className="mt-5 flex gap-3 text-white/80">
                <MapPin className="shrink-0" />
                {branch.address}
              </p>

              <p className="mt-4 flex gap-3 text-white/80">
                <Phone className="shrink-0" />
                {branch.phone}
              </p>

              <button className="mt-6 btn-outline">View on Map</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}