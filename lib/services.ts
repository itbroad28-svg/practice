export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  forConditions: string[];
  order: number;
};

export const services: Service[] = [
  {
    slug: "chiropractic-manual-therapy",
    name: "Chiropractic and Manual Therapy Treatment",
    summary: "Precise hands-on care for the spine and joints.",
    description:
      "Adjustments plus soft-tissue work that restore movement and relieve irritated nerves — hands-on, precise, and tailored to how your spine and joints are actually moving.",
    forConditions: ["Low back pain", "Neck pain", "Sciatica", "Posture issues", "SI / hip pain"],
    order: 1,
  },
  {
    slug: "traditional-modern-pain-care",
    name: "Traditional and Modern Pain Care",
    summary: "A balanced toolkit for stubborn pain.",
    description:
      "Combines dry needling, cupping and soft-tissue work with electrotherapy and IASTM — pairing time-tested manual technique with modern modalities for pain that hasn't responded to the basics.",
    forConditions: ["Muscle spasm", "Sciatica", "Frozen shoulder", "Radiculopathy"],
    order: 2,
  },
  {
    slug: "wellness-posture",
    name: "Wellness and Posture",
    summary: "Prevention before pain.",
    description:
      "A sustainable posture and movement plan that stops daily strain from turning into recurring aches — built around your workstation, habits, and daily load, not a generic handout.",
    forConditions: ["Posture issues", "Neck pain", "Low back pain"],
    order: 3,
  },
  {
    slug: "bone-joint-muscle-health",
    name: "Bone, Joint and Muscle Health",
    summary: "Targeted strengthening and joint care at every age.",
    description:
      "Structured strengthening and joint care for knees, hips, shoulders and spine — progressed carefully so the tissue that's weak gets stronger, not further irritated.",
    forConditions: ["Knee pain", "Rotator cuff", "SI / hip pain", "Elbow pain"],
    order: 4,
  },
  {
    slug: "acupuncture-cupping",
    name: "Acupuncture and Cupping Therapy",
    summary: "Gentle needling and suction for persistent tension.",
    description:
      "Gentle needling and suction that relax tight tissue and ease persistent muscle and tendon pain — a calmer, lower-intensity option that still gets results on stubborn spots.",
    forConditions: ["Muscle spasm", "Frozen shoulder", "Piriformis syndrome", "Sciatica"],
    order: 5,
  },
  {
    slug: "sports-regenerative-therapy",
    name: "Sports and Regenerative Therapy",
    summary: "Structured rehab and return-to-sport training.",
    description:
      "Structured injury rehab and return-to-sport training that rebuilds strength, control, power and confidence — and lowers the odds you're back in our clinic with the same injury.",
    forConditions: ["Sports injuries", "ACL rehab", "Post-surgical", "Plantar fasciitis"],
    order: 6,
  },
];

export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/**
 * Services are Sanity-driven: if a Sanity project is connected and has
 * published "service" documents, those are used. Otherwise this falls back
 * to the seed array above, so the site works with zero Sanity setup.
 */
export async function getServices(): Promise<Service[]> {
  const { getSanityClient } = await import("@/lib/sanity/client");
  const client = getSanityClient();
  if (!client) return services;
  try {
    const docs = await client.fetch<
      { name: string; slug: { current: string }; summary: string; description: string; forConditions?: string[]; order: number }[]
    >(`*[_type == "service"] | order(order asc) { name, slug, summary, description, forConditions, order }`);
    if (!docs || docs.length === 0) return services;
    return docs.map((d) => ({
      slug: d.slug.current,
      name: d.name,
      summary: d.summary,
      description: d.description,
      forConditions: d.forConditions || [],
      order: d.order,
    }));
  } catch {
    return services;
  }
}
