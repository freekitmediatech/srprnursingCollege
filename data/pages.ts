export type PageShow =
  | "about"
  | "programs"
  | "admissions"
  | "faculty"
  | "campus"
  | "student-life"
  | "recognition"
  | "contact";

export type Page = {
  title: string;
  intro: string;
  blocks: { heading: string; text: string }[];
  show?: PageShow;
};

export const pages: Record<string, Page> = {
  about: {
    title: "About the college",
    intro: "A nursing and paramedical institution in Surajpur, Chhattisgarh, committed to clinical rigour and compassionate care.",
    show: "about",
    blocks: [
      {
        heading: "Institution & background",
        text: "SRPR Nursing College is being established to expand access to structured, practice-led nursing and allied health education in Surajpur and neighbouring districts.",
      },
      {
        heading: "Management & trust",
        text: "Full details of the governing trust/society, year of establishment, and institutional registration will be published here upon verification.",
      },
    ],
  },
  programmes: {
    title: "Programmes",
    intro: "Nursing and paramedical courses designed around clinical competence. Confirmations, intake, and brochures are updated as approvals are finalised.",
    show: "programs",
    blocks: [],
  },
  admissions: {
    title: "Admissions & fees",
    intro: "A transparent guide to eligibility, application steps, fee structure, and scholarship options.",
    show: "admissions",
    blocks: [
      {
        heading: "1. Enquire & verify eligibility",
        text: "Review the programme criteria or speak with the admissions desk to confirm academic prerequisites and age norms.",
      },
      {
        heading: "2. Submit application",
        text: "Complete the application form with academic marksheets, transfer/migration certificates, and identity documents.",
      },
      {
        heading: "3. Counselling & enrolment",
        text: "Attend counselling and original document verification as notified for the current academic session.",
      },
    ],
  },
  faculty: {
    title: "Faculty & departments",
    intro: "Experienced educators, clinical instructors, and Heads of Department guiding classroom and bedside learning.",
    show: "faculty",
    blocks: [],
  },
  campus: {
    title: "Campus & clinical training",
    intro: "Dedicated nursing laboratories, academic spaces, residential facilities, and associated hospital postings.",
    show: "campus",
    blocks: [],
  },
  "student-life": {
    title: "Student development",
    intro: "Placement assistance, community health outreach, workshops, cultural life, and sports.",
    show: "student-life",
    blocks: [],
  },
  recognition: {
    title: "Recognition & documents",
    intro: "Official approvals, university affiliation letters, and regulatory compliance records.",
    show: "recognition",
    blocks: [],
  },
  contact: {
    title: "Contact & admissions desk",
    intro: "Reach the admissions office for course enquiries, campus visits, and document guidance.",
    show: "contact",
    blocks: [],
  },
};
