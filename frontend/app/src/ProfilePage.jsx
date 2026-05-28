import React, { useEffect, useState } from "react";

function ProfilePage({ setPage }) {
  const [user, setUser] = useState(null);
  const [originalUser, setOriginalUser] = useState(null);
  const [message, setMessage] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const isEditMode = localStorage.getItem("editUserId") !== null;
  const [editMode, setEditMode] = useState(isEditMode);

  useEffect(() => {
    const editUserId = localStorage.getItem("editUserId");
    const userId = editUserId || localStorage.getItem("userId");

    fetch(`http://localhost:3000/profils/${userId}`, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setOriginalUser(data);
      })
      .catch(() => {
        setMessage("Erreur lors du chargement du profil");
      });
  }, []);

  const handleUpdate = async () => {
    const noProfileChange =
      user.pseudo === originalUser.pseudo &&
      user.email === originalUser.email &&
      newPassword.trim() === "";

    if (noProfileChange) {
      setMessage("Aucune modification");
      return;
    }

    const editUserId = localStorage.getItem("editUserId");
    const userId = editUserId || localStorage.getItem("userId");

    const bodyData = {
      pseudo: user.pseudo,
      email: user.email
    };

    if (newPassword.trim() !== "") {
      bodyData.password = newPassword;
    }

    const res = await fetch(`http://localhost:3000/profils/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token")
      },
      body: JSON.stringify(bodyData)
    });

    const data = await res.json();
    setMessage(data.message);

    if (res.ok) {
      setOriginalUser({
        ...user
      });
      setNewPassword("");
      setEditMode(false);

      if (editUserId) {
        localStorage.removeItem("editUserId");
        setTimeout(() => {
          setPage("admin");
        }, 800);
      }
    }
  };

  if (!user) return <p>Chargement...</p>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        {(editMode || localStorage.getItem("editUserId")) && (
          <button
            className="btn-close"
            onClick={() => {
              const editUserId = localStorage.getItem("editUserId");

              if (editUserId) {
                localStorage.removeItem("editUserId");
                setPage("admin");
              } else {
                setEditMode(false);
                setNewPassword("");
                setMessage("");
              }
            }}
          >
            ✖
          </button>
        )}

        <div className="profile-header">
          <h2>
            {isEditMode ? "Modifier utilisateur" : "Mon profil"}
          </h2>

          {!editMode && !isEditMode && (
            <button onClick={() => setEditMode(true)}>
              Modifier
            </button>
          )}
        </div>

        {message && <p className="profile-message">{message}</p>}

        {!editMode ? (
          <div className="profile-info">
            <p><strong>Pseudo :</strong> {user.pseudo}</p>
            <p><strong>Email :</strong> {user.email}</p>
          </div>
        ) : (
          <div className="profile-form">
            <div className="form-group">
              <label>Pseudo</label>
              <input
                type="text"
                value={user.pseudo}
                onChange={(e) =>
                  setUser({ ...user, pseudo: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={user.email}
                onChange={(e) =>
                  setUser({ ...user, email: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Nouveau mot de passe</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Laisser vide pour ne pas changer"
              />
            </div>

            <div className="form-actions">
              <button onClick={handleUpdate}>
                Enregistrer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfilePage;