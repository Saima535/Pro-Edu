import Image from "next/image";

export function AboutSection() {
  return (
    <section
      id="about"
      className="mt-24 grid gap-10 overflow-hidden rounded-[2rem] bg-sky-50 px-6 py-8 sm:px-8 lg:grid-cols-[1.02fr_1fr] lg:px-10"
    >
      <div className="relative min-h-[360px] overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.08)]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(14,165,233,0.12),transparent_22%),linear-gradient(135deg,#ffffff,#e2e8f0)]" />
        <div className="absolute inset-0">
          <Image
            src="/images/images.jpg"
            alt="Learner sitting with laptop"
            fill
            className="object-contain object-bottom"
          />
        </div>
        <div className="absolute bottom-5 left-5 rounded-2xl border border-slate-200 bg-white/90 px-4 py-3 text-sm font-medium text-slate-600 shadow-lg">
          Replace with final about photo
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <span className="inline-flex w-fit rounded-full bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-sky-700 shadow-sm">
          About us
        </span>
        <h2 className="mt-5 max-w-md text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
          Explore The elearning Institute
        </h2>
        <p className="mt-5 text-sm leading-7 text-slate-600">
          We combine thoughtful curriculum design, supportive mentors, and accessible digital
          learning tools to help students build lasting confidence in their skills.
        </p>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          Whether you are beginning a new career path or strengthening your current one, our
          programs are designed to make progress feel clear and achievable.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div>
            <div className="text-3xl font-extrabold text-slate-950">3.2K+</div>
            <div className="mt-1 text-sm text-slate-500">Online Courses</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-950">600+</div>
            <div className="mt-1 text-sm text-slate-500">Expert Members</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-slate-950">1K+</div>
            <div className="mt-1 text-sm text-slate-500">Rating & Review</div>
          </div>
        </div>

        <div className="mt-8">
          <a
            href="#register"
            className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-400"
          >
            Read More
          </a>
        </div>
      </div>
    </section>
  );
}
