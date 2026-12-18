/**
 * Faculty & Departments directory.
 * Add verified faculty members, HOD designations, qualifications, and photos.
 */
export type FacultyMember = {
  name: string;
  designation: string;
  department: string;
  isHod?: boolean;
  qualification: string;
  specialization: string | null;
  experience: string | null;
  photo: { src: string; alt: string } | null;
};

export const departments = [
  "Nursing Foundation",
  "Medical-Surgical Nursing",
  "Community Health Nursing",
  "Obstetrics & Gynaecological Nursing",
  "Child Health (Paediatric) Nursing",
  "Mental Health Nursing",
  "Anatomy, Physiology & Nutrition",
  "Paramedical Sciences",
];

export const faculty: FacultyMember[] = [];
