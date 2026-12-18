/**
 * Central site configuration for SRPR Nursing College.
 * Replace `null` values with verified details as they are received from management.
 * Any `null` field renders gracefully as "To be announced" or "Pending verification".
 */
export const site = {
  name: "SRPR Nursing College",
  registeredName: null as string | null,
  shortName: "SRPR",
  place: "Surajpur, Chhattisgarh",
  establishedYear: null as string | null,
  trustName: null as string | null,
  affiliatedUniversity: null as string | null,
  associatedHospital: "SRPR Sadhuram Prahlad Rai Multispeciality Hospital",
  logo: null as { src: string; alt: string } | null,
  heroImage: {
    src: "/images/hero-campus.jpg",
    alt: "SRPR Nursing College campus building and lawns",
  },
  images: {
    nursingLab: {
      src: "/images/nursing-lab.jpg",
      alt: "Nursing Foundation and Anatomy skills laboratory",
    },
    paramedicalLab: {
      src: "/images/paramedical-lab.jpg",
      alt: "Paramedical and clinical pathology laboratory with microscopes",
    },
    campusLife: {
      src: "/images/campus-life.jpg",
      alt: "Nursing and paramedical students studying in the college library",
    },
  },
  hero: {
    eyebrow: "Nursing & Paramedical Education · Surajpur",
    title: "Learn to care, skilfully.",
    text: "Nursing and paramedical education in Surajpur, built around patients, clinical practice, and mentored hospital training.",
    cta: { label: "Explore programmes", href: "/programmes" },
    secondaryCta: { label: "Apply / Enquire", href: "/contact#enquiry" },
  },
  nav: ["about", "programmes", "admissions", "faculty", "campus", "contact"],
  footerLinks: [
    "about",
    "programmes",
    "admissions",
    "faculty",
    "campus",
    "student-life",
    "recognition",
    "contact",
  ],
  stats: [
    { label: "Annual intake", value: null as string | null },
    { label: "Teaching faculty", value: null as string | null },
    { label: "Clinical beds", value: null as string | null },
    { label: "Established", value: null as string | null },
  ],
  faqs: [
    {
      q: "Which nursing and paramedical programmes are offered?",
      a: "Proposed courses include B.Sc. Nursing, General Nursing and Midwifery (GNM), Auxiliary Nurse Midwife (ANM), and Paramedical programmes. Final intake and regulatory approvals are published as confirmed.",
    },
    {
      q: "Where do students complete their clinical and hospital training?",
      a: "Students receive structured practical and bedside training through our associated hospital partnership and community health postings in Surajpur.",
    },
    {
      q: "Are laboratories and library facilities available on campus?",
      a: "Yes—dedicated Nursing Foundation, Anatomy & Physiology, Community Health, Nutrition, and Computer laboratories alongside a reference library and smart classrooms are part of the campus plan.",
    },
    {
      q: "How can students and parents apply or enquire about fees?",
      a: "Use the Admission Enquiry form on the Contact page or visit the Admissions & Fees page for eligibility steps, fee heads, and scholarship details.",
    },
  ],
  updates: [
    {
      date: "Admissions",
      title: "Upcoming Academic Session — Eligibility & Document Checklist",
      href: "/admissions",
      featured: true,
    },
    {
      date: "Programmes",
      title: "B.Sc. Nursing, GNM, ANM & Paramedical Course Structure",
      href: "/programmes",
      featured: false,
    },
    {
      date: "Clinical",
      title: "Campus Laboratories & Associated Hospital Training Details",
      href: "/campus",
      featured: false,
    },
    {
      date: "Approvals",
      title: "University Affiliation & Regulatory Recognition Records",
      href: "/recognition",
      featured: false,
    },
  ],
  contact: {
    phone: null as string | null,
    admissionPhone: null as string | null,
    whatsapp: null as string | null,
    email: null as string | null,
    website: null as string | null,
    address: null as string | null,
    mapsUrl: null as string | null,
    admissionHours: null as string | null,
    visitingHours: null as string | null,
    socials: [
      { label: "Facebook", url: null as string | null },
      { label: "Instagram", url: null as string | null },
      { label: "YouTube", url: null as string | null },
      { label: "LinkedIn", url: null as string | null },
    ],
  },
  highlights: {
    differentiators: [
      {
        title: "Clinical-first training",
        detail: "Structured hospital rotations and supervised skills-lab practice integrated into every academic term.",
      },
      {
        title: "Mentored learning",
        detail: "Small-group clinical supervision and faculty guidance from foundation year through internship.",
      },
      {
        title: "Regional healthcare focus",
        detail: "Prepared to serve community health centres, district hospitals, and multi-specialty institutions.",
      },
      {
        title: "Career & placement support",
        detail: "Dedicated career counselling, hospital recruitment readiness, and higher-study guidance.",
      },
    ],
    careers: [
      "Staff Nurse in Government & Private Multi-Specialty Hospitals",
      "Community Health Officer (CHO) & Public Health Programmes",
      "Critical Care, OT, Paediatric & Obstetric Nursing",
      "Nursing Educator, Clinical Instructor & Tutor",
      "Paramedical & Diagnostic Healthcare Specialist",
      "Higher Studies (M.Sc. Nursing, Post Basic B.Sc., Fellowships)",
    ],
    achievements: [] as { year: string; title: string; detail: string }[],
  },
};
