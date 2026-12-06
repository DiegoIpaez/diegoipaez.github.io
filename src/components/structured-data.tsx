import { PROFILE, SITE_URL } from "@/utils/constants/profile.constant";
import { SEO } from "@/utils/constants/seo.constant";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PROFILE_PAGE_ID = `${SITE_URL}/#profilepage`;

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: PROFILE.name,
      alternateName: [...PROFILE.alternateNames],
      givenName: PROFILE.firstName,
      familyName: PROFILE.lastName,
      jobTitle: PROFILE.role,
      description: SEO.description,
      url: SITE_URL,
      image: `${SITE_URL}/assets/icons/pwa/pwa-512x512.png`,
      email: `mailto:${PROFILE.email}`,
      sameAs: [PROFILE.github, PROFILE.linkedin],
      knowsAbout: [...SEO.knowsAbout],
      knowsLanguage: ["es-AR", "en"],
      nationality: {
        "@type": "Country",
        name: "Argentina",
      },
      worksFor: {
        "@type": "Organization",
        name: PROFILE.company,
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: PROFILE.education,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: PROFILE.city,
        addressRegion: PROFILE.region,
        addressCountry: PROFILE.country,
      },
      hasOccupation: {
        "@type": "Occupation",
        name: SEO.occupation.name,
        occupationalCategory: SEO.occupation.category,
        skills: [...SEO.knowsAbout],
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SEO.siteName,
      description: SEO.description,
      inLanguage: "es-AR",
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": PROFILE_PAGE_ID,
      url: SITE_URL,
      name: SEO.title,
      description: SEO.description,
      inLanguage: "es-AR",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": PERSON_ID },
    },
  ],
};

export default function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c"),
      }}
    />
  );
}
