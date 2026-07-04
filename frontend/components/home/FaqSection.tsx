import { faqs } from "./data";

export function FaqSection() {
  return (
    <section className="pt-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          Frequently Asked Questions
        </h2>
        <p className="mt-4 text-sm leading-7 text-slate-500 sm:text-base">
          It is a long established fact that a reader will be distracted by the readable content
          of a page when looking at its layout.
        </p>
      </div>

      <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-4">
        {faqs.map((question, index) => (
          <details
            key={`${question}-${index}`}
            className="group rounded-sm border border-slate-200 bg-white px-5 py-4 shadow-[0_8px_22px_rgba(15,23,42,0.04)]"
            open={index === 0}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-slate-800 marker:hidden">
              {question}
              <span className="text-slate-500 transition group-open:rotate-180">&#94;</span>
            </summary>
            <p className="max-w-2xl pt-4 text-sm leading-7 text-slate-500">
              There are many variations of passages of available, but the majority have suffered
              alteration in some form, by injected humour, or randomised words which do not look
              even slightly believable. If you are going to use a passage of Lorem Ipsum, you need
              to be sure there is not anything embarrassing hidden in the middle of text. All the
              generators on the.
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
