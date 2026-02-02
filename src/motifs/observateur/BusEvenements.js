export class BusEvenements {
  constructor() {
    this.gestionnaires = new Map(); // nomEvenement -> Set(fonction)
  }

  ecouter(nomEvenement, gestionnaire) {
    if (!this.gestionnaires.has(nomEvenement))
      this.gestionnaires.set(nomEvenement, new Set());
    this.gestionnaires.get(nomEvenement).add(gestionnaire);
    return () => this.arreterEcoute(nomEvenement, gestionnaire);
  }

  arreterEcoute(nomEvenement, gestionnaire) {
    this.gestionnaires.get(nomEvenement)?.delete(gestionnaire);
  }

  emettre(nomEvenement, charge) {
    for (const gestionnaire of this.gestionnaires.get(nomEvenement) ?? []) {
      gestionnaire(charge);
    }
  }
}
