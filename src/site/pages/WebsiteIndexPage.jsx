import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function WebsiteIndexPage() {
  return (
    <StaticPage css="style.css" bodyClass="hub" title={"Dance School Website"}>
<div className="blob b1" />
<div className="blob b2" />
<div className="blob b3" />
<main style={{ maxWidth: "1100px" }}>
<Link className="menu-link" to="/">
← Main menu
</Link>
<h1>
{"Dance School "}
<span>
Website
</span>
</h1>
<p className="sub">
Tap any page to open it
</p>
<div className="grid3">
<Link className="site" to="/website/home">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/w1.jpg)" }} />
</div>
<div className="txt">
<h2>
1 · Homepage
</h2>
<p>
Classes, highlights and quick links.
</p>
<span className="go">
Open page →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/website/about">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/w2.jpg)" }} />
</div>
<div className="txt">
<h2>
2 · About Us
</h2>
<p>
Our story, mission and team.
</p>
<span className="go">
Open page →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/website/contact">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/w3.jpg)" }} />
</div>
<div className="txt">
<h2>
3 · Contact Us
</h2>
<p>
Enquiry form, address and timings.
</p>
<span className="go">
Open page →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/website/terms">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/w4.jpg)" }} />
</div>
<div className="txt">
<h2>
{"4 · Terms & Conditions"}
</h2>
<p>
Rules for fees, conduct and use.
</p>
<span className="go">
Open page →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/website/privacy">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/w5.jpg)" }} />
</div>
<div className="txt">
<h2>
5 · Privacy Policy
</h2>
<p>
How we collect and protect data.
</p>
<span className="go">
Open page →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/website/faq">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/w6.jpg)" }} />
</div>
<div className="txt">
<h2>
6 · FAQ
</h2>
<p>
Frequently asked questions.
</p>
<span className="go">
Open page →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/website/login">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/w7.jpg)" }} />
</div>
<div className="txt">
<h2>
7 · Login
</h2>
<p>
Student login page.
</p>
<span className="go">
Open page →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/website/signup">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/w8.jpg)" }} />
</div>
<div className="txt">
<h2>
8 · Sign Up
</h2>
<p>
Create a new account.
</p>
<span className="go">
Open page →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/website/forgot-password">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/w9.jpg)" }} />
</div>
<div className="txt">
<h2>
9 · Forgot Password
</h2>
<p>
Recover your password by email.
</p>
<span className="go">
Open page →
</span>
</div>
</Link>
</div>
</main>
    </StaticPage>
  );
}
