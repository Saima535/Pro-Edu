export function CtaSection() {
  return (
    <section
      id="deals"
      className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-sky-500 px-6 py-8 text-white shadow-[0_20px_50px_rgba(14,165,233,0.22)] md:flex-row md:items-center md:px-10"
    >
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight">Ready to join?</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-sky-50">
          Take the next step with a supportive learning experience built for real progress.
        </p>
      </div>
      <a
        id="register"
        href="#home"
        className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-sky-600 transition hover:bg-slate-100"
      >
        Register Now
      </a>
    </section>
  );
}
