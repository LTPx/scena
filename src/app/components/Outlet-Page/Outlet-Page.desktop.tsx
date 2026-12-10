"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import Grid, { COLS, colSpanWidth, GRID_MARGIN_PX } from "../layout/Grid";
import { Link } from "@/navigation";
import { OutletPageWp } from "@/app/_interfaces/wordpress-components";

interface Props {
  data: OutletPageWp;
}

export default function OutletPageDesktop({ data }: Props) {
  const t = useTranslations("Outlet");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    if (!activeCategory) return data.products;
    return data.products.filter((p) => p.category === activeCategory);
  }, [activeCategory, data.products]);

  return (
    <div data-header-theme="light" className="relative z-0 pt-[25px] pb-[80px]">
      <Grid>
        <span className={`${COLS.outletLabel} headline-1 text-[#A89572]`}>
          {data.label}
        </span>

        <div className={`${COLS.outletContent} flex flex-col`}>
          <h1
            style={{ width: colSpanWidth(6) }}
            className="whitespace-pre-line headline-1 text-[#A89572]"
          >
            {data.title}
          </h1>

          <div
            style={{ width: colSpanWidth(6) }}
            className="whitespace-pre-line font-[Gellix] text-[16px] font-normal not-italic leading-[135%] tracking-[0%] text-[#A89572] mt-[30px]"
            dangerouslySetInnerHTML={{ __html: data.description }}
          />

          <div className="flex flex-wrap gap-3 mt-[20px]">
            {data.categories.map((category) => {
              const isActive = activeCategory === category.slug;
              return (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() =>
                    setActiveCategory(isActive ? null : category.slug)
                  }
                  className={`btn-gellix ${
                    isActive ? "btn-gellix-active" : "btn-gellix-default"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>
      </Grid>

      <div
        style={{ paddingInline: GRID_MARGIN_PX }}
        className="mt-10 grid grid-cols-2 gap-[24px] lg:grid-cols-4"
      >
        {filteredProducts.map((product) => (
          <Link
            key={product.id}
            href={`/outlet/${product.slug}`}
            className="group flex min-w-0 flex-col bg-white focus-visible:outline-none"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={product.image.url}
                alt={product.image.alt || product.name}
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-contain p-8 motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
              />
            </div>

            <div className="flex flex-col gap-1 px-[20px] pb-[20px]">
              <p className="font-sans text-[16px] font-normal leading-[135%] text-[#A89572] underline decoration-transparent decoration-[0.5px] underline-offset-4 transition-[text-decoration-color] duration-500 group-hover:decoration-[#A89572] group-focus-visible:decoration-[#A89572]">
                {product.name}
              </p>
              <p className="font-sans text-[16px] font-normal leading-[135%] text-[#A89572] opacity-50 transition-opacity duration-500 group-hover:opacity-80">
                <span className="line-through">
                  {t("original")} {product.original_price}
                </span>{" "}
                | {t("outlet")} {product.outlet_price}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
