const listing = "https://atlasstudio4.gumroad.com/l/avatar-generator";

/**
 * Single source of truth for Team Avatar Maker checkout links.
 *
 * Gumroad has one listing with no edition variants, so every edition opens it.
 * When an edition gets its own product or variant link, replace it here.
 */
export const teamAvatarMakerCheckout = {
  current: listing,
  basic: listing,
  advanced: listing,
  pro: listing,
};
