import React, { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

const OAuthSuccess: React.FC = () => {
  const [params] = useSearchParams();

  useEffect(() => {
    const email = params.get("email");
    const name = params.get("name");

    console.log("Google user:", { email, name });

    // later:
    // save token
    // redirect to dashboard
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Login successful 🎉</h2>
      <p>Redirecting...</p>
    </div>
  );
};

export default OAuthSuccess;
