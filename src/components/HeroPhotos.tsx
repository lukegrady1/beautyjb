import type { Photo as PhotoT } from "@/content/services";
import { Photo } from "./Photo";

/* Homepage hero photo arrangements. */
export type HeroLayout = "diagonal" | "feature" | "arch" | "overlap";

const tile = "placeholder-tile border border-line shadow-lift";

export function HeroPhotos({ photos, layout }: { photos: [PhotoT, PhotoT, PhotoT]; layout: HeroLayout }) {
  const [a, b, c] = photos;

  if (layout === "feature") {
    // One tall feature photo, two smaller ones stacked beside it.
    return (
      <div className="mx-auto grid w-full max-w-md grid-cols-[1.35fr_1fr] gap-3 sm:max-w-lg sm:gap-4 lg:max-w-none">
        <Photo photo={a} priority className={`${tile} row-span-2 h-full rounded-[1.75rem] sm:rounded-[2rem]`} sizes="(min-width: 1024px) 26vw, 55vw" />
        <Photo photo={b} priority className={`${tile} aspect-square rounded-[1.25rem] sm:rounded-[1.5rem]`} sizes="(min-width: 1024px) 18vw, 40vw" />
        <Photo photo={c} priority className={`${tile} aspect-square rounded-[1.25rem] sm:rounded-[1.5rem]`} sizes="(min-width: 1024px) 18vw, 40vw" />
      </div>
    );
  }

  if (layout === "arch") {
    // Middle photo raised and larger, outer two lower: a soft arch.
    return (
      <div className="mx-auto grid w-full max-w-md grid-cols-[1fr_1.25fr_1fr] items-center gap-2.5 sm:max-w-lg sm:gap-4 lg:max-w-none">
        <Photo photo={a} priority className={`${tile} mt-10 aspect-[3/4] rounded-[1.25rem] sm:rounded-[1.75rem]`} sizes="(min-width: 1024px) 14vw, 30vw" />
        <Photo photo={b} priority className={`${tile} aspect-[3/4] rounded-[1.5rem] sm:rounded-[2rem]`} sizes="(min-width: 1024px) 18vw, 38vw" />
        <Photo photo={c} priority className={`${tile} mt-10 aspect-[3/4] rounded-[1.25rem] sm:rounded-[1.75rem]`} sizes="(min-width: 1024px) 14vw, 30vw" />
      </div>
    );
  }

  if (layout === "overlap") {
    // Fanned, overlapping cards with a slight tilt, like prints on a table.
    return (
      <div className="relative mx-auto aspect-[6/5] w-full max-w-md sm:max-w-lg lg:max-w-none">
        <Photo photo={a} priority className={`${tile} absolute left-0 top-[8%] w-[44%] -rotate-6 aspect-[4/5] rounded-[1.5rem]`} sizes="(min-width: 1024px) 20vw, 44vw" />
        <Photo photo={c} priority className={`${tile} absolute right-0 top-[8%] w-[44%] rotate-6 aspect-[4/5] rounded-[1.5rem]`} sizes="(min-width: 1024px) 20vw, 44vw" />
        <Photo photo={b} priority className={`${tile} absolute left-1/2 top-0 z-10 w-[50%] -translate-x-1/2 aspect-[4/5] rounded-[1.75rem]`} sizes="(min-width: 1024px) 23vw, 50vw" />
      </div>
    );
  }

  // "diagonal": three portraits stepping down left to right.
  return (
    <div className="mx-auto grid w-full max-w-md grid-cols-3 items-start gap-2.5 sm:max-w-lg sm:gap-4 lg:max-w-none">
      {[a, b, c].map((photo, i) => (
        <Photo
          key={photo.src}
          photo={photo}
          priority
          className={`${tile} aspect-[4/5] rounded-[1.25rem] sm:rounded-[1.75rem] ${["", "mt-6 sm:mt-10", "mt-12 sm:mt-20"][i]}`}
          sizes="(min-width: 1024px) 15vw, 31vw"
        />
      ))}
    </div>
  );
}
