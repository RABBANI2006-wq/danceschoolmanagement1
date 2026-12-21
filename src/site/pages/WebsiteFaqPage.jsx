import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function WebsiteFaqPage() {
  return (
    <StaticPage css="website.css" bodyClass="" title={"FAQ | Dance School"}>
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
<Link className="l cur" to="/website/faq">
FAQ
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
<div className="bg ph" style={{ backgroundImage: "url(/images/photos/kathak.jpg),url(/images/art/kathak.svg)" }} />
<div className="c">
<div className="crumb">
<Link to="/website/home">
Home
</Link>
{" / Frequently Asked Questions"}
</div>
<h1>
Frequently Asked Questions
</h1>
<p>
Quick answers to the things students ask us most
</p>
</div>
</section>
<section className="sec">
<div className="c faqw">
<h3>
Admissions
</h3>
<details open>
<summary>
How do I join a class?
</summary>
<p>
Create an account on the Sign Up page, choose your batch and pay the first month's fee. You can also walk in to the studio during opening hours.
</p>
</details>
<details>
<summary>
Can I try a demo class first?
</summary>
<p>
Yes. Your first demo class is free. Book it from the Contact page.
</p>
</details>
<details>
<summary>
What age groups do you teach?
</summary>
<p>
We have batches for children (5+), teens and adults. Beginners are always welcome.
</p>
</details>
<h3>
{"Classes & fees"}
</h3>
<details>
<summary>
What dance styles do you teach?
</summary>
<p>
Bollywood, Classical Kathak, Contemporary and Hip Hop.
</p>
</details>
<details>
<summary>
What are the monthly fees?
</summary>
<p>
Bollywood Rs.900, Classical Kathak Rs.800, Contemporary Rs.1100 and Hip Hop Rs.1000.
</p>
</details>
<details>
<summary>
Do I need to bring anything?
</summary>
<p>
Comfortable clothes, a water bottle and clean shoes for studio use. Kathak students may bring ghungroo.
</p>
</details>
<h3>
Account
</h3>
<details>
<summary>
I forgot my password. What should I do?
</summary>
<p>
{"Open the "}
<Link to="/website/forgot-password">
Forgot Password
</Link>
{" page, enter your registered email and we will send a reset link."}
</p>
</details>
<details>
<summary>
How can I check attendance and fees?
</summary>
<p>
Log in to the student portal to see attendance, fee status, timetable and progress.
</p>
</details>
<details>
<summary>
How do I contact support?
</summary>
<p>
{"Use the "}
<Link to="/website/contact">
Contact
</Link>
{" page or call us during opening hours."}
</p>
</details>
<div className="fm" style={{ marginTop: "44px", textAlign: "center" }}>
<h2>
Still have questions?
</h2>
<p>
Our team is happy to help.
</p>
<Link className="btn" to="/website/contact">
Contact us
</Link>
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
