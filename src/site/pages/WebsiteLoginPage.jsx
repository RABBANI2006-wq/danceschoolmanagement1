import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function WebsiteLoginPage() {
  return (
    <StaticPage css="website.css" bodyClass="" title={"Login | Dance School"}>
<div className="auth">
<div className="vis">
<div className="bg ph" style={{ backgroundImage: "url(/images/photos/contemporary.jpg),url(/images/art/contemporary.svg)" }} />
<Link className="brand" to="/website/home">
<i>
💃
</i>
<span>
Dance School
<small>
Academy of Arts
</small>
</span>
</Link>
<div>
<blockquote>
“Dance is the hidden language of the soul.”
</blockquote>
<cite>
Martha Graham
</cite>
</div>
<small style={{ opacity: ".7" }}>
© 2026 Dance School
</small>
</div>
<div className="pane">
<div className="in">
<Link className="back" to="/website/home">
← Back to website
</Link>
<h1>
Welcome back 👋
</h1>
<p className="sb">
Log in to your student account.
</p>
<form data-to="/management/student-portal" method="get">
<div>
<label className="f" style={{ fontSize: ".82rem", fontWeight: "600" }}>
Email
</label>
<input type="email" name="email" placeholder="you@email.com" required />
</div>
<div>
<label className="f" style={{ fontSize: ".82rem", fontWeight: "600" }}>
Password
</label>
<input type="password" name="password" autoComplete="current-password" placeholder="Enter password" required />
</div>
<div className="row">
<label>
<input type="checkbox" />
{" Remember me"}
</label>
<Link to="/website/forgot-password">
Forgot password?
</Link>
</div>
<button className="btn" type="submit">
Login
</button>
</form>
<div className="or">
or continue with
</div>
<div className="soc">
<button type="button">
Google
</button>
<button type="button">
Facebook
</button>
</div>
<p className="alt">
{"New here? "}
<Link to="/website/signup">
Create an account
</Link>
</p>
</div>
</div>
</div>
<a className="qe-fab" href="#quick-enquiry" aria-label="Quick enquiry">
✉ Quick Enquiry
</a>
<div className="qe-modal" id="quick-enquiry" role="dialog" aria-modal="true" aria-labelledby="qeTitle">
<a className="qe-bd" href="#close" aria-label="Close" />
<div className="qe-box">
<a className="qe-x" href="#close" aria-label="Close">
×
</a>
<h3 id="qeTitle">
Quick Enquiry
</h3>
<p>
Leave your details and we will call you back.
</p>
<form className="qf" data-to="/website/thank-you" method="get">
<div className="fld">
<label>
Full name
</label>
<input type="text" name="name" placeholder="Your name" autoComplete="name" minLength={2} pattern={"[A-Za-z][A-Za-z .'\\-]{1,59}"} title="Please enter your full name" required />
</div>
<div className="fld">
<label>
Email
</label>
<input type="email" name="email" placeholder="you@email.com" autoComplete="email" required />
</div>
<div className="fld">
<label>
Phone number
</label>
<input type="tel" name="phone" placeholder="10-digit mobile number" autoComplete="tel" inputMode="numeric" maxLength={10} pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit mobile number" required />
</div>
<button className="btn" type="submit">
Request a call back
</button>
<p className="qnote">
{"🔒 We never share your details. Read our "}
<Link to="/website/privacy">
Privacy Policy
</Link>
.
</p>
</form>
</div>
</div>
    </StaticPage>
  );
}
