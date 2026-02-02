export class DepotTransactionsEmprunt {
  creer(transaction) {
    throw new Error("DepotTransactionsEmprunt.creer non implémenté");
  }
  rechercherEmpruntOuvert(identifiantMembre, identifiantLivre) {
    throw new Error("DepotTransactionsEmprunt.rechercherEmpruntOuvert non implémenté");
  }
  cloreEmprunt(identifiantTransaction, dateRetour) {
    throw new Error("DepotTransactionsEmprunt.cloreEmprunt non implémenté");
  }
  compterEmpruntsOuvertsPourMembre(identifiantMembre) {
    throw new Error("DepotTransactionsEmprunt.compterEmpruntsOuvertsPourMembre non implémenté");
  }
  trouverTousOuverts() {
    throw new Error("DepotTransactionsEmprunt.trouverTousOuverts non implémenté");
  }
}
