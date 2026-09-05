export type PainRegion = {
  id: string;
  label: string;
  view: "front" | "back";
  x: number; // percentage position on the body figure
  y: number;
  conditions: string[];
  treatments: string[];
};

export const painRegions: PainRegion[] = [
  // Front view
  { id: "neck", label: "Neck", view: "front", x: 50, y: 9, conditions: ["Neck pain", "Radiculopathy"], treatments: ["Manual therapy", "Dry needling"] },
  { id: "right-shoulder", label: "Right shoulder", view: "front", x: 34, y: 16, conditions: ["Frozen shoulder", "Rotator cuff pain"], treatments: ["Manual therapy", "Cupping therapy"] },
  { id: "left-shoulder", label: "Left shoulder", view: "front", x: 66, y: 16, conditions: ["Frozen shoulder", "Thoracic outlet syndrome"], treatments: ["Manual therapy", "Dry needling"] },
  { id: "right-elbow", label: "Right elbow", view: "front", x: 28, y: 34, conditions: ["Elbow pain"], treatments: ["IASTM", "Ultrasound therapy"] },
  { id: "left-elbow", label: "Left elbow", view: "front", x: 72, y: 34, conditions: ["Elbow pain"], treatments: ["IASTM", "Laser therapy"] },
  { id: "wrist-hand", label: "Wrist and hand", view: "front", x: 24, y: 46, conditions: ["Muscle, tendon and nerve injuries"], treatments: ["Manual therapy", "Kinesio taping"] },
  { id: "hip-groin", label: "Hip and groin", view: "front", x: 50, y: 50, conditions: ["SI and hip joint pathology"], treatments: ["Chiropractic care", "Exercise rehabilitation"] },
  { id: "knee", label: "Knee", view: "front", x: 46, y: 70, conditions: ["Knee pain", "Sports injuries", "Post-surgical rehabilitation", "ACL rehabilitation"], treatments: ["Exercise rehabilitation", "Chiropractic care"] },
  { id: "ankle-foot", label: "Ankle and foot", view: "front", x: 46, y: 92, conditions: ["Plantar fasciitis", "Sports injuries"], treatments: ["Massage gun therapy", "IASTM"] },

  // Back view
  { id: "cervical-spine", label: "Cervical spine", view: "back", x: 50, y: 10, conditions: ["Neck pain", "Radiculopathy"], treatments: ["Manual therapy", "Chiropractic care"] },
  { id: "upper-back-posture", label: "Upper back and posture", view: "back", x: 50, y: 22, conditions: ["Posture-related issues", "Thoracic outlet syndrome"], treatments: ["Manual therapy", "Cupping therapy"] },
  { id: "lower-back", label: "Lower back", view: "back", x: 50, y: 40, conditions: ["Low back pain", "Sciatica", "Muscular spasm"], treatments: ["Manual therapy", "Dry needling"] },
  { id: "si-pelvis", label: "SI joint and pelvis", view: "back", x: 50, y: 48, conditions: ["SI and hip joint pathology"], treatments: ["Chiropractic care", "Manual therapy"] },
  { id: "gluteal-piriformis", label: "Gluteal and piriformis", view: "back", x: 42, y: 54, conditions: ["Piriformis syndrome", "Sciatica"], treatments: ["Dry needling", "Massage gun therapy"] },
  { id: "calf-achilles", label: "Calf and achilles", view: "back", x: 46, y: 80, conditions: ["Muscle, tendon and nerve injuries", "Sports injuries"], treatments: ["Massage gun therapy", "IASTM"] },
  { id: "heel-plantar", label: "Heel and plantar", view: "back", x: 46, y: 94, conditions: ["Plantar fasciitis"], treatments: ["IASTM", "Massage gun therapy"] },
];

export const frontRegions = painRegions.filter((r) => r.view === "front");
export const backRegions = painRegions.filter((r) => r.view === "back");
