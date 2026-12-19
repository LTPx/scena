import {
  AboutPageWp,
  ContactPageWp,
  LegalPageWp,
  NewsDetailWp,
  NewsPageWp,
  OutletPageWp,
  OutletProductWp,
  ProjectDetailWp,
  ProjectListItemWp,
  ProjectsPageWp,
  ServiceDetailWp,
  ServiceWp,
  ShowroomPageWp,
} from "../_interfaces/wordpress-components";
import { WordPressFrontendPage } from "../_interfaces/wordpress-page";
import { draftMode } from "next/headers";

export const WORDPRESS_API_URL = "https://staging.e-scena.com/wp-json";
type Locale = "en" | "es" | "de";

const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: "\u00a0",
};

function decodeEntities(str: string): string {
  if (typeof str !== "string") return str;

  return str.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] === "#") {
      const code =
        entity[1].toLowerCase() === "x"
          ? parseInt(entity.slice(2), 16)
          : parseInt(entity.slice(1), 10);
      return Number.isNaN(code) ? match : String.fromCodePoint(code);
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

function decodeHomeDifference(page: any) {
  const section = page?.acf?.home_information?.where_we_make_difference;
  if (!section) return;

  if (typeof section.title === "string") {
    section.title = decodeEntities(section.title);
  }

  if (Array.isArray(section.cards)) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    section.cards = section.cards.map((card: any) => ({
      ...card,
      title: decodeEntities(card.title ?? ""),
      description: decodeEntities(card.description ?? ""),
    }));
  }
}

const EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const toB64 = (s: string) => Buffer.from(s).toString("base64");

