// OWNER: Developer B (cart and checkout)
// ALL cart logic lives here. No other file reads or writes localStorage for the cart.
// CONTRACT: the names, inputs and outputs below are agreed with Developer A.
// Change them only with a PR titled "[CONTRACT] ...".

/**
 * @typedef {Object} CartItem
 * @property {number} id
 * @property {string} title
 * @property {number} price
 * @property {string} image
 * @property {number} qty   1 to MAX_QTY
 */

export const CART_KEY = "shoplite_cart";
export const MAX_QTY = 10;
export const FREE_SHIPPING_MIN = 100;
export const SHIPPING_COST = 5.99;

/** Name of the event fired on `window` after every cart change. */
export const CART_UPDATED_EVENT = "cart:updated";

/**
 * Reads the cart from localStorage. Returns [] if it is missing or corrupted (FR-09).
 * @returns {CartItem[]}
 */
export function getCart() {
  // TODO (B): JSON.parse inside try/catch
  return [];
}

/**
 * Adds a product, or increases its qty if it is already in the cart (FR-08).
 * Then saves, and dispatches CART_UPDATED_EVENT on window.
 * Called by Developer A's pages from the "Add to cart" buttons.
 * @param {import("./api.js").Product} product  the full Product object from the API
 * @param {number} [qty=1]
 */
export function addToCart(product, qty = 1) {
  // TODO (B)
}

/**
 * Sets the quantity of one item (FR-10, FR-11). A qty below 1 takes the item out.
 * @param {number} id
 * @param {number} qty
 */
export function updateQty(id, qty) {
  // TODO (B)
}

/** @param {number} id */
export function removeFromCart(id) {
  // TODO (B)
}

export function clearCart() {
  // TODO (B)
}

/**
 * Total number of items (sum of qty), shown in the header (FR-15).
 * @returns {number}
 */
export function getCartCount() {
  // TODO (B): use reduce
  return 0;
}

/** @returns {number} sum of price * qty */
export function getSubtotal() {
  // TODO (B)
  return 0;
}

/**
 * Free at FREE_SHIPPING_MIN or more, otherwise SHIPPING_COST (FR-11). 0 for an empty cart.
 * @param {number} subtotal
 * @returns {number}
 */
export function getShipping(subtotal) {
  // TODO (B)
  return 0;
}
