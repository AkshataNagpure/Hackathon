import { ArrowRight, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import EcoCharacter from "./EcoCharacter";

function AuthLayout({
  children,
  eyebrow,
  title,
  subtitle,
  switchText,
  switchLabel,
  switchTo,
  illustration = "citizen",
}) {
  return (
    <div className="eco-auth-page">
      <header className="eco-public-nav">
        <Link className="eco-workspace-brand" to="/">
          <span className="eco-workspace-brand-icon"><Leaf size={18} /></span>
          <span>clean<span>track</span></span>
        </Link>
        <div className="eco-auth-switch">
          <span>{switchText}</span>
          <Link to={switchTo}>{switchLabel}<ArrowRight size={14} /></Link>
        </div>
      </header>

      <main className="eco-auth-layout">
        <section className="eco-auth-story">
          <span className="eco-auth-story-kicker"><Leaf size={14} /> SMALL ACTIONS, LASTING CHANGE</span>
          <h2>Cleaner streets<br />start <em>together.</em></h2>
          <p>
            Join neighbors, city teams, and local workers who are making
            everyday care for our shared environment easier.
          </p>
          <div className="eco-auth-story-note">
            <span className="eco-auth-story-avatars"><i /><i /><i /></span>
            <span>A community effort, growing every day</span>
          </div>
          <div className="eco-auth-decoration auth-decoration-one" />
          <div className="eco-auth-decoration auth-decoration-two" />
          <Leaf className="eco-auth-leaf" size={140} strokeWidth={0.8} />
          <EcoCharacter variant={illustration} />
        </section>

        <section className="eco-auth-card">
          <header className="eco-auth-card-heading">
            <span className="eco-auth-card-icon"><Leaf size={18} /></span>
            <span className="eco-auth-eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </header>
          {children}
        </section>
      </main>

      <footer className="eco-auth-footer">
        <span><Leaf size={13} /> CleanTrack · Better places begin with us.</span>
        <Link to="/">Back to home</Link>
      </footer>
    </div>
  );
}

export default AuthLayout;
