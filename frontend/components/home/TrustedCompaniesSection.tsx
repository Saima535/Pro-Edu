import { trustedCompanies } from "./data";

export function TrustedCompaniesSection() {
  return (
    <section className="pt-20">
      <div className="rounded-[2rem] border border-slate-100 bg-white px-6 py-10 text-center shadow-[0_12px_36px_rgba(15,23,42,0.04)] sm:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          Trusted by over 800+ companies
        </h2>
        <div className="mt-10 grid grid-cols-2 items-center justify-items-center gap-8 text-lg font-extrabold text-slate-700 sm:grid-cols-3 lg:grid-cols-6">
          {trustedCompanies.map((company) => (
            <div key={company.name} className={company.className}>
              {company.name === "FedEx" ? (
                <>
                  Fed<span className="text-[#f97316]">Ex</span>
                </>
              ) : (
                company.name
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
