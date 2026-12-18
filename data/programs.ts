export type Program = { slug: string; name: string; summary: string; duration: string | null; eligibility: string | null; fee: string | null; seats: string | null; status: "draft" | "verified" };
const draft = { duration: null, eligibility: null, fee: null, seats: null, status: "draft" as const };
// Proposed listing: confirm which programmes are actually approved before launch.
export const programs: Program[] = [
  { slug: "bsc-nursing", name: "B.Sc. Nursing", summary: "Degree study joining health science with supervised clinical practice.", ...draft },
  { slug: "gnm", name: "General Nursing and Midwifery", summary: "Diploma training for bedside, community and maternity care.", ...draft },
  { slug: "anm", name: "Auxiliary Nurse Midwife", summary: "Foundation training focused on community and mother–child health.", ...draft },
];
