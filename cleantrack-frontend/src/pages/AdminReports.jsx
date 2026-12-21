
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import api from "../services/api";
import EcoPageLayout from "../components/EcoPageLayout";

function AdminReports() {
  const [reports, setReports] = useState([]);
  const [workers, setWorkers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [assigningId, setAssigningId] = useState(null);

  // Fetch complaints and workers from backend
  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [reportsResponse, workersResponse] =
        await Promise.all([
          api.get("/admin/complaints"),
          api.get("/admin/workers")
        ]);

      setReports(reportsResponse.data);
      setWorkers(workersResponse.data);

    } catch (err) {
      console.error("Admin reports error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load complaints. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Assign worker through backend
  const assignWorker = async (reportId, workerId) => {
    if (!workerId) return;

    const worker = workers.find(
      w => String(w.id) === String(workerId)
    );

    if (!worker) {
      alert("Worker not found!");
      return;
    }

    try {
      setAssigningId(reportId);

      await api.put(
        `/admin/complaints/${reportId}/assign/${workerId}`
      );

      // Refresh complaints after successful assignment
      const response = await api.get("/admin/complaints");
      setReports(response.data);

      alert(`${worker.name} assigned successfully!`);

    } catch (err) {
      console.error("Worker assignment error:", err);

      alert(
        err.response?.data?.message ||
        "Unable to assign worker. Please try again."
      );
    } finally {
      setAssigningId(null);
    }
  };

  if (loading) {
    return (
      <EcoPageLayout>
        <div className="container py-5 text-center">
          <span className="eco-loading-spinner" />
          <h5 className="mt-3">Loading community reports...</h5>
        </div>
      </EcoPageLayout>
    );
  }

  return (
    <EcoPageLayout>
      <div className="container py-4">

      <div className="d-flex justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <span className="eco-page-kicker">COMMUNITY CARE</span>
          <h3 className="mb-1">Manage reports</h3>
          <p className="text-muted mb-0">Review neighborhood concerns and connect them with the right team.</p>
        </div>

        <Link to="/admin" className="btn btn-outline-success">
          Dashboard
        </Link>
      </div>

      {error && (
        <div className="alert alert-danger">
          {error}
          <button
            className="btn btn-sm btn-outline-danger ms-3"
            onClick={fetchData}
          >
            Retry
          </button>
        </div>
      )}

      {!error && reports.length === 0 && (
        <div className="alert alert-info">
          No garbage complaints available.
        </div>
      )}

      {!error && reports.length > 0 && (
        <div className="row g-3">

          {reports.slice().reverse().map(report => (

            <div className="col-12" key={report.id}>

              <div className="card border-0 shadow-sm">
                <div className="card-body">

                  <div className="row g-3">

                    {/* Complaint Image */}
                    <div className="col-md-3">

                      {report.image ? (
                        <img
                          src={report.image}
                          alt={`Report: ${report.title || "community concern"}`}
                          className="report-card-image rounded"
                        />
                      ) : (
                        <div className="eco-image-placeholder">
                          <span><Leaf size={24} /></span>
                          <small>Community report</small>
                        </div>
                      )}

                    </div>

                    {/* Complaint Details */}
                    <div className="col-md-9">

                      <div className="d-flex justify-content-between flex-wrap gap-2">
                        <h5>{report.title}</h5>

                        <span className="badge bg-secondary">
                          {report.status}
                        </span>
                      </div>

                      <p>{report.description}</p>

                      <p>
                        <strong>Citizen:</strong>{" "}
                        {report.citizenName}
                      </p>

                      <p>
                        <strong>Category:</strong>{" "}
                        {report.category}
                      </p>

                      <p>
                        <strong>Address:</strong>{" "}
                        {report.address}
                      </p>

                      <p>
                        <strong>Priority:</strong>{" "}
                        {report.priority || "NORMAL"}
                      </p>

                      {/* GPS Location */}
                      {report.latitude != null &&
                        report.longitude != null && (
                          <div className="mb-3">

                            <p>
                              <strong>GPS:</strong>{" "}
                              {report.latitude}, {report.longitude}
                            </p>

                            <a
                              href={`https://www.google.com/maps?q=${report.latitude},${report.longitude}`}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-outline-primary btn-sm"
                            >
                              View Complaint Location
                            </a>

                          </div>
                        )}

                      {/* Worker Assignment */}
                      <p>
                        <strong>Assigned Worker:</strong>{" "}
                        {report.workerName || "Not Assigned"}
                      </p>

                      {(report.status === "PENDING" ||
                        report.status === "ASSIGNED") && (

                        <div className="mb-3">

                          <label className="form-label">
                            Assign / Change Worker
                          </label>

                          <select
                            className="form-select"
                            style={{ maxWidth: "300px" }}
                            value={report.workerId ?? ""}
                            disabled={assigningId === report.id}
                            onChange={e =>
                              assignWorker(
                                report.id,
                                e.target.value
                              )
                            }
                          >
                            <option value="">
                              Select Worker
                            </option>

                            {workers.map(worker => (
                              <option
                                key={worker.id}
                                value={worker.id}
                              >
                                {worker.name}
                              </option>
                            ))}

                          </select>

                          {assigningId === report.id && (
                            <small className="text-muted">
                              Assigning worker...
                            </small>
                          )}

                          {workers.length === 0 && (
                            <p className="text-danger mt-2">
                              No workers available. Add a worker first.
                            </p>
                          )}

                        </div>
                      )}

                      {/* Collection Proof */}
                      {report.proofImage && (
                        <div className="mt-3">

                          <strong>Collection Proof</strong>

                          <br />

                          <img
                            src={report.proofImage}
                            alt="Cleaning proof"
                            className="report-preview mt-2"
                          />

                        </div>
                      )}

                      <p className="text-muted mt-3 mb-0">
                        <small>
                          Submitted: {report.createdAt}
                        </small>
                      </p>

                    </div>
                  </div>

                </div>
              </div>

            </div>

          ))}

        </div>
      )}

      </div>
    </EcoPageLayout>
  );
}

export default AdminReports;
