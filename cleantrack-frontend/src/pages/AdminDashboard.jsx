import { Power } from "lucide-react";
import { useStoredState } from "../services/storage";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  FileText,
  Clock,
  Users,
  CheckCircle,
  UserCog
} from "lucide-react";

function AdminDashboard() {
  const { user, logout } = useAuth();

  const [reports] = useStoredState(
  "cleantrack_reports",
  []
);

  const users = JSON.parse(
    localStorage.getItem("cleantrack_users") || "[]"
  );

  const demoWorkers = [
    { id: 2, role: "WORKER" }
  ];

  const workers = [
    ...demoWorkers,
    ...users.filter(u => u.role === "WORKER")
  ];

  const citizens = users.filter(
    u => u.role === "CITIZEN"
  );

  const stats = [
    {
      title: "Total Reports",
      value: reports.length,
      icon: <FileText />,
      color: "primary"
    },
    {
      title: "Pending",
      value: reports.filter(r => r.status === "PENDING").length,
      icon: <Clock />,
      color: "warning"
    },
    {
      title: "Assigned / In Progress",
      value: reports.filter(
        r => ["ASSIGNED", "IN_PROGRESS"].includes(r.status)
      ).length,
      icon: <Users />,
      color: "info"
    },
    {
      title: "Resolved",
      value: reports.filter(r => r.status === "RESOLVED").length,
      icon: <CheckCircle />,
      color: "success"
    }
  ];

  return (
    <div className="dashboard-page">

      <nav className="navbar bg-white shadow-sm px-4">
        <span className="navbar-brand text-success fw-bold">
          CleanTrack Admin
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

        <h2>Admin Dashboard</h2>

        <p className="text-muted">
          Monitor garbage complaints and collection activities.
        </p>

        <div className="row g-3 my-3">

          {stats.map(item => (
            <div className="col-12 col-sm-6 col-lg-3" key={item.title}>
              <div className="card stat-card border-0 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <div>
                      <p className="text-muted">{item.title}</p>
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

        <div className="row g-3 mb-4">

          <div className="col-md-6">
            <div className="card border-0 shadow-sm p-3">
              <h5>Registered Citizens</h5>
              <h2>{citizens.length}</h2>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card border-0 shadow-sm p-3">
              <h5>Total Workers</h5>
              <h2>{workers.length}</h2>
            </div>
          </div>

        </div>

        <div className="d-flex gap-2 flex-wrap mb-4">

          <Link to="/admin/reports" className="btn btn-success">
            <FileText size={18} className="me-2" />
            Manage Reports
          </Link>

          <Link to="/admin/workers" className="btn btn-outline-success">
            <UserCog size={18} className="me-2" />
            Manage Workers
          </Link>

        </div>

        <div className="card border-0 shadow-sm">
          <div className="card-body">

            <h5 className="mb-3">Recent Complaints</h5>

            {reports.length === 0 ? (
              <p className="text-muted">No complaints submitted yet.</p>
            ) : (
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Citizen</th>
                      <th>Category</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {reports.slice().reverse().slice(0, 5).map(r => (
                      <tr key={r.id}>
                        <td>{r.title}</td>
                        <td>{r.citizenName}</td>
                        <td>{r.category}</td>
                        <td>
                          <span className="badge bg-secondary">
                            {r.status}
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

export default AdminDashboard;
