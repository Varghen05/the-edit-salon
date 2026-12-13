// Every fact the salon still has to confirm lives in this file.
// Anything marked TODO is placeholder content: replace it before launch.

export const site = {
  name: "THE EDIT",
  descriptor: "UNISEX SALON",
  tagline: "WHERE ELEGANCE BEGINS!",
  owners: ["Rekha", "Saranya"],
  domain: "https://theeditsalonkochi.com", // TODO: confirm exact domain + TLD

  // Original master logo supplied by the owners. Use as-is: never redraw or rearrange.
  logo: "/logo.svg",

  address: {
    line1: "1st Floor, Providence Square",
    line2: "Opposite Bank of Maharashtra",
    locality: "Pukkattupady",
    region: "Kochi, Kerala",
    postalCode: "683561",
    country: "IN",
  },
  // Address exactly as confirmed by the owners (used for the map embed and directions)
  mapsQuery: "The Edit Salon, 1st Floor, Providence Square, opposite to Bank of Maharashtra, Pukkattupady, Kochi, Keralam 683561",
  geo: { lat: 10.0466, lng: 76.3651 }, // TODO: approximate, confirm from the Maps pin

  phone: "", // TODO: e.g. "+91 98xxxxxxxx"
  whatsapp: "", // TODO: digits only with country code, e.g. "9198xxxxxxxx"
  email: "", // TODO
  instagram: "", // TODO: full URL
  facebook: "", // TODO: full URL

  // TODO: sample hours from the prototype, confirm with the owners.
  hours: [{ days: "Monday – Sunday", time: "10:00 AM – 8:00 PM" }],
  timeSlots: ["10 AM – 12 PM", "12 PM – 2 PM", "2 PM – 4 PM", "4 PM – 6 PM", "6 PM – 8 PM"],

  // Invitation artwork shows both 10:00 AM and 12:00 PM. TODO: confirm the time.
  grandOpening: "2026-12-12T10:00:00+05:30",

  // Set after the Google Business Profile is verified, e.g. https://g.page/r/XXXX/review
  googleReviewUrl: "",
};

export type ServiceKey = "hair" | "skin" | "beauty" | "nails" | "grooming";

export const services: {
  key: ServiceKey;
  title: string;
  line: string;
  body: string;
  img: string;
}[] = [
  {
    key: "hair",
    img: "/images/studio/hair-styling.jpg",
    title: "Hair",
    line: "Cut · Colour · Treatments",
    body: "Precision cuts, considered colour and nourishing rituals, shaped around your face, texture and lifestyle.",
  },
  {
    key: "skin",
    img: "/images/studio/skin-mask.jpg",
    title: "Skin",
    line: "Facials · De-Tan · Clean Up",
    body: "Facials and skin-care rituals tailored to what your skin needs today, not a one-size routine.",
  },
  {
    key: "beauty",
    img: "/images/studio/beauty-brush.jpg",
    title: "Beauty",
    line: "Threading · Waxing",
    body: "Neat threading and waxing for smooth, well-shaped finishing.",
  },
  {
    key: "nails",
    img: "/images/studio/nails-salon.jpg",
    title: "Nails",
    line: "Manicure · Pedicure",
    body: "Clean, polished nail care with a detail-first, hygiene-first approach.",
  },
  {
    key: "grooming",
    img: "/images/studio/groom-beard.jpg",
    title: "Grooming",
    line: "Men's Cut · Colour · Spa",
    body: "Modern grooming, beard sculpting and sharp finishing for a look that holds all week.",
  },
];

