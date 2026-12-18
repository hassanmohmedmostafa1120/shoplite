// OWNER: Developer B (cart and checkout)
import { validators } from "./validation.js";
import { getCart, getSubtotal, clearCart } from "./cart.js";
import { formatPrice, updateCartCount } from "./ui.js";

/**
 * Builds and wires the checkout form (FR-12 to FR-14).
 * @param {HTMLFormElement | null} form  the #checkout-form element
 */
export function setupCheckout(form) {
  if (!form) return;
  // TODO (B):
  //   - fields: name, email, phone, address, city, postal code, payment method (+ card fields)
  //   - validate on blur and on submit using `validators`; focus the first invalid field
  //   - on success: order number like SL-20261218-4821, show #confirmation, clearCart()
}
