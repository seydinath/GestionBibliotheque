import { TransactionEmprunt } from "../domaine/TransactionEmprunt.js";
import { affirmerNonVide, affirmerNombreEntier } from "../utilitaires/assertions.js";
import { Evenements } from "../motifs/observateur/evenements.js";
import { ajouterJours } from "../utilitaires/dates.js";

export class ServiceBibliotheque {
  constructor({
    depotLivres,
    depotMembres,
    depotTransactionsEmprunt,
    strategieAmende,
    busevenements,
    joursEmprunt = 14,
  }) {
    affirmerNonVide("depotLivres", depotLivres);
    affirmerNonVide("depotMembres", depotMembres);
    affirmerNonVide("depotTransactionsEmprunt", depotTransactionsEmprunt);
    affirmerNonVide("strategieAmende", strategieAmende);
    affirmerNonVide("busevenements", busevenements);
    affirmerNombreEntier(joursEmprunt, "joursEmprunt");

    this.depotLivres = depotLivres;
    this.depotMembres = depotMembres;
    this.depotTransactionsEmprunt = depotTransactionsEmprunt;
    this.strategieAmende = strategieAmende;
    this.busevenements = busevenements;
    this.joursEmprunt = joursEmprunt;
  }

  emprunterLivre(identifiantMembre, identifiantLivre) {
    affirmerNonVide("identifiantMembre", identifiantMembre);
    affirmerNonVide("identifiantLivre", identifiantLivre);

    const membre = this.depotMembres.rechercherParId(identifiantMembre);
    if (!membre) {
      throw new Error(`Membre non trouvé: ${identifiantMembre}`);
    }

    const livre = this.depotLivres.rechercherParId(identifiantLivre);
    if (!livre) {
      throw new Error(`Livre non trouvé: ${identifiantLivre}`);
    }

    // Vérifier que le membre peut emprunter
    if (!membre.peutEmprunter()) {
      throw new Error(
        `Membre ${identifiantMembre} a atteint sa limite d'emprunts`
      );
    }

    // Vérifier que le livre est disponible
    if (!livre.estDisponible()) {
      throw new Error(`Livre ${identifiantLivre} n'est pas disponible`);
    }

    // Créer la transaction
    const dateRetourPrevue = ajouterJours(new Date(), this.joursEmprunt);
    const transaction = new TransactionEmprunt({
      identifiantMembre,
      identifiantLivre,
      dateEmprunt: new Date(),
      dateRetourPrevue,
    });

    // Marquer le livre comme prêté
    livre.marquerCommePrete();
    this.depotLivres.sauvegarder(livre);

    // Enregistrer la transaction
    this.depotTransactionsEmprunt.creer(transaction);

    // Incrémenter le compteur du membre
    membre.emprunts.push(identifiantLivre);
    this.depotMembres.sauvegarder(membre);

    // Émettre l'événement
    this.busevenements.emettre(Evenements.LIVRE_EMPRUNTE, {
      identifiantTransaction: transaction.identifiantTransaction,
      identifiantMembre,
      identifiantLivre,
      dateEmprunt: transaction.dateEmprunt,
      dateRetourPrevue,
      nom: livre.titre,
      email: membre.email,
    });

    return {
      identifiantTransaction: transaction.identifiantTransaction,
      dateRetourPrevue,
    };
  }

  retournerLivre(identifiantMembre, identifiantLivre) {
    affirmerNonVide("identifiantMembre", identifiantMembre);
    affirmerNonVide("identifiantLivre", identifiantLivre);

    const membre = this.depotMembres.rechercherParId(identifiantMembre);
    if (!membre) {
      throw new Error(`Membre non trouvé: ${identifiantMembre}`);
    }

    const livre = this.depotLivres.rechercherParId(identifiantLivre);
    if (!livre) {
      throw new Error(`Livre non trouvé: ${identifiantLivre}`);
    }

    // Trouver la transaction d'emprunt ouverte
    const transaction = this.depotTransactionsEmprunt.rechercherEmpruntOuvert(
      identifiantMembre,
      identifiantLivre
    );

    if (!transaction) {
      throw new Error(
        `Aucun emprunt ouvert pour ce livre/membre: ${identifiantMembre}/${identifiantLivre}`
      );
    }

    // Enregistrer le retour
    const dateRetour = new Date();
    transaction.marquerCommeRetournee(dateRetour);

    // Calculer l'amende
    const amende = transaction.estEnRetard()
      ? this.strategieAmende.calculerAmende({
          dateRetourPrevue: transaction.dateRetourPrevue,
          dateRetour,
        })
      : 0;

    // Marquer le livre comme retourné
    livre.marquerCommeRetournee();
    this.depotLivres.sauvegarder(livre);

    // Mettre à jour la transaction
    this.depotTransactionsEmprunt.cloreEmprunt(
      transaction.identifiantTransaction,
      dateRetour
    );

    // Décrémenter le compteur du membre
    membre.emprunts = membre.emprunts.filter((id) => id !== identifiantLivre);
    this.depotMembres.sauvegarder(membre);

    // Émettre l'événement
    this.busevenements.emettre(Evenements.LIVRE_RETOURNE, {
      identifiantTransaction: transaction.identifiantTransaction,
      identifiantMembre,
      identifiantLivre,
      dateRetour,
      amende,
      nom: livre.titre,
      email: membre.email,
    });

    return {
      dateRetour,
      amende,
      estEnRetard: transaction.estEnRetard(),
    };
  }

  obtenirTransactionsOuvertes(identifiantMembre) {
    affirmerNonVide("identifiantMembre", identifiantMembre);
    return this.depotTransactionsEmprunt.compterEmpruntsOuvertsPourMembre(
      identifiantMembre
    );
  }
}
