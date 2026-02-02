import { Evenements } from "./evenements.js";

export class Notificateur {
  constructor({ busevenements, envoyerEmail }) {
    this.busevenements = busevenements;
    this.envoyerEmail = envoyerEmail; // fonction injectée (facile à tester)
  }

  demarrer() {
    this.arretSurRetard = this.busevenements.ecouter(
      Evenements.LIVRE_EN_RETARD,
      async ({ membre, livre, transactionEmprunt }) => {
        await this.envoyerEmail({
          vers: membre.email,
          sujet: "Bibliothèque: Rappel de livre en retard",
          corps: `Bonjour ${membre.nom},\n\nVotre livre "${
            livre.titre
          }" est en retard. Retour prévu: ${transactionEmprunt.dateRetourPrevue.toDateString()}\n\nMerci.`,
        });
      }
    );
  }

  arreter() {
    this.arretSurRetard?.();
  }
}
