import React, { useState } from "react";
import AuthModal from "./components/AuthModal";

// Dummy functions — replace with real implementations
import { registerUser, loginUser } from "./authService"; // adjust path as needed

const YourComponent = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authType, setAuthType] = useState(""); // "register" or "login"
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null); // assuming you're managing user state here

  const handleRegisterClick = () => {
    setAuthType("register");
    setShowAuthModal(true);
  };

  const handleLoginClick = () => {
    setAuthType("login");
    setShowAuthModal(true);
  };

  const handleAuthSubmit = async (email, password) => {
    try {
      setError(null);
      let userCredential;

      if (authType === "register") {
        userCredential = await registerUser(email, password);
      } else {
        userCredential = await loginUser(email, password);
      }

      setUser(userCredential.user);
      setShowAuthModal(false);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <button onClick={handleRegisterClick}>Register</button>
      <button onClick={handleLoginClick}>Login</button>

      {showAuthModal && (
        <AuthModal
          type={authType}
          onClose={() => setShowAuthModal(false)}
          onSubmit={handleAuthSubmit}
          error={error}
        />
      )}
    </>
  );
};