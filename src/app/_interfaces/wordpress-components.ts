import { ImageAcf } from "./wordpress-page";

export interface HeroItemWp {
  files: ImageAcf;
}

export interface HomePageWp {
  hero_page: HeroItemWp[];
  intro_description: DescriptionWp;
  our_services: ServiceWp[];
  gallery: GalleryHomeWp[];
  where_we_make_difference: WhereWeMakeDifferenceWp;
  projects: ProjectHomeWp[];
  visit_us_description: DescriptionWp;
}

export interface MediaFileWp {
  url: string;
  type: "video" | "image";
}

export interface ServiceWp {
  slug: string;
  label: string;
  title: string;
  description: string;
  image: ImageAcf;
}

export interface ServiceNavItemWp {
  label: string;
  slug: string;
}

export interface ServiceDetailWp {
  slug: string;
  label: string;
  title: string;
  description: string;
  expanded_content: string;
  image: ImageAcf;
  services_nav: ServiceNavItemWp[];
  yoast_seo?: YoastSeoWp;
}

export type GalleryAspectWp = "auto" | "landscape" | "portrait" | "square";

export interface GalleryHomeWp {
  image: ImageAcf;
  aspect?: GalleryAspectWp;
}

export interface DifferenceCardWp {
  number: string;
  title: string;
  description: string;
  icon: ImageAcf;
}

export interface WhereWeMakeDifferenceWp {
  title: string;
  cards: DifferenceCardWp[];
}

export interface ProjectHomeWp {
  project: string;
  slug: string;
  title: string;
  feature_image: ImageAcf;
  categories: ProjectCategoryWp[];
}

export interface ProjectCategoryWp {
  id: number;
  name: string;
  slug: string;
}

export interface DescriptionWp {
  description: string;
}

export interface ShowroomLocationWp {
  label: string;
  contact: string;
  description: string;
}

export interface ShowroomPageWp {
  title: string;
  locations: ShowroomLocationWp[];
  galleries: GalleryHomeWp[][];
}

export interface ContactOfficeWp {
  label: string;
  address: string;
  phone: string;
  email: string;
  maps_url?: string;
}

export interface ContactPageWp {
  background_image: ImageAcf;
  offices: ContactOfficeWp[];
  cta_url: string;
}

export interface NewsItemWp {
  id: number;
  title: string;
  slug: string;
}

export interface NewsPageWp {
  title: string;
  news: NewsItemWp[];
  yoast_seo?: YoastSeoWp;
}

export interface MediaImageWp {
  url: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface NewsParagraphBlockWp {
  type: "paragraph";
  text: string;
}

export interface NewsImageBlockWp {
  type: "image";
  image: MediaImageWp;
}

export interface NewsQuoteBlockWp {
  type: "quote";
  text: string;
}

export type NewsContentBlockWp =
  | NewsParagraphBlockWp
  | NewsImageBlockWp
  | NewsQuoteBlockWp;

export interface NewsVideoWp {
  url: string;
  poster?: MediaImageWp;
}

export interface NewsDetailWp {
  id: number;
  slug: string;
  category: string;
  number: string;
  title: string;
  hero_image: MediaImageWp;
  video?: NewsVideoWp;
  content: NewsContentBlockWp[];
  yoast_seo?: YoastSeoWp;
}

export interface ProjectFilterWp {
  label: string;
  slug: string;
}

export interface ProjectListItemWp extends ProjectHomeWp {
  slug: string;
}

export interface ProjectsPageWp {
  title: string;
  filters: ProjectFilterWp[];
  projects: ProjectListItemWp[];
  yoast_seo?: YoastSeoWp;
}

export interface ProjectMetaItemWp {
  label: string;
  value: string;
}

export interface ProjectImageBlockWp {
  type: "image";
  orientation: "vertical" | "horizontal";
  image: ImageAcf;
  start_col: number;
}

export type ProjectContentBlockWp = ProjectImageBlockWp;

export interface ProjectHeroVideoWp {
  url: string;
}

export interface ProjectDetailWp {
  slug: string;
  title: string;
  categories: ProjectCategoryWp[];
  hero_image: ImageAcf;
  hero_video?: ProjectHeroVideoWp | null;
  hero_video_mobile?: ProjectHeroVideoWp | null;
  hero_video_poster?: ImageAcf | null;
  information: ProjectMetaItemWp[];
  headline: string;
  description: string;
  content: ProjectContentBlockWp[];
  other_projects: ProjectHomeWp[];
  yoast_seo?: YoastSeoWp;
}

export interface AboutTeamPositionWp {
  id: number;
  title: string;
}

export interface AboutTeamWp {
  description: string;
  positions: AboutTeamPositionWp[];
  cta_title: string;
  cta_label: string;
  cta_url: string;
}

export interface AboutDifferentiatorCardWp {
  title: string;
  description: string;
  icon: ImageAcf;
}

export interface AboutDifferentiatorsWp {
  title: string;
  cards: AboutDifferentiatorCardWp[];
}

export interface PartnerWp {
  id: number;
  name: string;
  logo: ImageAcf;
}

export interface AboutPartnersWp {
  description: string;
  partners: PartnerWp[];
}

export interface AboutPageWp {
  title: string;
  description: string;
  gallery: GalleryHomeWp[];
  team_gallery: GalleryHomeWp[];
  team: AboutTeamWp;
  differentiators: AboutDifferentiatorsWp;
  partners: AboutPartnersWp;
}

export interface OutletCategoryWp {
  label: string;
  slug: string;
}

export interface OutletProductWp {
  id: number;
  slug: string;
  name: string;
  category: string;
  original_price: string;
  outlet_price: string;
  image: ImageAcf;
  payment_link: string;
  is_available: boolean;

  color_name?: string;
  description?: string;
  note?: string;
  gallery?: ImageAcf[];
  yoast_seo?: YoastSeoWp;
}

export interface OutletPageWp {
  label: string;
  title: string;
  description: string;
  categories: OutletCategoryWp[];
  products: OutletProductWp[];
  yoast_seo?: YoastSeoWp;
}

export interface LegalPageWp {
  title: string;
  content: string;
  yoast_seo?: YoastSeoWp;
}

export interface YoastSeoWp {
  seo_title: string;
  seo_desc: string;
  seo_canonical?: string;
  seo_robots?: { index?: string; follow?: string };
  og_title?: string;
  og_desc?: string;
  og_image?: string;
  twitter_title?: string;
  twitter_desc?: string;
  twitter_image?: string;
}
