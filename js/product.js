// OWNER: Developer A (catalogue). Page: product.html
import { getProduct } from "./api.js";
import { addToCart, MAX_QTY } from "./cart.js";
import { formatPrice, updateCartCount, showToast } from "./ui.js";

updateCartCount();

// TODO (A, Sprint 3): FR-07
//   - read ?id= with URLSearchParams; invalid id -> "Product not found" in #product-status
//   - getProduct(id) and render it into #product-detail
//   - quantity 1 to MAX_QTY, "Add to cart" calls addToCart(product, qty) then showToast(...)
