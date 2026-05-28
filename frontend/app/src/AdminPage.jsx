import { useEffect, useState } from "react";

export default function AdminPage({ setPage }) {
  const [users, setUsers] = useState([]);

  // GET tous les utilisateurs
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:3000/profils", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchUsers();
  }, []);

  // EDIT utilisateur
  const handleEdit = (user) => {
    localStorage.setItem("editUserId", user._id);
    setPage("profile");
  };

  return (
    <div className="admin-container">
      <div className="admin-card">

        <div className="admin-header">
          <h2>Liste des utilisateurs</h2>

          <div className="admin-actions">
            <button className="btn-add"
            onClick={() => setPage("register-admin")}
            >
              + Nouveau utilisateur
            </button>

            <button
              className="btn-delete-by-id"
              onClick={() => {
                localStorage.removeItem("deleteUserId"); 
                setPage("delete");
              }}
            >
              Supprimer par ID
            </button>
          </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Pseudo</th>
              <th>E-mail</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u._id}</td>
                <td>{u.pseudo}</td>
                <td>{u.email}</td>

                <td>
                  <span className={u.isAdmin ? "badge admin" : "badge user"}>
                    {u.isAdmin ? "Admin" : "Utilisateur"}
                  </span>
                </td>

                <td>
                  <button
                    className="btn-edit"
                    onClick={() => handleEdit(u)}
                  >
                    Modifier
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => {
                      localStorage.setItem("deleteUserId", u._id);
                      setPage("delete");
                    }}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="total">
          Total : {users.length} utilisateur(s)
        </p>

      </div>
    </div>
  );
}