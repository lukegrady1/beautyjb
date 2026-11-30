/*
  Price menu for /services/#prices.

  Source: Jennifer's email (Nov 27, 2026). She sent screenshots of POZA
  Salon's menu (Charlotte) and asked for the same setup and the same prices,
  every one of them "and up", with the final price set at the consultation.
  Women's Haircut $50+ is her own figure.

  Where POZA lists a range or two tiers (Certified Stylist / Owners), the
  lowest number is used as the starting price. Descriptions are written
  fresh, not copied from POZA. `price: null` = "Priced at consultation".
*/

export type PriceItem = { name: string; price: number | null; note?: string };
export type PriceGroup = { id: string; title: string; blurb?: string; items: PriceItem[] };

export const priceGroups: PriceGroup[] = [
  {
    id: "cuts",
    title: "Haircuts",
    blurb: "Cut dry and designed for your face shape.",
    items: [{ name: "Women's Haircut", price: 50, note: "Razor and texture cutting, finished with a shampoo and blow-dry." }],
  },
  {
    id: "color",
    title: "Single Color",
    blurb: "One color, applied all over or at the root.",
    items: [
      { name: "Single Process", price: 100, note: "Root coverage in a single shade." },
      { name: "Color Refresher", price: 30, note: "Color pulled through the mid-lengths and ends." },
      { name: "Toner", price: 30, note: "Corrects or softens tone after lightening." },
      { name: "Shadow Root", price: 50, note: "A deeper, blended root using two or more toners." },
      { name: "Glossing", price: 30, note: "A clear or tinted topcoat for shine." },
      { name: "Bleach on Scalp", price: 170, note: "Single-process lightening applied to the root area." },
    ],
  },
  {
    id: "foils",
    title: "Highlights & Foils",
    blurb: "Brightness and dimension, placed for your face and part.",
    items: [
      { name: "Face-Frame Highlight", price: 90, note: "4 to 6 foils to brighten around the face." },
      { name: "Partial Foil", price: 115, note: "Around the face and along the part line." },
      { name: "Full Foil", price: 150, note: "Face, part, both sides and the back." },
    ],
  },
  {
    id: "specialty",
    title: "Specialty Color",
    blurb: "Longer, more involved services. Priced once we've seen your hair.",
    items: [
      { name: "Platinum Card", price: null, note: "Every strand foiled, for going dark to light as quickly as possible." },
      { name: "Balayage", price: null, note: "Hand-painted lightening for a soft, customizable grow-out." },
      { name: "Ombré & Sombré", price: null, note: "Deeper roots melting into lighter ends." },
    ],
  },
  {
    id: "styling",
    title: "Styling & Updos",
    items: [
      { name: "Blowout & Style", price: 55 },
      { name: "Simple Updo", price: 85, note: "About 45 minutes. Best on hair washed the day before." },
      { name: "Intricate Updo", price: 100, note: "An hour or more. Best on hair washed the day before." },
    ],
  },
  {
    id: "smoothing",
    title: "Brazilian Straightening",
    blurb: "Smoother, shinier, more manageable hair.",
    items: [
      { name: "Short Hair", price: 210 },
      { name: "Medium Hair", price: 300 },
      { name: "Long Hair", price: 400 },
    ],
  },
  {
    id: "addons",
    title: "Luxury Add-Ons",
    blurb: "Add any of these to your appointment.",
    items: [
      { name: "10-Minute Head Massage", price: 20, note: "With steam therapy." },
      { name: "Deep Conditioning Treatment", price: 15 },
      { name: "Hair Mask", price: 20, note: "Hydrating, color-protecting or repairing." },
      { name: "Thermal Finishing", price: 25 },
      { name: "Elixir Treatment", price: 30 },
      { name: "Scalp & Hair Therapy", price: 35 },
      { name: "Bond-Building Treatment", price: 60 },
    ],
  },
];

export const formatPrice = (p: number | null) => (p == null ? "Priced at consultation" : `$${p}+`);
