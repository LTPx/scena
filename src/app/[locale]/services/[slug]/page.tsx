import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getServiceDetail } from "@/app/_services/api";
import { buildMetadata } from "@/app/_services/seo";
import ServiceDetailPage from "@/app/components/Service-Detail-Page";
import { getCorrectServiceSlug } from "@/app/components/Header/navItems";

type Locale = "en" | "es" | "de";

type Props = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;

  if (getCorrectServiceSlug(slug, locale)) return {};

  try {
    const data = await getServiceDetail(locale, slug);
    return buildMetadata(data.yoast_seo, {
      locale,
      path: `/services/${slug}`,
      fallbackImage: data.image?.url,
      hreflang: false,
    });
  } catch {
    return {};
  }
}

async function Page({ params }: Props) {
  const { locale, slug } = await params;

  const correct = getCorrectServiceSlug(slug, locale);
  if (correct) permanentRedirect(`/${locale}/services/${correct}`);

  let data;
  try {
    data = await getServiceDetail(locale, slug);
  } catch {
    notFound();
  }

  return <ServiceDetailPage data={data} />;
}

export default Page;
