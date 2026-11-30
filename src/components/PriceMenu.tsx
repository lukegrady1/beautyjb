import { formatPrice, priceGroups } from "@/content/prices";
import { site } from "@/content/site.config";

/*
  Full price menu (Stevie Cain's group cards): one card per category,
  name + starting price on each line, short note underneath. Two masonry
  columns on desktop so short and long groups pack together.
*/
export function PriceMenu() {
  return (
    <div className="gap-5 sm:columns-2 lg:gap-6">
      {priceGroups.map((g) => (
        <div key={g.id} className="card mb-5 break-inside-avoid p-6 sm:p-7 lg:mb-6" data-reveal>
          <h3 className="h3 !text-[24px]">{g.title}</h3>
          {g.blurb && <p className="mt-1 text-sm">{g.blurb}</p>}
          <ul className="mt-5">
            {g.items.map((i) => (
              <li key={i.name} className="border-t border-line py-3.5 first:border-t-0 first:pt-0">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold text-ink">{i.name}</span>
                  <span
                    className={`shrink-0 text-right tabular-nums ${i.price == null ? "text-sm text-ink-soft" : "font-semibold text-accent"}`}
                  >
                    {formatPrice(i.price)}
                  </span>
                </div>
                {i.note && <p className="mt-0.5 text-sm leading-snug">{i.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <p className="break-inside-avoid text-sm" data-reveal>
        {site.clientele}
      </p>
    </div>
  );
}