// The salon's service list, taken from the owners' price list. Prices are left out on purpose.
export const serviceMenu: {
  key: ServiceKey;
  group: string;
  note: string;
  img: string;
  sections: { title: string; items: string[] }[];
}[] = [
  {
    key: "hair",
    group: "Hair",
    note: "Ladies",
    img: "/images/studio/hair-curl.jpg",
    sections: [
      { title: "Haircut", items: ["Straight Cut", "V or U Cut", "Bob Cut", "Layer Cut", "Butterfly Cut", "Advance Haircut"] },
      { title: "Hair Setting", items: ["Wash & Blow-dry Setting", "Blow-dry Setting (No Wash)", "Ironing / Curling"] },
      { title: "Hair Colouring", items: ["Root Touch-up", "Root Touch-up (Ammonia Free)", "Highlights (per streak)", "Global Colouring", "Fashion Global", "Ombre", "Balayage"] },
      { title: "Hair Treatments", items: ["Keratin", "Silk (Protein)", "Botox (Copobana)", "Botox (MK)", "Nanoplasty"] },
      { title: "Hair Smoothening", items: ["Full Smoothening", "Crown", "Root"] },
      { title: "Hair Spa", items: ["L'Oréal", "Raaga"] },
      { title: "Anti-Dandruff Treatment", items: ["Krone", "Brillare"] },
    ],
  },
  {
    key: "skin",
    group: "Skin",
    note: "Facials & care",
    img: "/images/studio/skin-massage.jpg",
    sections: [
      { title: "Facials", items: ["Mixed Fruit", "Papaya Orange"] },
      { title: "Aroma Facials (with Galvanic)", items: ["Skin Glow", "Pearl", "Gold", "Diamond", "Bridal Glow", "Vitamin C"] },
      { title: "Nature's Facials", items: ["Papaya", "Fruit", "Anti-Pigmentation", "Anti-Ageing", "Pearl"] },
      { title: "O3+ Facials", items: ["Bridal Oxygenating", "Bridal Glow", "Bridal Vitamin C"] },
      { title: "Shahnaz Facials", items: ["Veg Peel", "Normal", "Pearl", "Gold (with Galvanic)"] },
      { title: "Sea Soul Facials", items: ["Dead Sea Mineral", "Gold Moroccan Vitamin C"] },
      { title: "Advanced Facials", items: ["HydraFacial", "Korean Glass Facial"] },
      { title: "Clean Up", items: ["Under-eye", "Normal", "Sea Soul"] },
      { title: "Bleach", items: ["Herbal", "Oxy", "Nature's Protein"] },
      { title: "De-Tan", items: ["Face & Neck (Natures)", "Face & Neck (Raaga)", "Under Arms", "Half Arms", "Full Arms", "Half Legs", "Full Legs", "Full Body"] },
    ],
  },
  {
    key: "beauty",
    group: "Beauty",
    note: "Threading & waxing",
    img: "/images/studio/beauty-brush.jpg",
    sections: [
      { title: "Threading", items: ["Eyebrows", "Upper Lip", "Chin", "Forehead", "Side Burns", "Full Face"] },
      { title: "Waxing (Normal or Rica)", items: ["Upper Lip", "Chin", "Side Burns", "Underarms", "Half Arm", "Full Arm", "Half Leg", "Full Leg", "Full Body"] },
    ],
  },
  {
    key: "nails",
    group: "Nails",
    note: "Manicure & pedicure",
    img: "/images/studio/nails-pink.jpg",
    sections: [
      { title: "Manicure", items: ["Express", "Normal", "Organic Essentials", "Spa", "O3+", "Raaga Crystal"] },
      { title: "Pedicure", items: ["Express", "Normal", "Organic Essentials", "Spa", "O3+", "Raaga Crystal", "Paraffin Wax"] },
    ],
  },
  {
    key: "grooming",
    group: "Men",
    note: "Grooming",
    img: "/images/studio/groom-chair.jpg",
    sections: [
      { title: "Haircut", items: ["Men's Haircut", "Kids' Haircut", "Beard"] },
      { title: "Hair Colouring", items: ["L'Oréal", "Schwarzkopf", "Highlights", "Ammonia Free", "Beard Colour"] },
      { title: "Hair Smoothening", items: ["Men's Smoothening"] },
      { title: "Hair Spa", items: ["L'Oréal", "Raaga"] },
      { title: "Anti-Dandruff Treatment", items: ["Krone", "Brillare"] },
      { title: "Massage", items: ["Head Massage", "Oil Massage (Navaratna)", "Oil Massage (Almond)"] },
    ],
  },
];

// Flat form kept for the older section components that are no longer on the page
export const priceMenu: { group: string; img: string; items: { name: string; price: string; note?: string }[] }[] = serviceMenu.map((g) => ({
  group: g.group,
  img: g.img,
  items: g.sections.flatMap((s) => s.items.map((name) => ({ name, price: "" }))),
}));

export const owners = [
  { name: "Rekha", role: "Co-founder" },
  { name: "Saranya", role: "Co-founder" },
];

// The owners' story, told chapter by chapter as the visitor scrolls.
// TODO: have Rekha and Saranya review this wording.
export const ownerChapters = [
  {
    kicker: "Chapter 01 · The friendship",
    title: "Two friends. One chair at a time.",
    body: "Rekha and Saranya shared a simple belief long before they shared a salon: when someone feels cared for, it shows on their face.",
  },
  {
    kicker: "Chapter 02 · The dream",
    title: "A salon that feels like an exhale.",
    body: "They imagined a place in Pukkattupady where hair, skin and grooming are done with the same care you'd give a friend, with no rush and no guesswork.",
  },
  {
    kicker: "Chapter 03 · The vision",
    title: "To help every guest discover their most elegant self.",
    body: "Every service starts with listening. Every finish is checked twice. Every guest leaves feeling refreshed, confident and unmistakably themselves.",
  },
  {
    kicker: "Chapter 04 · The promise",
    title: "Where elegance begins.",
    body: "Personal attention, honest advice and spotless hygiene, every visit. That's THE EDIT, and it's what our names stand behind.",
  },
];

