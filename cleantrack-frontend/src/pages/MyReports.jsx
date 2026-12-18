
import { useStoredState } from "../services/storage";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MyReports() {
  const { user } = useAuth();

  const [reports] = useStoredState(
    "cleantrack_reports",
    []
  );

  const myReports = reports.filter(
    report => String(report.citizenId) === String(user?.id)
  );

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between mb-4 flex-wrap gap-2">
        <h3>My Garbage Reports</h3>

        <Link to="/citizen" className="btn btn-outline-success">
          Dashboard
        </Link>
      </div>

      {myReports.length === 0 ? (
        <div className="alert alert-info">
          No complaints submitted yet.
        </div>
      ) : (
        <div className="row g-3">

          {myReports.slice().reverse().map(report => (
            <div className="col-md-6" key={report.id}>

              <div className="card shadow-sm border-0 h-100">

                {report.image && (
                  <img
                    src={report.image}
                    alt="Reported garbage"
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

                  {report.latitude && report.longitude && (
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
                    <strong>Date:</strong>{" "}
                    {report.createdAt}
                  </p>

                  <p>
                    <strong>Assigned Worker:</strong>{" "}
                    {report.workerName || "Not Assigned"}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      className={`badge ${
                        report.status === "RESOLVED"
                          ? "bg-success"
                          : report.status === "IN_PROGRESS"
                          ? "bg-primary"
                          : report.status === "ASSIGNED"
                          ? "bg-info text-dark"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {report.status}
                    </span>
                  </p>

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

                </div>
              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default MyReports;
