# Analyse des Besoins - Système de Gestion de Bibliotheque

## 1. Vue d'ensemble du projet

Le projet "GestionBibliotheque" est un systeme d'information destine a la gestion des operations d'une bibliotheque. Il permet de gerer les emprunts et retours de livres, de calculer les amendes pour retards, et de notifier les membres.

## 2. Objectifs du systeme

- Gerer les livres disponibles dans la bibliotheque
- Enregistrer les membres (etudiants, enseignants)
- Permettre l'emprunt et le retour de livres
- Calculer automatiquement les amendes en cas de retard
- Notifier les membres par email des retards
- Rechercher des livres par titre, auteur ou ISBN

## 3. Acteurs du systeme

### 3.1 Acteur principal : Membre de la bibliotheque

Definition : Utilisateur qui emprunte et retourne des livres.

Types de membres :
- Etudiant : limite de 3 emprunts simultanement
- Enseignant : limite de 5 emprunts simultanement

Responsabilites :
- Consulter le catalogue
- Emprunter des livres
- Retourner des livres
- Payer les amendes si retard

### 3.2 Acteur secondaire : Administrateur

Definition : Responsable de la gestion globale du systeme.

Responsabilites :
- Gerer le catalogue de livres
- Parametrer les regles d'amendes
- Consulter les retards
- Gerer les membres

## 4. Cas d'utilisation principales

### 4.1 UC-01 : Rechercher un livre

Acteur primaire : Membre

Preconditions : Le membre est authentifie. Le systeme contient des livres.

Scenario nominal :
1. Le membre accede a la fonctionnalite de recherche
2. Le membre entre une requete (titre, auteur ou ISBN)
3. Le systeme affiche les livres correspondants
4. Le systeme affiche l'etat (disponible ou prete) de chaque livre

Postconditions : La liste des livres est affichee

Cas d'exception :
- Aucun livre trouve : afficher "Aucun livre trouve"

### 4.2 UC-02 : Emprunter un livre

Acteur primaire : Membre
Acteur secondaire : Systeme de notification

Preconditions : 
- Le membre est authentifie
- Le livre existe et est disponible
- Le membre n'a pas atteint sa limite d'emprunts

Scenario nominal :
1. Le membre selectionne un livre
2. Le systeme verifie que le livre est disponible
3. Le systeme verifie que le membre peut emprunter
4. Le systeme cree une transaction d'emprunt
5. Le systeme marque le livre comme prete
6. Le systeme enregistre l'emprunt pour le membre
7. Le systeme emetrise une notification d'emprunt reussi

Postconditions :
- Une transaction d'emprunt est cree
- Le livre est marque comme prete
- Le membre recut la confirmation

Cas d'exception :
- Le livre n'existe pas : erreur "Livre non trouve"
- Le livre n'est pas disponible : erreur "Livre n'est pas disponible"
- Le membre a atteint sa limite : erreur "Limite d'emprunts atteinte"

### 4.3 UC-03 : Retourner un livre

Acteur primaire : Membre
Acteur secondaire : Systeme de calcul d'amendes, Systeme de notification

Preconditions :
- Le membre est authentifie
- Une transaction d'emprunt ouverte existe pour ce livre/membre

Scenario nominal :
1. Le membre selectionne un livre a retourner
2. Le systeme trouve la transaction d'emprunt ouverte
3. Le systeme enregistre la date de retour
4. Le systeme marque le livre comme disponible
5. Le systeme clos la transaction d'emprunt
6. Le systeme evalue si retard existe
7. Si retard : le systeme calcule l'amende
8. Le systeme notifie le membre du retour et de l'amende (si applicable)

Postconditions :
- Le livre est marque comme disponible
- La transaction d'emprunt est fermee
- L'amende est calculee et enregistree

Cas d'exception :
- Aucun emprunt ouvert : erreur "Aucun emprunt ouvert pour ce livre"
- Livre n'existe pas : erreur "Livre non trouve"

### 4.4 UC-04 : Detecter et notifier les retards

Acteur primaire : Systeme (planificateur)
Acteur secondaire : Membre

Preconditions : Des transactions d'emprunt ouvertes existent

Scenario nominal :
1. Le systeme parcourt toutes les transactions ouvertes
2. Pour chaque transaction : le systeme verifie si elle est en retard
3. Pour les retards : le systeme construit un message de notification
4. Le systeme envoie un email de rappel au membre
5. Le systeme enregistre l'evenement

