# ShopLite

A small online store built with **plain HTML, CSS and JavaScript** (no frameworks), using the
[Fake Store API](https://fakestoreapi.com) for product data. Built by a team of two as a portfolio project.

> Live demo: _coming soon (GitHub Pages)_

## Features (planned)

- Product catalogue with loading and error states
- Search, category filter and sorting
- Product details page
- Cart saved in `localStorage`, with quantities, shipping and totals
- Checkout form with client-side validation and an order confirmation
- Responsive and keyboard accessible

## Run it locally

1. Open the folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html`, then choose **Open with Live Server**.

The pages use ES modules, so double-clicking the HTML file will not work.

## Project structure and owners

Each file has **one owner**. Only change a file you don't own if your partner agrees.

| File                                                       | Owner  | What it does                                  |
| ---------------------------------------------------------- | ------ | --------------------------------------------- |
| `index.html`, `product.html`                               | A      | Catalogue and product pages                   |
| `cart.html`                                                | B      | Cart and checkout page                        |
| `css/base.css`                                             | Shared | Tokens, reset, header, footer, buttons, forms |
| `css/catalog.css`                                          | A      | Styles for the catalogue and product pages    |
| `css/cart.css`                                             | B      | Styles for the cart page                      |
| `js/api.js`                                                | A      | All fetch calls                               |
| `js/main.js`, `js/product.js`                              | A      | Catalogue and product page logic              |
| `js/cart.js`                                               | B      | All cart logic and `localStorage`             |
| `js/ui.js`                                                 | B      | Shared helpers used on every page             |
| `js/cart-page.js`, `js/checkout.js`, `js/validation.js`    | B      | Cart page, checkout and validation            |

The shared header and footer markup is the same on all three pages. Change it in all three at once,
through a pull request your partner approves.

## Contracts

These are the agreements between A and B. Changing one needs a PR titled `[CONTRACT] ...`.

### Data shapes

```js
// Product (from the API)
{ id, title, price, description, category, image, rating: { rate, count } }

// CartItem (stored in localStorage as an array)
{ id, title, price, image, qty }   // qty is 1 to 10
```

`localStorage` keys: `shoplite_cart` (B), `shoplite_wishlist` (A), `shoplite_theme` (B).

### Functions

| Module       | Function                       | Returns                | Used by |
| ------------ | ------------------------------ | ---------------------- | ------- |
| `api.js`     | `getProducts()`                | `Promise<Product[]>`   | A, B    |
| `api.js`     | `getProduct(id)`               | `Promise<Product\|null>` | A     |
| `api.js`     | `getCategories()`              | `Promise<string[]>`    | A       |
| `cart.js`    | `addToCart(product, qty = 1)`  | nothing                | A, B    |
| `cart.js`    | `getCart()`                    | `CartItem[]`           | B       |
| `cart.js`    | `updateQty(id, qty)`           | nothing                | B       |
| `cart.js`    | `removeFromCart(id)`           | nothing                | B       |
| `cart.js`    | `clearCart()`                  | nothing                | B       |
| `cart.js`    | `getCartCount()`               | `number`               | A, B    |
| `cart.js`    | `getSubtotal()`                | `number`               | B       |
| `cart.js`    | `getShipping(subtotal)`        | `number`               | B       |
| `ui.js`      | `formatPrice(amount)`          | `string` like `$19.90` | A, B    |
| `ui.js`      | `updateCartCount()`            | nothing                | A, B    |
| `ui.js`      | `showToast(message)`           | nothing                | A, B    |

After every change, `cart.js` dispatches a `cart:updated` event on `window` (`CART_UPDATED_EVENT`).

Constants in `cart.js`: `MAX_QTY = 10`, `FREE_SHIPPING_MIN = 100`, `SHIPPING_COST = 5.99`.

### Agreed element ids

| Page          | Ids                                                                                    |
| ------------- | -------------------------------------------------------------------------------------- |
| All pages     | `cart-count`, `toast-region`, `search-input` (not on cart.html)                        |
| index.html    | `category-select`, `sort-select`, `result-count`, `products-status`, `products`        |
| product.html  | `product-status`, `product-detail`                                                     |
| cart.html     | `cart-items`, `checkout`, `checkout-form`, `order-summary`, `confirmation`             |

The header search is a normal form that submits to `index.html?q=...`, so it also works from the
product page.

The functions start as **stubs**: they exist and return fake or empty data, so both of you can work at
the same time. Replace each `TODO` with the real code.

## Workflow

- Never push to `main`. Create a branch: `feature/a-<topic>` or `feature/b-<topic>`.
- Commit messages: `feat: ...`, `fix: ...`, `style: ...`, `docs: ...`, `refactor: ...`.
- Open small PRs (one issue each); your partner reviews and approves before merging.
- Start each day with `git switch main` then `git pull`, then merge `main` into your branch.
- Format with Prettier (the repo's `.prettierrc` is used automatically).

## Documents

- Requirements: `docs/ShopLite-SRS-v1.0.pdf`
- Build guide: `docs/ShopLite-Build-Guide.pdf`
- Team plan: `docs/ShopLite-Team-Plan.pdf`
- Backlog (one issue each): `docs/BACKLOG.md`

## Team

- Developer A (catalogue): _name_
- Developer B (cart and checkout): _name_
