import { EtatLivre } from "./enumerations.js";
import { affirmerNonVide } from "../utilitaires/assertions.js";

export class Livre {
  constructor({ identifiantLivre, titre, auteur, isbn, etat = EtatLivre.DISPONIBLE }) {
    affirmerNonVide(identifiantLivre, "identifiantLivre");
    affirmerNonVide(titre, "titre");
    affirmerNonVide(auteur, "auteur");
    affirmerNonVide(isbn, "isbn");

    this.identifiantLivre = identifiantLivre;
    this.titre = titre;
    this.auteur = auteur;
    this.isbn = isbn;
    this.etat = etat;
  }

  estDisponible() {
    return this.etat === EtatLivre.DISPONIBLE;
  }

  marquerCommePrete() {
    this.etat = EtatLivre.PRETE;
  }

  marquerCommeRetournee() {
    this.etat = EtatLivre.DISPONIBLE;
  }
}
