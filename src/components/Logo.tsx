import Image from "next/image";
import { site } from "@/content/site.config";

/*
  The Beauty by JB wordmark (public/images/beauty-by-jb-logo.webp, 893×264).
  The artwork is dark ink on a light ground, so on dark surfaces it sits in a
  light pill (see Footer).
*/
/**
 * `compact` = the header size: as wide as the phone header allows next to the
 * "Request Appointment" button (screen width − 232px), capped at 124px on phones and 176px from 640px up.
 * The mobile menu uses the same prop, so the logo never changes size between them.
 */
export function Logo({ compact = false, priority = false, className = "" }: { compact?: boolean; priority?: boolean; className?: string }) {
  return (
    <span className={`flex items-center ${className}`}>
      <Image
        src="/images/beauty-by-jb-logo.webp"
        alt={`Beauty by JB Hair Design, ${site.owner}`}
        width={893}
        height={264}
        priority={priority}
        sizes="200px"
        className={compact ? "h-auto w-[min(124px,calc(100vw-232px))] sm:w-[176px]" : "h-12 w-auto"}
      />
    </span>
  );
}
