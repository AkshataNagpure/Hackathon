import {
  ArrowDown,
  ArrowRight,
  Check,
  ClipboardList,
  Leaf,
  MapPin,
  Moon,
  Recycle,
  ShieldCheck,
  Sparkles,
  Sun,
  Truck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import EcoCharacter from "../components/EcoCharacter";
import useTheme from "../context/useTheme";

function Home() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="eco-home">
      <header className="eco-home-nav">
        <Link className="eco-workspace-brand" to="/">
          <span className="eco-workspace-brand-icon"><Leaf size={18} /></span>
          <span>clean<span>track</span></span>
        </Link>
        <nav className="eco-home-links" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#our-impact">Our impact</a>
        </nav>
        <div className="eco-home-nav-actions">
          <button
            type="button"
            className="eco-home-theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "sunlit" ? "forest" : "sunlit"} theme`}
            aria-pressed={theme === "forest"}
          >
            {theme === "sunlit" ? <Moon size={16} /> : <Sun size={16} />}
            <span>{theme === "sunlit" ? "Forest mode" : "Sunlit mode"}</span>
          </button>
          <Link className="eco-home-login" to="/login">Log in</Link>
          <Link className="eco-home-signup" to="/register">Join the community <ArrowRight size={15} /></Link>
        </div>
      </header>

      <main>
        <section className="eco-home-hero">
          <div className="eco-home-hero-copy">
            <span className="eco-home-eyebrow"><i /> A CLEANER CITY IS A SHARED EFFORT</span>
            <h1>Care for your<br />corner of the <em>world.</em></h1>
            <p>
              Spot a waste concern? Let your community know. CleanTrack brings
              residents and local teams together to care for the places we all share.
            </p>
            <div className="eco-home-hero-actions">
              <Link className="eco-home-primary" to="/register">Make a difference <ArrowRight size={17} /></Link>
              <a className="eco-home-secondary" href="#how-it-works"><span><ArrowDown size={15} /></span> See how it works</a>
            </div>
            <div className="eco-home-trust"><ShieldCheck size={15} /> Built around local people and real action</div>
          </div>

          <div className="eco-home-illustration" aria-label="Illustration of a green, healthy neighborhood">
            <div className="eco-home-sun" />
            <div className="eco-home-cloud cloud-one" />
            <div className="eco-home-cloud cloud-two" />
            <div className="eco-home-hill hill-back" />
            <div className="eco-home-hill hill-front" />
            <div className="eco-home-house house-one"><span /><i /></div>
            <div className="eco-home-house house-two"><span /><i /></div>
            <div className="eco-home-tree tree-one"><i /><span /></div>
            <div className="eco-home-tree tree-two"><i /><span /></div>
            <div className="eco-home-tree tree-three"><i /><span /></div>
            <div className="eco-home-path" />
            <div className="eco-home-art-badge"><Recycle size={16} /><span>Little by little,<br /><strong>we grow greener.</strong></span></div>
            <span className="eco-home-art-spark spark-a"><Sparkles size={16} /></span>
            <span className="eco-home-art-spark spark-b"><Sparkles size={12} /></span>
            <EcoCharacter variant="throw" />
          </div>
          <a href="#how-it-works" className="eco-home-scroll" aria-label="Scroll to how it works"><span /></a>
        </section>

        <section className="eco-home-impact" id="our-impact">
          <div className="eco-home-impact-intro">
            <span className="eco-home-section-kicker">A BETTER WAY TO CARE</span>
            <h2>From noticing<br />to nurturing.</h2>
          </div>
          <p>
            CleanTrack turns a small observation into a clear path forward.
            One thoughtful report can help a local team take action and make
            a shared space feel like home again.
          </p>
          <div className="eco-home-impact-mark"><Leaf size={23} /><span>Care in action</span></div>
        </section>

        <section className="eco-home-steps" id="how-it-works">
          <div className="eco-home-section-heading">
            <span className="eco-home-section-kicker">GOOD THINGS GROW TOGETHER</span>
            <h2>Three steps. A cleaner tomorrow.</h2>
            <p>It starts with you. We’ll help your concern find the right hands.</p>
          </div>
          <div className="eco-home-step-grid">
            <article className="eco-home-step-card">
              <span className="eco-home-step-number">01</span>
              <span className="eco-home-step-icon step-mint"><MapPin size={20} /></span>
              <h3>Notice & share</h3>
              <p>See waste that needs attention? Send a report with a location and a photo to help your community see what you see.</p>
              <span className="eco-home-step-bottom"><Check size={14} /> Your voice matters</span>
            </article>
            <article className="eco-home-step-card">
              <span className="eco-home-step-number">02</span>
              <span className="eco-home-step-icon step-sage"><ClipboardList size={20} /></span>
              <h3>We connect the dots</h3>
              <p>Reports reach the people who can help. Follow the progress as local teams take ownership and plan the work.</p>
              <span className="eco-home-step-bottom"><Check size={14} /> Clear updates</span>
            </article>
            <article className="eco-home-step-card">
              <span className="eco-home-step-number">03</span>
              <span className="eco-home-step-icon step-peach"><Truck size={20} /></span>
              <h3>Watch care take root</h3>
              <p>Teams get to work, share completion proof, and help make your streets cleaner for everyone.</p>
              <span className="eco-home-step-bottom"><Check size={14} /> Real-world action</span>
            </article>
          </div>
        </section>

        <section className="eco-home-join">
          <div className="eco-home-join-decoration"><Leaf size={100} strokeWidth={0.8} /></div>
          <span className="eco-home-section-kicker">YOUR NEIGHBORHOOD IS WORTH IT</span>
          <h2>Let’s leave things<br /><em>better than we found them.</em></h2>
          <p>Join your neighbors and help small acts of care add up to a healthier city.</p>
          <Link className="eco-home-primary" to="/register">Join CleanTrack <ArrowRight size={17} /></Link>
          <span className="eco-home-join-login">Already part of the community? <Link to="/login">Log in</Link></span>
        </section>
      </main>

      <footer className="eco-home-footer">
        <Link className="eco-workspace-brand" to="/">
          <span className="eco-workspace-brand-icon"><Leaf size={17} /></span>
          <span>clean<span>track</span></span>
        </Link>
        <span>Cleaner streets. Stronger communities. A healthier future.</span>
        <div><Users size={14} /> Made for the places we call home</div>
      </footer>
    </div>
  );
}

export default Home;
