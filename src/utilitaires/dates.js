export function ajouterJours(date, jours) {
  const ms = jours * 24 * 60 * 60 * 1000;
  return new Date(date.getTime() + ms);
}

export function calculerDifferenceJours(plus_recente, plus_ancienne) {
  const ms = plus_recente - plus_ancienne;
  return Math.ceil(ms / (24 * 60 * 60 * 1000));
}
