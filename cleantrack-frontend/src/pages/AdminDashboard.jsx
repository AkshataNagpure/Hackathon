
import { useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  CheckCircle,
  Clock3,
  FileText,
  Leaf,
  Moon,
  Power,
  Recycle,
  ShieldCheck,
  Sparkles,
  Sun,
  Trash2,
  Truck,
  UserCog,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import NotificationBell from "../components/NotificationBell";
import "./AdminDashboard.css";

function AdminDashboard() {
  const { user, logout } = useAuth();
  const [reports, setReports] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingWorkerId, setDeletingWorkerId] = useState(null);
  const [workerDeleteError, setWorkerDeleteError] = useState("");
  const [theme, setTheme] = useState("sunlit");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const [reportsResponse, workersResponse] = await Promise.all([
          api.get("/admin/complaints"),
          api.get("/admin/workers"),
        ]);

        setReports(reportsResponse.data);
        setWorkers(workersResponse.data);
      } catch (err) {
        console.error("Dashboard error:", err);
        setError(
          err.response?.data?.message || "Unable to load dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Total reports",
      value: reports.length,
      icon: FileText,
      tone: "moss",
      note: "Community observations",
    },
    {
      title: "Awaiting action",
      value: reports.filter((report) => report.status === "PENDING").length,
      icon: Clock3,
      tone: "amber",
      note: "Ready to be assigned",
    },
    {
      title: "Assigned",
      value: reports.filter((report) => report.status === "ASSIGNED").length,
      icon: Users,
      tone: "blue",
      note: "With a field team",
    },
    {
      title: "In progress",
      value: reports.filter((report) => report.status === "IN_PROGRESS").length,
      icon: Truck,
      tone: "leaf",
      note: "Being taken care of",
    },
    {
      title: "Restored",
      value: reports.filter((report) => report.status === "RESOLVED").length,
      icon: CheckCircle,
      tone: "green",
      note: "Issues resolved",
    },
  ];

  const citizenCount = new Set(
    reports.map((report) => report.citizenId).filter((id) => id != null)
  ).size;

  const resolvedCount = reports.filter(
    (report) => report.status === "RESOLVED"
  ).length;

  const resolutionRate = reports.length
    ? Math.round((resolvedCount / reports.length) * 100)
    : 0;

  const recentReports = reports.slice().reverse().slice(0, 5);
  const firstName = user?.name?.trim().split(/\s+/)[0] || "there";

  const deleteWorker = async (worker) => {
    if (!window.confirm(`Delete worker ${worker.name}?`)) {
      return;
    }

    setWorkerDeleteError("");
    setDeletingWorkerId(worker.id);

    try {
      await api.delete(`/admin/workers/${worker.id}`);

      setWorkers((currentWorkers) =>
        currentWorkers.filter(
          (currentWorker) => currentWorker.id !== worker.id
        )
      );
    } catch (err) {
      console.error("Delete worker error:", err);
      setWorkerDeleteError(
        err.response?.data?.message ||
          "Unable to delete worker. Please try again."
      );
    } finally {
      setDeletingWorkerId(null);
    }
  };

  return (
    <div className={`eco-dashboard theme-${theme}`}>
      <nav className="eco-nav">
        <Link className="eco-brand" to="/admin" aria-label="CleanTrack home">
          <span className="eco-brand-mark">
            <Leaf size={19} />
          </span>

          <span>
            clean<span>track</span>
          </span>

          <span className="eco-brand-tag">CITY CARE</span>
        </Link>

        <div className="eco-nav-right">
          <span className="eco-admin-label">
            <ShieldCheck size={15} /> Admin
          </span>

          <NotificationBell />

          <button
            type="button"
            className="eco-logout"
            onClick={logout}
            aria-label="Log out"
            title="Log out"
          >
            <Power size={17} />
          </button>
        </div>
      </nav>

      <main className="eco-main">
        <section className="eco-welcome">
          <div className="eco-welcome-content">
            <div className="eco-eyebrow">
              <span /> YOUR CITY, IN GOOD HANDS
            </div>

            <h1>
              A little greener,
              <br />
              <em>every day.</em>
            </h1>

            <p>
              Good to see you, {firstName}. Here’s how your community is
              working together for a cleaner, healthier city.
            </p>

            <div className="eco-welcome-meta">
              <span className="eco-live-dot" />
              Community systems are up to date
            </div>
          </div>

          <div className="eco-garden-art" aria-hidden="true">
            <div className="eco-sun-glow" />
            <div className="eco-art-orbit eco-orbit-one" />
            <div className="eco-art-orbit eco-orbit-two" />

            <span className="eco-art-spark spark-one">
              <Sparkles size={17} />
            </span>

            <span className="eco-art-spark spark-two">
              <Sparkles size={12} />
            </span>

            <div className="eco-art-leaf leaf-one">
              <Leaf size={88} strokeWidth={1.1} />
            </div>

            <div className="eco-art-leaf leaf-two">
              <Leaf size={62} strokeWidth={1.1} />
            </div>

            <div className="eco-art-leaf leaf-three">
              <Leaf size={48} strokeWidth={1.1} />
            </div>

            <div className="eco-art-ground" />

            <div className="eco-art-pill">
              <Recycle size={16} /> Small actions. Living city.
            </div>
          </div>
        </section>

        <div className="eco-section-heading">
          <div>
            <span className="eco-section-kicker">THE BIG PICTURE</span>
            <h2>Community impact</h2>
          </div>

          <button
            type="button"
            className="eco-theme-toggle"
            onClick={() =>
              setTheme(theme === "sunlit" ? "forest" : "sunlit")
            }
            aria-label={`Switch to ${
              theme === "sunlit" ? "forest" : "sunlit"
            } theme`}
            aria-pressed={theme === "forest"}
          >
            {theme === "sunlit" ? (
              <Moon size={16} />
            ) : (
              <Sun size={16} />
            )}

            {theme === "sunlit" ? "Forest mode" : "Sunlit mode"}
          </button>
        </div>

        {loading && (
          <div className="eco-message" role="status">
            <span className="eco-spinner" />
            Gathering your city’s latest updates…
          </div>
        )}

        {error && (
          <div className="eco-message eco-error" role="alert">
            <span>{error}</span>

            <button
              type="button"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <section
              className="eco-stats-grid"
              aria-label="Report statistics"
            >
              {stats.map((item, index) => {
                const Icon = item.icon;

                return (
                  <article
                    className={`eco-stat-card tone-${item.tone}`}
                    key={item.title}
                    style={{ "--card-index": index }}
                  >
                    <div className="eco-stat-top">
                      <span className="eco-stat-icon">
                        <Icon size={19} />
                      </span>

                      <span className="eco-stat-spark">
                        <Activity size={15} />
                      </span>
                    </div>

                    <p>{item.title}</p>

                    <div className="eco-stat-value">
                      {item.value}
                    </div>

                    <span className="eco-stat-note">
                      {item.note}
                    </span>
                  </article>
                );
              })}
            </section>

            <section
              className="eco-insights-grid"
              aria-label="Community overview"
            >
              <article className="eco-resolution-card">
                <div className="eco-resolution-head">
                  <div>
                    <span className="eco-section-kicker">
                      A HEALTHIER HABITAT
                    </span>

                    <h3>Resolution progress</h3>
                  </div>

                  <span className="eco-resolution-icon">
                    <Leaf size={19} />
                  </span>
                </div>

                <div className="eco-progress-row">
                  <div className="eco-progress-value">
                    {resolutionRate}<span>%</span>
                  </div>

                  <p>
                    {resolvedCount} of {reports.length} reports have
                    been resolved. Every completed task makes room
                    for a brighter neighborhood.
                  </p>
                </div>

                <div
                  className="eco-progress-track"
                  role="progressbar"
                  aria-label="Reports resolved"
                  aria-valuenow={resolutionRate}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <span style={{ width: `${resolutionRate}%` }} />
                </div>

                <div className="eco-progress-caption">
                  <span>Keep the momentum growing</span>
                  <span>{resolutionRate}%</span>
                </div>
              </article>

              <article className="eco-community-card">
                <span className="eco-community-icon">
                  <Users size={20} />
                </span>

                <span className="eco-section-kicker">
                  PEOPLE POWER
                </span>

                <div className="eco-community-numbers">
                  <div>
                    <strong>{citizenCount}</strong>
                    <span>active citizens</span>
                  </div>

                  <i />

                  <div>
                    <strong>{workers.length}</strong>
                    <span>field workers</span>
                  </div>
                </div>

                <p>
                  A whole community making cleaner streets a shared effort.
                </p>
              </article>
            </section>

            <section className="eco-workspace-grid">
              <article className="eco-reports-panel">
                <div className="eco-panel-heading">
                  <div>
                    <span className="eco-section-kicker">
                      FRESH FROM THE FIELD
                    </span>

                    <h3>Recent reports</h3>
                  </div>

                  <Link
                    className="eco-text-link"
                    to="/admin/reports"
                  >
                    All reports <ArrowUpRight size={16} />
                  </Link>
                </div>

                {recentReports.length === 0 ? (
                  <div className="eco-empty-state">
                    <span>
                      <Leaf size={22} />
                    </span>

                    <strong>A clean slate!</strong>

                    <p>
                      No community reports have been submitted yet.
                    </p>
                  </div>
                ) : (
                  <div className="eco-table-wrap">
                    <table className="eco-table">
                      <thead>
                        <tr>
                          <th>Report</th>
                          <th>Submitted by</th>
                          <th>Category</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {recentReports.map((report) => (
                          <tr key={report.id}>
                            <td>
                              <span className="eco-report-title">
                                {report.title || "Untitled report"}
                              </span>
                            </td>

                            <td>
                              {report.citizenName || "Community member"}
                            </td>

                            <td>
                              <span className="eco-category">
                                {report.category || "General"}
                              </span>
                            </td>

                            <td>
                              <span
                                className={`eco-status status-${(
                                  report.status || "unknown"
                                )
                                  .toLowerCase()
                                  .replace(/_/g, "-")}`}
                              >
                                <i />

                                {(report.status || "Unknown").replace(
                                  /_/g,
                                  " "
                                )}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </article>

              <aside className="eco-actions-panel">
                <div className="eco-panel-heading">
                  <div>
                    <span className="eco-section-kicker">
                      MAKE AN IMPACT
                    </span>

                    <h3>Quick actions</h3>
                  </div>
                </div>

                <Link
                  className="eco-action-link"
                  to="/admin/reports"
                >
                  <span className="eco-action-icon action-mint">
                    <FileText size={18} />
                  </span>

                  <span>
                    <strong>Manage reports</strong>
                    <small>Review and assign requests</small>
                  </span>

                  <ArrowUpRight size={16} />
                </Link>

                <Link
                  className="eco-action-link"
                  to="/admin/workers"
                >
                  <span className="eco-action-icon action-peach">
                    <UserCog size={18} />
                  </span>

                  <span>
                    <strong>Manage field team</strong>
                    <small>Keep your crew connected</small>
                  </span>

                  <ArrowUpRight size={16} />
                </Link>

                <div className="eco-actions-note">
                  <Sparkles size={16} />

                  <span>
                    Great things grow when a community works together.
                  </span>
                </div>
              </aside>
            </section>

            <section
              className="eco-reports-panel eco-workers-panel"
              aria-label="Manage field workers"
            >
              <div className="eco-panel-heading">
                <div>
                  <span className="eco-section-kicker">
                    YOUR FIELD TEAM
                  </span>

                  <h3>Manage workers</h3>
                </div>

                <Link
                  className="eco-text-link"
                  to="/admin/workers"
                >
                  Add worker <ArrowUpRight size={16} />
                </Link>
              </div>

              {workerDeleteError && (
                <div className="eco-message eco-error" role="alert">
                  {workerDeleteError}
                </div>
              )}

              {workers.length === 0 ? (
                <div className="eco-empty-state">
                  <span>
                    <Users size={22} />
                  </span>

                  <strong>No field workers yet</strong>

                  <p>
                    Add a worker to build your city care team.
                  </p>
                </div>
              ) : (
                <div className="eco-table-wrap">
                  <table className="eco-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {workers.map((worker) => (
                        <tr key={worker.id}>
                          <td>
                            <span className="eco-report-title">
                              {worker.name}
                            </span>
                          </td>

                          <td>{worker.email}</td>

                          <td>{worker.phone || "-"}</td>

                          <td>
                            <button
                              type="button"
                              className="eco-delete-worker"
                              onClick={() => deleteWorker(worker)}
                              disabled={deletingWorkerId !== null}
                              aria-label={`Delete ${worker.name}`}
                            >
                              <Trash2
                                size={14}
                                aria-hidden="true"
                              />

                              {deletingWorkerId === worker.id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}

        <footer className="eco-footer">
          <span>
            <Leaf size={14} /> Caring for our city, one report at a time.
          </span>

          <span>
            CleanTrack <i /> Community operations
          </span>
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;
