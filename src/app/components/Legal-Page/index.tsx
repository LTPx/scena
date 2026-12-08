import type { LegalPageWp } from "../../_interfaces/wordpress-components";

export default function LegalPage({ page }: { page: LegalPageWp }) {
  return (
    <main
      data-header-theme="light"
      className="min-h-screen w-full bg-[#F6F5F1] px-6 pb-24 pt-36 md:px-10 md:pt-40"
    >
      <div className="mx-auto w-full max-w-[880px]">
        <h1 className="legal-title mb-10 md:mb-14">{page.title}</h1>
        <article
          className="legal-content"
          dangerouslySetInnerHTML={{ __html: page.content }}
        />
      </div>
    </main>
  );
}
