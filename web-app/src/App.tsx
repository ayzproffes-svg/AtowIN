import {
  Link,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  ArrowDownRight,
  ArrowRight,
  LocateFixed,
  ShieldCheck,
  Menu,
} from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { APP_CONFIG } from "../../packages/shared/src/index";
import { SCREEN_DEFINITIONS } from "../../packages/shared/src/screens";
const ENABLE_SWIGGY = import.meta.env.VITE_ENABLE_SWIGGY === "true";
const ENABLE_FUEL_DELIVERY =
  import.meta.env.VITE_ENABLE_FUEL_DELIVERY !== "false";
function Brand() {
  return (
    <span className="wordmark">
      <span>{APP_CONFIG.name}</span>
      <i>®</i>
    </span>
  );
}

const screens = SCREEN_DEFINITIONS;
function Landing() {
  const [service, setService] = useState("Tow");
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="landing">
      <nav className="topbar">
        <Link to="/" aria-label={`${APP_CONFIG.name} home`}>
          <Brand />
        </Link>
        <div className={`navlinks${menuOpen ? " menu-open" : ""}`}>
          <a href="#how" onClick={() => setMenuOpen(false)}>
            How it works
          </a>
          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>
          <Link to="/provider" onClick={() => setMenuOpen(false)}>
            Drive with us
          </Link>
        </div>
        <Link className="nav-cta" to="/login" data-testid="nav-sign-in">
          Sign in <ArrowRight size={15} />
        </Link>
        <button
          type="button"
          className="icon-button mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          data-testid="mobile-menu"
        >
          <Menu />
        </button>
      </nav>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="live-dot" /> {APP_CONFIG.city.toUpperCase()} ·
            ROADSIDE RESPONSE
          </div>
          <h1>
            Stuck on the
            <br />
            road? <em>We move.</em>
          </h1>
          <p className="hero-intro">
            A tow truck or a little fuel, right where you need it. Request help,
            see who’s coming, get back to your day.
          </p>
          <div
            className="service-switch"
            role="group"
            aria-label="Choose a service"
          >
            {["Tow", ...(ENABLE_FUEL_DELIVERY ? ["Fuel"] : [])].map((s) => (
              <button
                key={s}
                onClick={() => setService(s)}
                className={service === s ? "selected" : ""}
                aria-pressed={service === s}
                data-testid={`service-${s.toLowerCase()}`}
              >
                {s}
              </button>
            ))}
          </div>
          <Link
            className="primary-cta"
            to={service === "Tow" ? "/app/tow" : "/app/fuel"}
            data-testid="get-help-now"
          >
            Get help now <ArrowRight size={18} />
          </Link>
          <div className="google-row">
            <span className="google-g">G</span>
            <Link to="/login">Continue with Google</Link>
            <span className="thin-rule" />
            <span className="small-muted">No account? No problem.</span>
          </div>
        </div>
        <div
          className="hero-art"
          aria-label="Illustration of a road and assistance vehicle"
        >
          <div className="art-index">FIG. 01 / HELP IS ON THE WAY</div>
          <div className="sun-disc" />
          <div className="road-ring ring-one" />
          <div className="road-ring ring-two" />
          <div className="road-ring ring-three" />
          <div className="tow-glyph">
            <div className="truck-cab" />
            <div className="truck-bed" />
            <div className="truck-wheel wheel-a" />
            <div className="truck-wheel wheel-b" />
            <span className="truck-beacon" />
          </div>
          <div className="pin-tag">
            <LocateFixed size={14} /> YOUR LOCATION
          </div>
          <div className="art-caption">
            01—03
            <br />
            <strong>
              STAY PUT.
              <br />
              WE’RE ON IT.
            </strong>
          </div>
          <div className="crosshair">+</div>
        </div>
      </section>
      <div className="proof-strip">
        <span>
          <b>01</b> Drop your pin
        </span>
        <span>
          <b>02</b> Get a clear price
        </span>
        <span>
          <b>03</b> Track your help
        </span>
        <span className="proof-stamp">
          <ShieldCheck size={17} /> OTP verified handover
        </span>
      </div>
      <section className="section how-section" id="how">
        <div className="section-label">
          01 / THE SHORT VERSION <ArrowDownRight size={16} />
        </div>
        <div className="section-body">
          <h2>
            Three steps.
            <br />
            <em>One less worry.</em>
          </h2>
          <div className="steps">
            <article>
              <span>01</span>
              <h3>Tell us where</h3>
              <p>
                Pin your location and choose what you need. No long forms while
                you’re roadside.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>See who’s coming</h3>
              <p>
                We find an available local provider and show the price before
                you confirm.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Get moving again</h3>
              <p>
                Track your provider. Share your start code on arrival. Pay when
                the job is done.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="services-section" id="services">
        <div className="section-label">
          02 / ON CALL <ArrowDownRight size={16} />
        </div>
        <div className="service-panel">
          <div>
            <p className="eyebrow">THE ROADSIDE PAIR</p>
            <h2>
              Help that
              <br />
              <em>shows up.</em>
            </h2>
          </div>
          <Link
            to="/app/tow"
            className="service-tile tow-tile"
            data-testid="service-tile-tow"
          >
            <span className="tile-num">A / 01</span>
            <div className="tile-icon">↗</div>
            <h3>Towing</h3>
            <p>
              Breakdown, flat tyre, no start. Your vehicle goes where you
              choose.
            </p>
            <span className="tile-link">
              Request a tow <ArrowRight size={16} />
            </span>
          </Link>
          {ENABLE_FUEL_DELIVERY && (
            <Link
              to="/app/fuel"
              className="service-tile fuel-tile"
              data-testid="service-tile-fuel"
            >
              <span className="tile-num">A / 02</span>
              <div className="fuel-can">F</div>
              <h3>Fuel delivery</h3>
              <p>
                Running on empty? Tell us the fuel type and amount you need.
              </p>
              <span className="tile-link">
                Get fuel <ArrowRight size={16} />
              </span>
            </Link>
          )}
        </div>
      </section>
      <section className="pricing-section">
        <div className="section-label">
          03 / NO SURPRISES <ArrowDownRight size={16} />
        </div>
        <div className="pricing-copy">
          <p className="eyebrow">THE PRICE YOU SEE IS THE PRICE YOU CONFIRM</p>
          <h2>
            Clear before
            <br />
            <em>we come near.</em>
          </h2>
          <p>
            Tow pricing is based on your zone and distance. Fuel pricing shows
            the current rate per litre plus delivery. You’ll see your estimate
            before the request goes out.
          </p>
          <Link to="/app/service" className="text-link">
            See how pricing works <ArrowRight size={16} />
          </Link>
        </div>
        <div className="receipt">
          <div className="receipt-head">
            ESTIMATE / PREVIEW <span>₹ INR</span>
          </div>
          <div className="receipt-line">
            <span>Service</span>
            <span>Based on your request</span>
          </div>
          <div className="receipt-line">
            <span>Distance / litres</span>
            <span>Shown before confirm</span>
          </div>
          <div className="receipt-total">
            <span>YOUR TOTAL</span>
            <span>Upfront</span>
          </div>
          <div className="receipt-note">No hidden fee added after the job.</div>
        </div>
      </section>
      <section className="trust-section">
        <div className="trust-mark">
          <ShieldCheck size={30} />
          <span>
            VERIFIED
            <br />
            HANDOVER
          </span>
        </div>
        <div>
          <p className="eyebrow">DESIGNED FOR ROADSIDE REALITY</p>
          <h2>
            Know who’s coming.
            <br />
            <em>Stay in the loop.</em>
          </h2>
        </div>
        <div className="trust-points">
          <p>
            <b>01</b> Provider verification before taking jobs
          </p>
          <p>
            <b>02</b> Live location while your job is active
          </p>
          <p>
            <b>03</b> A 4-digit code starts the service
          </p>
        </div>
      </section>
      <section className="provider-cta">
        <div>
          <p className="eyebrow">FOR THE PEOPLE WHO HELP</p>
          <h2>
            Make your miles
            <br />
            <em>mean more.</em>
          </h2>
        </div>
        <Link className="dark-cta" to="/signup">
          Become a provider <ArrowRight size={17} />
        </Link>
        <span className="provider-mark">
          ATW / CREW
          <br />
          {APP_CONFIG.city.toUpperCase()}
        </span>
      </section>
      <section className="faq-section">
        <div className="section-label">
          04 / GOOD TO KNOW <ArrowDownRight size={16} />
        </div>
        <div className="faq-content">
          <h2>
            Before you
            <br />
            <em>hit the road.</em>
          </h2>
          <details>
            <summary>
              How will I know the price? <span>+</span>
            </summary>
            <p>
              We calculate an estimate from your selected service, location and
              current zone pricing. You review it before confirming.
            </p>
          </details>
          <details>
            <summary>
              When do I share the OTP? <span>+</span>
            </summary>
            <p>
              Only when your provider arrives and you’re ready to start the job.
            </p>
          </details>
          <details>
            <summary>
              Can I choose where my vehicle goes? <span>+</span>
            </summary>
            <p>Yes. Add your preferred destination when you request a tow.</p>
          </details>
        </div>
      </section>
      <section className="last-call">
        <span className="eyebrow">WHEN THE ROAD HAS OTHER PLANS</span>
        <h2>
          We’re one tap
          <br />
          away.
        </h2>
        <Link to="/app/service" className="primary-cta">
          Get help now <ArrowRight size={18} />
        </Link>
      </section>
      <footer>
        <Link to="/" aria-label={`${APP_CONFIG.name} home`}>
          <Brand />
        </Link>
        <span>ROADSIDE, REIMAGINED · {APP_CONFIG.city.toUpperCase()}</span>
        <div>
          <Link to="/support">Help</Link>
          <Link to="/settings">Privacy</Link>
          <Link to="/login">Sign in</Link>
        </div>
        <small>
          © 2026 {APP_CONFIG.name.toUpperCase()}. BUILT FOR THE LONG WAY HOME.
        </small>
      </footer>
      <Link to="/app/service" className="sticky-cta">
        Get help now <ArrowRight size={17} />
      </Link>
    </main>
  );
}

