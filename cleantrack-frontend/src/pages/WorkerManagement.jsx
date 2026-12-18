
import { useState } from "react";
import { Link } from "react-router-dom";
import { useStoredState } from "../services/storage";

function WorkerManagement() {
  const [users, setUsers] = useStoredState(
    "cleantrack_users",
    []
  );

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const [error, setError] = useState("");

  const workers = [
    {
      id: 2,
      name: "Demo Worker",
      email: "worker@cleantrack.demo",
      phone: "9999999999",
      role: "WORKER"
    },
    ...users.filter(
      user =>
        user.role?.toUpperCase() === "WORKER" &&
        String(user.id) !== "2"
    )
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addWorker = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.password.trim()
    ) {
      setError("Please fill all fields");
      return;
    }

    const email = form.email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email");
      return;
    }

    if (!/^\d{10}$/.test(form.phone.trim())) {
      setError("Enter a valid 10-digit phone number");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must have at least 6 characters");
      return;
    }

    const emailExists =
      users.some(
        user => user.email?.toLowerCase() === email
      ) ||
      email === "worker@cleantrack.demo" ||
      email === "admin@cleantrack.demo" ||
      email === "citizen@cleantrack.demo";

    if (emailExists) {
      setError("This email is already registered");
      return;
    }

    const newWorker = {
      id: Date.now(),
      name: form.name.trim(),
      email,
      phone: form.phone.trim(),
      password: form.password,
      role: "WORKER"
    };

    setUsers([...users, newWorker]);

    setForm({
      name: "",
      email: "",
      phone: "",
      password: ""
    });

    setError("");

    alert("Worker added successfully!");
  };

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between mb-4 flex-wrap gap-2">
        <h3>Worker Management</h3>

        <Link to="/admin" className="btn btn-outline-success">
          Dashboard
        </Link>
      </div>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <h5 className="mb-3">Add New Worker</h5>

          <form onSubmit={addWorker}>

            <div className="row g-3">

              <div className="col-md-6">
                <label className="form-label">
                  Worker Name
                </label>

                <input
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter worker name"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Email
                </label>

                <input
                  className="form-control"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter worker email"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Phone
                </label>

                <input
                  className="form-control"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
              </div>

              <div className="col-md-6">
                <label className="form-label">
                  Password
                </label>

                <input
                  className="form-control"
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Create password"
                />
              </div>

            </div>

            {error && (
              <div className="alert alert-danger mt-3">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-success mt-3"
            >
              Add Worker
            </button>

          </form>

        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body">

          <h5 className="mb-3">
            Registered Workers ({workers.length})
          </h5>

          <div className="table-responsive">

            <table className="table table-hover">

              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                </tr>
              </thead>

              <tbody>

                {workers.map(worker => (

                  <tr key={worker.id}>
                    <td>{worker.name}</td>
                    <td>{worker.email}</td>
                    <td>{worker.phone || "-"}</td>

                    <td>
                      <span className="badge bg-success">
                        {worker.role}
                      </span>
                    </td>
                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>
      </div>

    </div>
  );
}

export default WorkerManagement;
