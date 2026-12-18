
import { useStoredState } from "../services/storage";
import { Link } from "react-router-dom";

function AdminReports() {
  const [reports, setReports] = useStoredState(
    "cleantrack_reports",
    []
  );

  const [users] = useStoredState(
    "cleantrack_users",
    []
  );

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

  const assignWorker = (reportId, workerId) => {
    if (!workerId) return;

    const worker = workers.find(
      w => String(w.id) === String(workerId)
    );

    if (!worker) {
      alert("Worker not found!");
      return;
    }

    const updatedReports = reports.map(report =>
      String(report.id) === String(reportId)
        ? {
            ...report,
            workerId: worker.id,
            workerName: worker.name,
            status: "ASSIGNED"
          }
        : report
    );

    setReports(updatedReports);

    alert(`${worker.name} assigned successfully!`);
  };

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between mb-4 flex-wrap gap-2">
        <h3>Manage Garbage Reports</h3>

        <Link to="/admin" className="btn btn-outline-success">
          Dashboard
        </Link>
      </div>

      {reports.length === 0 ? (
        <div className="alert alert-info">
          No garbage complaints available.
        </div>
      ) : (
        <div className="row g-3">

          {reports.slice().reverse().map(report => (

            <div className="col-12" key={report.id}>

              <div className="card border-0 shadow-sm">
                <div className="card-body">

                  <div className="row g-3">

                    <div className="col-md-3">

                      {report.image ? (
                        <img
                          src={report.image}
                          alt="Garbage"
                          className="report-card-image rounded"
                        />
                      ) : (
                        <div className="bg-light p-5 text-center">
                          No Image
                        </div>
                      )}

                    </div>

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
                            View Complaint Location
                          </a>

                        </div>
                      )}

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
                            onChange={e =>
                              assignWorker(report.id, e.target.value)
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

                          {workers.length === 0 && (
                            <p className="text-danger mt-2">
                              No workers available. Add a worker first.
                            </p>
                          )}

                        </div>
                      )}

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
  );
}

export default AdminReports;
