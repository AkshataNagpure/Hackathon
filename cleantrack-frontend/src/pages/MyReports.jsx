
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Leaf } from "lucide-react";
import api from "../services/api";
import EcoPageLayout from "../components/EcoPageLayout";

function MyReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch complaints submitted by logged-in citizen
  const fetchMyReports = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/complaints/my");

      setReports(response.data);

    } catch (err) {
      console.error("Fetch reports error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load your complaints."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyReports();
  }, []);

  // Status badge colors
  const getStatusClass = (status) => {
    switch (status) {
      case "RESOLVED":
        return "bg-success";

      case "IN_PROGRESS":
        return "bg-primary";

      case "ASSIGNED":
        return "bg-info text-dark";

      default:
        return "bg-warning text-dark";
    }
  };

  return (
    <EcoPageLayout>
      <div className="container py-4">

      <div className="d-flex justify-content-between mb-4 flex-wrap gap-2">
        <div>
          <span className="eco-page-kicker">YOUR COMMUNITY CONTRIBUTION</span>
          <h3 className="mb-1">My reports</h3>
          <p className="text-muted mb-0">Follow the progress of the places you care about.</p>
        </div>

        <Link to="/citizen" className="btn btn-outline-success">
          Dashboard
        </Link>
      </div>

      {loading ? (

        <div className="text-center py-5">
          Loading complaints...
        </div>

      ) : error ? (

        <div className="alert alert-danger">
          {error}

          <button
            className="btn btn-sm btn-outline-danger ms-3"
            onClick={fetchMyReports}
          >
            Retry
          </button>
        </div>

      ) : reports.length === 0 ? (

        <div className="eco-empty-panel">
          <span><Leaf size={24} /></span>
          <h5>No reports yet</h5>
          <p>When you spot something that needs care, share it with your community.</p>
          <Link to="/new-report" className="btn btn-success">Create your first report</Link>
        </div>

      ) : (

        <div className="row g-3">

          {reports.slice().reverse().map(report => (

            <div className="col-md-6" key={report.id}>

              <div className="card shadow-sm border-0 h-100">

                {/* Complaint Image */}
                {report.image && (
                  <img
                    src={report.image}
                    alt={`Report: ${report.title || "community concern"}`}
                    className="report-card-image"
                  />
                )}

                <div className="card-body">

                  <h5>{report.title}</h5>

                  <p className="text-muted">
                    {report.description}
                  </p>

                  <p>
                    <strong>Category:</strong>{" "}
                    {report.category}
                  </p>

                  <p>
                    <strong>Address:</strong>{" "}
                    {report.address}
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
                        View Location on Map
                      </a>

                    </div>
                  )}

                  <p>
                    <strong>Assigned Worker:</strong>{" "}
                    {report.workerName || "Not Assigned"}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span className={`badge ${getStatusClass(report.status)}`}>
                      {report.status}
                    </span>
                  </p>

                  {/* Collection Proof */}
                  {report.proofImage && (

                    <div className="mt-3">

                      <p>
                        <strong>Collection Proof</strong>
                      </p>

                      <img
                        src={report.proofImage}
                        alt="Collection proof"
                        className="report-preview"
                      />

                      {report.status === "RESOLVED" && (
                        <p className="text-success mt-2">
                          Your garbage complaint has been resolved!
                        </p>
                      )}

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

          ))}

        </div>
      )}

      </div>
    </EcoPageLayout>
  );
}

export default MyReports;
