export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://blog.voon.fi";

export const siteName = "VOON IQ Blogi";

export const authorLinkedIn = "https://www.linkedin.com/in/cenk-yakinlar-7417385b/";

export const authorPhoto = "/images/cenk-yakinlar.jpg";

export const company = {
  legalName: "VOON IQ Oy",
  businessId: "3670118-3",
  email: "info@voon.fi",
  url: "https://voon.fi"
};

export const companySocials = [
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/vooniqoy" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/vooniqoy/" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@voon-iq" }
] as const;

export const products = [
  { label: "SkillPath", href: "https://tyo.voon.fi" },
  { label: "Talent Factory", href: "https://worklife.voon.fi" },
  { label: "BizPulse", href: "https://biz.voon.fi" }
];

const organizationId = `${company.url}/#organization`;

export const organizationJsonLd = {
  "@type": "Organization",
  "@id": organizationId,
  name: "VOON IQ",
  legalName: company.legalName,
  url: company.url,
  email: company.email,
  logo: { "@type": "ImageObject", url: `${siteUrl}/brand/voon-logo-color.png` },
  sameAs: companySocials.map((s) => s.href)
};

export const authorJsonLd = {
  "@type": "Person",
  "@id": `${siteUrl}/#cenk-yakinlar`,
  name: "Cenk Yakinlar",
  jobTitle: "Founder & CEO",
  image: `${siteUrl}${authorPhoto}`,
  url: `${siteUrl}/fi/about`,
  sameAs: [authorLinkedIn],
  worksFor: { "@id": organizationId }
};
