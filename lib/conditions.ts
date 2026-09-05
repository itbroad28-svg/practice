export type BodyGroup =
  | "Spine and posture"
  | "Hip and pelvis"
  | "Shoulder and arm"
  | "Knee and leg"
  | "Foot and ankle"
  | "Sport and surgery";

export type Condition = {
  slug: string;
  name: string;
  description: string;
  group: BodyGroup;
};

export const bodyGroups: BodyGroup[] = [
  "Spine and posture",
  "Hip and pelvis",
  "Shoulder and arm",
  "Knee and leg",
  "Foot and ankle",
  "Sport and surgery",
];

export const conditions: Condition[] = [
  { slug: "posture-related-issues", name: "Posture-related issues", description: "Stiffness and strain from sitting and working postures.", group: "Spine and posture" },
  { slug: "low-back-pain", name: "Low back pain", description: "Sudden or gradual; often eases with movement.", group: "Spine and posture" },
  { slug: "sciatica", name: "Sciatica", description: "Pain or tingling running down the back of one leg along the sciatic nerve.", group: "Spine and posture" },
  { slug: "neck-pain", name: "Neck pain", description: "Gripping ache that spreads to shoulders and upper back; can bring headaches.", group: "Spine and posture" },
  { slug: "radiculopathy", name: "Cervical and lumbar radiculopathy", description: "Nerve-root irritation with pain or weakness into the arm or leg.", group: "Spine and posture" },
  { slug: "muscular-spasm", name: "Muscular spasm", description: "Sudden involuntary tightness that locks a muscle.", group: "Spine and posture" },
  { slug: "piriformis-syndrome", name: "Piriformis syndrome", description: "Deep buttock pain; the piriformis muscle presses on the sciatic nerve.", group: "Hip and pelvis" },
  { slug: "si-hip-pathology", name: "SI and hip joint pathology", description: "Pain deep in the buttock and groin involving the sacroiliac joint and hip.", group: "Hip and pelvis" },
  { slug: "thoracic-outlet-syndrome", name: "Thoracic outlet syndrome", description: "Arm and hand tingling from compression between the collarbone and ribs.", group: "Shoulder and arm" },
  { slug: "frozen-shoulder", name: "Frozen shoulder", description: "Progressive, painful stiffness with loss of range.", group: "Shoulder and arm" },
  { slug: "rotator-cuff-pain", name: "Rotator cuff pain", description: "Shoulder pain with lifting and reaching.", group: "Shoulder and arm" },
  { slug: "elbow-pain", name: "Elbow pain", description: "Overuse of the wrist-moving tendons (tennis or golfer's elbow).", group: "Shoulder and arm" },
  { slug: "knee-pain", name: "Knee pain", description: "Load, weakness or wear; often responds to strengthening.", group: "Knee and leg" },
  { slug: "plantar-fasciitis", name: "Plantar fasciitis", description: "Sharp heel pain, worst with the first morning steps.", group: "Foot and ankle" },
  { slug: "sports-injuries", name: "Sports injuries", description: "Strains, sprains and joint overload from sport and training.", group: "Sport and surgery" },
  { slug: "muscle-tendon-nerve-injuries", name: "Muscle, tendon and nerve injuries", description: "Soft-tissue tears, strain and irritation.", group: "Sport and surgery" },
  { slug: "post-surgical-rehabilitation", name: "Post-surgical rehabilitation", description: "Structured rehab working within the surgeon's plan.", group: "Sport and surgery" },
  { slug: "acl-rehabilitation", name: "ACL rehabilitation", description: "Recovery and return-to-sport training after ACL injury or reconstruction.", group: "Sport and surgery" },
];

export const getConditionsByGroup = (group: BodyGroup) => conditions.filter((c) => c.group === group);