function Placeholder({ title, role }: { title: string; role: string }) {
  return (
    <main className="app-shell">
      <header className="app-header">
        <Link to="/" aria-label={`${APP_CONFIG.name} home`}>
          <Brand />
        </Link>
        <span className="eyebrow">{role.toUpperCase()}</span>
      </header>
      <section className="placeholder">
        <div className="eyebrow">
          {APP_CONFIG.name.toUpperCase()} / SERVICE DESK
        </div>
        <h1>{title}</h1>
        <p>
          This screen is mapped in the product plan. Continue with your request
          to reach the next step.
        </p>
        <label className="input-label">
          Mobile number{" "}
          <input
            aria-label="Mobile number"
            placeholder="+91 00000 00000"
            data-testid="phone-input"
          />
        </label>
        <Link className="primary-cta" to="/login" data-testid="continue">
          Continue <ArrowRight size={18} />
        </Link>
        <Link className="text-link" to="/">
          Back to home
        </Link>
      </section>
      <div className="placeholder-note">
        FAST HELP, CLEAR STEPS{" "}
        <span>{APP_CONFIG.city.toUpperCase()} · INDIA</span>
      </div>
    </main>
  );
}

function Login() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate("/onboarding", { replace: true });
    });
  }, [navigate]);
  async function googleLogin() {
    if (!supabase) {
      setError("Sign-in is not configured yet.");
      return;
    }
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}${import.meta.env.BASE_URL}auth/callback`,
      },
    });
    if (error) {
      setError("Google sign-in could not start. Please try again.");
      setBusy(false);
    }
  }
  return (
    <main className="app-shell">
      <header className="app-header">
        <Link to="/" aria-label={`${APP_CONFIG.name} home`}>
          <Brand />
        </Link>
        <span className="eyebrow">SECURE SIGN IN</span>
      </header>
      <section className="placeholder">
        <div className="eyebrow">{APP_CONFIG.name.toUpperCase()} / ACCOUNT</div>
        <h1>Good to have you.</h1>
        <p>
          Continue with your Google account to request roadside help or join as
          a provider.
        </p>
        <button
          type="button"
          className="google-button"
          onClick={googleLogin}
          disabled={busy}
          data-testid="google-sign-in"
          aria-label="Continue with Google"
        >
          <span className="google-g">G</span>
          {busy ? "Opening Google…" : "Continue with Google"}
          <ArrowRight size={16} />
        </button>
        {error && (
          <p role="alert" className="auth-error">
            {error}
          </p>
        )}
        <Link className="text-link" to="/">
          Back to home
        </Link>
      </section>
    </main>
  );
}
function AuthCallback() {
  const [message, setMessage] = useState("Completing secure sign-in…");
  const navigate = useNavigate();
  useEffect(() => {
    if (!supabase) {
      setMessage("Sign-in is not configured.");
      return;
    }
    const code = new URLSearchParams(window.location.search).get("code");
    if (!code) {
      setMessage("Sign-in could not be completed. Please try again.");
      return;
    }
    supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
      if (error)
        setMessage("Sign-in could not be completed. Please try again.");
      else navigate("/onboarding", { replace: true });
    });
  }, [navigate]);
  return <Placeholder title={message} role="SECURE SIGN IN" />;
}
function RouteView() {
  const loc = useLocation();
  const route =
    screens.find((s) => s.path === loc.pathname) ??
    (loc.pathname.startsWith("/app/orders/")
      ? screens.find((s) => s.id === "order-detail")
      : undefined);
  if (
    !route ||
    (route.role.includes("Swiggy") && !ENABLE_SWIGGY) ||
    (route.id === "fuel-request" && !ENABLE_FUEL_DELIVERY)
  )
    return <Placeholder title="We can’t find that page" role="404 / ERROR" />;
  return <Placeholder title={route.name} role={route.role} />;
}
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      {screens
        .filter(
          (s) =>
            s.path !== "/" &&
            s.id !== "login" &&
            (ENABLE_SWIGGY || !s.role.includes("Swiggy")) &&
            (ENABLE_FUEL_DELIVERY || s.id !== "fuel-request"),
        )
        .map((s) => (
          <Route key={s.id} path={s.path} element={<RouteView />} />
        ))}
      <Route
        path="*"
        element={
          <Placeholder title="We can’t find that page" role="404 / ERROR" />
        }
      />
    </Routes>
  );
}

