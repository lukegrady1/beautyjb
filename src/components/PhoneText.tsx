import { Fragment, type ReactNode } from "react";

// US numbers as the copy writes them: (555) 555-5555, 555-555-5555, 555.555.5555.
const PHONE = /(\(?\b\d{3}\)?[-. ]\d{3}[-. ]\d{4}\b)/g;

/**
 * Returns the text with every phone number in it as a tel: link, so numbers in
 * body copy are tappable like the site's call buttons. The link carries no
 * styling of its own (it inherits color and decoration), so the text looks the
 * same as before. Clicks are counted by the site-wide phone_click listener.
 */
export function linkPhones(text: string): ReactNode {
  const parts = text.split(PHONE);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={`tel:+1${part.replace(/\D/g, "")}`}>
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}
