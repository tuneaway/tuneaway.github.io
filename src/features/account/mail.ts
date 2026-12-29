/* Adresses mail : reconnaître une faute de frappe (« gmial.com ») avant d'envoyer quoi que ce soit. */
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const KNOWN = ["gmail.com", "hotmail.com", "hotmail.fr", "outlook.com", "outlook.fr", "yahoo.com", "yahoo.fr", "icloud.com", "orange.fr", "laposte.net", "wanadoo.fr", "protonmail.com"];
/** vraies messageries à une lettre près des précédentes */
const REAL = new Set([...KNOWN, "mail.com", "ymail.com", "email.com"]);
/** une seule lettre ajoutée, oubliée, changée, ou deux lettres inversées */
function near(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const A = a.slice(i), B = b.slice(i);
  return A.slice(1) === B.slice(1) || A.slice(1) === B || A === B.slice(1) || (A[0] === B[1] && A[1] === B[0] && A.slice(2) === B.slice(2));
}
/** l'adresse sans doute voulue, ou null si rien ne cloche */
export function fixEmail(email: string): string | null {
  const at = email.lastIndexOf("@"), d = email.slice(at + 1).toLowerCase(); if (at < 1 || REAL.has(d)) return null;
  const k = KNOWN.find(x => near(d, x)); return k ? email.slice(0, at + 1) + k : null;
}
