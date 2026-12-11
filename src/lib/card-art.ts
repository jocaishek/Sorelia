/**
 * Official card art. Cards whose issuers only publish small images were
 * upscaled 4x with Real-ESRGAN and saved in public/cards; the rest load from
 * the issuer or NerdWallet. Official card art, loaded straight from each bank's website (nothing is
 * stored in this project). The art belongs to each issuer and is shown only to
 * identify the card. Some images come from NerdWallet's copy of the issuer art,
 * which is larger than what the issuers publish. Apple Card and Altitude Go are left out: their official
 * images are a tilted photo and a vertical card, which don't fit a flat card slot. Get permission or a licensed source before a public launch.
 * These links can break when a bank updates its site; cards without art, or
 * whose image fails, fall back to the drawn card face.
 */
export const CARD_ART: Record<string, string> = {
  csp: "/cards/csp.webp",
  csr: "https://www.chase.com/content/dam/unified-assets/sapphire-cards/personal/reserve/Reserve-1026-Unifed.png",
  cfu: "https://www.chase.com/content/dam/unified-assets/card-art/chase-freedom/freedom-unlimited/card_freedomUtld_V.png",
  "prime-visa": "https://upgradedpoints.com/wp-content/uploads/2021/03/amazon-prime-rewards-visa-signature-card.png",
  "amex-gold": "/cards/amex-gold.webp",
  "amex-plat": "/cards/amex-plat.webp",
  bcp: "/cards/bcp.webp",
  bce: "/cards/bce.webp",
  "citi-dc": "/cards/citi-dc.webp",
  costco: "https://www.nerdwallet.com/cdn/images/marketplace/credit_cards/55e47fc1-e5b0-4006-b969-d6cf8c24c80f/b60634a081f84e0e3629c4404c542557c5ce9531825352d66c3075e2d6f3656e.jpg",
  savor: "https://upgradedpoints.com/wp-content/uploads/2024/10/new-Savor-card-art.png",
  "venture-x": "https://ecm.capitalone.com/WCM/card/products/venturex-cg-static-card-1000x630-2.png",
  venture: "/cards/venture.webp",
  "wf-active": "https://upgradedpoints.com/wp-content/uploads/2023/04/wells-fargo-active-cash-card-art.png",
  "wf-autograph": "/cards/wf-autograph.webp",
  "boa-cc": "/cards/boa-cc.webp",
  "discover-it": "/cards/discover-it.webp",
  "amex-green": "/cards/amex-green.webp",
  quicksilver: "https://ecm.capitalone.com/WCM/card/products/qs_cardart_prim_1290x812.png",
  "qs-secured": "https://ecm.capitalone.com/WCM/card/products/qs_cardart_prim_1290x812.png",
  "usb-cashplus": "https://www.nerdwallet.com/cdn/images/marketplace/credit_cards/2db3ce82-b2a3-41c6-b115-5f8db44fa5a5/dce99d041c6d6ccbb37ee9e085f22489db4aa0dfb361644a4351fc9d5e06d0ac.jpeg",
  "target-circle": "/cards/target-circle.webp",
  "citi-premier": "https://www.nerdwallet.com/cdn/images/marketplace/credit_cards/50e48ec4-0ee6-11ef-9321-a75ef3cf4886/8cc9c7e06a4ff5aca65202716191445ecd4bc6cb8852bcdac706f27ae6e52cdd.jpg",
  cff: "https://upgradedpoints.com/wp-content/uploads/2020/10/Chase-Freedom-Flex-Card.png",
  "usb-altgo": "https://upgradedpoints.com/wp-content/uploads/2025/03/USBankAltitudeGo.png",
  apple: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Apple_Card.png",
};

/** Images that came with a sample cardholder name printed on them. */
const PRINTED_NAME = new Set(["apple", "cfu", "citi-dc", "costco", "citi-premier", "wf-active", "wf-autograph", "prime-visa"]);

/** True when the art has a sample name we should cover before printing the user's own. */
export function hasPrintedName(id: string) {
  return PRINTED_NAME.has(id);
}

export function cardArt(id: string): string | undefined {
  return CARD_ART[id];
}
