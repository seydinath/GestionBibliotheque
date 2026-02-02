import { DepotMembres } from "../DepotMembres.js";

export class DepotMembresEnMemoire extends DepotMembres {
  constructor() {
    super();
    this.parId = new Map();
  }

  rechercherParId(identifiantMembre) {
    return this.parId.get(identifiantMembre) ?? null;
  }

  sauvegarder(membre) {
    this.parId.set(membre.identifiantMembre, membre);
  }
}
