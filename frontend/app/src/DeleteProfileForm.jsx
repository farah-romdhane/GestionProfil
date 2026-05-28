import React, { useState, useEffect } from "react";

function DeleteProfileForm({ setPage }) {
  const [id, setId] = useState("");
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState("");

  const fromTable = localStorage.getItem("deleteUserId") !== null;
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  useEffect(() => {
    const savedId = localStorage.getItem("deleteUserId");

    if (!savedId) return;

    setId(savedId);

    fetch(`http://localhost:3000/profils/${savedId}`, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    })
      .then(res => res.json())
      .then(data => {
        setUser(data);
      });
  }, []);

  if (!isAdmin) {
    return <h2 style={{ padding: "20px" }}>Accès refusé</h2>;
  }

  const handleSearch = async () => {
    if (!id) return;

    const res = await fetch(`http://localhost:3000/profils/${id}`, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    });

    const data = await res.json();
    setUser(data);
  };

  const handleDelete = async () => {
    if (!window.confirm("Confirmer la suppression ?")) return;

    const targetId = id || localStorage.getItem("deleteUserId");

    const res = await fetch(`http://localhost:3000/profils/${targetId}`, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token"),
      },
    });

    const data = await res.json();

    setMessage(data.message);
    localStorage.removeItem("deleteUserId");

    setTimeout(() => {
      setPage("admin");
    }, 1000);
  };

  return (
    <div className="delete-container">
      <div className="delete-card">
        <button
          className="btn-close"
          onClick={() => {
            localStorage.removeItem("deleteUserId");
            setPage("admin");
          }}
        >
          ✖
        </button>

        <h2>Suppression d’un profil</h2>

        {!fromTable && (
          <>
            <div className="form-group">
              <label>ID utilisateur</label>
              <input
                type="text"
                placeholder="Entrer ID utilisateur"
                value={id}
                onChange={(e) => setId(e.target.value)}
              />
            </div>

            <button className="btn-search" onClick={handleSearch}>
              Rechercher
            </button>
          </>
        )}

        {user && (
          <div className="delete-info">
            <p><strong>ID :</strong> {user._id}</p>
            <p><strong>Pseudo :</strong> {user.pseudo}</p>
            <p><strong>Email :</strong> {user.email}</p>

            <p>
              <strong>Admin :</strong>{" "}
              <span className={user.isAdmin ? "badge admin" : "badge user"}>
                {user.isAdmin ? "Admin" : "Utilisateur"}
              </span>
            </p>

            <button
              className="btn-delete-confirm"
              onClick={handleDelete}
              disabled={!user}
            >
              Confirmer suppression
            </button>
          </div>
        )}

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}

export default DeleteProfileForm;