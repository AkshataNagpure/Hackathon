import { Power } from "lucide-react";
import { useStoredState } from "../services/storage";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function WorkerTasks() {

  const { user, logout } = useAuth();

  const [reports, setReports] = useStoredState(
  "cleantrack_reports",
  []
);

  const myTasks = reports.filter(
    report => String(report.workerId) === String(user?.id)
  );

  const updateStatus = (reportId, newStatus) => {

    const updatedReports = reports.map(report =>
      report.id === reportId
        ? { ...report, status: newStatus }
        : report
    );

    localStorage.setItem(
      "cleantrack_reports",
      JSON.stringify(updatedReports)
    );

    setReports(updatedReports);
  };

  const uploadProof = (e, reportId) => {

    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be smaller than 2 MB");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {

      const updatedReports = reports.map(report =>
        report.id === reportId
          ? { ...report, proofImage: reader.result }
          : report
      );

      localStorage.setItem(
        "cleantrack_reports",
        JSON.stringify(updatedReports)
      );

      setReports(updatedReports);

      alert("Collection proof uploaded!");
    };

    reader.readAsDataURL(file);
  };

  const completed = myTasks.filter(
    task => task.status === "RESOLVED"
  ).length;

  const pending = myTasks.filter(
    task => task.status !== "RESOLVED"
  ).length;

  return (
    <div className="dashboard-page">

      <nav className="navbar bg-white shadow-sm px-4">
        <span className="navbar-brand text-success fw-bold">
          CleanTrack Worker
        </span>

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

        <h2>Worker Dashboard</h2>

        <p className="text-muted">
          Manage your assigned garbage collection tasks.
        </p>

        <div className="row g-3 my-3">

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <p className="text-muted">Total Assigned Tasks</p>
              <h3>{myTasks.length}</h3>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <p className="text-muted">Remaining Tasks</p>
              <h3>{pending}</h3>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm border-0 p-3">
              <p className="text-muted">Completed Tasks</p>
              <h3>{completed}</h3>
            </div>
          </div>

        </div>

        <h4 className="mb-3">My Assigned Tasks</h4>

        {myTasks.length === 0 ? (
          <div className="alert alert-info">
            No tasks assigned to you yet.
          </div>
        ) : (

          <div className="row g-3">

            {myTasks.slice().reverse().map(task => (

              <div className="col-12" key={task.id}>

                <div className="card shadow-sm border-0">

                  <div className="card-body">

                    <div className="row g-3">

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

                      <div className="col-md-9">

                        <h5>{task.title}</h5>

                        <p>{task.description}</p>

                        <p>
                          <strong>Category:</strong> {task.category}
                        </p>

                        <p>
                          <strong>Address:</strong> {task.address}
                        </p>

                        {task.latitude && (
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

                        {task.status === "ASSIGNED" && (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() =>
                              updateStatus(task.id, "IN_PROGRESS")
                            }
                          >
                            Start Collection
                          </button>
                        )}

                        {task.status === "IN_PROGRESS" && (
                          <div>

                            <label className="form-label">
                              Upload After-Cleaning Photograph
                            </label>

                            <input
                              type="file"
                              accept="image/*"
                              className="form-control mb-3"
                              onChange={e => uploadProof(e, task.id)}
                            />

                            {task.proofImage && (
                              <div className="mb-3">
                                <img
                                  src={task.proofImage}
                                  alt="Collection proof"
                                  className="report-preview"
                                />
                              </div>
                            )}

                            <button
                              className="btn btn-success btn-sm"
                              disabled={!task.proofImage}
                              onClick={() =>
                                updateStatus(task.id, "RESOLVED")
                              }
                            >
                              Mark as Completed
                            </button>

                          </div>
                        )}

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
