# GestionProfil

Projet réalisé dans le cadre du cours **IFT3225 – Technologie de l’Internet**  

---

# Description

GestionProfil est une application web développée avec le stack MERN permettant la gestion complète de profils utilisateurs.

L’application permet :
- la création de comptes utilisateurs ;
- l’authentification ;
- la gestion des profils ;
- la modification des informations ;
- la suppression de comptes ;
- la gestion des rôles administrateur et utilisateur.

Les mots de passe sont sécurisés avec chiffrement avant d’être enregistrés dans MongoDB.

---

# Technologies utilisées

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Nodemon

## Frontend
- React
- Vite
- JavaScript
- CSS

## API et outils
- Fetch API
- Postman
- curl

---

# Fonctionnalités

## Authentification
- Création de compte
- Connexion utilisateur
- Gestion des sessions avec JWT
- Vérification des rôles utilisateur/admin

## Gestion des profils
- Ajouter un utilisateur
- Modifier un utilisateur
- Supprimer un utilisateur
- Afficher tous les utilisateurs
- Afficher un utilisateur spécifique

## Gestion des permissions

### Administrateur
- Accès à toutes les routes
- Peut consulter tous les utilisateurs
- Peut supprimer des utilisateurs
- Peut modifier tous les profils

### Utilisateur
- Peut consulter uniquement son profil
- Peut modifier uniquement son profil

---

# Génération de mot de passe

Une route permet de générer automatiquement un mot de passe :

```txt id="h0k2m8"
/motdepasse/:longueur
