import type { LegalPageWp } from "../../_interfaces/wordpress-components";
import ObfuscatedHtml from "../ObfuscatedHtml";

export default function LegalPage({ page }: { page: LegalPageWp }) {
  return (
    <main
      data-header-theme="light"
      className="min-h-screen w-full bg-[#F6F5F1] px-6 pb-24 pt-36 lg:px-10 lg:pt-[25px]"
    >
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-6">
        <h1 className="headline-1 mb-10 min-w-0 hyphens-auto break-words text-[#A89572] lg:sticky lg:top-[25px] lg:col-start-3 lg:col-span-2 lg:mb-0 lg:self-start">
          {page.title}
        </h1>
        <article className="legal-content min-w-0 lg:col-start-6 lg:col-end-12 lg:pt-[4px]">
          <ObfuscatedHtml html={page.content} />
        </article>
      </div>
    </main>
  );
}
