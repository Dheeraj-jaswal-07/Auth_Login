import React from "react";

const GoogleLogin: React.FC = () => {
  const handleGoogleLogin = (): void => {
    window.location.href = "http://localhost:5000/auth/google";
  };

  return (
    <button
      onClick={handleGoogleLogin}
      style={{
        padding: "12px 20px",
        fontSize: "16px",
        cursor: "pointer",
      }}
    >
      Sign in with Google
    </button>
  );
};

export default GoogleLogin;
