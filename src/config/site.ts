const phone = "+91 96505 09769";
const secondaryPhone = "+91 98711 38260";
const landlines = ["0129-4028510", "0129-2238510", "0129-5028510", "0129-2412741"];
const owner = { name: "Lakhbir Singh", role: "Owner", phones: ["0129-4028510", "0129-2238510"] };
const marketing = { name: "Chander Kant Mer", role: "Marketing Manager", phones: [phone, secondaryPhone] };
const technical = { name: "Iliyas Masih", role: "Technical Expert", phones: ["+91 88605 22684"] };

export const site = {
  name: "PGI",
  fullName: "Pardeep Gear Industries",
  location: "N.I.T. Faridabad, Haryana, India",
  experienceYears: "30+",
  phone,
  secondaryPhone,
  whatsapp: phone,
  landlines,
  email: "pgi_1996@rediffmail.com",
  gstin: "06AZAPS7521B1ZO",
  contacts: ["Lakhbir Singh", "Chander Kant Mer"],
  owner,
  marketing,
  technical,
  people: [owner, marketing, technical],
  socials: [
    { label: "Instagram", url: "" },
    { label: "Facebook", url: "" },
    { label: "LinkedIn", url: "" },
    { label: "YouTube", url: "" },
  ],
  address:
    "56 D-1/4, Industrial Area (Near Oswal Electricals), N.I.T. Faridabad - 121001, Haryana, India",
  mapsUrl:
    "https://www.google.co.in/maps/place/56D,+Rajiv+Gandhi+Colony,+New+Janata+Colony,+Faridabad,+Haryana+121005/@28.3711799,77.2964918,21z/data=!4m6!3m5!1s0x390cdc1a3e4b8e6f:0xe0d2a57cf9a5f9fe!8m2!3d28.3713473!4d77.2964321!16s%2Fg%2F11l4qdl3zw?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  specialties: [
    "CNC Turning Components",
    "VMC Components",
    "Precision Gear Cutting",
    "Spiral Bevel Cutting",
    "Gear Teeth Hard & Ground",
  ],
};
export function whatsappUrl(requirement: string, number = site.whatsapp) {
  const clean = number.replace(/\D/g, "");
  return clean
    ? `https://wa.me/${clean}?text=${encodeURIComponent(`Hello PGI, I would like to discuss ${requirement}. Please share more information.`)}`
    : null;
}
export function pageHead(title: string, description: string, image?: string) {
  return {
    meta: [
      { title: `${title} | PGI — Pardeep Gear Industries` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | PGI` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://")
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}