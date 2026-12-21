
import { useEffect, useState } from "react";
import { Power } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import EcoCharacter from "../components/EcoCharacter";
// import NotificationBell from "../components/NotificationBell";
import {
  PlusCircle,
  FileText,
  Clock,
  CheckCircle,
  Truck,
  Users
} from "lucide-react";

function CitizenDashboard() {
  const { user, logout } = useAuth();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch logged-in citizen's reports from backend
  const fetchMyReports = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/complaints/my");

      setReports(response.data);

    } catch (err) {
      console.error("Dashboard reports error:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load your reports."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyReports();
  }, []);

  // Calculate report statistics
  const total = reports.length;

  const pending = reports.filter(
    r => r.status === "PENDING"
  ).length;

  const assigned = reports.filter(
    r => r.status === "ASSIGNED"
  ).length;

  const progress = reports.filter(
    r => r.status === "IN_PROGRESS"
  ).length;

  const resolved = reports.filter(
    r => r.status === "RESOLVED"
  ).length;

  // Dashboard statistics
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
      title: "Assigned",
      value: assigned,
      icon: <Users />,
      color: "primary"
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
    <div className="dashboard-page eco-citizen-dashboard">

      {/* Navbar */}
      <nav className="navbar bg-white shadow-sm px-4">

        <Link to="/citizen" className="navbar-brand text-success fw-bold">
          CleanTrack <span className="eco-nav-caption">COMMUNITY CARE</span>
        </Link>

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
        {/* <NotificationBell /> */}
      </nav>

      <div className="container py-4">

        {/* Welcome Section */}
        <div className="welcome-section mb-4 eco-citizen-welcome">

          <span className="eco-welcome-kicker">YOUR NEIGHBORHOOD, YOUR IMPACT</span>
          <h2>Hello, {user?.name || "neighbor"}!</h2>

          <p className="text-muted">
            Every report helps local teams care for the places we share.
            Let’s make your city cleaner, one small action at a time.
          </p>

          <Link to="/new-report" className="btn btn-success eco-citizen-cta">
            <PlusCircle size={18} className="me-2" />
            Share a concern
          </Link>

          <EcoCharacter variant="citizen" />
        </div>

        {/* Report Statistics */}
        <div className="eco-dashboard-section-title">
          <div>
            <span className="eco-page-kicker">SMALL ACTIONS ADD UP</span>
            <h4 className="mb-0">Your community impact</h4>
          </div>
          <Link to="/my-reports" className="btn btn-outline-success btn-sm">Track my reports</Link>
        </div>

        {error && (
          <div className="alert alert-danger">
            {error}

            <button
              className="btn btn-sm btn-outline-danger ms-3"
              onClick={fetchMyReports}
            >
              Retry
            </button>
          </div>
        )}

        {loading ? (

          <div className="text-center py-4">
            Loading your reports...
          </div>

        ) : (

          <div className="row g-3 mb-4">

            {stats.map(item => (

              <div
                className="col-12 col-sm-6 col-lg"
                key={item.title}
              >

                <div className="card stat-card border-0 shadow-sm h-100">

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

        )}

        {/* Recent Reports */}
        <div className="card border-0 shadow-sm">

          <div className="card-body">

            <div className="d-flex justify-content-between mb-3">

              <h5>Recent reports</h5>

              <Link to="/my-reports">
                View All
              </Link>

            </div>

            {loading ? (

              <p className="text-muted">
                Loading reports...
              </p>

            ) : reports.length === 0 ? (

              <div className="text-center py-4">

                <FileText
                  size={40}
                  className="text-muted mb-2"
                />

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

                    {reports.slice().reverse().slice(0, 5).map(report => (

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
