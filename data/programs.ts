/**
 * Courses, academic details, and fee structure.
 * Switch `status` from "draft" to "verified" once regulatory approvals and fees are confirmed.
 */
export type CourseCategory = "Nursing" | "Paramedical";

export type Program = {
  slug: string;
  category: CourseCategory;
  name: string;
  summary: string;
  duration: string | null;
  eligibility: string | null;
  seats: string | null;
  affiliatedUniversity: string | null;
  recognition: string | null;
  admissionProcedure: string | null;
  academicSession: string | null;
  brochureUrl: string | null;
  tuitionFee: string | null;
  status: "draft" | "verified";
};

const draft = {
  duration: null,
  eligibility: null,
  seats: null,
  affiliatedUniversity: null,
  recognition: null,
  admissionProcedure: null,
  academicSession: null,
  brochureUrl: null,
  tuitionFee: null,
  status: "draft" as const,
};

export const programs: Program[] = [
  {
    slug: "bsc-nursing",
    category: "Nursing",
    name: "B.Sc. Nursing",
    summary: "Undergraduate degree joining nursing science, anatomy, pharmacology, and supervised hospital practice.",
    ...draft,
  },
  {
    slug: "gnm",
    category: "Nursing",
    name: "General Nursing and Midwifery (GNM)",
    summary: "Diploma programme preparing students for bedside, surgical, community, and maternity care.",
    ...draft,
  },
  {
    slug: "anm",
    category: "Nursing",
    name: "Auxiliary Nurse Midwife (ANM)",
    summary: "Foundation training focused on primary healthcare, maternal care, and rural community outreach.",
    ...draft,
  },
  {
    slug: "paramedical-diploma",
    category: "Paramedical",
    name: "Paramedical Programmes",
    summary: "Allied health and diagnostic training tracks — specific specialisations to be announced upon council confirmation.",
    ...draft,
  },
];

export const feeStructure = {
  academicYear: null as string | null,
  charges: [
    { item: "Admission Fee", amount: null as string | null, note: "One-time at enrolment" },
    { item: "Examination Fee", amount: null as string | null, note: "As per university / council norms" },
    { item: "Hostel Fee", amount: null as string | null, note: "Accommodation & mess charges" },
    { item: "Transport Charges", amount: null as string | null, note: "Optional campus & clinical shuttle" },
    { item: "Uniform & Clinical Kit", amount: null as string | null, note: "Apron, uniform, and practical kit" },
  ],
  scholarships: null as string | null,
  paymentOptions: null as string | null,
};
