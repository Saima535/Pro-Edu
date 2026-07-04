import Image from "next/image";

import { students } from "./data";

export function StudentsSection() {
  return (
    <section id="success" className="pt-20">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          Meet Our Successful Students
        </h2>
        <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
          Our learners come from different paths, but they share one thing in common: meaningful
          growth through focused, practical education.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {students.map((student) => (
          <article
            key={student.name}
            className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_14px_40px_rgba(15,23,42,0.05)]"
          >
            <div className={`relative overflow-hidden bg-gradient-to-br ${student.tone}`}>
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={student.image}
                  alt={student.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-slate-950/10" />
            </div>
            <div className="space-y-2 p-5">
              <h3 className="text-lg font-bold text-slate-950">{student.name}</h3>
              <p className="text-sm leading-6 text-slate-500">{student.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
