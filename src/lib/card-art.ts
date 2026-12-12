/**
 * Card art, stored in public/cards at 1600×1009 (the ID-1 card ratio).
 *
 * Each image was made from the issuer's own art plus every other clean copy
 * we could find: the copies were aligned, their colours matched, and the
 * tones averaged across copies while fine detail came from the sharpest one.
 * Small sources were upscaled 4x with Real-ESRGAN first. Sample cardholder
 * names printed on the issuers' marketing art were removed, so no card shows
 * a person's name. The art belongs to each issuer and is shown only to
 * identify the card; get permission or a licensed source before a public
 * launch. Cards without art fall back to the drawn card face.
 */
const LOCAL = [
  "amex-gold", "amex-green", "amex-plat", "apple", "bce", "bcp", "boa-cc",
  "cff", "cfr", "cfu", "citi-custom", "citi-dc", "citi-premier", "citi-strata",
  "citi-strata-elite", "costco", "csp", "csr", "discover-it", "discover-miles",
  "discover-student", "fidelity", "prime-visa", "quicksilver", "quicksilver-one",
  "robinhood-gold", "savor", "target-circle", "usb-altgo", "usb-cashplus",
  "usb-connect", "venture", "venture-one", "venture-x", "wf-active",
  "wf-autograph", "wf-journey",
];

/** Cards that share another card's art on the issuer's own page. */
const SAME_ART: Record<string, string> = {
  "qs-secured": "quicksilver",
  "discover-secured": "discover-it",
  "savor-student": "savor",
};

export const CARD_ART: Record<string, string> = {
  ...Object.fromEntries(LOCAL.map((id) => [id, `/cards/${id}.webp`])),
  ...Object.fromEntries(Object.entries(SAME_ART).map(([id, from]) => [id, `/cards/${from}.webp`])),
};

export function cardArt(id: string): string | undefined {
  return CARD_ART[id];
}
