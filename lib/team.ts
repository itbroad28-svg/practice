export type TeamMember = {
  name: string;
  role: string;
  credentials: string;
  bio: string;
};

export const team: TeamMember[] = [
  {
    name: "Dr. Arbaz Khan",
    role: "Founder & Lead Physiotherapist",
    credentials: "DPT",
    bio: "Leads Mediplex's clinical programs with a focus on musculoskeletal and sports rehabilitation.",
  },
  {
    name: "Ayesha Malik",
    role: "Senior Physiotherapist",
    credentials: "DPT, Neuro Rehab",
    bio: "Specializes in stroke and neurological rehabilitation with a patient-centered approach.",
  },
  {
    name: "Bilal Ahmed",
    role: "Sports Rehabilitation Therapist",
    credentials: "DPT, Sports Medicine",
    bio: "Works with athletes on return-to-play programs and sports injury prevention.",
  },
  {
    name: "Sana Tariq",
    role: "Physiotherapist",
    credentials: "DPT, Manual Therapy",
    bio: "Focuses on chronic pain management and hands-on manual therapy techniques.",
  },
];
