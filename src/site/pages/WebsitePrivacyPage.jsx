import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function WebsitePrivacyPage() {
  return (
    <StaticPage css="website.css" bodyClass="" title={"Privacy Policy | Dance School"}>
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
<Link className="l cur" to="/website/privacy">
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
Privacy Policy
</h1>
<p>
How Dance School collects, uses, and protects your personal information.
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
Information we collect
</a>
</li>
<li>
<a href="#s2">
How we use your information
</a>
</li>
<li>
<a href="#s3">
Sharing of information
</a>
</li>
<li>
<a href="#s4">
Cookies
</a>
</li>
<li>
<a href="#s5">
Data security
</a>
</li>
<li>
<a href="#s6">
Children’s privacy
</a>
</li>
<li>
<a href="#s7">
Data retention
</a>
</li>
<li>
<a href="#s8">
Your rights
</a>
</li>
<li>
<a href="#s9">
Changes to this policy
</a>
</li>
<li>
<a href="#s10">
Contact us
</a>
</li>
</ol>
</nav>
<article className="ptext">
<h2 id="s1">
1. Information we collect
</h2>
<p>
We collect only the information needed to run classes and look after our students:
</p>
<ul>
<li>
<b>
Contact details:
</b>
{" name, email address and phone number."}
</li>
<li>
<b>
Enrolment details:
</b>
{" chosen class, batch, age group and attendance."}
</li>
<li>
<b>
Account details:
</b>
{" the email and password you use for the student portal."}
</li>
<li>
<b>
Fee records:
</b>
{" which fees are paid or due. Card and UPI details are handled by the payment provider and are not stored on this website."}
</li>
<li>
<b>
Enquiries:
</b>
{" anything you write to us through the enquiry or contact forms."}
</li>
</ul>
<h2 id="s2">
2. How we use your information
</h2>
<ul>
<li>
To manage admissions, batches, attendance and fees.
</li>
<li>
To respond to your enquiries and book trial classes.
</li>
<li>
To send class notices, schedule changes and important updates.
</li>
<li>
To keep our studios safe and improve our classes and website.
</li>
</ul>
<h2 id="s3">
3. Sharing of information
</h2>
<p>
We never sell your personal information. It is shared only with our instructors and staff, and with service providers who help us run the school (for example payment and messaging services), and only as far as needed for that purpose. We may also disclose information when the law requires it.
</p>
<h2 id="s4">
4. Cookies
</h2>
<p>
This website may use basic cookies to remember preferences and to understand how visitors use the site. You can block or delete cookies in your browser settings; the website will still work.
</p>
<h2 id="s5">
5. Data security
</h2>
<p>
We use reasonable technical and organisational measures to protect your data against loss, misuse and unauthorised access. No online service can be guaranteed to be completely secure, so please keep your password private.
</p>
<h2 id="s6">
6. Children’s privacy
</h2>
<p>
Many of our students are under 18. We collect their information from a parent or guardian, use it only for classes and safety, and never use it for advertising. Parents and guardians can review or delete a child’s information at any time.
</p>
<h2 id="s7">
7. Data retention
</h2>
<p>
We keep your information only while you are a student or enquirer, and for as long afterwards as we need it for fee, safety or legal records. After that it is deleted or anonymised.
</p>
<h2 id="s8">
8. Your rights
</h2>
<p>
{"You may ask to view, correct or delete your data at any time through our "}
<Link to="/website/contact">
Contact
</Link>
{" page. We will respond within a reasonable time."}
</p>
<h2 id="s9">
9. Changes to this policy
</h2>
<p>
If we change this policy we will update the date at the top of this page. Significant changes will also be announced to students and parents.
</p>
<h2 id="s10">
10. Contact us
</h2>
<p>
{"Questions about privacy? Write to "}
<a href="mailto:hello@danceschool.example">
hello@danceschool.example
</a>
{" or use our "}
<Link to="/website/contact">
Contact
</Link>
{" page. Dance School, Studio 1 & 2, Main Road, Bengaluru, Karnataka."}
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
