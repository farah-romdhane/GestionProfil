import React from "react";

function ApiDocsPage() {
  return (
    <div className="api-container">
      <div className="api-card">
        {/* HEADER */}
        <div className="api-header">
          <h2>Documentation API REST</h2>
        </div>

        {/* INFO GÉNÉRALE */}
        <div className="api-info">
          <p><strong>URL de base :</strong> http://localhost:3000</p>
          <p><strong>Format des échanges :</strong> JSON</p>
          <p><strong>Authentification :</strong> JWT avec l’en-tête Authorization: Bearer TOKEN</p>
          <p><strong>Remarque :</strong> certaines routes sont protégées selon le rôle utilisateur.</p>
        </div>

        {/* ===================== */}
        {/* POST /profils */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method post">POST</span>
            <span>/profils</span>
          </div>

          <p className="api-desc">
            Crée un nouveau profil utilisateur. L’adresse courriel doit être unique et valide.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X POST http://localhost:3000/profils \\
-H "Content-Type: application/json" \\
-d '{ "pseudo": "Farah", "email": "ratata@wnbaldwy.com", "password": "abc123", "isAdmin": false }'`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{"message":"Utilisateur créé !"}`}
          </div>
        </div>

        {/* ===================== */}
        {/* POST /profils (admin) */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method post">POST</span>
            <span>/profils</span>
          </div>

          <p className="api-desc">
            Crée un nouveau profil administrateur si le champ <code>isAdmin</code> vaut <code>true</code>.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X POST http://localhost:3000/profils \\
-H "Content-Type: application/json" \\
-d '{ "pseudo": "AdminFo", "email": "adminfo@xkxkud.com", "password": "admin123", "isAdmin": true }'`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{"message":"Utilisateur créé !"}`}
          </div>
        </div>

        {/* ===================== */}
        {/* POST /profils/login */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method post">POST</span>
            <span>/profils/login</span>
          </div>

          <p className="api-desc">
            Connecte un utilisateur et retourne un token JWT ainsi que les informations du profil connecté.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X POST http://localhost:3000/profils/login \\
-H "Content-Type: application/json" \\
-d '{ "email": "ratata@wnbaldwy.com", "password": "abc123" }'`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{
  "token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user":{
    "id":"69dcf313004f60b842c214f5",
    "pseudo":"Farah",
    "email":"ratata@wnbaldwy.com",
    "isAdmin":false
  }
}`}
          </div>
        </div>

        {/* ===================== */}
        {/* POST /profils/login admin */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method post">POST</span>
            <span>/profils/login</span>
          </div>

          <p className="api-desc">
            Connecte un administrateur et retourne un token JWT avec les informations de son compte.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X POST http://localhost:3000/profils/login \\
-H "Content-Type: application/json" \\
-d '{ "email": "adminfo@xkxkud.com", "password": "admin123" }'`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{
  "token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user":{
    "id":"69dcf420004f60b842c214fa",
    "pseudo":"AdminFo",
    "email":"adminfo@xkxkud.com",
    "isAdmin":true
  }
}`}
          </div>
        </div>

        {/* ===================== */}
        {/* GET /profils/{id} user */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method get">GET</span>
            <span>/profils/{"{id}"}</span>
          </div>

          <p className="api-desc">
            Retourne un profil précis. Un utilisateur normal peut consulter uniquement son propre profil.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X GET http://localhost:3000/profils/69dcf313004f60b842c214f5 \\
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{
  "_id":"69dcf313004f60b842c214f5",
  "pseudo":"Farah",
  "email":"ratata@wnbaldwy.com",
  "isAdmin":false,
  "__v":0
}`}
          </div>
        </div>

        {/* ===================== */}
        {/* GET /profils/{id} admin */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method get">GET</span>
            <span>/profils/{"{id}"}</span>
          </div>

          <p className="api-desc">
            Retourne le profil ciblé. Un administrateur peut consulter n’importe quel profil.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X GET http://localhost:3000/profils/69dcf420004f60b842c214fa \\
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{
  "_id":"69dcf420004f60b842c214fa",
  "pseudo":"AdminFo",
  "email":"adminfo@xkxkud.com",
  "isAdmin":true,
  "__v":0
}`}
          </div>
        </div>

        {/* ===================== */}
        {/* PUT /profils/{id} */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method put">PUT</span>
            <span>/profils/{"{id}"}</span>
          </div>

          <p className="api-desc">
            Modifie le profil ciblé. Un utilisateur normal peut modifier seulement son propre profil. Un administrateur peut modifier n’importe quel profil.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X PUT http://localhost:3000/profils/69dcf313004f60b842c214f5 \\
-H "Content-Type: application/json" \\
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \\
-d '{ "pseudo": "FarahModifiee", "email": "ratata@wnbaldwy.com" }'`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{"message":"Utilisateur modifié"}`}
          </div>
        </div>

        {/* ===================== */}
        {/* GET /profils */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method get">GET</span>
            <span>/profils</span>
          </div>

          <p className="api-desc">
            Retourne la liste complète de tous les profils. Cette route est réservée à l’administrateur.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X GET http://localhost:3000/profils \\
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`[
  {
    "_id":"69dadce7ed3328b14aef94ea",
    "pseudo":"Haha",
    "email":"hahagmail.com",
    "isAdmin":false,
    "__v":0
  },
  {
    "_id":"69dadd43ed3328b14aef94ee",
    "pseudo":"AdminFeran",
    "email":"admin@gmail.com",
    "isAdmin":true,
    "__v":0
  },
  {
    "_id":"69dcf313004f60b842c214f5",
    "pseudo":"FarahModifiee",
    "email":"ratata@wnbaldwy.com",
    "isAdmin":false,
    "__v":0
  },
  {
    "_id":"69dcf420004f60b842c214fa",
    "pseudo":"AdminFo",
    "email":"adminfo@xkxkud.com",
    "isAdmin":true,
    "__v":0
  }
]`}
          </div>
        </div>

        {/* ===================== */}
        {/* DELETE /profils/{id} */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method delete">DELETE</span>
            <span>/profils/{"{id}"}</span>
          </div>

          <p className="api-desc">
            Supprime le profil ciblé. Cette route est réservée à l’administrateur.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X DELETE http://localhost:3000/profils/69dadce7ed3328b14aef94ea \\
-H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{"message":"Utilisateur supprimé"}`}
          </div>
        </div>

        {/* ===================== */}
        {/* TEST ACCÈS REFUSÉ /profils */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method get">GET</span>
            <span>/profils</span>
          </div>

          <p className="api-desc">
            Exemple d’erreur lorsque qu’un utilisateur normal tente d’accéder à la liste complète des profils.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X GET http://localhost:3000/profils \\
-H "Authorization: Bearer TOKEN_USER"`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{"message":"Accès refusé : administrateur seulement"}`}
          </div>
        </div>

        {/* ===================== */}
        {/* TEST ACCÈS REFUSÉ /profils/{id} */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method get">GET</span>
            <span>/profils/{"{id}"}</span>
          </div>

          <p className="api-desc">
            Exemple d’erreur lorsqu’un utilisateur normal tente d’accéder au profil d’un autre utilisateur.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl -X GET http://localhost:3000/profils/69dcf420004f60b842c214fa \\
-H "Authorization: Bearer TOKEN_USER"`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{"message":"Accès refusé"}`}
          </div>
        </div>

        {/* ===================== */}
        {/* GET /motdepasse/{longueur} */}
        {/* ===================== */}
        <div className="api-section">
          <div className="api-route">
            <span className="method get">GET</span>
            <span>/motdepasse/{"{longueur}"}</span>
          </div>

          <p className="api-desc">
            Génère un mot de passe aléatoire selon la longueur demandée.
          </p>

          <p className="api-subtitle"><strong>Exemple curl :</strong></p>
          <div className="code-block">
{`curl http://localhost:3000/motdepasse/12`}
          </div>

          <p className="api-subtitle"><strong>Retour :</strong></p>
          <div className="code-block">
{`{"password":"VsRUy7R^YEDm"}`}
          </div>
        </div>

        {/* AUTH */}
        <div className="api-section">
          <h3>Authentification</h3>
          <div className="code-block">
{`Authorization: Bearer TOKEN`}
          </div>
          <p className="api-desc">
            Les routes protégées nécessitent un token JWT obtenu après connexion.
          </p>
        </div>

        {/* PERMISSIONS */}
        <div className="api-section">
          <h3>Permissions</h3>
          <ul>
            <li>Visiteur : peut créer un profil, se connecter et générer un mot de passe.</li>
            <li>Utilisateur normal : peut consulter et modifier son propre profil seulement.</li>
            <li>Administrateur : peut consulter tous les profils, consulter n’importe quel profil et supprimer un profil.</li>
          </ul>
        </div>

        {/* CODES */}
        <div className="api-section">
          <h3>Codes de réponse fréquents</h3>
          <table>
            <tbody>
              <tr>
                <td>200</td>
                <td>Succès</td>
              </tr>
              <tr>
                <td>201</td>
                <td>Création réussie</td>
              </tr>
              <tr>
                <td>400</td>
                <td>Requête invalide</td>
              </tr>
              <tr>
                <td>401</td>
                <td>Non authentifié</td>
              </tr>
              <tr>
                <td>403</td>
                <td>Accès refusé</td>
              </tr>
              <tr>
                <td>404</td>
                <td>Ressource non trouvée</td>
              </tr>
              <tr>
                <td>500</td>
                <td>Erreur interne du serveur</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ApiDocsPage;