export type Course = {
  title: string;
  description: string;
  meta: string;
  accent: string;
  image: string;
};

export type Student = {
  name: string;
  role: string;
  tone: string;
  image: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  image: string;
};

export type HeroImage = {
  src: string;
  alt: string;
};

export const courses: Course[] = [
  {
    title: "Fundamental of UI/UX Design",
    description:
      "Learn the design process from wireframes to polished interfaces with practical, portfolio-ready lessons.",
    meta: "22 classes",
    accent: "from-slate-900 via-indigo-900 to-blue-500",
    image: "/images/ui-ux.jpg",
  },
  {
    title: "Javascript Basic to Advanced",
    description:
      "Build a strong coding foundation with hands-on exercises, modern syntax, and real project patterns.",
    meta: "18 classes",
    accent: "from-cyan-500 via-sky-600 to-blue-900",
    image: "/images/javascript.jpg",
  },
  {
    title: "Fullstack Web Development",
    description:
      "Go from frontend layouts to backend logic and deployment with an end-to-end learning path.",
    meta: "30 classes",
    accent: "from-violet-900 via-fuchsia-700 to-pink-500",
    image: "/images/full-stack.jpg",
  },
  {
    title: "Digital Marketing",
    description:
      "Master branding, ad strategy, content planning, and social growth through guided campaigns.",
    meta: "20 classes",
    accent: "from-zinc-900 via-zinc-700 to-orange-500",
    image: "/images/digitalmarketing.jpg",
  },
  {
    title: "Photography Basic Rules",
    description:
      "Understand composition, lighting, and editing techniques that improve every photo you take.",
    meta: "14 classes",
    accent: "from-stone-900 via-neutral-700 to-amber-500",
    image: "/images/photography.jpg",
  },
  {
    title: "Motion Graphics",
    description:
      "Create attention-grabbing animations for social, branding, and storytelling with simple workflows.",
    meta: "16 classes",
    accent: "from-emerald-900 via-teal-700 to-cyan-500",
    image: "/images/motiongraphic.jpg",
  },
];

export const students: Student[] = [
  {
    name: "Awlad Hossain",
    role: "UIUX Designer",
    tone: "from-sky-100 to-slate-200",
    image: "/images/p1.jpg",
  },
  {
    name: "Jannatul Islam",
    role: "Motion Design",
    tone: "from-rose-100 to-orange-100",
    image: "/images/p2.jpg",
  },
  {
    name: "Imran Hossain",
    role: "Graphic Designer",
    tone: "from-amber-100 to-stone-200",
    image: "/images/p3.jpg",
  },
  {
    name: "Nishi Akter",
    role: "Web Developer",
    tone: "from-orange-100 to-rose-200",
    image: "/images/p4.jpg",
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "The course structure felt clear from day one. I could finally connect design theory with real project work.",
    name: "Awlad Hossain",
    role: "UIUX Designer",
    image: "/images/avatar-1.svg",
  },
  {
    quote:
      "What helped most was how practical everything felt. I learned skills that I could use immediately in freelance work.",
    name: "Shanta Akter",
    role: "Digital Marketer",
    image: "/images/avatar-2.svg",
  },
];

export const heroImages: HeroImage[] = [
  {
    src: "/images/hero1.jpg",
    alt: "Students collaborating during a digital learning session",
  },
  {
    src: "/images/hero2.jpg",
    alt: "Learner using a laptop for online education",
  },
  {
    src: "/images/hero3.jpg",
    alt: "Modern classroom-style online learning setup",
  },
];

export const faqs = [
  "What other services are you compatible with?",
  "I have a technical i need resolved, who do i email?",
  "What other services are you compatible with?",
  "What other services are you compatible with?",
];

export const trustedCompanies = [
  { name: "coursera", className: "text-[2rem] tracking-tight text-[#1145a5]" },
  { name: "Udemy", className: "text-[1.85rem] tracking-tight text-[#d9463b]" },
  { name: "FedEx", className: "text-[1.85rem] tracking-tight text-[#4f46e5]" },
  { name: "EDUCATION", className: "text-[1.65rem] font-semibold tracking-[0.18em] text-[#2563eb]" },
  { name: "ELECOM", className: "text-[1.65rem] tracking-tight text-[#1d4ed8]" },
  { name: "indeed", className: "text-[1.95rem] tracking-tight text-[#2563eb]" },
];

export const socialLinks = ["f", "t", "in", "t"];
