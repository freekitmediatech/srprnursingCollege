/**
 * Campus facilities, hospital & clinical training, student development, and recognition documents.
 * Update `available`, descriptions, photo paths, and document links once verified.
 */
export type FacilityItem = {
  name: string;
  category: "Laboratory" | "Academic" | "Campus Life";
  status: "Pending verification" | "Available";
  summary: string;
  photo: { src: string; alt: string } | null;
};

export const facilities: FacilityItem[] = [
  { name: "Nursing Foundation Lab", category: "Laboratory", status: "Pending verification", summary: "Demonstration beds, mannequins, and clinical procedure stations for foundational nursing skills.", photo: null },
  { name: "Anatomy & Physiology Lab", category: "Laboratory", status: "Pending verification", summary: "Anatomical models, charts, and specimens supporting human biology instruction.", photo: null },
  { name: "Community Health Nursing Lab", category: "Laboratory", status: "Pending verification", summary: "Equipment for home-visit bags, family health assessment, and rural outreach simulations.", photo: null },
  { name: "Nutrition Lab", category: "Laboratory", status: "Pending verification", summary: "Therapeutic diet preparation and clinical nutrition training area.", photo: null },
  { name: "Computer Lab", category: "Laboratory", status: "Pending verification", summary: "Workstations for nursing informatics, digital records, and academic research.", photo: null },
  { name: "Library", category: "Academic", status: "Pending verification", summary: "Nursing textbooks, reference volumes, journals, and quiet reading space.", photo: null },
  { name: "Smart Classrooms", category: "Academic", status: "Pending verification", summary: "Audio-visual equipped lecture rooms for interactive clinical case discussions.", photo: null },
  { name: "Hostel", category: "Campus Life", status: "Pending verification", summary: "Residential accommodation with supervised safety and dining arrangements.", photo: null },
  { name: "Canteen", category: "Campus Life", status: "Pending verification", summary: "Hygienic campus dining and refreshment facility for students and staff.", photo: null },
  { name: "Transportation", category: "Campus Life", status: "Pending verification", summary: "Bus connectivity for daily commute, hospital postings, and community field visits.", photo: null },
  { name: "Sports & Recreation", category: "Campus Life", status: "Pending verification", summary: "Indoor and outdoor spaces for student wellness and annual athletic events.", photo: null },
  { name: "Wi-Fi & Security", category: "Campus Life", status: "Pending verification", summary: "Campus connectivity and monitored entry for student safety.", photo: null },
];

export const clinicalTraining = {
  hospitalName: null as string | null,
  hospitalAddress: null as string | null,
  affiliationType: null as string | null,
  bedCapacity: null as string | null,
  internshipDetails: null as string | null,
  trainingArrangements: null as string | null,
  departments: [
    "General Medicine & General Surgery",
    "Obstetrics, Gynaecology & Labour Room",
    "Paediatrics & NICU",
    "Orthopaedics & Emergency / Trauma",
    "Intensive Care Unit (ICU) & Operation Theatre",
    "Community Health Centres (CHC / PHC)",
  ],
  hospitalFacilities: null as string | null,
};

export const studentDevelopment = [
  { title: "Placement Assistance", detail: null as string | null, fallback: "Structured placement support connecting graduates with hospitals and healthcare networks." },
  { title: "Career Counselling", detail: null as string | null, fallback: "Guidance on government nursing exams, specialised clinical roles, and postgraduate study." },
  { title: "Workshops & Seminars", detail: null as string | null, fallback: "Regular clinical workshops, guest lectures, and CPR / emergency care training." },
  { title: "Community Health Programmes", detail: null as string | null, fallback: "Health camps, immunisation awareness, and school health screenings in Surajpur." },
  { title: "Cultural & Sports Events", detail: null as string | null, fallback: "Lamp-lighting ceremony, Nurses' Day celebrations, cultural fests, and annual sports." },
  { title: "Alumni Network", detail: null as string | null, fallback: "Alumni directory and mentorship connections will be published as cohorts graduate." },
];

export type RecognitionDoc = {
  title: string;
  authority: string;
  status: "Pending upload" | "Verified";
  referenceNumber: string | null;
  fileUrl: string | null;
};

export const recognitionDocs: RecognitionDoc[] = [
  { title: "College Registration Certificate", authority: "Trust / Society / State Registration", status: "Pending upload", referenceNumber: null, fileUrl: null },
  { title: "University Affiliation Letter", authority: "Affiliated Health / State University", status: "Pending upload", referenceNumber: null, fileUrl: null },
  { title: "INC / State Nursing Council Approval", authority: "Indian Nursing Council / CG Nurses Registration Council", status: "Pending upload", referenceNumber: null, fileUrl: null },
  { title: "Paramedical Council Approval", authority: "State Paramedical Council (where applicable)", status: "Pending upload", referenceNumber: null, fileUrl: null },
  { title: "Current Academic-Year Permission Letter", authority: "State Government / Regulatory Body", status: "Pending upload", referenceNumber: null, fileUrl: null },
  { title: "Hospital Clinical Training Agreement", authority: "Associated Teaching Hospital", status: "Pending upload", referenceNumber: null, fileUrl: null },
];
