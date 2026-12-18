/**
 * Management, leadership, messages, and institutional philosophy.
 * Populate verified names, qualifications, photos (/public/images/...), and messages.
 */
export type LeaderProfile = {
  id: string;
  role: string;
  name: string | null;
  qualification: string | null;
  photo: { src: string; alt: string } | null;
  bio: string | null;
  message: string | null;
};

export type ManagementMember = {
  name: string;
  designation: string;
};

export const leadership = {
  vision: null as string | null,
  mission: [
    "Deliver evidence-based nursing and paramedical education grounded in clinical competence.",
    "Cultivate ethical judgement, patient empathy, and professional accountability.",
    "Strengthen regional healthcare through community outreach and hospital partnerships.",
  ],
  coreValues: [
    "Compassion & Patient Dignity",
    "Clinical Excellence",
    "Academic Integrity",
    "Community Service",
  ],
  keyLeaders: [
    {
      id: "chairman",
      role: "Chairman",
      name: null,
      qualification: null,
      photo: null,
      bio: null,
      message: null,
    },
    {
      id: "director",
      role: "Director",
      name: null,
      qualification: null,
      photo: null,
      bio: null,
      message: null,
    },
    {
      id: "principal",
      role: "Principal",
      name: null,
      qualification: null,
      photo: null,
      bio: null,
      message: null,
    },
    {
      id: "vice-principal",
      role: "Vice Principal",
      name: null,
      qualification: null,
      photo: null,
      bio: null,
      message: null,
    },
  ] as LeaderProfile[],
  managementMembers: [] as ManagementMember[],
  parentMessage: null as string | null,
  longTermVision: null as string | null,
};
