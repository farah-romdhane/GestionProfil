import React from "react";

/*
  Navbar simple pour le projet MERN.

  Cette barre de navigation s'adapte à 3 cas :
  1) visiteur non connecté
  2) utilisateur connecté normal
  3) administrateur connecté

  Hypothèse :
  - App.jsx envoie les props suivantes :
      currentPage     -> page actuellement affichée
      setCurrentPage  -> fonction pour changer de page
      isLoggedIn      -> true si user connecté
      isAdmin         -> true si admin
      handleLogout    -> fonction de déconnexion
*/

function Navbar({ currentPage, setCurrentPage, isLoggedIn, isAdmin, handleLogout }) {
  /*
    Petite fonction utilitaire pour donner une classe
    spéciale au bouton actif.
  */
  const getButtonClass = (pageName) => {
    return currentPage === pageName ? "nav-btn active" : "nav-btn";
  };

  return (
    <nav className="navbar">
      {/* Titre / logo texte du projet */}
      <div className="navbar-left">
        <h2 className="navbar-title">Projet 2 - MERN</h2>
      </div>

      {/* Zone des boutons de navigation */}
      <div className="navbar-right">
        
        {/* CAS 1 : utilisateur NON connecté */}
        
        {!isLoggedIn && (
          <>
            <button
              className={getButtonClass("login")}
              onClick={() => setCurrentPage("login")}
            >
              Connexion
            </button>

            <button
              className={getButtonClass("register")}
              onClick={() => setCurrentPage("register")}
            >
              Inscription
            </button>

            <button
              className={getButtonClass("docs")}
              onClick={() => setCurrentPage("docs")}
            >
              API Docs
            </button>
          </>
        )}

        
        {/* CAS 2 et 3 : utilisateur connecté */}
        
        {isLoggedIn && (
          <>
            <button
              className={getButtonClass("profile")}
              onClick={() => setCurrentPage("profile")}
            >
              Mon profil
            </button>

            {/* Bouton admin visible seulement si isAdmin = true */}
            {isAdmin && (
              <button
                className={getButtonClass("admin")}
                onClick={() => setCurrentPage("admin")}
              >
                Admin
              </button>
            )}

            <button
              className={getButtonClass("docs")}
              onClick={() => setCurrentPage("docs")}
            >
              API Docs
            </button>

            <button className="nav-btn logout-btn" onClick={handleLogout}>
              Déconnexion
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;