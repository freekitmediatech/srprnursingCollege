/** Edit values here. null = not yet verified (UI shows "To be announced"). */
export const site = {
  name: "SRPR Nursing College",
  place: "Surajpur, Chhattisgarh",
  contact: { phone: null as string | null, email: null as string | null, address: null as string | null },
  heroImage: null as { src: string; alt: string } | null, // put real photo in /public
  hero: { title: "Learn to care, skilfully.", text: "Nursing education in Surajpur, built around patients, practice and the people who look after them.", cta: { label: "Explore programmes", href: "/programmes" } },
  nav: ["about", "programmes", "admissions", "faculty", "campus", "contact"],
  stats: [
    { label: "Annual intake", value: null as string | null },
    { label: "Teaching faculty", value: null as string | null },
    { label: "Clinical beds", value: null as string | null },
  ],
};
