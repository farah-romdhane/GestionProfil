import React, { useState } from "react";

/*
  Formulaire d'inscription / ajout d'utilisateur.

  Rôle :
  - créer un nouveau profil
  - permettre de cocher admin ou non
  - générer un mot de passe aléatoire via le backend
  - envoyer les données au backend avec POST
*/

function RegisterForm({ setCurrentPage, fromAdmin = false }) {
  // États locaux du formulaire
  const [pseudo, setPseudo] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  // Longueur voulue pour le mot de passe généré
  const [passwordLength, setPasswordLength] = useState(12);

  // Message affiché à l'utilisateur
  const [message, setMessage] = useState("");

  /*
    Génère un mot de passe aléatoire
    via GET /motdepasse/:longueur
  */
  const handleGeneratePassword = async () => {
    try {
      const response = await fetch(
        `http://localhost:3000/motdepasse/${passwordLength}`
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Erreur lors de la génération du mot de passe");
        return;
      }

      setPassword(data.password);
      setMessage("Mot de passe généré avec succès");
    } catch {
      setMessage("Impossible de contacter le serveur");
    }
  };

  /*
    Envoie les données au backend
    pour créer un nouveau profil
  */
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/profils", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          pseudo: pseudo,
          email: email,
          password: password,
          isAdmin: isAdmin
        })
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Erreur lors de l'inscription");
        return;
      }

      setMessage("Profil créé avec succès");

      // Réinitialisation du formulaire
      setPseudo("");
      setEmail("");
      setPassword("");
      setIsAdmin(false);
      setPasswordLength(12);

      // Redirection après succès
      setTimeout(() => {
        if (fromAdmin) {
          setCurrentPage("admin");
        } else {
          setCurrentPage("login");
        }
      }, 1000);

    } catch {
      setMessage("Impossible de contacter le serveur");
    }
  };

  return (
    <div className="form-container">
      <h2>{fromAdmin ? "Ajouter un utilisateur" : "Inscription"}</h2>

      {fromAdmin && (
        <button
          className="btn-close"
          onClick={() => setCurrentPage("admin")}
        >
          ✖
        </button>
      )}

      {message && <p className="message">{message}</p>}

      <form onSubmit={handleRegister}>
        <div>
          <label>Pseudo :</label>
          <input
            type="text"
            value={pseudo}
            onChange={(e) => setPseudo(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Email :</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Mot de passe :</label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Longueur du mot de passe :</label>
          <input
            type="number"
            min="1"
            value={passwordLength}
            onChange={(e) => setPasswordLength(e.target.value)}
          />
        </div>

        <div>
          <button type="button" onClick={handleGeneratePassword}>
            Générer un mot de passe
          </button>
        </div>

        {/* Checkbox admin */}
        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              checked={isAdmin}
              onChange={(e) => setIsAdmin(e.target.checked)}
            />
            Créer ce profil comme administrateur
          </label>
        </div>

        <button type="submit">
          Créer le profil
        </button>
      </form>
    </div>
  );
}

export default RegisterForm;