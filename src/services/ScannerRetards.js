import { affirmerNonVide } from "../utilitaires/assertions.js";
import { Evenements } from "../motifs/observateur/evenements.js";

export class ScannerRetards {
  constructor({ depotTransactionsEmprunt, depotLivres, depotMembres, busevenements }) {
    affirmerNonVide("depotTransactionsEmprunt", depotTransactionsEmprunt);
    affirmerNonVide("depotLivres", depotLivres);
    affirmerNonVide("depotMembres", depotMembres);
    affirmerNonVide("busevenements", busevenements);

    this.depotTransactionsEmprunt = depotTransactionsEmprunt;
    this.depotLivres = depotLivres;
    this.depotMembres = depotMembres;
    this.busevenements = busevenements;
  }

  analyser(dateAnalyse = new Date()) {
    affirmerNonVide("dateAnalyse", dateAnalyse);

    const transactionsRetard = [];
    const toutesTransactions = this.depotTransactionsEmprunt.trouverTousOuverts();

    for (const transaction of toutesTransactions) {
      // Vérifier si la transaction est en retard
      if (transaction.estEnRetard(dateAnalyse)) {
        transactionsRetard.push(transaction);

        // Récupérer les infos du membre et du livre
        const membre = this.depotMembres.rechercherParId(
          transaction.identifiantMembre
        );
        const livre = this.depotLivres.rechercherParId(
          transaction.identifiantLivre
        );

        // Émettre l'événement de retard
        this.busevenements.emettre(Evenements.RETARD_DETECTED, {
          identifiantTransaction: transaction.identifiantTransaction,
          identifiantMembre: transaction.identifiantMembre,
          identifiantLivre: transaction.identifiantLivre,
          dateRetourPrevue: transaction.dateRetourPrevue,
          dateAnalyse,
          joursRetard: Math.floor(
            (dateAnalyse.getTime() - transaction.dateRetourPrevue.getTime()) /
              (24 * 60 * 60 * 1000)
          ),
          nomMembre: membre?.nom,
          emailMembre: membre?.email,
          nomLivre: livre?.titre,
        });
      }
    }

    return transactionsRetard;
  }
}
