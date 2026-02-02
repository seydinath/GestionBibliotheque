import { DepotTransactionsEmprunt } from "../DepotTransactionsEmprunt.js";

export class DepotTransactionsEmpruntEnMemoire extends DepotTransactionsEmprunt {
  constructor() {
    super();
    this.parId = new Map();
  }

  creer(transaction) {
    this.parId.set(transaction.identifiantTransaction, transaction);
  }

  rechercherEmpruntOuvert(identifiantMembre, identifiantLivre) {
    for (const transaction of this.parId.values()) {
      if (
        transaction.identifiantMembre === identifiantMembre &&
        transaction.identifiantLivre === identifiantLivre &&
        transaction.estOuverte()
      )
        return transaction;
    }
    return null;
  }

  cloreEmprunt(identifiantTransaction, dateRetour) {
    const transaction = this.parId.get(identifiantTransaction);
    if (!transaction) throw new Error("Transaction non trouvée");
    transaction.dateRetourEffective = dateRetour;
  }

  compterEmpruntsOuvertsPourMembre(identifiantMembre) {
    let compte = 0;
    for (const transaction of this.parId.values()) {
      if (transaction.identifiantMembre === identifiantMembre && transaction.estOuverte())
        compte++;
    }
    return compte;
  }

  trouverTousOuverts() {
    return [...this.parId.values()].filter((tx) => tx.estOuverte());
  }
}
