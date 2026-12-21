
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, Users } from "lucide-react";
import api from "../services/api";
import EcoPageLayout from "../components/EcoPageLayout";

function WorkerManagement() {
  const [workers, setWorkers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [deletingWorkerId, setDeletingWorkerId] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  // Fetch registered workers from backend
  const fetchWorkers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/workers");

      setWorkers(response.data);

    } catch (err) {
      console.error("Fetch workers error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load workers."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add worker through Spring Boot
  const addWorker = async (e) => {
    e.preventDefault();

    setError("");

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
    const phone = form.phone.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      setError("Enter a valid 10-digit phone number");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must have at least 6 characters");
      return;
    }

    const emailExists = workers.some(
      worker => worker.email?.toLowerCase() === email
    );

    if (emailExists) {
      setError("This email is already registered");
      return;
    }

    try {
      setAdding(true);

      await api.post("/admin/workers", {
        name: form.name.trim(),
        email,
        phone,
        password: form.password
      });

      // Fetch updated worker list
      const response = await api.get("/admin/workers");
      setWorkers(response.data);

      setForm({
        name: "",
        email: "",
        phone: "",
        password: ""
      });

      alert("Worker added successfully!");

    } catch (err) {
      console.error("Add worker error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to add worker. Please try again."
      );
    } finally {
      setAdding(false);
    }
  };

  const deleteWorker = async (worker) => {
    if (!window.confirm(`Delete worker ${worker.name}?`)) {
      return;
    }

    setDeleteError("");
    setDeletingWorkerId(worker.id);

    try {
      await api.delete(`/admin/workers/${worker.id}`);
      setWorkers(currentWorkers =>
        currentWorkers.filter(currentWorker => currentWorker.id !== worker.id)
      );
    } catch (err) {
      if (err.response?.status !== 401 || err.response?.data?.message) {
        if (err.response?.status !== 401) {
          console.error("Delete worker error:", err);
        }

        setDeleteError(
          err.response?.data?.message ||
            "Unable to delete worker. Please try again."
        );
      }
    } finally {
      setDeletingWorkerId(null);
    }
  };

  return (
    <EcoPageLayout>
      <div className="container py-4">

      <div className="d-flex justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <span className="eco-page-kicker">THE PEOPLE BEHIND THE PROGRESS</span>
          <h3 className="mb-1">Field team</h3>
          <p className="text-muted mb-0">Build a crew ready to care for your community.</p>
        </div>

        <Link to="/admin" className="btn btn-outline-success">
          Dashboard
        </Link>
      </div>

      {/* Add Worker Form */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">

          <div className="eco-subsection-heading">
            <span className="eco-mini-icon"><Users size={18} /></span>
            <div>
              <h5 className="mb-1">Add a team member</h5>
              <p className="text-muted mb-0">Create a secure account for a field worker.</p>
            </div>
          </div>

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
              disabled={adding}
            >
              {adding ? "Adding Worker..." : "Add Worker"}
            </button>

          </form>

        </div>
      </div>

      {/* Registered Workers */}
      <div className="card shadow-sm border-0">
        <div className="card-body">

          <div className="eco-subsection-heading">
            <span className="eco-mini-icon"><Users size={18} /></span>
            <div>
              <h5 className="mb-1">Registered team</h5>
              <p className="text-muted mb-0">{workers.length} field {workers.length === 1 ? "worker" : "workers"} ready to help</p>
            </div>
          </div>

          {loading ? (
            <p>Loading workers...</p>
          ) : workers.length === 0 ? (
            <div className="alert alert-info">
              No workers registered yet.
            </div>
          ) : (

            <div className="table-responsive">
              {deleteError && (
                <div className="alert alert-danger" role="alert">
                  {deleteError}
                </div>
              )}

              <table className="table table-hover">

                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Actions</th>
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
                      <td>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => deleteWorker(worker)}
                          disabled={deletingWorkerId !== null}
                          aria-label={`Delete ${worker.name}`}
                        >
                          <Trash2 size={16} aria-hidden="true" />
                          {deletingWorkerId === worker.id ? "Deleting..." : "Delete"}
                        </button>
                      </td>
                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>
      </div>

      </div>
    </EcoPageLayout>
  );
}

export default WorkerManagement;
