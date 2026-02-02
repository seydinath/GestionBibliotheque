import { Membre } from "../domaine/Membre.js";
import { TypeMembre } from "../domaine/enumerations.js";

export class FabriqueMembre {
  creer({ type, identifiantMembre, nom, email }) {
    switch (type) {
      case TypeMembre.ETUDIANT:
        return new Membre({
          identifiantMembre,
          nom,
          email,
          limiteEmprunt: 3,
          type,
        });
      case TypeMembre.ENSEIGNANT:
        return new Membre({
          identifiantMembre,
          nom,
          email,
          limiteEmprunt: 5,
          type,
        });
      default:
        return new Membre({
          identifiantMembre,
          nom,
          email,
          limiteEmprunt: 3,
          type: "MEMBRE",
        });
    }
  }
}
