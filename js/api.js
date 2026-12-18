// OWNER: Developer A (catalogue)
// Every network call in the app goes through this file (NFR-07).
// CONTRACT: the names, inputs and outputs below are agreed with Developer B.
// Change them only with a PR titled "[CONTRACT] ...".

/**
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} title
 * @property {number} price
 * @property {string} description
 * @property {string} category
 * @property {string} image
 * @property {{ rate: number, count: number }} rating
 */

export const BASE_URL = "https://fakestoreapi.com";

// Fake data so the pages work before the real fetch calls exist.
// TODO (A, Sprint 1): delete this once the functions below use fetch().
const SAMPLE_PRODUCTS = [
  {
    id: 1,
    title: "Fjallraven Foldsack No. 1 Backpack, Fits 15 Laptops",
    price: 109.95,
    description: "Your perfect pack for everyday use and walks in the forest.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    rating: { rate: 3.9, count: 120 },
  },
  {
    id: 2,
    title: "Mens Casual Premium Slim Fit T-Shirts",
    price: 22.3,
    description: "Slim-fitting style, contrast raglan long sleeve.",
    category: "men's clothing",
    image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
    rating: { rate: 4.1, count: 259 },
  },
];

/**
 * All products. GET /products  (FR-01)
 * Must throw an Error when the response is not ok (FR-03).
 * @returns {Promise<Product[]>}
 */
export async function getProducts() {
  // TODO (A): fetch `${BASE_URL}/products`, check response.ok, return response.json()
  return SAMPLE_PRODUCTS;
}

/**
 * One product. GET /products/{id}  (FR-07)
 * Returns null when the product does not exist.
 * @param {number} id
 * @returns {Promise<Product | null>}
 */
export async function getProduct(id) {
  // TODO (A): fetch `${BASE_URL}/products/${id}`; the API may answer an unknown id with an empty body
  return SAMPLE_PRODUCTS.find((product) => product.id === id) ?? null;
}

/**
 * Category names. GET /products/categories  (FR-05)
 * @returns {Promise<string[]>}
 */
export async function getCategories() {
  // TODO (A): fetch `${BASE_URL}/products/categories`
  return ["electronics", "jewelery", "men's clothing", "women's clothing"];
}
