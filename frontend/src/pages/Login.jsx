import { useEffect, useState } from "react";
import { auth } from "../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";

const PREVIEW_ROWS = [
  ["avail", "avail", "booked", "avail", "avail", "avail", "booked", "avail"],
  ["avail", "avail", "avail", "sel", "sel", "avail", "avail", "avail"],
  ["booked", "avail", "avail", "avail", "avail", "warn", "avail", "avail"],
  ["prem", "prem", "prem", "prem", "prem", "prem", "booked", "prem"],
];

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/", { replace: true });
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleSignup = async () => {
    setError("");
    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-center login-page">
      <div className="floating-theme-toggle">
        <ThemeToggle />
      </div>

      <div className="login-shell">
        <section className="login-showcase card" aria-hidden="false">
          <div className="hero-badge">
            <span className="pulse-dot" />
            Now Booking · 120 Seats Live
          </div>

          <h1 className="showcase-title">
            Your Best Seat in the <span className="brand-accent">House</span>
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: "22px" }}>
            Explore an authentic movie-theatre layout, hold seats in real time
            for 2 minutes, and confirm with a popcorn-powered demo checkout.
          </p>

          <div className="mini-theatre" aria-hidden="true">
            <div className="mini-screen" />
            <div className="mini-screen-label">SCREEN</div>

            <div className="mini-rows">
              {PREVIEW_ROWS.map((row, rowIdx) => (
                <div key={rowIdx} className="mini-row">
                  {row.map((type, seatIdx) => (
                    <span
                      key={seatIdx}
                      className={`mini-seat mini-seat-${type} ${
                        seatIdx === 1 || seatIdx === 5 ? "mini-aisle-after" : ""
                      }`}
                      style={{
                        animationDelay: `${(rowIdx * 8 + seatIdx) * 0.08}s`,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="showcase-features">
            <div className="feature-chip">
              <span className="feature-dot" style={{ background: "var(--success)" }} />
              Live 2-Min Holds
            </div>
            <div className="feature-chip">
              <span className="feature-dot" style={{ background: "var(--seat-premium)" }} />
              Gold Recliners
            </div>
            <div className="feature-chip">
              <span className="feature-dot" style={{ background: "var(--primary-red)" }} />
              Instant Refunds
            </div>
          </div>
        </section>

        <div className="card auth-card">
          <div className="auth-ticket-header">
            <h2 className="brand" style={{ marginBottom: "4px" }}>
              Seat<span className="brand-accent">IRL</span>
            </h2>
            <span className="auth-icon" aria-hidden="true">🎟️</span>
          </div>
          <p className="muted" style={{ marginBottom: "20px" }}>
            Sign in or create an account to pick your seats.
          </p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleLogin}>
            <input
              className="input"
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <div className="btn-row" style={{ marginTop: "4px" }}>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ flex: 1 }}
                disabled={loading}
              >
                Login
              </button>
              <button
                type="button"
                className="btn"
                style={{ flex: 1 }}
                disabled={loading}
                onClick={handleSignup}
              >
                Signup
              </button>
            </div>
          </form>

          <div className="auth-divider">
            <span>OR</span>
          </div>

          <button
            type="button"
            className="btn btn-full"
            disabled={loading}
            onClick={handleGoogleLogin}
          >
            Continue with Google
          </button>

          <p className="subtle" style={{ textAlign: "center", marginTop: "16px", marginBottom: 0 }}>
            🍿 Demo booking app — no real payments are charged.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
