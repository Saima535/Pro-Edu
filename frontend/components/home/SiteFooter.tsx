import { socialLinks } from "./data";

export function SiteFooter() {
  return (
    <footer className="mt-16 rounded-t-[2rem] bg-[#161616] px-6 py-14 text-center text-slate-300 sm:px-8">
      <div className="mx-auto max-w-xl">
        <div className="text-4xl font-extrabold text-white">Pro Edu</div>
        <p className="mt-5 text-sm leading-7 text-slate-400">
          Office 41, Zawaya Buildin, Ghala Muscat,
          <br />
          Sultanate of Oman
        </p>
        <div className="mt-4 flex items-center justify-center gap-3 text-xs text-slate-400">
          <a href="#home" className="transition hover:text-white">
            Privacy Policy
          </a>
          <span>|</span>
          <a href="#home" className="transition hover:text-white">
            Terms of use
          </a>
        </div>
        <div className="mt-6 flex items-center justify-center gap-3">
          {socialLinks.map((icon, index) => (
            <a
              key={`${icon}-${index}`}
              href="#home"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2a2a2a] text-xs font-bold text-white transition hover:bg-sky-500"
            >
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
