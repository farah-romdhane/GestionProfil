import React, { useState } from "react";

/*
  Formulaire de connexion.

  Rôle :
  - récupérer email + password
  - envoyer POST au backend
  - recevoir token JWT
  - stocker infos dans localStorage
  - mettre à jour App.jsx via props
*/

function LoginForm({ setIsLoggedIn, setIsAdmin, setCurrentPage }) {
  // États locaux du formulaire
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Message d'erreur ou succès
  const [message, setMessage] = useState("");

  /*
    Fonction appelée quand on clique sur "Se connecter"
  */
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      // Appel au backend
      const response = await fetch("http://localhost:3000/profils/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: password
        })
      });

      const data = await response.json();

      // Si erreur backend
      if (!response.ok) {
        setMessage(data.message || "Erreur de connexion");
        return;
      }

      /*
        On stocke les infos utiles localement
        pour garder la session
      */
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.user.id);
      localStorage.setItem("isAdmin", data.user.isAdmin);

      // Mise à jour de App.jsx
      setIsLoggedIn(true);
      setIsAdmin(data.user.isAdmin);

      // Redirection selon le rôle
      if (data.isAdmin) {
        setCurrentPage("admin");
      } else {
        setCurrentPage("profile");
      }

    } catch  {
      setMessage("Impossible de contacter le serveur");
    }
  };

  return (
    <div className="form-container">
      <h2>Connexion</h2>

      {/* Affichage message */}
      {message && <p className="message">{message}</p>}

      <form onSubmit={handleLogin}>
        {/* Champ email */}
        <div>
          <label>Email :</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Champ mot de passe */}
        <div>
          <label>Mot de passe :</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Bouton connexion */}
        <button type="submit">
          Se connecter
        </button>
      </form>
    </div>
  );
}

export default LoginForm;