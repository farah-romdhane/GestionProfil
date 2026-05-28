import React, { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import Navbar from "./Navbar";
import AdminPage from "./AdminPage";
import ProfilePage from "./ProfilePage";
import "./App.css";
import ApiDocsPage from "./ApiDocsPage";
import DeleteProfileForm from "./DeleteProfileForm";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentPage, setCurrentPage] = useState("login");

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setIsAdmin(false);
    setCurrentPage("login");
  };

  return (
    <div>
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isLoggedIn={isLoggedIn}
        isAdmin={isAdmin}
        handleLogout={handleLogout}
      />

      {!isLoggedIn && currentPage === "login" && (
        <LoginForm
          setIsLoggedIn={setIsLoggedIn}
          setIsAdmin={setIsAdmin}
          setCurrentPage={setCurrentPage}
        />
      )}

      {/* Inscription normale */}
      {!isLoggedIn && currentPage === "register" && (
        <RegisterForm setCurrentPage={setCurrentPage} />
      )}

      {/* Ajout via admin */}
      {isLoggedIn && currentPage === "register-admin" && (
        <RegisterForm setCurrentPage={setCurrentPage} fromAdmin={true} />
      )}
      {isLoggedIn && currentPage === "profile" && (
        <ProfilePage setPage={setCurrentPage}/>
      )}

      {isLoggedIn && isAdmin && currentPage === "admin" && (
        <AdminPage setPage={setCurrentPage} />
      )}
      {currentPage === "delete" && isAdmin && (
        <DeleteProfileForm setPage={setCurrentPage} />
      )}
      {currentPage === "docs" && <ApiDocsPage />}
    </div>
  );
}

export default App;