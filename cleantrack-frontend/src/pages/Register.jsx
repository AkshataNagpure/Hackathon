
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Leaf } from "lucide-react";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Object.values(form).some(value => !value.trim())) {
      setError("Please fill all fields");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid email");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      setError("Enter a valid 10-digit phone number");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    const users = JSON.parse(
      localStorage.getItem("cleantrack_users") || "[]"
    );

    const exists = users.some(
      user => user.email === form.email
    );

    if (exists) {
      setError("Email is already registered");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      phone: form.phone,
      password: form.password,
      role: "CITIZEN"
    };

    users.push(newUser);

    localStorage.setItem(
      "cleantrack_users",
      JSON.stringify(users)
    );

    alert("Registration successful!");

    navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">
          <Leaf size={35} />
          <h2>CleanTrack</h2>
        </div>

        <h3>Create Account</h3>

        <p className="auth-subtitle">
          Join us to keep your city clean.
        </p>

        <form onSubmit={handleSubmit}>

          {[
            { name: "name", label: "Full Name", type: "text" },
            { name: "email", label: "Email Address", type: "email" },
            { name: "phone", label: "Phone Number", type: "tel" },
            { name: "password", label: "Password", type: "password" },
            { name: "confirmPassword", label: "Confirm Password", type: "password" }
          ].map(field => (
            <div className="mb-3" key={field.name}>
              <label className="form-label">
                {field.label}
              </label>

              <input
                className="form-control"
                type={field.type}
                name={field.name}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                value={form[field.name]}
                onChange={handleChange}
              />
            </div>
          ))}

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          <button className="btn auth-btn w-100">
            Register
          </button>

        </form>

        <p className="auth-footer">
          Already have an account?{" "}
          <Link to="/login">Login here</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
