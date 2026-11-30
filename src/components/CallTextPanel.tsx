import { MessageSquare, Phone } from "lucide-react";
import { phone, smsHref, telHref } from "@/lib/site";

/*
  Short "call or text Jennifer" band, used above the forms on /contact/
  and /weddings/. `wide` puts the line and buttons side by side; `onInk`
  is the deep-wine version.
*/
export function CallTextPanel({ wide = false, onInk = false, className = "" }: { wide?: boolean; onInk?: boolean; className?: string }) {
  if (!phone) return null;
  const surface = onInk ? "bg-accent-deep text-on-ink border-transparent" : "bg-accent-tint border-line";
  const strong = onInk ? "text-white" : "text-ink";
  const secondary = onInk ? "btn text-white shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.55)] hover:bg-white/10" : "btn btn-secondary";
  const primary = onInk ? "btn bg-white text-accent-deep hover:bg-bg" : "btn btn-primary";

  return (
    <div
      className={`rounded-[1.5rem] border p-6 sm:p-8 ${surface} ${
        wide ? "lg:flex lg:items-center lg:justify-between lg:gap-12" : ""
      } ${className}`}
    >
      <p className={`text-xl font-semibold leading-snug sm:text-2xl ${strong}`}>
        Reach out to Jennifer by calling or texting{" "}
        <a href={telHref(phone)} className="whitespace-nowrap underline decoration-1 underline-offset-4">
          {phone}
        </a>
        .
      </p>
      <div className={`mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap ${wide ? "lg:mt-0 lg:shrink-0 lg:flex-nowrap" : ""}`}>
        <a href={telHref(phone)} className={primary}>
          <Phone aria-hidden size={18} strokeWidth={2} /> Call
        </a>
        <a href={smsHref(phone)} className={secondary}>
          <MessageSquare aria-hidden size={18} strokeWidth={2} /> Text
        </a>
      </div>
    </div>
  );
}
