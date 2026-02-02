import { StrategieAmende } from "./StrategieAmende.js";
import { calculerDifferenceJours } from "../../utilitaires/dates.js";

export class StrategieAmendeJournalierPlat extends StrategieAmende {
  constructor({ parJour = 1 } = {}) {
    super();
    this.parJour = parJour;
  }

  calculerAmende({ transactionEmprunt, dateRetour }) {
    if (dateRetour <= transactionEmprunt.dateRetourPrevue) return 0;
    const joursEnRetard = calculerDifferenceJours(dateRetour, transactionEmprunt.dateRetourPrevue);
    return Math.max(0, joursEnRetard) * this.parJour;
  }
}
