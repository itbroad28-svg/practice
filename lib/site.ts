export const site = {
  name: "Mediplex Health Care Centre",
  shortName: "Mediplex",
  tagline: "Physiotherapy & Rehabilitation Clinic",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mediplex-clinic.example.com",
  phone: "+92 315 1035979",
  phoneHref: "tel:+923151035979",
  whatsappNumber: "923151035979",
  whatsappHref:
    "https://wa.me/923151035979?text=" +
    encodeURIComponent("Hi, I'd like to book a physiotherapy appointment."),
  email: "dr.arbazkhantastic@gmail.com",
  address: "8-A Gulzar-e-Quaid Main Road, Gulzar e Quaid, Rawalpindi, Pakistan",
  mapEmbedSrc:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("8-A Gulzar-e-Quaid Main Road, Gulzar e Quaid, Rawalpindi, Pakistan") +
    "&output=embed",
  mapLinkHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("8-A Gulzar-e-Quaid Main Road, Gulzar e Quaid, Rawalpindi, Pakistan"),
};

export const hours: { day: string; open: string; close: string }[] = [
  { day: "Saturday", open: "9:00 AM", close: "11:00 PM" },
  { day: "Sunday", open: "12:00 PM", close: "11:00 PM" },
  { day: "Monday", open: "9:00 AM", close: "11:00 PM" },
  { day: "Tuesday", open: "9:00 AM", close: "11:00 PM" },
  { day: "Wednesday", open: "9:00 AM", close: "11:00 PM" },
  { day: "Thursday", open: "9:00 AM", close: "11:00 PM" },
  { day: "Friday", open: "9:00 AM", close: "11:00 PM" },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
