export const SITE = {
  name: "İMZA REKLAM",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://www.imzareklam.com"),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "merhaba@imzareklam.com",
  phone: process.env.NEXT_PUBLIC_PHONE ?? "+90 212 000 00 00",
  address: process.env.NEXT_PUBLIC_ADDRESS ?? "Karaköy, İstanbul",
  social: [
    { label: "Instagram", href: "https://instagram.com/" },
    { label: "Vimeo", href: "https://vimeo.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
  ],
};

export const telHref = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;
