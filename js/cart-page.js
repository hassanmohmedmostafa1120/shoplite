// OWNER: Developer B (cart and checkout). Page: cart.html
import {
  getCart,
  updateQty,
  removeFromCart,
  getSubtotal,
  getShipping,
  CART_UPDATED_EVENT,
} from "./cart.js";
import { formatPrice, updateCartCount } from "./ui.js";
import { setupCheckout } from "./checkout.js";

updateCartCount();
setupCheckout(document.querySelector("#checkout-form"));

// TODO (B): FR-10, FR-11
//   - render a row per CartItem into #cart-items (image, title, price, -/qty/+, line total, Remove)
//   - render subtotal, shipping and total into #order-summary
//   - empty cart: message + link to index.html, hide #checkout
//   - re-render when CART_UPDATED_EVENT fires on window
