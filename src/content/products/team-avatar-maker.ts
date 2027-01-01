import { teamAvatarMakerCheckout } from "@/config/gumroad";

export type Edition = {
  id: "basic" | "advanced" | "pro";
  name: string;
  summary: string;
  regularPrice: number;
  promoPrice: number;
  highlight?: string;
  checkoutUrl: string;
  features: string[];
};

// Counts below were checked against the source of each edition's download and
// leave out "None" choices.
export const editions: Edition[] = [
  {
    id: "basic",
    name: "Basic",
    summary: "Simple, matching avatars in a few clicks.",
    regularPrice: 9.99,
    promoPrice: 6.99,
    checkoutUrl: teamAvatarMakerCheckout.basic,
    features: [
      "7 head shapes, 6 skin tones and 13 hairstyles",
      "6 accessories and 6 background colors",
      "PNG, JPEG and WebP at 800 × 800 pixels",
      "Copy as SVG code",
      "Full source code with README",
    ],
  },
  {
    id: "advanced",
    name: "Advanced",
    summary: "Far more variety, saved presets and larger exports.",
    regularPrice: 14.99,
    promoPrice: 12.99,
    highlight: "Most Popular",
    checkoutUrl: teamAvatarMakerCheckout.advanced,
    features: [
      "43 hairstyles, 14 skin tones and 15 expressions",
      "Facial hair, plus eyewear, headwear and jewelry worn together",
      "Gradient, pattern and transparent backgrounds",
      "Saved presets",
      "SVG downloads, and images up to 2400 pixels",
      "Full source code with README",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    summary: "A full character studio with six illustration styles.",
    regularPrice: 19.99,
    promoPrice: 17.99,
    highlight: "Ultimate Edition",
    checkoutUrl: teamAvatarMakerCheckout.pro,
    features: [
      "6 illustration styles that redraw the whole character",
      "16 garments with colors, necklines and prints",
      "55 hairstyles, 20 skin tones and 36 expressions",
      "Variations: nine new takes on an avatar at a time",
      "Up to eight avatars open side by side",
      "Everything Advanced can export and save",
      "Full source code with README",
    ],
  },
];

/** false: not in that edition. true: included. A string adds what is included. */
type Inclusion = boolean | string;

export const comparisonRows: Array<{ feature: string } & Record<Edition["id"], Inclusion>> = [
  { feature: "Head shapes", basic: "7", advanced: "8", pro: "10" },
  { feature: "Skin tones", basic: "6", advanced: "14", pro: "20" },
  { feature: "Hairstyles", basic: "13", advanced: "43", pro: "55" },
  { feature: "Hair colors", basic: "7", advanced: "18 + custom", pro: "26 + custom" },
  { feature: "Eyes", basic: "8", advanced: "20", pro: "27" },
  { feature: "Mouths", basic: "6", advanced: "17", pro: "23" },
  { feature: "Accessories", basic: "6, one at a time", advanced: "31, wear 3", pro: "49, wear 4" },
  { feature: "Background colors", basic: "6", advanced: "24 + custom", pro: "32 + custom" },
  { feature: "One-click expressions", basic: false, advanced: "15", pro: "36" },
  { feature: "Eyebrow and nose choices", basic: false, advanced: true, pro: true },
  { feature: "Facial hair", basic: false, advanced: "16", pro: "23" },
  { feature: "Gradients and patterns", basic: false, advanced: "26", pro: "39" },
  { feature: "Illustration styles to switch between", basic: false, advanced: false, pro: "6" },
  { feature: "Clothing", basic: false, advanced: false, pro: "16 garments" },
  { feature: "Eye colors", basic: false, advanced: false, pro: "8" },
  { feature: "Background decorations", basic: false, advanced: false, pro: "17" },
  { feature: "Randomize and reset", basic: true, advanced: true, pro: true },
  { feature: "Saved presets", basic: false, advanced: true, pro: "With previews" },
  { feature: "Variations of an avatar", basic: false, advanced: false, pro: "9 at a time" },
  { feature: "Several avatars open at once", basic: false, advanced: false, pro: "Up to 8" },
  { feature: "PNG, JPEG and WebP export", basic: "800 px", advanced: "Up to 2400 px", pro: "Up to 2400 px" },
  { feature: "Transparent background", basic: "PNG", advanced: "PNG, WebP, SVG", pro: "PNG, WebP, SVG" },
  { feature: "Copy SVG code", basic: true, advanced: true, pro: true },
  { feature: "SVG file download", basic: false, advanced: true, pro: true },
  { feature: "Source code and README", basic: true, advanced: true, pro: true },
  { feature: "Personal and client project use", basic: true, advanced: true, pro: true },
];

export const faqs = [
  {
    question: "What do I get when I buy?",
    answer:
      "The full source of the avatar maker: index.html, style.css and script.js, plus a README covering setup and customization. It downloads from Gumroad right after purchase.",
  },
  {
    question: "Do I need to install anything?",
    answer:
      "No. Open index.html in a modern browser and it runs. There is no build step, framework or backend.",
  },
  {
    question: "Is the playground on this page the full product?",
    answer:
      "No. It is a small preview with its own illustrations and a limited set of options. The product has its own artwork, and adds head shapes, accessories, name and role fields, and image downloads.",
  },
  {
    question: "Which edition should I choose?",
    answer:
      "Basic suits simple, matching profile pictures. Advanced adds far more hairstyles and accessories, facial hair, gradients, saved presets and SVG downloads. Choose Pro if you want different illustration styles, clothing, or tools for developing several avatars side by side.",
  },
  {
    question: "What price will I pay?",
    answer:
      "Gumroad shows the final price before you pay. Check that the edition and price on the listing are the ones you want before you buy.",
  },
  {
    question: "Can I change the code?",
    answer:
      "Yes. The files are organized so you can change colors and fonts, or add your own hairstyles and accessories.",
  },
  {
    question: "Can I get a refund?",
    answer:
      "Refunds are not offered once the download has been accessed. The full policy is on the Gumroad listing, and you can contact us with questions before buying.",
  },
];
