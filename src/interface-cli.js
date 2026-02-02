import readline from "node:readline/promises";
import { stdin as entree, stdout as sortie } from "node:process";

import { Livre } from "./domaine/Livre.js";
import { FabriqueMembre } from "./motifs/FabriqueMembre.js";
import { TypeMembre } from "./domaine/enumerations.js";

// --------- Aide pour l'interface ----------
const interfaceUtilisateur = readline.createInterface({ input: entree, output: sortie });

function afficherMenu() {
  console.log("\n==============================");
  console.log(" Système Gestion Bibliothèque");
  console.log("==============================");
  console.log("1) Rechercher des livres");
  console.log("2) Emprunter un livre");
  console.log("3) Retourner un livre");
  console.log("4) Voir mes emprunts ouverts");
  console.log("5) Lancer scan retards (démo)");
  console.log("6) Quitter");
}

function afficherLivres(livres) {
  if (!livres.length) {
    console.log("Aucun livre trouvé.");
    return;
  }
  console.log("\nRésultats:");
  for (const l of livres) {
    console.log(
      `- ${l.identifiantLivre} | ${l.titre} — ${l.auteur} | ISBN: ${l.isbn} | ${l.etat}`
    );
  }
}

function afficherEmprunt(transaction, livre) {
  console.log(
    `- TX:${transaction.identifiantTransaction} | Livre:${livre?.titre ?? transaction.identifiantLivre} (${
      transaction.identifiantLivre
    }) | Retour: ${transaction.dateRetourPrevue.toDateString()} | Ouvert: ${transaction.estOuverte()}`
  );
}

function obtenirEmpruntsOuvertsPourMembre(identifiantMembre, depotTransactionsEmprunt) {
  const tousOuverts = depotTransactionsEmprunt.trouverTousOuverts();
  return tousOuverts.filter((tx) => tx.identifiantMembre === identifiantMembre);
}

async function demanderIdentifiantMembre(defaut = "M-1") {
  const val = (await interfaceUtilisateur.question(`Identifiant Membre [défaut ${defaut}]: `)).trim();
  return val || defaut;
}

// --------- Actions ----------
async function actionRechercher(depotLivres) {
  const q = (await interfaceUtilisateur.question("Requête (titre/auteur/isbn): ")).trim();
  const resultats = depotLivres.rechercher(q);
  afficherLivres(resultats);
}

async function actionEmprunter(serviceBibliotheque) {
  const identifiantMembre = await demanderIdentifiantMembre("M-1");
  const identifiantLivre = (
    await interfaceUtilisateur.question("Identifiant du livre à emprunter (ex: B-1): ")
  ).trim();

  try {
    const { identifiantTransaction, dateRetourPrevue } = serviceBibliotheque.emprunterLivre(
      identifiantMembre,
      identifiantLivre
    );
    console.log(
      `✅ Emprunt réussi. TX=${identifiantTransaction}, Retour=${dateRetourPrevue.toDateString()}`
    );
  } catch (err) {
    console.log(`❌ Emprunt échoué: ${err.message}`);
  }
}

async function actionRetourner(serviceBibliotheque) {
  const identifiantMembre = await demanderIdentifiantMembre("M-1");
  const identifiantLivre = (
    await interfaceUtilisateur.question("Identifiant du livre à retourner (ex: B-1): ")
  ).trim();

  try {
    const { dateRetour, amende } = serviceBibliotheque.retournerLivre(
      identifiantMembre,
      identifiantLivre
    );
    console.log(
      `✅ Retour réussi le ${dateRetour.toDateString()}. Amende: ${amende}`
    );
  } catch (err) {
    console.log(`❌ Retour échoué: ${err.message}`);
  }
}

async function actionAfficherEmprunts(depotTransactionsEmprunt, depotLivres) {
  const identifiantMembre = await demanderIdentifiantMembre("M-1");
  const empruntsOuverts = obtenirEmpruntsOuvertsPourMembre(
    identifiantMembre,
    depotTransactionsEmprunt
  );

  if (!empruntsOuverts.length) {
    console.log("Aucun emprunt ouvert.");
    return;
  }

  console.log("\nEmprunts ouverts:");
  for (const tx of empruntsOuverts) {
    const livre = depotLivres.rechercherParId(tx.identifiantLivre);
    afficherEmprunt(tx, livre);
  }
}

async function actionScannerRetards(scannerRetards) {
  const jours = (
    await interfaceUtilisateur.question("Analyser en supposant +N jours dans le futur (ex: 20): ")
  ).trim();
  const n = Number(jours || "0");
  const maintenant = new Date(Date.now() + n * 24 * 60 * 60 * 1000);

  scannerRetards.analyser(maintenant);
  console.log(
    `✅ Analyse des retards complétée avec la date: ${maintenant.toDateString()}`
  );
}

// --------- Boucle principale ----------
export async function interfaceEnLigne(
  serviceBibliotheque,
  scannerRetards,
  depotLivres,
  depotMembres,
  depotTransactionsEmprunt
) {
  console.log("Bienvenue! (Membre démo: M-1, Livres: B-1)");

  while (true) {
    afficherMenu();
    const choix = (await interfaceUtilisateur.question("\nChoisir une option (1-6): ")).trim();

    if (choix === "1") await actionRechercher(depotLivres);
    else if (choix === "2") await actionEmprunter(serviceBibliotheque);
    else if (choix === "3") await actionRetourner(serviceBibliotheque);
    else if (choix === "4") await actionAfficherEmprunts(depotTransactionsEmprunt, depotLivres);
    else if (choix === "5") await actionScannerRetards(scannerRetards);
    else if (choix === "6") break;
    else console.log("Option invalide. Veuillez choisir 1-6.");
  }

  interfaceUtilisateur.close();
  console.log("Au revoir 👋");
}
