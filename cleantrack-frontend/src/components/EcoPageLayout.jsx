import { Leaf, Power } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function EcoPageLayout({ children }) {
  const { user, logout } = useAuth();

  return (
    <div className="eco-workspace">
      <nav className="eco-workspace-nav">
        <Link className="eco-workspace-brand" to="/">
          <span className="eco-workspace-brand-icon"><Leaf size={18} /></span>
          <span>clean<span>track</span></span>
        </Link>
        <div className="eco-workspace-nav-right">
          <span className="eco-workspace-status"><i /> Community workspace</span>
          {user?.name && <span className="eco-workspace-user">{user.name}</span>}
          <button
            type="button"
            className="eco-workspace-logout"
            onClick={logout}
            aria-label="Log out"
            title="Log out"
          >
            <Power size={17} />
          </button>
        </div>
      </nav>
      <main className="eco-workspace-content">{children}</main>
      <footer className="eco-workspace-footer">
        <span><Leaf size={14} /> A cleaner community grows together.</span>
        <Link to="/">About CleanTrack</Link>
      </footer>
    </div>
  );
}

export default EcoPageLayout;
