export type PainRegion =
  | "neck"
  | "shoulder"
  | "back"
  | "lowerBack"
  | "knee"
  | "wrist"
  | "elbow"
  | "hip"
  | "chest"
  | "full";

export type Service = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  whatToExpect: string[];
  imageQuery: string;
  featuredOnHome: boolean;
  region: PainRegion;
};

export const services: Service[] = [
  {
    slug: "musculoskeletal-injuries",
    name: "Musculoskeletal Injuries",
    eyebrow: "Injury Recovery",
    summary: "Recovery from sprains, strains, and fractures.",
    description:
      "Musculoskeletal injuries affect the muscles, ligaments, tendons, and bones, often causing pain, swelling, and reduced movement. Our therapists combine manual therapy, targeted strengthening, and progressive loading protocols to restore strength and function safely, so you can return to daily activity with confidence.",
    whatToExpect: ["Personalized assessment", "Hands-on manual therapy", "Progressive strength program"],
    imageQuery: "physiotherapist treating sprain patient",
    featuredOnHome: false,
    region: "wrist",
  },
  {
    slug: "back-neck-pain",
    name: "Back and Neck Pain",
    eyebrow: "Spinal Health",
    summary: "Relief for chronic and acute spinal pain.",
    description:
      "Back and neck pain can stem from poor posture, muscle strain, or disc-related issues. We use a combination of manual therapy, spinal mobilization, and corrective exercise to relieve pain, improve mobility, and address the root cause rather than just the symptoms.",
    whatToExpect: ["Postural and movement assessment", "Manual therapy & mobilization", "Home exercise program"],
    imageQuery: "physiotherapy spine back pain treatment",
    featuredOnHome: true,
    region: "lowerBack",
  },
  {
    slug: "arthritis-joint-pain",
    name: "Arthritis and Joint Pain",
    eyebrow: "Joint Care",
    summary: "Managing stiffness and pain for lasting mobility.",
    description:
      "Arthritis and joint pain can limit independence and daily comfort. Our approach focuses on gentle mobilization, joint-protection strategies, and low-impact strengthening to reduce stiffness, ease pain, and keep you moving.",
    whatToExpect: ["Joint mobility assessment", "Gentle manual therapy", "Low-impact strengthening plan"],
    imageQuery: "elderly patient joint mobility physiotherapy",
    featuredOnHome: true,
    region: "knee",
  },
  {
    slug: "post-surgical-rehab",
    name: "Post-Surgical Rehabilitation",
    eyebrow: "Recovery",
    summary: "Guided recovery to restore strength after surgery.",
    description:
      "Recovering from surgery requires a carefully staged rehabilitation plan. We work closely with your surgical team's protocol to rebuild strength, restore range of motion, and safely progress you back to full function.",
    whatToExpect: ["Surgeon-protocol aligned plan", "Staged mobility & strength work", "Progress tracking"],
    imageQuery: "post surgery rehabilitation physical therapy",
    featuredOnHome: true,
    region: "hip",
  },
  {
    slug: "sports-injuries",
    name: "Sports Injuries",
    eyebrow: "Performance & Recovery",
    summary: "Return to sport stronger and injury-resilient.",
    description:
      "From ligament sprains to overuse injuries, our sports rehabilitation programs combine hands-on treatment with sport-specific conditioning to get athletes back to peak performance while reducing the risk of re-injury.",
    whatToExpect: ["Movement & performance screening", "Sport-specific rehab plan", "Return-to-play testing"],
    imageQuery: "sports injury physiotherapy athlete",
    featuredOnHome: true,
    region: "knee",
  },
  {
    slug: "stroke-rehabilitation",
    name: "Stroke Rehabilitation",
    eyebrow: "Neuro Rehab",
    summary: "Rebuilding movement, balance, and independence.",
    description:
      "Stroke recovery is a journey that benefits from consistent, specialized neuro-rehabilitation. We use task-specific training, balance retraining, and gait practice to help patients regain function and independence.",
    whatToExpect: ["Neurological assessment", "Task-specific retraining", "Family/caregiver guidance"],
    imageQuery: "stroke rehabilitation therapy session",
    featuredOnHome: true,
    region: "full",
  },
  {
    slug: "respiratory-conditions",
    name: "Respiratory Conditions",
    eyebrow: "Breathing & Lung Health",
    summary: "Support for asthma, COPD, and breathing difficulty.",
    description:
      "Respiratory physiotherapy helps patients with asthma, COPD, and other breathing conditions clear the airway, strengthen respiratory muscles, and improve exercise tolerance through targeted breathing techniques.",
    whatToExpect: ["Breathing pattern assessment", "Airway clearance techniques", "Graded exercise tolerance plan"],
    imageQuery: "respiratory physiotherapy breathing exercise",
    featuredOnHome: false,
    region: "chest",
  },
  {
    slug: "balance-coordination",
    name: "Balance and Coordination Issues",
    eyebrow: "Fall Prevention",
    summary: "Reducing fall risk and improving stability.",
    description:
      "Balance and coordination difficulties increase fall risk, especially in older adults. Our balance-training programs combine strength, proprioception, and gait work to restore confidence in movement.",
    whatToExpect: ["Balance & fall-risk screening", "Progressive balance training", "Home safety guidance"],
    imageQuery: "balance training physiotherapy elderly",
    featuredOnHome: false,
    region: "full",
  },
  {
    slug: "headaches-migraines",
    name: "Headaches and Migraines",
    eyebrow: "Head & Neck",
    summary: "Addressing the neck and postural roots of headaches.",
    description:
      "Many headaches and migraines originate from tension and dysfunction in the neck and upper back. We use manual therapy, postural correction, and targeted exercise to reduce frequency and intensity.",
    whatToExpect: ["Cervical & postural assessment", "Manual therapy for neck tension", "Ergonomic advice"],
    imageQuery: "physiotherapy neck headache treatment",
    featuredOnHome: false,
    region: "neck",
  },
  {
    slug: "chronic-pain",
    name: "Chronic Pain",
    eyebrow: "Pain Management",
    summary: "A whole-person approach to persistent pain, including fibromyalgia.",
    description:
      "Chronic pain conditions such as fibromyalgia need a graded, whole-person approach. We combine gentle manual therapy, pacing strategies, and progressive movement to reduce pain sensitivity and improve quality of life.",
    whatToExpect: ["Pain & function assessment", "Graded movement therapy", "Self-management strategies"],
    imageQuery: "chronic pain management physiotherapy",
    featuredOnHome: true,
    region: "full",
  },
  {
    slug: "neurological-conditions",
    name: "Neurological Conditions",
    eyebrow: "Neuro Rehab",
    summary: "Specialized care for Parkinson's, MS, and more.",
    description:
      "Neurological conditions like Parkinson's disease and multiple sclerosis affect movement, balance, and coordination differently for each patient. Our individualized neuro-rehabilitation plans focus on maintaining function and quality of life.",
    whatToExpect: ["Individualized neuro assessment", "Function-focused therapy plan", "Ongoing progress reviews"],
    imageQuery: "neurological rehabilitation therapy patient",
    featuredOnHome: false,
    region: "full",
  },
  {
    slug: "soft-tissue-injuries",
    name: "Soft Tissue Injuries",
    eyebrow: "Tissue Recovery",
    summary: "Treating tendinitis, bursitis, and related conditions.",
    description:
      "Soft tissue injuries such as tendinitis and bursitis respond well to a combination of manual therapy, targeted loading, and modality-based treatment. We focus on reducing inflammation and restoring pain-free movement.",
    whatToExpect: ["Tissue-specific assessment", "Manual therapy & modalities", "Graded loading program"],
    imageQuery: "soft tissue massage therapy treatment",
    featuredOnHome: false,
    region: "elbow",
  },
  {
    slug: "postural-alignment",
    name: "Postural Issues and Alignment",
    eyebrow: "Posture & Alignment",
    summary: "Correcting alignment for long-term comfort.",
    description:
      "Poor posture and alignment issues often develop gradually and contribute to pain elsewhere in the body. We assess your movement patterns and build a corrective exercise plan to restore healthy alignment.",
    whatToExpect: ["Full postural assessment", "Corrective exercise plan", "Workstation/lifestyle guidance"],
    imageQuery: "posture correction physiotherapy exercise",
    featuredOnHome: false,
    region: "back",
  },
];

export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);
export const featuredServices = services.filter((s) => s.featuredOnHome);
