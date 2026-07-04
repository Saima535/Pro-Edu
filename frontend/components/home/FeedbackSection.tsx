import Image from "next/image";

import { testimonials } from "./data";

export function FeedbackSection() {
  return (
    <section className="pt-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          Some Students Feedback
        </h2>
        <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
          Here is what students say after learning with our guided programs and supportive teaching
          approach.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-[0_16px_45px_rgba(15,23,42,0.05)]"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-5xl leading-none text-slate-200">&quot;</span>
              <div className="text-sm font-semibold tracking-[0.35em] text-amber-400">*****</div>
            </div>
            <p className="mt-5 text-sm leading-8 text-slate-600">{item.quote}</p>
            <div className="mt-6 flex items-center gap-4">
              <div className="relative h-12 w-12 overflow-hidden rounded-full">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div>
                <div className="font-bold text-slate-950">{item.name}</div>
                <div className="text-sm text-slate-500">{item.role}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
