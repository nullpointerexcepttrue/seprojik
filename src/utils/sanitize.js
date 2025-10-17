// utils/sanitize.js
// basic HTML & whitespace sanitizer
export function sanitizeText(input) {
  if (typeof input !== "string") return "";
  return input.trim().replace(/<[^>]*>?/gm, ""); // this will remove HTML tags
}
// e-mail validator
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
// password validator
export function isValidPassword(password) {
  // minimum 6 chars, at least 1 letter
  return typeof password === "string" && password.length >= 6 && /[A-Za-z]/.test(password);
}
