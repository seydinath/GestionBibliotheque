import { affirmerNonVide } from "../utilitaires/assertions.js";
import { genererIdentifiant } from "../utilitaires/identifiant.js";

export class TransactionEmprunt {
  constructor({
    identifiantTransaction = genererIdentifiant("TE"),
    identifiantLivre,
    identifiantMembre,
    dateEmprunt,
    dateRetourPrevue,
    dateRetourEffective = null,
  }) {
    affirmerNonVide(identifiantTransaction, "identifiantTransaction");
    affirmerNonVide(identifiantLivre, "identifiantLivre");
    affirmerNonVide(identifiantMembre, "identifiantMembre");

    this.identifiantTransaction = identifiantTransaction;
    this.identifiantLivre = identifiantLivre;
    this.identifiantMembre = identifiantMembre;
    this.dateEmprunt = dateEmprunt;
    this.dateRetourPrevue = dateRetourPrevue;
    this.dateRetourEffective = dateRetourEffective;
  }

  estOuverte() {
    return this.dateRetourEffective == null;
  }

  estEnRetard(maintenant = new Date()) {
    return this.estOuverte() && maintenant > this.dateRetourPrevue;
  }

  marquerCommeRetournee(dateRetourEffective) {
    this.dateRetourEffective = dateRetourEffective;
  }
}
