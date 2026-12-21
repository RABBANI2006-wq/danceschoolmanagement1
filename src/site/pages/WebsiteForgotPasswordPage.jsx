import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function WebsiteForgotPasswordPage() {
  return (
    <StaticPage css="website.css" bodyClass="" title={"Forgot Password | Dance School"}>
<div className="auth">
<div className="vis">
<div className="bg ph" style={{ backgroundImage: "url(/images/photos/hero.jpg),url(/images/art/hero.svg)", backgroundPosition: "72% center" }} />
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
“Every great dancer was once a beginner.”
</blockquote>
<cite>
Dance School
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
Forgot password? 🔒
</h1>
<p className="sb">
No worries. Enter your registered email and we will send you a reset link.
</p>
<form data-to="/website/thank-you" method="get">
<div>
<label className="f" style={{ fontSize: ".82rem", fontWeight: "600" }}>
Email address
</label>
<input type="email" name="email" placeholder="you@email.com" required />
</div>
<button className="btn" type="submit">
Send reset link
</button>
</form>
<p className="alt">
{"Remembered it? "}
<Link to="/website/login">
← Back to Login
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
