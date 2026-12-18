import { Power } from "lucide-react";
import { useStoredState } from "../services/storage";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  PlusCircle,
  FileText,
  Clock,
  CheckCircle,
  Truck
} from "lucide-react";

function CitizenDashboard() {
  const { user, logout } = useAuth();

  const [reports] = useStoredState(
  "cleantrack_reports",
  []
);

  const myReports = reports.filter(
    report => report.citizenId === user?.id
  );

  const total = myReports.length;

  const pending = myReports.filter(
    r => r.status === "PENDING"
  ).length;

  const progress = myReports.filter(
    r => r.status === "IN_PROGRESS"
  ).length;

  const resolved = myReports.filter(
    r => r.status === "RESOLVED"
  ).length;

  const stats = [
    {
      title: "Total Reports",
      value: total,
      icon: <FileText />,
      color: "primary"
    },
    {
      title: "Pending",
      value: pending,
      icon: <Clock />,
      color: "warning"
    },
    {
      title: "In Progress",
      value: progress,
      icon: <Truck />,
      color: "info"
    },
    {
      title: "Resolved",
      value: resolved,
      icon: <CheckCircle />,
      color: "success"
    }
  ];

  return (
    <div className="dashboard-page">

      <nav className="navbar bg-white shadow-sm px-4">
        <span className="navbar-brand text-success fw-bold">
          CleanTrack
        </span>

        <div className="d-flex align-items-center gap-3">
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

        <div className="welcome-section mb-4">
          <h2>Hello, {user?.name}!</h2>

          <p className="text-muted">
            Welcome to your CleanTrack dashboard.
            Help us make your city cleaner.
          </p>

          <Link to="/new-report" className="btn btn-success">
            <PlusCircle size={18} className="me-2" />
            Report Garbage
          </Link>
        </div>

        <h5 className="mb-3">Your Report Overview</h5>

        <div className="row g-3 mb-4">

          {stats.map((item) => (
            <div className="col-12 col-sm-6 col-lg-3" key={item.title}>
              <div className="card stat-card border-0 shadow-sm">
                <div className="card-body">

                  <div className="d-flex justify-content-between">
                    <div>
                      <p className="text-muted mb-2">
                        {item.title}
                      </p>

                      <h3>{item.value}</h3>
                    </div>

                    <div className={`stat-icon text-${item.color}`}>
                      {item.icon}
                    </div>
                  </div>

                </div>
              </div>
            </div>
          ))}

        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body">

            <div className="d-flex justify-content-between mb-3">
              <h5>Recent Reports</h5>

              <Link to="/my-reports">
                View All
              </Link>
            </div>

            {myReports.length === 0 ? (
              <div className="text-center py-4">
                <FileText size={40} className="text-muted mb-2" />

                <p className="text-muted">
                  You haven't submitted any reports yet.
                </p>

                <Link to="/new-report" className="btn btn-success">
                  Submit Your First Report
                </Link>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Report</th>
                      <th>Category</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {myReports.slice(-5).reverse().map(report => (
                      <tr key={report.id}>
                        <td>{report.title}</td>
                        <td>{report.category}</td>
                        <td>
                          <span className="badge bg-secondary">
                            {report.status}
                          </span>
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
    </div>
  );
}

export default CitizenDashboard;
