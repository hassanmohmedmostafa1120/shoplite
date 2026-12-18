// OWNER: Developer A (catalogue). Page: index.html
import { getProducts, getCategories } from "./api.js";
import { addToCart } from "./cart.js";
import { formatPrice, updateCartCount, showToast } from "./ui.js";

updateCartCount();

// TODO (A, Sprint 1): FR-01 to FR-03
//   - show a loading state in #products-status
//   - getProducts(), keep the list in memory, render one card per product into #products
//   - on error: message + Retry button in #products-status
//   - each card links to product.html?id=<id>
//   - "Add to cart" button calls addToCart(product) then showToast("Added to cart")

// TODO (A, Sprint 2): FR-04 to FR-06
//   - read ?q= from the URL into #search-input (the header search form submits here)
//   - fill #category-select from getCategories()
//   - search + category + sort together, update #result-count
