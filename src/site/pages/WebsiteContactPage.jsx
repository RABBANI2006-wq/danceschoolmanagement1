import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function WebsiteContactPage() {
  return (
    <StaticPage css="website.css" bodyClass="" title={"Contact Us | Dance School"}>
<div className="topbar">
<div className="c">
<span>
📞 +91 98765 43210 · ✉ hello@danceschool.example
</span>
<span>
Open Mon – Sat · 4 PM – 9 PM
</span>
</div>
</div>
<header className="hd">
<div className="c">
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
<input className="nt" id="nt" type="checkbox" />
<label className="burger" htmlFor="nt">
☰
</label>
<nav>
<ul>
<li>
<Link className="l" to="/website/home">
Home
</Link>
</li>
<li>
<Link className="l" to="/website/about">
About Us
</Link>
</li>
<li>
<Link className="l cur" to="/website/contact">
Contact
</Link>
</li>
<li>
<Link className="l" to="/website/faq">
FAQ
</Link>
</li>
<li>
<Link className="l" to="/website/privacy">
Privacy Policy
</Link>
</li>
<li>
<Link className="l" to="/website/login">
Login
</Link>
</li>
<li>
<Link className="btn sm" to="/website/signup">
Join Now
</Link>
</li>
</ul>
</nav>
</div>
</header>
<section className="pb">
<div className="bg ph" style={{ backgroundImage: "url(/images/photos/hiphop.jpg),url(/images/art/hiphop.svg)" }} />
<div className="c">
<div className="crumb">
<Link to="/website/home">
Home
</Link>
{" / Contact Us"}
</div>
<h1>
Contact Us
</h1>
<p>
Questions, demo classes or admissions? We would love to hear from you
</p>
</div>
</section>
<section className="sec">
<div className="c g2" style={{ alignItems: "start" }}>
<div>
<span className="eyebrow" style={{ color: "var(--pink)" }}>
Get in touch
</span>
<h2 style={{ fontSize: "2rem", color: "var(--navy)", margin: "8px 0 20px" }}>
We are here to help
</h2>
<div className="info">
<div className="ic">
📍
</div>
<div>
<b>
Studio address
</b>
<p>
{"Studio 1 & 2, Main Road, Bengaluru, Karnataka"}
</p>
</div>
</div>
<div className="info">
<div className="ic">
📞
</div>
<div>
<b>
Phone / WhatsApp
</b>
<p>
+91 98765 43210
</p>
</div>
</div>
<div className="info">
<div className="ic">
✉️
</div>
<div>
<b>
Email
</b>
<p>
hello@danceschool.example
</p>
</div>
</div>
<div className="info">
<div className="ic">
🕒
</div>
<div>
<b>
Opening hours
</b>
<p>
Monday – Saturday · 4.00 PM – 9.00 PM
<br />
Sunday closed
</p>
</div>
</div>
</div>
<div className="fm">
<h2>
Send us your query
</h2>
<p>
We reply within one working day.
</p>
<form className="qf" data-to="/website/thank-you" method="get">
<div className="two">
<div className="fld">
<label>
Full name
</label>
<input type="text" name="name" placeholder="Your name" autoComplete="name" minLength={2} pattern={"[A-Za-z][A-Za-z .'\\-]{1,59}"} title="Please enter your full name" required />
</div>
<div className="fld">
<label>
Phone number
</label>
<input type="tel" name="phone" placeholder="10-digit mobile" autoComplete="tel" inputMode="numeric" maxLength={10} pattern="[6-9][0-9]{9}" title="Enter a valid 10-digit mobile number" required />
</div>
</div>
<div className="fld">
<label>
Email
</label>
<input type="email" name="email" placeholder="you@email.com" autoComplete="email" required />
</div>
<div className="fld">
<label>
Interested in
</label>
<select name="course">
<option>
Bollywood
</option>
<option>
Classical Kathak
</option>
<option>
Contemporary
</option>
<option>
Hip Hop
</option>
<option>
Not sure yet
</option>
</select>
</div>
<div className="fld">
<label>
Your query
</label>
<textarea name="message" placeholder="How can we help?" minLength={10} required />
</div>
<button className="btn" type="submit">
Submit query
</button>
<button className="btn out" type="reset">
Reset form
</button>
</form>
</div>
</div>
<div className="map">
<div className="pin">
<i>
📍
</i>
Dance School Studio
<br />
<small style={{ fontWeight: "500" }}>
Main Road, Bengaluru
</small>
</div>
</div>
</section>
<footer className="sf">
<div className="c">
<b className="sfb">
Dance School
</b>
<nav className="sfl" aria-label="Site information">
<Link to="/website/about">
About
</Link>
<Link to="/website/faq">
FAQ
</Link>
<Link to="/website/terms">
{"Terms & Conditions"}
</Link>
<Link to="/website/privacy">
Privacy Policy
</Link>
<Link to="/website/form-handling">
Form Handling
</Link>
</nav>
<span className="sfc">
© 2026 Dance School
</span>
</div>
</footer>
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
