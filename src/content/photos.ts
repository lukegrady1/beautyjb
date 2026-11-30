/*
  Named page photos. Empty `src` = labelled grey placeholder.
  When Jennifer's photos arrive, save them under /public/images/... with
  descriptive file names (e.g. /images/about/jennifer-bauduin-hair-designer.webp)
  and fill in src + real width/height.
*/
import { ig } from "./instagram";
import type { Photo } from "./services";

const ph = (label: string, alt: string, width = 800, height = 1000): Photo => ({ src: "", label, alt, width, height });

const real = (src: string, alt: string, width: number, height: number): Photo => ({ src, label: alt, alt, width, height });

const jennifer = real(
  "/images/about/jennifer-bauduin-hair-designer.webp",
  "Jennifer Bauduin, hair designer and owner of Beauty JB, with long dark curls",
  1350,
  1800,
);

/** Jennifer's real work (from the client's Drive, Nov 2026). */
export const work = {
  pearlPins: real("/images/weddings/updo-pearl-pins.webp", "Low curled updo with pearl pins and a fine braid, by Beauty JB", 1056, 1600),
  pearlPinsMirror: real("/images/weddings/updo-pearl-pins-mirror.webp", "Curled updo with pearl pins, seen from behind in the studio", 1209, 1600),
  chignon: real("/images/weddings/updo-curled-chignon.webp", "Curled chignon with a braided accent, by Beauty JB", 1209, 1600),
  braidedCrown: real("/images/weddings/updo-braided-crown.webp", "Braided crown flowing into a soft curled updo, by Beauty JB", 1209, 1600),
  braidSide: real("/images/weddings/updo-braid-side.webp", "Double braid sweeping into a curled updo, styled in the Beauty JB studio", 1209, 1600),
  brideFamily: real("/images/weddings/bride-with-family.webp", "Bride in a lace gown with her mother and family on the wedding day", 1097, 1600),
  ceremony: real("/images/weddings/bride-outdoor-ceremony.webp", "Bride with a textured updo at an outdoor autumn ceremony", 812, 1600),
  // Second Drive set (Jennifer's picks for the front page, Nov 2026)
  auburnRinglets: real("/images/work/auburn-ringlet-curls-half-up.webp", "Long auburn hair in defined ringlet curls with a braided half-up crown, by Beauty JB", 649, 874),
  blondeBouncyCurls: real("/images/work/blonde-balayage-bouncy-curls.webp", "Long blonde balayage styled in bouncy, glossy curls, by Beauty JB", 665, 881),
  dimensionalBlonde: real("/images/work/dimensional-blonde-layers.webp", "Dimensional blonde highlights on soft, curled layers, by Beauty JB", 665, 881),
  blondeVoluminous: real("/images/work/blonde-voluminous-curls.webp", "Shoulder-length blonde balayage with full, voluminous curls, by Beauty JB", 402, 462),
  copperBlonde: real("/images/work/copper-blonde-long-curls.webp", "Long copper hair with golden blonde ribbons in loose curls, by Beauty JB", 649, 874),
  jeweledComb: real("/images/weddings/textured-updo-jeweled-comb.webp", "Textured curled updo finished with a jeweled comb, by Beauty JB", 649, 874),
};

export const photos = {
  // Home hero: the curl photos Jennifer picked for the front page (Drive, Nov 2026).
  hero: work.auburnRinglets,
  heroSecond: work.blondeBouncyCurls,
  heroThird: work.pearlPins, // same as the first Weddings hero photo
  portrait: jennifer,
  david: ph("PHOTO: David", "David, hair designer at the Beauty JB studio", 800, 800),
  studio: [
    real("/images/studio/studio-styling-chair.webp", "White tufted styling chair at the Beauty JB studio in Raleigh", 649, 874),
    real("/images/studio/studio-chair-and-shampoo-bowl.webp", "Styling chair and shampoo bowl inside the Beauty JB studio", 649, 874),
    real("/images/studio/studio-shampoo-station.webp", "Shampoo station and color cart at the Beauty JB studio", 649, 874),
    real("/images/studio/studio-dryer-corner.webp", "Hooded dryer and product cabinet in the Beauty JB studio", 649, 874),
  ],
  // Generic stock shots, one per step (free Unsplash licence). Swap for studio photos when we have them.
  experience: [
    real("/images/experience/consultation-at-the-chair.webp", "Hair designer talking through a new look with a client in the chair", 1200, 900),
    real("/images/experience/color-foil-application.webp", "Hair color being painted onto foils during a highlight service", 1200, 900),
    real("/images/experience/precision-dry-cut.webp", "Shears cutting a precise line in dry, straight hair", 1200, 900),
    real("/images/experience/blow-dry-finish.webp", "Stylist finishing a client's bob with a round brush and blow-dryer", 1200, 900),
  ],
  weddingFeature: work.pearlPins,
  inStudio: ig.braidedUpdo,
  atVenue: work.ceremony,
};
