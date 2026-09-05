export type TreatmentGalleryItem = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
};

// The 20-treatment editorial gallery — order matters (drives the "01/20" HUD readout).
export const treatmentGallery: TreatmentGalleryItem[] = [
  { slug: "manual-therapy", name: "Manual Therapy", tagline: "Hands-on joint and soft-tissue mobilization", image: "/images/treatments/manual-therapy.jpg" },
  { slug: "dry-needling", name: "Dry Needling", tagline: "Fine needles release tight muscle bands", image: "/images/treatments/dry-needling.jpg" },
  { slug: "cupping-therapy", name: "Cupping Therapy", tagline: "Suction cups lift tissue, boost blood flow", image: "/images/treatments/cupping-therapy.jpg" },
  { slug: "tens", name: "TENS", tagline: "Electrical stimulation for pain relief", image: "/images/treatments/tens.jpg" },
  { slug: "ultrasound-therapy", name: "Ultrasound Therapy", tagline: "Deep-tissue healing with sound waves", image: "/images/treatments/ultrasound-therapy.jpg" },
  { slug: "ift", name: "IFT", tagline: "Interferential current for deep pain relief", image: "/images/treatments/ift.jpg" },
  { slug: "ems-nmes", name: "EMS / NMES", tagline: "Muscle activation through electrical stimulation", image: "/images/treatments/ems-nmes.jpg" },
  { slug: "heat-therapy", name: "Heat Therapy", tagline: "Warms tissue to ease stiffness and spasm", image: "/images/treatments/heat-therapy.jpg" },
  { slug: "cryotherapy", name: "Cold Therapy / Cryotherapy", tagline: "Reduces acute inflammation and swelling", image: "/images/treatments/cryotherapy.jpg" },
  { slug: "traction", name: "Traction", tagline: "Gentle spinal decompression", image: "/images/treatments/traction.jpg" },
  { slug: "kinesio-taping", name: "Kinesio Taping", tagline: "Supports muscles and joints during movement", image: "/images/treatments/kinesio-taping.jpg" },
  { slug: "therapeutic-exercise", name: "Therapeutic Exercise", tagline: "Prescribed movement rebuilds strength and control", image: "/images/treatments/therapeutic-exercise.jpg" },
  { slug: "myofascial-release", name: "Myofascial Release", tagline: "Sustained pressure frees restricted fascia", image: "/images/treatments/myofascial-release.jpg" },
  { slug: "trigger-point-therapy", name: "Trigger Point Therapy", tagline: "Targets tight knots that refer pain", image: "/images/treatments/trigger-point-therapy.jpg" },
  { slug: "joint-mobilization", name: "Joint Mobilization", tagline: "Restores natural joint glide and range", image: "/images/treatments/joint-mobilization.jpg" },
  { slug: "soft-tissue-massage", name: "Soft Tissue Massage", tagline: "Hands-on work eases tension and tightness", image: "/images/treatments/soft-tissue-massage.jpg" },
  { slug: "shockwave-therapy", name: "Shockwave Therapy", tagline: "Acoustic waves stimulate tissue repair", image: "/images/treatments/shockwave-therapy.jpg" },
  { slug: "laser-therapy", name: "Laser Therapy", tagline: "Low-level light reduces pain and inflammation", image: "/images/treatments/laser-therapy.jpg" },
  { slug: "balance-gait-training", name: "Balance and Gait Training", tagline: "Rebuilds stability and confident movement", image: "/images/treatments/balance-gait-training.jpg" },
  { slug: "posture-correction", name: "Posture Correction", tagline: "Corrective work for lasting alignment", image: "/images/treatments/posture-correction.jpg" },
];

export type Modality = {
  slug: string;
  name: string;
  duration: string;
  description: string;
  bestFor: string[];
};

// The 8 core treatment modalities, with session length.
export const modalities: Modality[] = [
  {
    slug: "manual-therapy",
    name: "Manual therapy",
    duration: "40–50 min",
    description: "Hands-on joint and soft-tissue mobilization.",
    bestFor: ["Back", "Neck", "Sciatica", "Rotator cuff", "Posture", "SI / hip"],
  },
  {
    slug: "dry-needling",
    name: "Dry needling",
    duration: "20–30 min",
    description: "Fine single-use needles into tight muscle bands to trigger release.",
    bestFor: ["Muscle spasm", "Piriformis", "Neck", "Back", "Sciatica", "Shoulder"],
  },
  {
    slug: "cupping-therapy",
    name: "Cupping therapy",
    duration: "20–30 min",
    description: "Suction cups lift tissue and boost local blood flow.",
    bestFor: ["Muscle spasm", "Posture", "Shoulder", "Back"],
  },
  {
    slug: "iastm",
    name: "IASTM",
    duration: "20–30 min",
    description: "Instrument-assisted soft-tissue mobilization that breaks up scar tissue and adhesion.",
    bestFor: ["Elbow", "Plantar fasciitis", "Soft-tissue injuries", "Shoulder", "Sports"],
  },
  {
    slug: "massage-gun-therapy",
    name: "Massage gun therapy",
    duration: "10–15 min",
    description: "Targeted percussion massage.",
    bestFor: ["Muscle spasm", "Sports injuries", "Plantar fasciitis"],
  },
  {
    slug: "electrotherapy",
    name: "Electrotherapy / TENS / NMES",
    duration: "15–25 min",
    description: "Low-level electrical stimulation for pain and muscle activation.",
    bestFor: ["Knee", "Back", "Soft-tissue injuries", "Post-surgical"],
  },
  {
    slug: "chiropractic-care",
    name: "Chiropractic care",
    duration: "30–45 min",
    description: "Precise, controlled spine and joint adjustment.",
    bestFor: ["Posture", "Back", "SI / hip", "Knee"],
  },
  {
    slug: "exercise-rehabilitation",
    name: "Individualised exercise rehabilitation",
    duration: "40–50 min",
    description: "A personally prescribed strength and control plan.",
    bestFor: ["ACL", "Post-surgical", "Knee", "Sports", "Rotator cuff"],
  },
];
