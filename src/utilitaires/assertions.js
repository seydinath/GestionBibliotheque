export function affirmer(condition, message) {
  if (!condition) throw new Error(message);
}

export function affirmerNonVide(valeur, nom) {
  affirmer(
    valeur !== undefined && valeur !== null && String(valeur).trim() !== "",
    `${nom} est requis`
  );
}

export function affirmerNombreEntier(valeur, nom) {
  affirmer(
    typeof valeur === "number" && Number.isFinite(valeur),
    `${nom} doit être un nombre`
  );
}
