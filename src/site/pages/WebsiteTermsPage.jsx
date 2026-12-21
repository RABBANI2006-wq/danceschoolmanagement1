import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function WebsiteTermsPage() {
  return (
    <StaticPage css="website.css" bodyClass="" title={"Terms & Conditions | Dance School"}>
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
<Link className="l" to="/website/contact">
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
<section className="phero">
<div className="c">
<span className="plabel">
Policies
</span>
<h1>
{"Terms & Conditions"}
</h1>
<p>
The rules for enrolment, fees, conduct and use of the Dance School website.
</p>
</div>
</section>
<section className="psec">
<div className="c">
<div className="pcard">
<p className="pdate">
Last updated: December 2026
</p>
<nav className="ptoc" aria-label="On this page">
<b>
On this page
</b>
<ol>
<li>
<a href="#s1">
Acceptance of terms
</a>
</li>
<li>
<a href="#s2">
Admissions and fees
</a>
</li>
<li>
<a href="#s3">
Attendance and conduct
</a>
</li>
<li>
<a href="#s4">
Health and safety
</a>
</li>
<li>
<a href="#s5">
Photos and videos
</a>
</li>
<li>
<a href="#s6">
Changes to terms
</a>
</li>
</ol>
</nav>
<article className="ptext">
<h2 id="s1">
1. Acceptance of terms
</h2>
<p>
By creating an account, enrolling in a class or using this website you agree to these terms.
</p>
<h2 id="s2">
2. Admissions and fees
</h2>
<ul>
<li>
Fees are payable monthly in advance.
</li>
<li>
Fees once paid are non-refundable.
</li>
<li>
Late payment may delay access to classes and the student portal.
</li>
</ul>
<h2 id="s3">
3. Attendance and conduct
</h2>
<p>
Students must be punctual and respect instructors, classmates and studio property. We may remove a student from class for repeated misconduct.
</p>
<h2 id="s4">
4. Health and safety
</h2>
<p>
Dance involves physical activity. Please tell us about any injury or medical condition. Students participate at their own risk.
</p>
<h2 id="s5">
5. Photos and videos
</h2>
<p>
Classes and performances may be photographed for promotion. Contact us if you wish to opt out.
</p>
<h2 id="s6">
6. Changes to terms
</h2>
<p>
{"We may update these terms from time to time. Continued use means you accept the updated terms. Questions? See our "}
<Link to="/website/contact">
Contact
</Link>
{" page."}
</p>
</article>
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
