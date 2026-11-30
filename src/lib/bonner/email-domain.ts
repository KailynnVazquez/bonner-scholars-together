export const SPELMAN_EMAIL_ERROR = "Only @spelman.edu email addresses can create a BonnerConnect account.";

export function isSpelmanEmail(email: string): boolean {
  return /^[^\s@]+@spelman\.edu$/i.test(email.trim());
}
