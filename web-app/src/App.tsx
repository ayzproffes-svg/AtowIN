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
import { useEffect, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";
import {
  normalizeIndianMobileNumber,
  validCoordinate,
  validProviderDocument,
} from "./validation";
import { APP_CONFIG } from "../../packages/shared/src/index";
import { SCREEN_DEFINITIONS } from "../../packages/shared/src/screens";
const ENABLE_SWIGGY = import.meta.env.VITE_ENABLE_SWIGGY === "true";
const ENABLE_FUEL_DELIVERY =
  import.meta.env.VITE_ENABLE_FUEL_DELIVERY !== "false";
type InstallChoice = { outcome: "accepted" | "dismissed" };
type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<InstallChoice>;
};
function InstallAppButton() {
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);
  const [message, setMessage] = useState("");
  useEffect(() => {
    const handler = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);
  if (!installEvent) return null;
  return (
    <button
      className="install-button"
      data-testid="install-app"
      aria-label="Install AtowIN on this device"
      onClick={async () => {
        await installEvent.prompt();
        const choice = await installEvent.userChoice;
        setMessage(
          choice.outcome === "accepted"
            ? "AtowIN installed"
            : "Install cancelled",
        );
        setInstallEvent(null);
      }}
    >
      {message || "Install app"}
    </button>
  );
}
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
        <InstallAppButton />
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
function Onboarding() {
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const client = supabase;
    if (!client) return;
    client.auth.getSession().then(({ data }) => {
      if (!data.session) navigate("/login", { replace: true });
      else {
        client
          .from("profiles")
          .select("phone")
          .eq("id", data.session.user.id)
          .maybeSingle()
          .then(({ data: profile }) => {
            if (profile?.phone) setPhone(profile.phone);
          });
      }
    });
  }, [navigate]);
  async function savePhone(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) {
      setMessage("Sign-in service is unavailable. Please try again later.");
      return;
    }
    const normalizedPhone = normalizeIndianMobileNumber(phone);
    if (!normalizedPhone) {
      setMessage("Enter a valid 10-digit Indian mobile number.");
      return;
    }
    setBusy(true);
    setMessage("");
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      navigate("/login", { replace: true });
      return;
    }
    const { error } = await supabase
      .from("profiles")
      .update({ phone: normalizedPhone })
      .eq("id", session.user.id);
    setBusy(false);
    if (error) setMessage("We couldn’t save that number. Please try again.");
    else navigate("/app", { replace: true });
  }
  return (
    <main className="app-shell">
      <header className="app-header">
        <Link to="/">
          <Brand />
        </Link>
        <span className="eyebrow">ACCOUNT SETUP</span>
      </header>
      <section className="placeholder">
        <div className="eyebrow">ATOWIN / YOUR ACCOUNT</div>
        <h1>One last detail.</h1>
        <p>
          Save a mobile number so your service request can include a contact
          number.
        </p>
        <form className="request-form" onSubmit={savePhone}>
          <label htmlFor="onboarding-phone">Mobile number (India)</label>
          <div className="phone-control">
            <span aria-hidden="true">+91</span>
            <input
              id="onboarding-phone"
              data-testid="onboarding-phone"
              aria-label="10-digit mobile number"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              pattern="(?:\+?91[ -]?)?[6-9][0-9 -]{9}"
              maxLength={16}
              placeholder="98765 43210"
              required
              value={phone.replace(/^\+91/, "")}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <button
            className="primary-cta"
            disabled={busy}
            data-testid="save-phone"
          >
            {busy ? "Saving…" : "Continue to AtowIN"}
            <ArrowRight size={16} />
          </button>
        </form>
        {message && (
          <p role="alert" className="notice">
            {message}
          </p>
        )}
        <Link className="text-link" to="/signup">
          Want to provide roadside help? Apply as a provider.
        </Link>
        <Link className="text-link" to="/">
          Back to home
        </Link>
      </section>
    </main>
  );
}
function ProviderApplication() {
  const [session, setSession] = useState<Session | null>(null);
  const [service, setService] = useState<"tow" | "fuel">("tow");
  const [vehicle, setVehicle] = useState("");
  const [registration, setRegistration] = useState("");
  const [document, setDocument] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    const client = supabase;
    if (!client) return;
    client.auth.getSession().then(({ data }) => setSession(data.session));
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || !session) {
      setMessage(
        "Sign in with Google, add your phone number, then apply here.",
      );
      return;
    }
    if (!document) {
      setMessage("Upload one vehicle or business verification document.");
      return;
    }
    setBusy(true);
    setMessage("");
    const extension = document.name.split(".").pop()?.toLowerCase() ?? "";
    if (!validProviderDocument(document)) {
      setBusy(false);
      setMessage("Choose a non-empty PDF, PNG or JPEG document up to 10 MB.");
      return;
    }
    const path = `${session.user.id}/application-${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage
      .from("kyc-documents")
      .upload(path, document, { contentType: document.type, upsert: false });
    if (uploadError) {
      setBusy(false);
      setMessage(`Document upload failed: ${uploadError.message}`);
      return;
    }
    const { error } = await supabase.rpc("apply_for_provider", {
      p_service_type: service,
      p_vehicle_info: {
        vehicle,
        registration,
        document_path: path,
      },
    });
    setBusy(false);
    if (error) {
      await supabase.storage.from("kyc-documents").remove([path]);
      setMessage(error.message);
    } else navigate("/provider", { replace: true });
  }
  return (
    <main className="app-shell">
      <header className="app-header">
        <Link to="/">
          <Brand />
        </Link>
        <span className="eyebrow">PROVIDER APPLICATION</span>
      </header>
      <section className="service-desk">
        <div className="eyebrow">ATOWIN / JOIN THE NETWORK</div>
        <h1>Work with us.</h1>
        <p>
          Apply to receive matching roadside requests. An admin reviews your
          submitted document before you can go online.
        </p>
        {!session ? (
          <>
            <p>
              Sign in first, save your Indian mobile number, then return here to
              complete this application.
            </p>
            <Link className="primary-cta" to="/login">
              Continue with Google <ArrowRight size={16} />
            </Link>
          </>
        ) : (
          <form className="provider-application" onSubmit={submit}>
            <label>
              Service type
              <select
                value={service}
                onChange={(event) =>
                  setService(event.target.value as "tow" | "fuel")
                }
              >
                <option value="tow">Towing service</option>
                {ENABLE_FUEL_DELIVERY && (
                  <option value="fuel">Fuel delivery</option>
                )}
              </select>
            </label>
            <label>
              Vehicle or service vehicle
              <input
                required
                value={vehicle}
                onChange={(event) => setVehicle(event.target.value)}
                placeholder="e.g. Flatbed tow truck"
              />
            </label>
            <label>
              Vehicle registration
              <input
                required
                value={registration}
                onChange={(event) => setRegistration(event.target.value)}
                placeholder="e.g. TN 00 AB 1234"
              />
            </label>
            <label>
              Verification document (PDF, PNG or JPEG; max 10 MB)
              <input
                required
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
                onChange={(event) =>
                  setDocument(event.target.files?.[0] ?? null)
                }
              />
            </label>
            <button className="primary-cta" disabled={busy}>
              {busy ? "Submitting…" : "Submit provider application"}{" "}
              <ArrowRight size={16} />
            </button>
          </form>
        )}
        {message && (
          <p role="alert" className="notice">
            {message}
          </p>
        )}
      </section>
    </main>
  );
}
function CustomerHome() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <Link to="/">
          <Brand />
        </Link>
        <span className="eyebrow">CUSTOMER DASHBOARD</span>
      </header>
      <section className="service-desk">
        <div className="eyebrow">ATOWIN / SERVICE DESK</div>
        <h1>What happened?</h1>
        <p>
          Choose the help you need. Requests are sent to approved providers.
        </p>
        <div className="dashboard-links">
          <Link className="primary-cta" to="/app/tow">
            Request towing <ArrowRight size={16} />
          </Link>
          {ENABLE_FUEL_DELIVERY && (
            <Link className="primary-cta" to="/app/fuel">
              Request fuel delivery <ArrowRight size={16} />
            </Link>
          )}
          <Link className="text-link" to="/app/orders">
            View request history
          </Link>
        </div>
      </section>
    </main>
  );
}
function ProviderHome() {
  const [service, setService] = useState("Loading service profile…");
  const [status, setStatus] = useState("Checking verification");
  const [message, setMessage] = useState("");
  const [profileExists, setProfileExists] = useState(true);
  const [kyc, setKyc] = useState("");
  const [online, setOnline] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const client = supabase;
    if (!client) return;
    client.auth.getSession().then(async ({ data }) => {
      if (!data.session) {
        setService("Sign in required");
        setStatus("Not signed in");
        return;
      }
      const { data: profile, error } = await client
        .from("provider_profiles")
        .select("service_type,kyc_status,is_online")
        .eq("user_id", data.session.user.id)
        .maybeSingle();
      if (error) {
        setMessage(error.message);
        return;
      }
      if (!profile) {
        setProfileExists(false);
        setService("No provider profile");
        setStatus("Application not submitted");
        return;
      }
      setProfileExists(true);
      setKyc(profile.kyc_status);
      setOnline(profile.is_online);
      setService(
        profile.service_type === "tow" ? "Towing service" : "Fuel delivery",
      );
      setStatus(
        `${profile.kyc_status} · ${profile.is_online ? "online" : "offline"}`,
      );
    });
  }, []);
  async function toggleAvailability() {
    if (!supabase) return;
    setBusy(true);
    const { data, error } = await supabase.rpc("set_provider_online", {
      p_online: !online,
    });
    setBusy(false);
    if (error) setMessage(error.message);
    else {
      setOnline(Boolean(data));
      setStatus(`${kyc} · ${data ? "online" : "offline"}`);
      setMessage("");
    }
  }
  return (
    <main className="app-shell">
      <header className="app-header">
        <Link to="/">
          <Brand />
        </Link>
        <span className="eyebrow">PROVIDER OPERATIONS</span>
      </header>
      <section className="service-desk">
        <div className="eyebrow">ATOWIN / PROVIDER HOME</div>
        <h1>{service}</h1>
        <p>
          Verification and availability: <strong>{status}</strong>
        </p>
        {message && (
          <p role="alert" className="notice">
            {message}
          </p>
        )}
        {!profileExists && (
          <Link className="primary-cta" to="/signup">
            Apply to become a provider <ArrowRight size={16} />
          </Link>
        )}
        {profileExists && kyc === "submitted" && (
          <p className="notice">
            Your provider application is waiting for admin review.
          </p>
        )}
        {profileExists && kyc === "rejected" && (
          <p className="notice">
            Your application was declined. Contact support before submitting
            again.
          </p>
        )}
        {profileExists && kyc === "approved" && (
          <button
            className="secondary-button"
            disabled={busy}
            onClick={() => void toggleAvailability()}
          >
            {busy ? "Updating…" : online ? "Go offline" : "Go online"}
          </button>
        )}
        {profileExists && kyc === "approved" && online && (
          <Link className="primary-cta" to="/provider/incoming">
            Open matching requests <ArrowRight size={16} />
          </Link>
        )}
        <Link className="text-link" to="/provider/history">
          Past jobs
        </Link>
        <p className="notice">
          Only admins can approve KYC. Online dispatch requires an approved
          provider profile.
        </p>
      </section>
    </main>
  );
}
function PaymentDemo() {
  const [state, setState] = useState("");
  return (
    <main className="app-shell">
      <header className="app-header">
        <Link to="/">
          <Brand />
        </Link>
        <span className="eyebrow">DEMO CHECKOUT</span>
      </header>
      <section className="service-desk">
        <div className="eyebrow">ATOWIN / PAYMENT</div>
        <h1>Demo payment</h1>
        <p>
          This free demonstration does not contact Razorpay or move money.
          Configure Razorpay test credentials to exercise its sandbox; no live
          key is included.
        </p>
        <p className="notice">
          No charge will be taken. Prices are not configured yet, so this is
          only a payment-flow preview.
        </p>
        <button
          className="primary-cta"
          data-testid="mock-payment-success"
          onClick={() => {
            localStorage.setItem("atowin-demo-payment", "success");
            setState("Demo payment marked successful. No money moved.");
          }}
        >
          Simulate successful payment
        </button>
        <button
          className="secondary-button"
          data-testid="mock-payment-failure"
          onClick={() => {
            localStorage.setItem("atowin-demo-payment", "failed");
            setState("Demo payment marked failed. No money moved.");
          }}
        >
          Simulate failed payment
        </button>
        {state && <p role="status">{state}</p>}
        <Link className="text-link" to="/app">
          Back to service desk
        </Link>
      </section>
    </main>
  );
}
type AdminRequest = {
  id: string;
  service_type: string;
  status: string;
  price: number | null;
  created_at: string;
  customer_id: string;
  provider_id: string | null;
  pickup: string;
};
function MapPreview({
  latitude,
  longitude,
}: {
  latitude: string;
  longitude: string;
}) {
  const lat = Number(latitude),
    lon = Number(longitude);
  const valid = validCoordinate(latitude, longitude);
  const span = 0.025;
  const src = valid
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${lon - span}%2C${lat - span}%2C${lon + span}%2C${lat + span}&layer=mapnik&marker=${lat}%2C${lon}`
    : undefined;
  return (
    <div className="map-preview">
      <div className="map-label">PICKUP MAP · OPENSTREETMAP</div>
      {valid ? (
        <iframe
          title={`Map near latitude ${lat}, longitude ${lon}`}
          src={src}
          loading="lazy"
          referrerPolicy="strict-origin"
        />
      ) : (
        <p>Enter valid coordinates to see a map.</p>
      )}
      <div className="map-credit">
        <span>Map data © OpenStreetMap contributors</span>
        {valid && (
          <a
            href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=15/${lat}/${lon}`}
            target="_blank"
            rel="noreferrer"
          >
            Open map
          </a>
        )}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
        >
          Licence and attribution
        </a>
      </div>
    </div>
  );
}
type ProviderApplicationRow = {
  user_id: string;
  service_type: "tow" | "fuel";
  kyc_status: string;
  vehicle_info: Record<string, unknown>;
  created_at: string;
  full_name: string | null;
  phone: string | null;
  document_url: string | null;
};
function ProviderApplications() {
  const [rows, setRows] = useState<ProviderApplicationRow[]>([]);
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function refresh() {
    const client = supabase;
    if (!client) {
      setAllowed(false);
      setMessage("Database is not configured.");
      return;
    }
    setBusy(true);
    const { data: auth } = await client.auth.getSession();
    const id = auth.session?.user.id;
    if (!id) {
      setAllowed(false);
      setBusy(false);
      return;
    }
    const { data: admin } = await client
      .from("profiles")
      .select("role")
      .eq("id", id)
      .maybeSingle();
    if (admin?.role !== "admin") {
      setAllowed(false);
      setBusy(false);
      return;
    }
    setAllowed(true);
    const { data: applications, error } = await client
      .from("provider_profiles")
      .select("user_id,service_type,kyc_status,vehicle_info,created_at")
      .eq("kyc_status", "submitted")
      .order("created_at", { ascending: true });
    if (error) {
      setMessage(error.message);
      setBusy(false);
      return;
    }
    const ids = (applications ?? []).map((application) => application.user_id);
    const { data: profiles, error: profileError } = ids.length
      ? await client.from("profiles").select("id,full_name,phone").in("id", ids)
      : { data: [], error: null };
    if (profileError) setMessage(profileError.message);
    const profileMap = new Map(
      (profiles ?? []).map((profile) => [profile.id, profile]),
    );
    const hydrated = await Promise.all(
      (applications ?? []).map(async (application) => {
        const info = application.vehicle_info as Record<string, unknown>;
        const documentPath =
          typeof info.document_path === "string" ? info.document_path : "";
        const { data: signed } = documentPath
          ? await client.storage
              .from("kyc-documents")
              .createSignedUrl(documentPath, 300)
          : { data: null };
        const profile = profileMap.get(application.user_id);
        return {
          ...application,
          vehicle_info: info,
          full_name: profile?.full_name ?? null,
          phone: profile?.phone ?? null,
          document_url: signed?.signedUrl ?? null,
        };
      }),
    );
    setRows(hydrated);
    setMessage(profileError?.message ?? "");
    setBusy(false);
  }
  useEffect(() => {
    void refresh();
  }, []);
  async function decide(userId: string, approved: boolean) {
    if (!supabase) return;
    setBusy(true);
    const { error } = await supabase.rpc("review_provider_application", {
      p_user_id: userId,
      p_approved: approved,
    });
    setMessage(
      error
        ? error.message
        : approved
          ? "Provider approved."
          : "Application declined.",
    );
    if (!error) await refresh();
    else setBusy(false);
  }
  if (allowed === false)
    return (
      <main className="app-shell">
        <section className="placeholder">
          <h1>Admin access required.</h1>
          <Link className="primary-cta" to="/">
            Back to AtowIN
          </Link>
        </section>
      </main>
    );
  return (
    <main className="admin-shell">
      <header className="app-header">
        <Link to="/">
          <Brand />
        </Link>
        <span className="eyebrow">ATOWIN / PROVIDER REVIEW</span>
        <Link className="secondary-button" to="/admin">
          Request monitor
        </Link>
      </header>
      <section className="admin-content">
        <div className="admin-title">
          <div>
            <div className="eyebrow">ADMIN REVIEW</div>
            <h1>Provider applications</h1>
            <p>
              Review the submitted service details and private verification
              document before approving access.
            </p>
          </div>
          <button
            className="secondary-button"
            disabled={busy}
            onClick={() => void refresh()}
          >
            Refresh
          </button>
        </div>
        {message && (
          <p role="status" className="notice">
            {message}
          </p>
        )}
        <div className="provider-review-list">
          {rows.map((row) => (
            <article className="provider-review-card" key={row.user_id}>
              <b>
                {row.full_name || "Provider applicant"} ·{" "}
                {row.service_type === "tow" ? "Towing" : "Fuel delivery"}
              </b>
              <span>Phone: {row.phone || "Not provided"}</span>
              <span>
                Vehicle: {String(row.vehicle_info.vehicle ?? "Not provided")} ·
                Registration:{" "}
                {String(row.vehicle_info.registration ?? "Not provided")}
              </span>
              <small>
                Applied {new Date(row.created_at).toLocaleString("en-IN")} ·{" "}
                {row.user_id.slice(0, 8)}
              </small>
              {row.document_url ? (
                <a href={row.document_url} target="_blank" rel="noreferrer">
                  Open private verification document
                </a>
              ) : (
                <span role="alert">
                  Verification document is unavailable; do not approve until
                  reviewed.
                </span>
              )}
              <div className="provider-review-actions">
                <button
                  className="primary-cta"
                  disabled={busy || !row.document_url}
                  onClick={() => void decide(row.user_id, true)}
                >
                  Approve provider
                </button>
                <button
                  className="secondary-button"
                  disabled={busy}
                  onClick={() => void decide(row.user_id, false)}
                >
                  Decline application
                </button>
              </div>
            </article>
          ))}
          {!rows.length && !busy && (
            <p className="empty-table">
              No provider applications are waiting for review.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
function AdminConsole() {
  if (window.location.pathname === "/admin/providers")
    return <ProviderApplications />;
  return <AdminRequestMonitor />;
}
function AdminRequestMonitor() {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [rows, setRows] = useState<AdminRequest[]>([]);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function refresh() {
    if (!supabase) return;
    setBusy(true);
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session) {
      setAllowed(false);
      setBusy(false);
      return;
    }
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", session.user.id)
      .maybeSingle();
    if (profile?.role !== "admin") {
      setAllowed(false);
      setBusy(false);
      return;
    }
    setAllowed(true);
    const { data, error } = await supabase
      .from("service_requests")
      .select(
        "id,service_type,status,price,created_at,customer_id,provider_id,pickup",
      )
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) setMessage(error.message);
    else {
      setRows((data ?? []) as AdminRequest[]);
      setMessage("");
    }
    setBusy(false);
  }
  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => void refresh(), 15000);
    return () => window.clearInterval(timer);
  }, []);
  if (allowed === false)
    return (
      <main className="app-shell">
        <header className="app-header">
          <Link to="/">
            <Brand />
          </Link>
          <span className="eyebrow">ADMIN</span>
        </header>
        <section className="placeholder">
          <h1>Admin access required.</h1>
          <p>This console is limited to accounts with the admin role.</p>
          <Link className="primary-cta" to="/">
            Back to AtowIN
          </Link>
        </section>
      </main>
    );
  return (
    <main className="admin-shell">
      <header className="app-header">
        <Link to="/">
          <Brand />
        </Link>
        <span className="eyebrow">ATOWIN / ADMIN CONSOLE</span>
        <button
          className="secondary-button"
          aria-label="Refresh all service requests"
          onClick={() => void refresh()}
          disabled={busy}
        >
          {busy ? "Refreshing…" : "Refresh"}
        </button>
      </header>
      <section className="admin-content">
        <div className="admin-title">
          <div>
            <div className="eyebrow">LIVE OPERATIONS · AUTO-REFRESH 15 SEC</div>
            <h1>Service monitor</h1>
            <p>
              Requests and dispatch status from the AtowIN development database.
            </p>
          </div>
          <span className="live-indicator">LIVE</span>
        </div>
        <p>
          <Link className="text-link" to="/admin/providers">
            Review provider applications <ArrowRight size={14} />
          </Link>
        </p>
        <div className="metric-grid">
          <article>
            <span>All requests</span>
            <b>{rows.length}</b>
          </article>
          <article>
            <span>Searching</span>
            <b>{rows.filter((r) => r.status === "searching").length}</b>
          </article>
          <article>
            <span>Assigned</span>
            <b>{rows.filter((r) => r.provider_id !== null).length}</b>
          </article>
          <article>
            <span>Completed</span>
            <b>{rows.filter((r) => r.status === "completed").length}</b>
          </article>
        </div>
        {message && (
          <p role="alert" className="notice">
            {message}
          </p>
        )}
        <section className="admin-panel">
          <div className="panel-head">
            <h2>Service requests</h2>
            <span>{rows.length} latest</span>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Service</th>
                  <th>Status</th>
                  <th>Pickup coordinates</th>
                  <th>Price</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <code>{r.id.slice(0, 8)}</code>
                      <small>
                        {r.customer_id.slice(0, 8)} ·{" "}
                        {r.provider_id?.slice(0, 8) ?? "unassigned"}
                      </small>
                    </td>
                    <td>
                      {r.service_type === "tow" ? "Towing" : "Fuel delivery"}
                    </td>
                    <td>
                      <span className={`status-pill status-${r.status}`}>
                        {r.status.replaceAll("_", " ")}
                      </span>
                    </td>
                    <td>{r.pickup}</td>
                    <td>{r.price === null ? "Not priced" : `₹${r.price}`}</td>
                    <td>{new Date(r.created_at).toLocaleString("en-IN")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!rows.length && !busy && (
              <p className="empty-table">No requests have been submitted.</p>
            )}
          </div>
        </section>
        <Link className="text-link" to="/">
          Return to app
        </Link>
      </section>
    </main>
  );
}
function ServiceDesk({ provider = false }: { provider?: boolean }) {
  const [session, setSession] = useState<Session | null>(null);
  const [service, setService] = useState<"tow" | "fuel">("tow");
  const [pickupLat, setPickupLat] = useState("13.0827");
  const [pickupLng, setPickupLng] = useState("80.2707");
  const [dropLat, setDropLat] = useState("13.0604");
  const [dropLng, setDropLng] = useState("80.2496");
  const [fuelType, setFuelType] = useState<"petrol" | "diesel">("petrol");
  const [litres, setLitres] = useState("5");
  const [jobs, setJobs] = useState<
    Array<{
      id: string;
      service_type: string;
      created_at: string;
      fuel_type: string | null;
      litres: number | null;
      pickup: string;
    }>
  >([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (supabase)
      supabase.auth.getSession().then(({ data }) => setSession(data.session));
  }, []);
  async function loadJobs() {
    if (!supabase || !session) return;
    setBusy(true);
    setNotice("");
    const { data, error } = await supabase.rpc("open_service_requests");
    if (error) setNotice(error.message);
    else setJobs((data ?? []) as typeof jobs);
    setBusy(false);
  }
  useEffect(() => {
    if (provider && session) void loadJobs();
  }, [provider, session]);
  async function createRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || !session) return;
    setBusy(true);
    setNotice("");
    const pickup = `SRID=4326;POINT(${Number(pickupLng)} ${Number(pickupLat)})`;
    const dropoff =
      service === "tow"
        ? `SRID=4326;POINT(${Number(dropLng)} ${Number(dropLat)})`
        : null;
    const { data, error } = await supabase
      .from("service_requests")
      .insert({
        customer_id: session.user.id,
        service_type: service,
        status: "requested",
        pickup,
        dropoff,
        fuel_type: service === "fuel" ? fuelType : null,
        litres: service === "fuel" ? Number(litres) : null,
      })
      .select("id")
      .single();
    if (error) {
      setNotice(error.message);
      setBusy(false);
      return;
    }
    const { error: transitionError } = await supabase.rpc(
      "transition_request",
      { p_request_id: data.id, p_next: "searching", p_start_otp: null },
    );
    setNotice(
      transitionError
        ? `Request ${data.id} was created, but dispatch could not start: ${transitionError.message}`
        : `Request sent. Reference: ${data.id}. An approved online provider can accept it.`,
    );
    setBusy(false);
  }
  async function accept(id: string) {
    if (!supabase) return;
    setBusy(true);
    setNotice("");
    const { data, error } = await supabase.rpc("accept_request", {
      p_request_id: id,
    });
    if (error) setNotice(error.message);
    else {
      setNotice(`Job accepted: ${id}`);
      await loadJobs();
    }
    setBusy(false);
  }
  return (
    <main className="app-shell">
      <header className="app-header">
        <Link to="/">
          <Brand />
        </Link>
        <span className="eyebrow">
          {provider ? "PROVIDER DISPATCH" : "CUSTOMER REQUEST"}
        </span>
      </header>
      <section className="service-desk">
        <div className="eyebrow">
          ATOWIN / {provider ? "AVAILABLE REQUESTS" : "REQUEST ROADSIDE HELP"}
        </div>
        <h1>{provider ? "Open requests" : "Get roadside help"}</h1>
        {!session ? (
          <>
            <p>
              Sign in with Google to continue. Provider dispatch is limited to
              approved, online providers.
            </p>
            <Link className="primary-cta" to="/login">
              Continue with Google <ArrowRight size={16} />
            </Link>
          </>
        ) : provider ? (
          <>
            <p>
              Requests are visible only to approved providers marked online for
              the matching service.
            </p>
            <button
              className="primary-cta"
              disabled={busy}
              onClick={() => void loadJobs()}
            >
              {busy ? "Refreshing…" : "Refresh requests"}
            </button>
            <div className="job-list">
              {jobs.map((job) => (
                <article className="job-card" key={job.id}>
                  <b>
                    {job.service_type === "tow"
                      ? "Tow request"
                      : "Fuel request"}
                  </b>
                  <span>
                    {job.fuel_type
                      ? `${job.fuel_type} · ${job.litres} L`
                      : job.pickup}
                  </span>
                  <small>{new Date(job.created_at).toLocaleString()}</small>
                  <button disabled={busy} onClick={() => void accept(job.id)}>
                    Accept request
                  </button>
                </article>
              ))}
              {!jobs.length && <p>No matching open requests right now.</p>}
            </div>
          </>
        ) : (
          <form className="request-form" onSubmit={createRequest}>
            <label>
              Service
              <select
                value={service}
                onChange={(e) => setService(e.target.value as "tow" | "fuel")}
              >
                <option value="tow">Tow</option>
                {ENABLE_FUEL_DELIVERY && <option value="fuel">Fuel</option>}
              </select>
            </label>
            <div className="coordinate-grid">
              <label>
                Pickup latitude
                <input
                  required
                  type="number"
                  step="any"
                  min="-90"
                  max="90"
                  value={pickupLat}
                  onChange={(e) => setPickupLat(e.target.value)}
                />
              </label>
              <label>
                Pickup longitude
                <input
                  required
                  type="number"
                  step="any"
                  min="-180"
                  max="180"
                  value={pickupLng}
                  onChange={(e) => setPickupLng(e.target.value)}
                />
              </label>
            </div>
            <MapPreview latitude={pickupLat} longitude={pickupLng} />
            {service === "tow" ? (
              <div className="coordinate-grid">
                <label>
                  Drop-off latitude
                  <input
                    required
                    type="number"
                    step="any"
                    min="-90"
                    max="90"
                    value={dropLat}
                    onChange={(e) => setDropLat(e.target.value)}
                  />
                </label>
                <label>
                  Drop-off longitude
                  <input
                    required
                    type="number"
                    step="any"
                    min="-180"
                    max="180"
                    value={dropLng}
                    onChange={(e) => setDropLng(e.target.value)}
                  />
                </label>
              </div>
            ) : (
              <div className="coordinate-grid">
                <label>
                  Fuel type
                  <select
                    value={fuelType}
                    onChange={(e) =>
                      setFuelType(e.target.value as "petrol" | "diesel")
                    }
                  >
                    <option value="petrol">Petrol</option>
                    <option value="diesel">Diesel</option>
                  </select>
                </label>
                <label>
                  Litres
                  <input
                    required
                    type="number"
                    min="1"
                    max="100"
                    step="0.5"
                    value={litres}
                    onChange={(e) => setLitres(e.target.value)}
                  />
                </label>
              </div>
            )}
            <p className="notice">
              Demo request: live zone pricing and map pin selection are not
              configured yet. No charge is taken.
            </p>
            <button className="primary-cta" disabled={busy}>
              {busy ? "Sending…" : "Send request"} <ArrowRight size={16} />
            </button>
          </form>
        )}
        {notice && (
          <p role="status" className="notice">
            {notice}
          </p>
        )}
        <Link className="text-link" to="/">
          Back to home
        </Link>
      </section>
    </main>
  );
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
  if (route.id === "onboarding") return <Onboarding />;
  if (route.id === "signup") return <ProviderApplication />;
  if (route.id === "home-map" || route.id === "choose-service")
    return <CustomerHome />;
  if (route.id === "provider-home") return <ProviderHome />;
  if (route.id === "payment") return <PaymentDemo />;
  if (
    route.id === "admin-dashboard" ||
    route.id === "provider-approvals" ||
    route.id === "admin-live-map" ||
    route.id === "pricing-zones" ||
    route.id === "user-management" ||
    route.id === "disputes"
  )
    return <AdminConsole />;
  return <Placeholder title={route.name} role={route.role} />;
}
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/app/tow" element={<ServiceDesk />} />
      <Route path="/app/fuel" element={<ServiceDesk />} />
      <Route path="/provider/incoming" element={<ServiceDesk provider />} />
      <Route path="/app" element={<CustomerHome />} />
      <Route path="/admin/*" element={<AdminConsole />} />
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

