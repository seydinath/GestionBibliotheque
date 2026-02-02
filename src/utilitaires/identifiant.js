import crypto from "node:crypto";

export function genererIdentifiant() {
  return crypto.randomUUID();
}
