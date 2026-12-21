import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function WebsiteAboutPage() {
  return (
    <StaticPage css="website.css" bodyClass="" title={"About Us | Dance School"}>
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
<Link className="l cur" to="/website/about">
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
<section className="pb">
<div className="bg ph" style={{ backgroundImage: "url(/images/photos/studio.jpg),url(/images/art/studio.svg)" }} />
<div className="c">
<div className="crumb">
<Link to="/website/home">
Home
</Link>
{" / About Us"}
</div>
<h1>
About Us
</h1>
<p>
Our story, our mission and the people behind the music
</p>
</div>
</section>
<section className="sec">
<div className="c g2">
<div className="imgbox ph" style={{ backgroundImage: "url(/images/photos/studio.jpg),url(/images/art/studio.svg)" }} />
<div>
<span className="eyebrow" style={{ color: "var(--pink)" }}>
Our Story
</span>
<h2 style={{ fontSize: "2rem", color: "var(--navy)", lineHeight: "1.2", margin: "8px 0 14px" }}>
From one small studio to a home for 2,000 dancers
</h2>
<p style={{ color: "#4b5563" }}>
Dance School started in 2012 with a single hall and twelve students. Our belief was simple: everyone can dance, and dance changes lives. Today we run four programs across two studios and perform on stages across the city.
</p>
<ul className="list">
<li>
Certified, experienced instructors
</li>
<li>
Small batches for personal attention
</li>
<li>
Annual day and competition opportunities
</li>
<li>
Safe, friendly environment for all ages
</li>
</ul>
<p style={{ marginTop: "24px" }}>
<Link className="btn" to="/website/contact">
Visit our studio
</Link>
</p>
</div>
</div>
</section>
<section className="sec alt">
<div className="c">
<div className="sh">
<span className="eyebrow">
Our Values
</span>
<h2>
What we stand for
</h2>
</div>
<div className="g3">
<div className="feat">
<div className="ic">
❤️
</div>
<h3>
Passion
</h3>
<p>
We teach with heart and celebrate every step of progress.
</p>
</div>
<div className="feat">
<div className="ic">
🤝
</div>
<h3>
Inclusion
</h3>
<p>
All bodies, backgrounds and skill levels are welcome here.
</p>
</div>
<div className="feat">
<div className="ic">
🌟
</div>
<h3>
Excellence
</h3>
<p>
Strong technique, discipline and performance polish.
</p>
</div>
</div>
</div>
</section>
<section className="sec">
<div className="c g2">
<div>
<span className="eyebrow" style={{ color: "var(--pink)" }}>
Our Journey
</span>
<h2 style={{ fontSize: "2rem", color: "var(--navy)", margin: "8px 0 24px" }}>
Milestones
</h2>
<div className="tl">
<div>
<span>
2012
</span>
<b>
Founded
</b>
{" with one studio and 12 students."}
</div>
<div>
<span>
2016
</span>
<b>
Kathak wing
</b>
{" launched with Pt. Sharma."}
</div>
<div>
<span>
2021
</span>
<b>
Second studio
</b>
{" and online student portal opened."}
</div>
<div>
<span>
2026
</span>
<b>
2,000+ students
</b>
{" and 150 stage shows."}
</div>
</div>
</div>
<div className="imgbox ph" style={{ backgroundImage: "url(/images/photos/contemporary.jpg),url(/images/art/contemporary.svg)" }} />
</div>
</section>
<section className="sec dark">
<div className="c">
<div className="sh">
<span className="eyebrow">
Our Team
</span>
<h2>
Meet your instructors
</h2>
</div>
<div className="g4">
<div className="team">
<div className="av">
PM
</div>
<h3>
Priya Menon
</h3>
<small>
Bollywood · Contemporary
</small>
<p>
12 years of stage and film choreography.
</p>
</div>
<div className="team">
<div className="av">
AD
</div>
<h3>
Arjun Dev
</h3>
<small>
Hip Hop
</small>
<p>
Battle champion and street style specialist.
</p>
</div>
<div className="team">
<div className="av">
PS
</div>
<h3>
Pt. Sharma
</h3>
<small>
Classical Kathak
</small>
<p>
Third-generation Kathak guru of the Jaipur gharana.
</p>
</div>
<div className="team">
<div className="av">
NK
</div>
<h3>
Neha Kapoor
</h3>
<small>
Contemporary
</small>
<p>
Trained in London, loves storytelling through movement.
</p>
</div>
</div>
</div>
</section>
<section className="band">
<div className="c">
<h2>
Your first class is on us
</h2>
<p>
Book a free demo class and feel the rhythm. No commitment.
</p>
<Link className="btn" to="/website/signup">
Book a free demo
</Link>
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
