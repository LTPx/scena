import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLegalPage, type LegalSlug } from "../../_services/api";
import LegalPage from ".";

type Locale = "en" | "es" | "de";
type Props = { params: Promise<{ locale: Locale }> };

export function createLegalRoute(slug: LegalSlug) {
  async function load(locale: Locale) {
    try {
      return await getLegalPage(locale, slug);
    } catch {
      return null;
    }
  }

  async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { locale } = await params;
    const page = await load(locale);
    if (!page) return {};
    return {
      title: page.yoast_seo?.seo_title || page.title,
      description: page.yoast_seo?.seo_desc,
    };
  }

  async function Page({ params }: Props) {
    const { locale } = await params;
    const page = await load(locale);
    if (!page) notFound();
    return <LegalPage page={page} />;
  }

  return { generateMetadata, Page };
}
