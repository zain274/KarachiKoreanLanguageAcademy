import { courses } from "@/data/landing";
import { BookOpen } from "lucide-react";

export default function Courses() {
  return (
    <section id="courses" className="section">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black">Our Korean Language Courses</h2>
        <p className="text-slate-500 mt-3">
          From Beginner to Advanced — TOPIK Level 1 to 6
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
        {courses.map((course) => (
          <div
            key={course.title}
            className="bg-white rounded-3xl p-6 border shadow-sm hover:shadow-xl transition"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#0f6c7b]/10 text-[#0f6c7b] flex items-center justify-center mb-5">
              <BookOpen />
            </div>
            <h3 className="text-xl font-black">{course.title}</h3>
            <p className="text-[#0f6c7b] font-bold mt-1">{course.level}</p>
            <p className="text-sm text-slate-500 mt-4">
              Duration: 3 Months
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}