/*
  Weddings content. Never call the packages a "collection" (client request).
  Empty price = "Inquire" (or hidden for single services). Package lines
  that still say TODO are skipped on the page.
*/
import { ig, igWork } from "./instagram";
import { work } from "./photos";
import type { Photo } from "./services";

export type WeddingPackage = {
  name: string;
  includes: string[];
  partySize: string;
  location: string;
  price: string;
  refreshments: boolean;
};

export const weddings = {
  // true = show the highlights panel ("reach out to plan your package") instead of priced package cards.
  // Client call (Nov 2026): packages don't list a price; people reach out to plan them.
  packagesComingSoon: true,
  packagesLabel: "Wedding Day Packages", // never "collection"; TODO: confirm final package label
  pricingNote: "Priced per service. Every price is a starting price, confirmed when we plan your day.",
  // Priced per service, all "and up" (same figures as /services/#prices, from the price screenshots Jennifer sent).
  // Makeup has no price yet: its card shows just "Per person".
  services: [
    { name: "Updo", title: "Updos", per: "Per updo, starting at", blurb: "Classic, romantic or modern, pinned to last through the last dance.", price: "$85+", note: "Simple updo $85+ · Intricate updo $100+" },
    { name: "Blowout", title: "Blowouts", per: "Per blowout, starting at", blurb: "Smooth, full, camera-ready hair for the bride, the party and the moms.", price: "$55+", note: "Blowout & style" },
    { name: "Makeup", title: "Makeup", per: "Per person", blurb: "Polished makeup that looks like you on your best day, in person and in photos.", price: "", note: "" },
  ],
  // Bridal party package highlights, shown in the packages panel.
  packageHighlights: [
    "The bride plus up to six bridesmaids, all done in one day",
    "In the studio or on-site at your church or venue",
    "Refreshments for the party, provided by Jennifer",
  ],
  packages: [
    { name: "The Bride", includes: ["TODO"], partySize: "1", location: "Studio or on-site", price: "", refreshments: false },
    { name: "The Bridal Party", includes: ["TODO"], partySize: "Bride + up to 6", location: "Studio or on-site", price: "", refreshments: true },
    { name: "The Full Day", includes: ["TODO"], partySize: "TODO", location: "On-site", price: "", refreshments: true },
  ] as WeddingPackage[], // TODO: wedding package details + pricing
  travelNote: "Travel fee applies for venue visits.", // TODO confirm
  heroImage: ig.halfUpBlondeWaves,
  // Every updo and curl photo lives here (client brief).
  gallery: [
    work.pearlPins,
    work.auburnRinglets,
    work.braidedCrown,
    work.blondeBouncyCurls,
    work.ceremony,
    work.jeweledComb,
    work.chignon,
    work.copperBlonde,
    work.braidSide,
    work.blondeVoluminous,
    work.brideFamily,
    work.pearlPinsMirror,
    ig.brightBlondeCurls,
    ...igWork.filter((p) => p.category === "weddings"),
  ] as Photo[],
};

export const weddingServiceOptions = ["Updo", "Blowout", "Makeup", "Trial"];
