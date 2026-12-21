import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function IndexPage() {
  return (
    <StaticPage css="style.css" bodyClass="hub" title={"Dance School · Main Menu"}>
<div className="blob b1" />
<div className="blob b2" />
<div className="blob b3" />
<main style={{ maxWidth: "960px", paddingTop: "80px" }}>
<p className="brand">
Dance School
</p>
<h1>
{"Choose a "}
<span>
Section
</span>
</h1>
<p className="sub">
Tap a card to open it
</p>
<div className="grid4">
<Link className="site big" to="/management">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/m3.jpg)" }} />
</div>
<div className="txt">
<span className="badge">
4 websites
</span>
<h2>
Dance School Management
</h2>
<p>
Public website, admin dashboard, student portal and instructor panel
</p>
<span className="go">
Open section →
</span>
</div>
</Link>
{" "}
<Link className="site big" to="/website/home">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/w1.jpg)" }} />
</div>
<div className="txt">
<span className="badge">
9 pages
</span>
<h2>
Dance School Website
</h2>
<p>
Homepage, about, contact, terms, privacy, FAQ, login, sign up and forgot password
</p>
<span className="go">
Open section →
</span>
</div>
</Link>
</div>
<p className="sub" style={{ marginTop: "28px" }}>
<Link to="/website/privacy" style={{ color: "#fff", fontWeight: "700", textDecoration: "underline" }}>
Privacy Policy
</Link>
{" · "}
<Link to="/website/terms" style={{ color: "#fff", fontWeight: "700", textDecoration: "underline" }}>
{"Terms & Conditions"}
</Link>
{" · "}
<Link to="/website/form-handling" style={{ color: "#fff", fontWeight: "700", textDecoration: "underline" }}>
Form Handling Notes
</Link>
</p>
</main>
<footer>
{"© 2026 Dance School · Move. Express. Shine. · "}
<Link to="/website/privacy" style={{ color: "inherit", textDecoration: "underline" }}>
Privacy Policy
</Link>
{" · Font: Plus Jakarta Sans"}
</footer>
    </StaticPage>
  );
}
