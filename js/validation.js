// OWNER: Developer B (cart and checkout)
// Pure functions: each returns "" when the value is valid, or the error message.
// Rules: Appendix A of the spec (SRS-ECOM-001).

/** @param {string} value */
export function validateName(value) {
  // TODO (B): required, 3 to 50 chars, letters, spaces, ' and -
  return "";
}

/** @param {string} value */
export function validateEmail(value) {
  // TODO (B)
  return "";
}

/** @param {string} value */
export function validatePhone(value) {
  // TODO (B): ignore spaces and dashes, then 7 to 15 digits, optional leading +
  return "";
}

/**
 * @param {string} value
 * @param {string} message  the error to return when value is empty
 */
export function validateRequired(value, message) {
  // TODO (B)
  return "";
}

// Maps each form field's name attribute to its validator.
export const validators = {
  name: validateName,
  email: validateEmail,
  phone: validatePhone,
  // TODO (B): address, city, postalCode, payment, cardNumber, expiry, cvv
};
