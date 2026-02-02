import { DepotLivres } from "../DepotLivres.js";

export class DepotLivresEnMemoire extends DepotLivres {
  constructor() {
    super();
    this.parId = new Map();
  }

  rechercherParId(identifiantLivre) {
    return this.parId.get(identifiantLivre) ?? null;
  }

  sauvegarder(livre) {
    this.parId.set(livre.identifiantLivre, livre);
  }

  rechercher(requete) {
    const q = String(requete ?? "").toLowerCase();
    return [...this.parId.values()].filter(
      (l) =>
        l.titre.toLowerCase().includes(q) ||
        l.auteur.toLowerCase().includes(q) ||
        l.isbn.toLowerCase().includes(q)
    );
  }
}