Postconditions :
- Les membres en retard recoivent une notification
- Les evenements sont enregistres

## 5. Specifications fonctionnelles

### 5.1 Gestion des livres

Attributs :
- Identifiant unique (UUID)
- Titre
- Auteur
- ISBN
- Etat (DISPONIBLE, PRETE)

Operations :
- Creer un livre
- Rechercher un livre par ID
- Rechercher des livres (titre, auteur, ISBN)
- Marquer comme prete
- Marquer comme disponible
- Sauvegarder

### 5.2 Gestion des membres

Attributs :
- Identifiant unique (UUID)
- Nom
- Email
- Type (ETUDIANT, ENSEIGNANT)
- Limite d'emprunts (3 pour etudiants, 5 pour enseignants)
- Liste des emprunts actifs

Operations :
- Creer un membre
- Rechercher un membre par ID
- Verifier si le membre peut emprunter
- Ajouter un emprunt
- Retirer un emprunt
- Sauvegarder

### 5.3 Gestion des transactions d'emprunt

Attributs :
- Identifiant unique (UUID)
- Identifiant du livre
- Identifiant du membre
- Date d'emprunt
- Date de retour prevue
- Date de retour effective (null si ouvert)

Operations :
- Creer une transaction
- Marquer comme retournee
- Verifier si ouverte
- Verifier si en retard
- Rechercher une transaction ouverte
- Clore une transaction
- Trouver toutes les transactions ouvertes

### 5.4 Calcul des amendes

Strategie de calcul : Amende journaliere plate

Formule :
Amende = max(0, (date_retour - date_retour_prevue) en jours) * taux_journalier

Parametres :
- Taux journalier : 2 unites monetaires par jour (configurable)

Cas particuliers :
- Aucune amende si retour a temps
- Amende minimale de 0

## 6. Specifications non-fonctionnelles

### 6.1 Performance

- Recherche : doit retourner les resultats en moins d'une seconde
- Emprunt/retour : doit completer l'operation en moins d'une seconde

### 6.2 Securite

- Les emails contiennent des informations sensibles (noms, livres) : acces securise
- Les operations d'emprunt/retour doivent etre authentifiees

### 6.3 Fiabilite

- Aucun doublon d'ID
- Coherence des donnees (livre ne peut etre prete deux fois)
- Transactions ACID pour emprunt/retour

### 6.4 Maintenabilite

- Architecture en couches (domaine, services, repositories, patterns)
- Patterns de conception utilises
- Code documente et testable

## 7. Regles metier

RM-01 : Un livre ne peut etre emprunte que s'il est disponible.

RM-02 : Un membre ne peut emprunter qu'un nombre de livres inferieur a sa limite.

RM-03 : Une transaction d'emprunt a une duree par defaut de 14 jours.

RM-04 : Une amende est calculee uniquement si le retour depasse la date prevue.

RM-05 : Un membre recoive une notification pour chaque emprunt et retour.

RM-06 : Un membre recoive un rappel par email s'il depasse la date de retour prevue.

RM-07 : Un livre ne peut etre retourne que s'il y a une transaction d'emprunt ouverte correspondante.

RM-08 : Un etudiant peut emprunter maximum 3 livres simultanement.

RM-09 : Un enseignant peut emprunter maximum 5 livres simultanement.

## 8. Contraintes et limites

- Base de donnees : en-memoire (pas de persistance disque)
- Interface : CLI (ligne de commande)
- Langue : francais
- Environnement : Node.js avec modules ES6

## 9. Donnees de test

Livre de test :
- ID : B-1
- Titre : Code Propre
- Auteur : Robert C. Martin
- ISBN : 9780132350884
- Etat : DISPONIBLE

Membre de test :
- ID : M-1
- Nom : Ghada
- Email : ghada@example.com
- Type : ETUDIANT
- Limite : 3 emprunts

## 10. Interfaces utilisateur

Interface CLI avec menu :
1. Rechercher des livres
2. Emprunter un livre
3. Retourner un livre
4. Voir mes emprunts ouverts
5. Lancer scan retards (demo)
6. Quitter

L'interface demande le membre par defaut (M-1) et permets des operations sur les livres.
