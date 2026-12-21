
import { Power } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import EcoCharacter from "../components/EcoCharacter";

function WorkerTasks() {
  const { user, logout } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [updatingId, setUpdatingId] = useState(null);
  const [uploadingId, setUploadingId] = useState(null);

  // Fetch tasks assigned to the logged-in worker
  const fetchTasks = async () => {
    try {
      setError("");

      const response = await api.get("/worker/tasks");

      setTasks(response.data);

    } catch (err) {
      console.error("Fetch tasks error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load your assigned tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Start garbage collection
  const startCollection = async (taskId) => {
    try {
      setUpdatingId(taskId);
      setError("");

      await api.put(`/worker/tasks/${taskId}/start`);

      await fetchTasks();

      alert("Collection started successfully!");

    } catch (err) {
      console.error("Start collection error:", err);

      if (err.response?.status !== 401 || err.response?.data?.message) {
        alert(
          err.response?.data?.message ||
          "Unable to start collection."
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  // Convert image into Base64 format
  const convertImageToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(
        new Error("Unable to read image.")
      );

      reader.readAsDataURL(file);
    });
  };

  // Upload after-cleaning photograph
  const uploadProof = async (e, taskId) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      e.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be smaller than 2 MB.");
      e.target.value = "";
      return;
    }

    try {
      setUploadingId(taskId);
      setError("");

      const image = await convertImageToBase64(file);

      await api.post(
        `/worker/tasks/${taskId}/proof`,
        { image }
      );

      await fetchTasks();

      alert("Collection proof uploaded successfully!");

    } catch (err) {
      console.error("Upload proof error:", err);

      alert(
        err.response?.data?.message ||
        "Unable to upload collection proof."
      );
    } finally {
      setUploadingId(null);
      e.target.value = "";
    }
  };

  // Mark collection task as completed
  const completeTask = async (taskId) => {
    try {
      setUpdatingId(taskId);
      setError("");

      await api.put(`/worker/tasks/${taskId}/complete`);

      await fetchTasks();

      alert("Task completed successfully!");

    } catch (err) {
      console.error("Complete task error:", err);

      alert(
        err.response?.data?.message ||
        "Unable to complete task."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  // Calculate dashboard counts
  const completed = tasks.filter(
    task => task.status === "RESOLVED"
  ).length;

  const pending = tasks.filter(
    task => task.status !== "RESOLVED"
  ).length;

  return (
    <div className="dashboard-page eco-worker-dashboard">

      {/* Navbar */}
      <nav className="navbar bg-white shadow-sm px-4">

        <Link to="/worker" className="navbar-brand text-success fw-bold">
          CleanTrack <span className="eco-nav-caption">FIELD TEAM</span>
        </Link>

        <div className="d-flex gap-3 align-items-center">
          <span>{user?.name}</span>

          <button
            onClick={logout}
            className="btn btn-outline-danger"
            title="Logout"
            aria-label="Logout"
          >
            <Power size={20} />
          </button>
        </div>

      </nav>

      <div className="container py-4">

        <span className="eco-page-kicker">YOUR WORK MAKES A DIFFERENCE</span>
        <h2 className="eco-role-heading">Worker dashboard</h2>

        <p className="text-muted">
          Here are the neighborhood tasks entrusted to your care.
        </p>

        <EcoCharacter variant="worker" className="eco-worker-illustration" />

        {/* Dashboard Statistics */}
        <div className="row g-3 my-3">

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <p className="text-muted">Assigned tasks</p>
              <h3>{tasks.length}</h3>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <p className="text-muted">Still to care for</p>
              <h3>{pending}</h3>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <p className="text-muted">Completed</p>
              <h3>{completed}</h3>
            </div>
          </div>

        </div>

        <div className="eco-dashboard-section-title">
          <div>
            <span className="eco-page-kicker">ON YOUR ROUTE</span>
            <h4 className="mb-0">My assigned tasks</h4>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="alert alert-info">
            Loading your tasks...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="alert alert-danger">
            {error}

            <button
              className="btn btn-sm btn-outline-danger ms-3"
              onClick={() => {
                setLoading(true);
                fetchTasks();
              }}
            >
              Retry
            </button>
          </div>
        )}

        {/* No Tasks */}
        {!loading && !error && tasks.length === 0 && (
          <div className="alert alert-info">
            No tasks assigned to you yet.
          </div>
        )}

        {/* Task List */}
        {!loading && !error && tasks.length > 0 && (

          <div className="row g-3">

            {tasks.slice().reverse().map(task => (

              <div className="col-12" key={task.id}>

                <div className="card shadow-sm border-0">

                  <div className="card-body">

                    <div className="row g-3">

                      {/* Garbage Image */}
                      <div className="col-md-3">

                        {task.image ? (
                          <img
                            src={task.image}
                            alt="Garbage"
                            className="report-card-image rounded"
                          />
                        ) : (
                          <div className="bg-light p-4">
                            No Image
                          </div>
                        )}

                      </div>

                      {/* Task Details */}
                      <div className="col-md-9">

                        <h5>{task.title}</h5>

                        <p>{task.description}</p>

                        <p>
                          <strong>Category:</strong>{" "}
                          {task.category}
                        </p>

                        <p>
                          <strong>Address:</strong>{" "}
                          {task.address}
                        </p>

                        {task.latitude != null &&
                          task.longitude != null && (
                            <a
                              href={`https://www.google.com/maps?q=${task.latitude},${task.longitude}`}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-sm btn-outline-primary mb-3"
                            >
                              View Location
                            </a>
                          )}

                        <p>
                          <strong>Status:</strong>{" "}
                          <span className="badge bg-secondary">
                            {task.status}
                          </span>
                        </p>

                        {/* Start Collection */}
                        {task.status === "ASSIGNED" && (
                          <button
                            className="btn btn-primary btn-sm"
                            disabled={updatingId === task.id}
                            onClick={() => startCollection(task.id)}
                          >
                            {updatingId === task.id
                              ? "Starting..."
                              : "Start Collection"}
                          </button>
                        )}

                        {/* Upload Proof and Complete */}
                        {task.status === "IN_PROGRESS" && (
                          <div>

                            <label className="form-label">
                              Upload After-Cleaning Photograph
                            </label>

                            <input
                              type="file"
                              accept="image/*"
                              className="form-control mb-3"
                              onChange={e =>
                                uploadProof(e, task.id)
                              }
                              disabled={uploadingId === task.id}
                            />

                            {uploadingId === task.id && (
                              <p className="text-muted">
                                Uploading photograph...
                              </p>
                            )}

                            {task.proofImage && (
                              <div className="mb-3">

                                <strong>Uploaded Collection Proof</strong>

                                <br />

                                <img
                                  src={task.proofImage}
                                  alt="Collection proof"
                                  className="report-preview mt-2"
                                />

                              </div>
                            )}

                            <button
                              className="btn btn-success btn-sm"
                              disabled={
                                !task.proofImage ||
                                updatingId === task.id ||
                                uploadingId === task.id
                              }
                              onClick={() => completeTask(task.id)}
                            >
                              {updatingId === task.id
                                ? "Completing..."
                                : "Mark as Completed"}
                            </button>

                          </div>
                        )}

                        {/* Completed Task */}
                        {task.status === "RESOLVED" && (
                          <div className="alert alert-success mt-2 mb-0">
                            Task completed successfully!
                          </div>
                        )}

                      </div>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default WorkerTasks;