// Free-licence photos from Unsplash (unsplash.com/license), colour-graded to one house look.
// Replace with the salon's own photography when available.
export const trailImages = [
  "/images/editorial/beauty-gold.jpg",
  "/images/editorial/hair-texture.jpg",
  "/images/editorial/groom-beard-2.jpg",
  "/images/editorial/beauty-brush.jpg",
  "/images/editorial/skin-patch.jpg",
  "/images/editorial/beauty-bride-2.jpg",
  "/images/editorial/nails-dark.jpg",
  "/images/editorial/beauty-pose.jpg",
  "/images/editorial/groom-suit.jpg",
  "/images/editorial/beauty-powder.jpg",
];

// Free-licence photos from Unsplash (unsplash.com/license). Replace with the salon's own photography when available.
export const gallery = [
  { src: "/images/studio/interior-maroon.jpg", alt: "Salon chairs facing a long mirror", w: 1400, h: 933 },
  { src: "/images/studio/portrait-curls.jpg", alt: "Defined natural curls", w: 1400, h: 2100 },
  { src: "/images/studio/beauty-lips.jpg", alt: "Evening make-up with a bold lip", w: 1400, h: 1750 },
  { src: "/images/studio/groom-chair.jpg", alt: "Guest in the barber chair", w: 1400, h: 933 },
  { src: "/images/studio/hair-red-lips.jpg", alt: "Glossy dark hair", w: 1400, h: 933 },
  { src: "/images/studio/interior-mirrors.jpg", alt: "Styling stations with round mirrors", w: 1400, h: 972 },
  { src: "/images/studio/portrait-man.jpg", alt: "Textured curly crop", w: 1400, h: 2488 },
  { src: "/images/studio/nails-pink.jpg", alt: "Soft pink manicure", w: 1400, h: 933 },
];

// "The Ritual": a signature visit, step by step (inspired by barbershop ritual reels)
export const ritualSteps = [
  {
    no: "01",
    title: "Consult",
    line: "We listen first",
    body: "A quiet conversation at the mirror about your hair, skin, routine and the look you want, before anything begins.",
    img: "/images/editorial/ritual-mirrors.jpg",
  },
  {
    no: "02",
    title: "Cleanse",
    line: "A ritual, not a rinse",
    body: "Warm water, a slow scalp massage and products chosen for you. The moment most guests tell us they finally exhale.",
    img: "/images/editorial/ritual-wash.jpg",
  },
  {
    no: "03",
    title: "Craft",
    line: "Precision in every detail",
    body: "Cut, colour, shave or skin work, done with care and hygiene you can see. No rushing, no guesswork.",
    img: "/images/editorial/ritual-cut.jpg",
  },
  {
    no: "04",
    title: "Finish",
    line: "The final edit",
    body: "Styled, checked twice and finished with advice to keep it looking this good at home.",
    img: "/images/editorial/beauty-gold.jpg",
  },
];

export const values = [
  { title: "Personal, always", body: "We listen first, then tailor the experience to the person in our chair." },
  { title: "Craft with care", body: "Thoughtful technique, strict hygiene and attention to the smallest details." },
  { title: "Confidence that lasts", body: "Leave refreshed, comfortable and unmistakably yourself." },
];

export const faqs = [
  {
    q: "Do I need an appointment?",
    a: "Walk-ins are welcome when a chair is free, but booking ahead guarantees your time. Send a request below and we'll confirm on WhatsApp.",
  },
  {
    q: "Is THE EDIT for everyone?",
    a: "Yes. We're a unisex salon, with hair, skin, beauty, nail and grooming services for every guest.",
  },
  {
    q: "How much do the services cost?",
    a: "It depends on the service, the products and your hair length. Ask us when you book or at the salon, and we'll tell you the price before we begin.",
  },
  {
    q: "Where are you located?",
    a: "Providence Square, 1st floor, opposite Bank of Maharashtra, Pukkattupady, Ernakulam.",
  },
];

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.locality} ${site.address.postalCode}, ${site.address.region}`;

export const whatsappLink = (text: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}` : null;