function obfuscateEmailsInHtml(html: string): string {
  if (!html) return html;

  const noAnchors = html.replace(
    /<a\b[^>]*href=["']mailto:([^"'?]+)[^"']*["'][^>]*>[\s\S]*?<\/a>/gi,
    (_m, email: string) =>
      `<span data-obf-email="${toB64(decodeURIComponent(email))}"></span>`,
  );

  return noAnchors.replace(
    EMAIL_RE,
    (email) => `<span data-obf-email="${toB64(email)}"></span>`,
  );
}

function obfuscateMailto(url: string): string {
  const u = (url ?? "").trim();
  return u.toLowerCase().startsWith("mailto:")
    ? "b64:" + Buffer.from(u).toString("base64")
    : u;
}

export async function getWordPressPage(
  page: string,
): Promise<WordPressFrontendPage> {
  const url = `${WORDPRESS_API_URL}/wp/v2/pages?slug=${page}`;
  console.log("url: ", url);
  const response = await fetch(url, {
    next: {
      revalidate: 60,
    },
  });
  const dataJson = await response.json();
  if (!response.ok) throw new Error(dataJson.message);
  return dataJson;
}

export async function getWordPressCustomPage(
  locale: "en" | "es" | "de",
  slug: string,
): Promise<WordPressFrontendPage> {
  const parentPages = {
    es: "spanish-pages",
    de: "german-pages",
    en: "english-pages",
  } as const;

  const parentPage = parentPages[locale];
  if (!parentPage) {
    throw new Error(`Locale inválido: "${locale}"`);
  }

  const url = `${WORDPRESS_API_URL}/custom/v1/page_by_slug?slug=${slug}&parent_slug=${parentPage}&lang=${locale}`;
  console.log("url custom page:", url);

  const response = await fetch(url, { next: { revalidate: 60 } });
  console.log("status custom page:", response.status);

  const page = await response.json();
  if (!response.ok) throw new Error(page.message);

  if (slug === "home") decodeHomeDifference(page);

  return page;
}

export async function getProjectsPage(locale: Locale): Promise<ProjectsPageWp> {
  const url = `${WORDPRESS_API_URL}/custom/v1/projects?lang=${locale}`;

  console.log("🌐 GET PROJECTS PAGE:", url);

  const res = await fetch(url, {
    next: { revalidate: 60 },
  });

  const json = await res.json();

  if (!res.ok) throw new Error(json.message);

  return json;
}

export async function getProjectDetail(
  locale: Locale,
  slug: string,
): Promise<ProjectDetailWp> {
  const base = `${WORDPRESS_API_URL}/custom/v1/project?slug=${slug}&lang=${locale}`;

  let isDraft = false;
  try {
    isDraft = (await draftMode()).isEnabled;
  } catch {}

  const res = isDraft
    ? await fetch(`${base}&preview=1`, {
        cache: "no-store",
        headers: {
          Authorization:
            "Basic " +
            Buffer.from(
              `${process.env.WP_APP_USER}:${process.env.WP_APP_PASSWORD}`,
            ).toString("base64"),
        },
      })
    : await fetch(base, { next: { revalidate: 60 } });

  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

export async function getPressPage(locale: Locale): Promise<NewsPageWp> {
  const res = await fetch(
    `${WORDPRESS_API_URL}/custom/v1/press?lang=${locale}`,
    {
      next: { revalidate: 60 },
    },
  );
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

export async function getPressDetail(
  locale: Locale,
  slug: string,
): Promise<NewsDetailWp> {
  const res = await fetch(
    `${WORDPRESS_API_URL}/custom/v1/press-item?slug=${slug}&lang=${locale}`,
    { next: { revalidate: 60 } },
  );
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

export async function getAboutPage(locale: Locale): Promise<AboutPageWp> {
  const page = await getWordPressCustomPage(locale, "about-us");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const a = (page as any).acf?.about_information;
  if (!a) throw new Error("about_information no encontrado");

  return {
    title: decodeEntities(a.title ?? ""),
    description: decodeEntities(a.description ?? ""),
    gallery: a.gallery ?? [],
    team_gallery: a.team_gallery ?? [],
    team: {
      description: decodeEntities(a.team?.description ?? ""),
      positions: (a.team?.positions ?? []).map(
        (p: { title: string }, i: number) => ({
          id: i + 1,
          title: decodeEntities(p.title ?? ""),
        }),
      ),
      cta_title: decodeEntities(a.team?.cta_title ?? ""),
      cta_label: decodeEntities(a.team?.cta_label ?? ""),
      cta_url: obfuscateMailto(a.team?.cta_url ?? ""),
    },
    differentiators: {
      title: decodeEntities(a.differentiators?.title ?? ""),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cards: (a.differentiators?.cards ?? []).map((card: any) => ({
        ...card,
        title: decodeEntities(card.title ?? ""),
        description: decodeEntities(card.description ?? ""),
      })),
    },
    partners: {
      description: decodeEntities(a.partners?.description ?? ""),
      partners: (a.partners?.partners ?? []).map(
        (
          p: {
            name: string;
            logo: AboutPageWp["partners"]["partners"][0]["logo"];
          },
          i: number,
        ) => ({
          id: i + 1,
          name: decodeEntities(p.name ?? ""),
          logo: p.logo,
        }),
      ),
    },
  };
}

export async function getShowroomsPage(
  locale: Locale,
): Promise<ShowroomPageWp> {
  const page = await getWordPressCustomPage(locale, "showrooms");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const s = (page as any).acf?.showroom_information;
  if (!s) throw new Error("showroom_information no encontrado");

  return {
    title: s.title ?? "",
    locations: (s.locations ?? []).map(
      (l: { label: string; contact: string; description: string }) => ({
        label: l.label ?? "",
        contact: obfuscateEmailsInHtml(l.contact ?? ""),
        description: obfuscateEmailsInHtml(l.description ?? ""),
      }),
    ),
    galleries: [s.gallery ?? [], s.gallery_mallorca ?? []],
  };
}

export async function getContactPage(locale: Locale): Promise<ContactPageWp> {
  const page = await getWordPressCustomPage(locale, "contact");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const c = (page as any).acf?.contact_information;
  if (!c) throw new Error("contact_information no encontrado");

  return {
    background_image: c.background_image ?? null,
    cta_url: obfuscateMailto(c.cta_url ?? ""),
    offices: (c.offices ?? []).map(
      (o: {
        label: string;
        address: string;
        phone: string;
        email: string;
        maps_url?: string;
      }) => ({
        label: o.label ?? "",
        address: o.address ?? "",
        phone: o.phone ?? "",
        email: Buffer.from(o.email ?? "").toString("base64"),
        maps_url: o.maps_url ?? "",
      }),
    ),
  };
}

export async function getOutletPage(locale: Locale): Promise<OutletPageWp> {
  const url = `${WORDPRESS_API_URL}/custom/v1/outlet?lang=${locale}`;
  console.log("🌐 GET OUTLET PAGE:", url);

  const res = await fetch(url, { next: { revalidate: 60 } });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

export async function getOutletDetail(
  locale: Locale,
  slug: string,
): Promise<OutletProductWp> {
  const url = `${WORDPRESS_API_URL}/custom/v1/outlet-product?slug=${slug}&lang=${locale}`;
  console.log("🌐 GET OUTLET DETAIL:", url);

  const res = await fetch(url, { next: { revalidate: 60 } });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

export async function getOutletProductsFull(
  locale: Locale,
): Promise<OutletProductWp[]> {
  const url = `${WORDPRESS_API_URL}/custom/v1/outlet-products-full?lang=${locale}`;
  console.log("🌐 GET OUTLET PRODUCTS FULL:", url);

  const res = await fetch(url, { next: { revalidate: 60 } });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

export async function getServicesPage(
  locale: Locale,
): Promise<{ services: ServiceWp[] }> {
  const url = `${WORDPRESS_API_URL}/custom/v1/services?lang=${locale}`;
  console.log("🌐 GET SERVICES PAGE:", url);

  const res = await fetch(url, { next: { revalidate: 60 } });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

export async function getServiceDetail(
  locale: Locale,
  slug: string,
): Promise<ServiceDetailWp> {
  const url = `${WORDPRESS_API_URL}/custom/v1/service?slug=${slug}&lang=${locale}`;
  console.log("🌐 GET SERVICE DETAIL:", url);

  const res = await fetch(url, { next: { revalidate: 60 } });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

export async function getFeaturedProjects(
  locale: Locale,
): Promise<{ projects: ProjectListItemWp[] }> {
  const url = `${WORDPRESS_API_URL}/custom/v1/featured-projects?lang=${locale}`;
  console.log("🌐 GET FEATURED PROJECTS:", url);

  const res = await fetch(url, { next: { revalidate: 60 } });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message);
  return json;
}

export type LegalSlug = "legal-notice" | "privacy-policy" | "cookie-policy";

export async function getLegalPage(
  locale: Locale,
  slug: LegalSlug,
): Promise<LegalPageWp> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const page: any = await getWordPressCustomPage(locale, slug);

  return {
    title: decodeEntities(page.title?.rendered ?? page.title ?? ""),
    content: obfuscateEmailsInHtml(
      page.content?.rendered ?? page.content ?? "",
    ),
    yoast_seo: page.yoast_seo,
  };
}
