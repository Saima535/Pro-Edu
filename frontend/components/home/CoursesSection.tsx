import Image from "next/image";

import { courses } from "./data";

export function CoursesSection() {
  return (
    <section id="courses" className="pt-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          Discover Our Popular Courses
        </h2>
        <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
          Explore the programs learners love most, built to balance strong fundamentals with
          practical, career-ready outcomes.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {courses.map((course) => (
          <article
            key={course.title}
            className="group overflow-hidden border border-slate-200 bg-white shadow-[0_16px_45px_rgba(15,23,42,0.05)] transition hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(14,165,233,0.18)]"
          >
            <div className="relative h-56 overflow-hidden bg-slate-100 sm:h-72">
              <Image
                src={course.image}
                alt={course.title}
                fill
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${course.accent} opacity-10`} />
            </div>
            <div className="flex flex-col justify-between gap-5 p-6 sm:p-7">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-sky-700">
                    {course.meta}
                  </span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-slate-950">
                  {course.title}
                </h3>
                <p className="text-sm leading-7 text-slate-600">{course.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#register"
                  className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
                >
                  Read More
                </a>
                <span className="text-sm font-medium text-slate-500">Start learning today</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href="#register"
          className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
        >
          See More Courses
        </a>
      </div>
    </section>
  );
}
