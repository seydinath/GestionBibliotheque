import { Livre } from "./domaine/Livre.js";
import { FabriqueMembre } from "./motifs/FabriqueMembre.js";
import { TypeMembre } from "./domaine/enumerations.js";

import { DepotLivresEnMemoire } from "./depot/memoire/DepotLivresEnMemoire.js";
import { DepotMembresEnMemoire } from "./depot/memoire/DepotMembresEnMemoire.js";
import { DepotTransactionsEmpruntEnMemoire } from "./depot/memoire/DepotTransactionsEmpruntEnMemoire.js";

import { StrategieAmendeJournalierPlat } from "./motifs/strategies/StrategieAmendeJournalierPlat.js";
import { BusEvenements } from "./motifs/observateur/BusEvenements.js";
import { Notificateur } from "./motifs/observateur/Notificateur.js";

import { ServiceBibliotheque } from "./services/ServiceBibliotheque.js";
import { ScannerRetards } from "./services/ScannerRetards.js";

import { interfaceEnLigne } from "./interface-cli.js";

// --------- Configuration de l'injection de dépendances ----------
const depotLivres = new DepotLivresEnMemoire();
const depotMembres = new DepotMembresEnMemoire();
const depotTransactionsEmprunt = new DepotTransactionsEmpruntEnMemoire();

const strategieAmende = new StrategieAmendeJournalierPlat({ parJour: 2 });
const busevenements = new BusEvenements();

const envoyerEmail = async ({ vers, sujet, corps }) => {
  // À remplacer par un vrai fournisseur d'email
  console.log("\n--- EMAIL ---");
  console.log("Vers:", vers);
  console.log("Sujet:", sujet);
  console.log(corps);
  console.log("-------------\n");
};

const notificateur = new Notificateur({ busevenements, envoyerEmail });
notificateur.demarrer();

const serviceBibliotheque = new ServiceBibliotheque({
  depotLivres,
  depotMembres,
  depotTransactionsEmprunt,
  strategieAmende,
  busevenements,
  joursEmprunt: 14,
});

const scannerRetards = new ScannerRetards({
  depotTransactionsEmprunt,
  depotLivres,
  depotMembres,
  busevenements,
});

// --------- Données de démonstration ----------
const fabriqueMembre = new FabriqueMembre();
const m1 = fabriqueMembre.creer({
  type: TypeMembre.ETUDIANT,
  identifiantMembre: "M-1",
  nom: "Ghada",
  email: "ghada@example.com",
});
depotMembres.sauvegarder(m1);

depotLivres.sauvegarder(
  new Livre({
    identifiantLivre: "B-1",
    titre: "Code Propre",
    auteur: "Robert C. Martin",
    isbn: "9780132350884",
  })
);

// --------- Flux de démonstration ----------
const { identifiantTransaction, dateRetourPrevue } = serviceBibliotheque.emprunterLivre("M-1", "B-1");
console.log("Emprunt tx:", identifiantTransaction, "retour prévu:", dateRetourPrevue.toDateString());

// Simuler un scan de retard (30 jours dans le futur)
scannerRetards.analyser(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000));

const resultat = serviceBibliotheque.retournerLivre("M-1", "B-1");
console.log(
  "Retourné:",
  resultat.dateRetour.toDateString(),
  "amende:",
  resultat.amende
);

// Lancer l'interface interactive
interfaceEnLigne(serviceBibliotheque, scannerRetards, depotLivres, depotMembres, depotTransactionsEmprunt);
