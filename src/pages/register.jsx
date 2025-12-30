import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [metaAccount, setMetaAccount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    // Validation
    if (!username.trim()) {
      setError("Username is required");
      return;
    }
    if (!metaAccount.trim()) {
      setError("Meta account is required");
      return;
    }
    if (metaAccount.trim().length < 10) {
      setError("Meta account looks invalid");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await API.post("/register", {
        username: username.trim(),
        meta_account: metaAccount.trim(),
      });

      localStorage.setItem(
        "meta_account",
        res.data.meta_account || metaAccount.trim()
      );
      localStorage.setItem(
        "username",
        res.data.username || username.trim()
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.error ||
          err.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative z-10">
      <div className="grid-wrapper">
        <div className="grid-background" />
      </div>

      <div className="w-full max-w-md mx-4">
        <div className="bg-glass p-10">
          <h1 className="text-2xl font-semibold mb-2">
            Create your ChainChat account
          </h1>
          

          {error && (
            <div className="text-red-600 text-sm mb-3">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <input
              className="input-cc w-full"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={loading}
              style={{ borderRadius: "12px" }}
            />

            <input
              className="input-cc w-full"
              placeholder="Meta account (Xion address)"
              value={metaAccount}
              onChange={(e) => setMetaAccount(e.target.value)}
              disabled={loading}
              style={{ borderRadius: "12px" }}
            />

            <div className="flex gap-3 items-center">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? "Registering..." : "Register"}
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => navigate("/login")}
              >
                Back to login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
