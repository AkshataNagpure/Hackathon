
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AuthLayout from "../components/AuthLayout";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(() => {
    if (sessionStorage.getItem("cleantrack_session_expired") !== "true") {
      return "";
    }

    sessionStorage.removeItem("cleantrack_session_expired");
    return "Your session expired. Please log in again.";
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const loggedInUser = await login(email, password);

      if (loggedInUser.role === "ADMIN") {
        navigate("/admin");
      } else if (loggedInUser.role === "WORKER") {
        navigate("/worker");
      } else if (loggedInUser.role === "CITIZEN") {
        navigate("/citizen");
      } else {
        setError("Invalid user role.");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="WELCOME BACK"
      title="Welcome back."
      subtitle="Log in to continue caring for your community."
      switchText="New to CleanTrack?"
      switchLabel="Create account"
      switchTo="/register"
      illustration="bag"
    >
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label" htmlFor="login-email">Email</label>
          <input
            id="login-email"
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            autoComplete="email"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />
        </div>

        <button
          type="submit"
          className="btn btn-success w-100"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <p className="text-center mt-3 mb-0">
        Don't have an account?{" "}
        <Link to="/register">Register</Link>
      </p>
    </AuthLayout>
  );
}

export default Login;
