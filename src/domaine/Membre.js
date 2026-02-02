import { affirmerNonVide, affirmerNombreEntier } from "../utilitaires/assertions.js";

export class Membre {
  constructor({ identifiantMembre, nom, email, limiteEmprunt = 3, type = "MEMBRE" }) {
    affirmerNonVide(identifiantMembre, "identifiantMembre");
    affirmerNonVide(nom, "nom");
    affirmerNonVide(email, "email");
    affirmerNombreEntier(limiteEmprunt, "limiteEmprunt");

    this.identifiantMembre = identifiantMembre;
    this.nom = nom;
    this.email = email;
    this.limiteEmprunt = limiteEmprunt;
    this.type = type;
    this.emprunts = [];
  }

  peutEmprunter() {
    return this.emprunts.length < this.limiteEmprunt;
  }
}
