export type Testimonial = {
  name: string;
  condition: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Ayesha R.",
    condition: "Low back pain",
    quote:
      "Dr. Qamar explained exactly what was going on with my back before he touched me. Three weeks in, I was moving without thinking about it again.",
  },
  {
    name: "Bilal S.",
    condition: "Frozen shoulder",
    quote:
      "I'd almost given up on getting my arm back overhead. The plan was slow and deliberate, but it worked — no false promises along the way.",
  },
  {
    name: "Hassan M.",
    condition: "ACL rehabilitation",
    quote:
      "Post-surgery, I needed someone who'd actually coordinate with my surgeon's protocol. That's exactly what I got, plus a return-to-sport plan I trusted.",
  },
  {
    name: "Sana K.",
    condition: "Sciatica",
    quote:
      "The dry needling sessions were tender but never overwhelming. What I appreciated most was being told honestly how many sessions I'd likely need.",
  },
  {
    name: "Usman T.",
    condition: "Posture and neck pain",
    quote:
      "Years of desk work had wrecked my neck. The wellness and posture plan actually fit my daily routine instead of asking me to overhaul my life.",
  },
];
