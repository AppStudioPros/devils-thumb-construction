/**
 * Central site configuration — single source of truth for SEO, schema, and metadata.
 * Only include verified facts. Never invent values.
 */

export const mailingAddress = {
  streetAddress: "14143 Denver West Parkway, Suite 100 #3002",
  addressLocality: "Golden",
  addressRegion: "CO",
  postalCode: "80401",
  addressCountry: "US",
} as const;

export const mailingCityLine = `${mailingAddress.addressLocality}, ${mailingAddress.addressRegion} ${mailingAddress.postalCode}`;
export const mailingAddressText = `${mailingAddress.streetAddress}, ${mailingCityLine}`;

export const siteConfig = {
  name: "Devils Thumb Construction",
  url: "https://www.devilsthumbconstruction.com",
  description:
    "Residential and light commercial construction across the Colorado Front Range. Design-build, custom homes, remodels, additions, garages, ADUs, concrete, excavation, and more.",
  phone: "720-322-6899",
  phoneE164: "+17203226899",
  email: "j.kennedy@devilsthumbconstruction.com",
  logo: "https://www.devilsthumbconstruction.com/images/logo.png",
  /** Communities listed in the site footer — verified */
  serviceAreas: [
    "Denver",
    "Lakewood",
    "Golden",
    "Arvada",
    "Westminster",
    "Thornton",
    "Broomfield",
    "Boulder",
    "Longmont",
    "Louisville",
    "Superior",
    "Erie",
    "Evergreen",
    "Conifer",
    "Morrison",
    "Idaho Springs",
  ],
} as const;
