# Backlog

Create one GitHub issue per line (title in bold, label in brackets) and assign it to its owner.
Put them on the project board in the column **To do**.

## Sprint 0 (both, together): done in the starter files

- [x] **Repo structure, config, PR template** [setup]
- [x] **base.css tokens and shared components** [setup]
- [x] **Shared header and footer on all pages** [setup]
- [x] **Contracts and stub functions** [setup]
- [ ] **Protect main, add collaborator, create project board** [setup] (GitHub settings, see SETUP below)

## Developer A: catalogue

- [ ] **FR-01 Product listing: render cards from getProducts()** [A]
- [ ] **FR-02 Loading state** [A]
- [ ] **FR-03 Error state with Retry** [A]
- [ ] **Real fetch calls in api.js (remove sample data)** [A]
- [ ] **FR-04 Search by title, debounced, plus ?q= from the header** [A]
- [ ] **FR-05 Category filter from getCategories()** [A]
- [ ] **FR-06 Sort by price and rating** [A]
- [ ] **FR-07 Product details page** [A]
- [ ] **Wire Add to cart buttons to addToCart() and showToast()** [A]
- [ ] **NFR-02 Performance pass and Lighthouse** [A]
- [ ] **Deploy to GitHub Pages** [A]
- [ ] **FR-16 Wishlist (stretch)** [A]

## Developer B: cart and checkout

- [ ] **ui.js: formatPrice, updateCartCount, showToast** [B]
- [ ] **FR-08, FR-09 cart.js: add, update, remove, clear, safe localStorage** [B]
- [ ] **FR-15 Header counter updates on cart:updated** [B]
- [ ] **FR-10 Cart page rows and empty state** [B]
- [ ] **FR-11 Quantity limits and shipping rule** [B]
- [ ] **FR-12 Checkout form markup** [B]
- [ ] **FR-13 Validation (validation.js) and error messages** [B]
- [ ] **FR-14 Order confirmation and clearing the cart** [B]
- [ ] **NFR-03 Accessibility and keyboard pass** [B]
- [ ] **Run acceptance tests AT-01 to AT-08** [B]
- [ ] **Final README with screenshots and live link** [B]
- [ ] **FR-17 Dark mode (stretch)** [B]

## SETUP: GitHub settings (do these once, on github.com)

1. Create a new **public** repository named `shoplite` (no README, since this folder has one).
2. In this folder run:
   ```
   git init
   git add .
   git commit -m "chore: project setup (sprint 0)"
   git branch -M main
   git remote add origin https://github.com/<your-username>/shoplite.git
   git push -u origin main
   ```
3. **Settings > Collaborators**: invite your partner.
4. **Settings > Branches > Add branch ruleset** (or protection rule) for `main`:
   require a pull request before merging, with 1 approval.
5. **Projects > New project > Board**: columns To do, In progress, In review, Done.
   Add the issues above.
6. Your partner clones the repo: `git clone https://github.com/<your-username>/shoplite.git`.
