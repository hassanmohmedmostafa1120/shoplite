// OWNER: Developer B
// Small helpers used on EVERY page by both developers.
// CONTRACT: agreed with Developer A. Change only with a PR titled "[CONTRACT] ...".

/**
 * Formats a number as a price: 19.9 -> "$19.90".
 * @param {number} amount
 * @returns {string}
 */
export function formatPrice(amount) {
  // TODO (B): Intl.NumberFormat or toFixed(2)
  return `$${amount}`;
}

/**
 * Writes getCartCount() into #cart-count in the header.
 * Every page calls this once on load; it should also run after each cart change (FR-15).
 */
export function updateCartCount() {
  // TODO (B): import getCartCount from cart.js and set textContent of #cart-count
}

/**
 * Shows a short message in #toast-region, gone after 2 seconds (FR-08).
 * @param {string} message
 */
export function showToast(message) {
  // TODO (B): create a .toast element with textContent = message
}
