import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function WebsiteHomePage() {
  return (
    <StaticPage css="website.css" bodyClass="" title={"Home | Dance School"}>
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
<Link className="l cur" to="/website/home">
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
<section className="hero">
<div className="slide ph" style={{ backgroundImage: "url(/images/photos/hero.jpg),url(/images/art/hero.svg)" }} />
<div className="slide ph" style={{ backgroundImage: "url(/images/photos/hero2.jpg),url(/images/art/hero2.svg)" }} />
<div className="slide ph" style={{ backgroundImage: "url(/images/photos/hero3.jpg),url(/images/art/hero3.svg)" }} />
<div className="c">
<div className="txt">
<span className="eyebrow">
Dance Academy · Since 2012
</span>
<h1>
{"Move. Express. "}
<em>
Shine.
</em>
</h1>
<p className="lead">
Learn Bollywood, Classical Kathak, Contemporary and Hip Hop from award-winning instructors, in studios built for dancers.
</p>
<div className="cta">
<a className="btn" href="#enquiry">
Book Free Demo
</a>
<a className="btn ghost" href="#classes">
Explore Classes
</a>
</div>
</div>
</div>
</section>
<section className="stats">
<div className="c">
<div className="box">
<div className="s">
<b>
14+
</b>
<span>
Years of excellence
</span>
</div>
<div className="s">
<b>
2,000+
</b>
<span>
Students trained
</span>
</div>
<div className="s">
<b>
25
</b>
<span>
Expert instructors
</span>
</div>
<div className="s">
<b>
150+
</b>
<span>
Stage shows
</span>
</div>
</div>
</div>
</section>
<section className="sec" id="classes">
<div className="c">
<div className="sh">
<span className="eyebrow">
Our Classes
</span>
<h2>
Find the style that moves you
</h2>
<p>
Four signature programs, each with beginner to advanced batches.
</p>
</div>
<div className="g4">
<Link className="card" to="/website/signup">
<div className="imw">
<span className="tg">
Hot
</span>
<div className="im ph" style={{ backgroundImage: "url(/images/photos/bollywood.jpg),url(/images/art/bollywood.svg)" }} />
</div>
<div className="bd">
<h3>
Bollywood
</h3>
<p>
Energetic filmi choreography for all ages.
</p>
<div className="meta">
<span className="pr">
Rs.900
<small style={{ color: "var(--mut)", fontWeight: "500" }}>
/month
</small>
</span>
<span className="st">
★ 4.8
</span>
</div>
</div>
</Link>
<Link className="card" to="/website/signup">
<div className="imw">
<span className="tg">
New
</span>
<div className="im ph" style={{ backgroundImage: "url(/images/photos/kathak.jpg),url(/images/art/kathak.svg)" }} />
</div>
<div className="bd">
<h3>
Classical Kathak
</h3>
<p>
Graceful footwork, spins and abhinaya.
</p>
<div className="meta">
<span className="pr">
Rs.800
<small style={{ color: "var(--mut)", fontWeight: "500" }}>
/month
</small>
</span>
<span className="st">
★ 4.7
</span>
</div>
</div>
</Link>
<Link className="card" to="/website/signup">
<div className="imw">
<div className="im ph" style={{ backgroundImage: "url(/images/photos/contemporary.jpg),url(/images/art/contemporary.svg)" }} />
</div>
<div className="bd">
<h3>
Contemporary
</h3>
<p>
Fluid, expressive movement and floor work.
</p>
<div className="meta">
<span className="pr">
Rs.1100
<small style={{ color: "var(--mut)", fontWeight: "500" }}>
/month
</small>
</span>
<span className="st">
★ 4.8
</span>
</div>
</div>
</Link>
<Link className="card" to="/website/signup">
<div className="imw">
<span className="tg">
Popular
</span>
<div className="im ph" style={{ backgroundImage: "url(/images/photos/hiphop.jpg),url(/images/art/hiphop.svg)" }} />
</div>
<div className="bd">
<h3>
Hip Hop
</h3>
<p>
Street styles, grooves and freestyle.
</p>
<div className="meta">
<span className="pr">
Rs.1000
<small style={{ color: "var(--mut)", fontWeight: "500" }}>
/month
</small>
</span>
<span className="st">
★ 4.9
</span>
</div>
</div>
</Link>
</div>
</div>
</section>
<section className="sec alt">
<div className="c">
<div className="sh">
<span className="eyebrow">
Why Dance School
</span>
<h2>
Everything you need to grow as a dancer
</h2>
</div>
<div className="g3">
<div className="feat">
<div className="ic">
🎓
</div>
<h3>
Expert instructors
</h3>
<p>
Trained professionals with stage and film experience.
</p>
</div>
<div className="feat">
<div className="ic">
🕒
</div>
<h3>
Flexible batches
</h3>
<p>
Weekday evenings and weekend slots to suit your routine.
</p>
</div>
<div className="feat">
<div className="ic">
🏆
</div>
<h3>
{"Annual day & shows"}
</h3>
<p>
Perform on a real stage every year in front of an audience.
</p>
</div>
<div className="feat">
<div className="ic">
👨‍👩‍👧
</div>
<h3>
{"All ages & levels"}
</h3>
<p>
Kids, teens and adults. Beginners are always welcome.
</p>
</div>
<div className="feat">
<div className="ic">
🪞
</div>
<h3>
Modern studios
</h3>
<p>
Air-conditioned halls with sprung floors and full mirrors.
</p>
</div>
<div className="feat">
<div className="ic">
📱
</div>
<h3>
Student portal
</h3>
<p>
Track attendance, fees and progress online anytime.
</p>
</div>
</div>
</div>
</section>
<section className="sec">
<div className="c">
<div className="sh">
<span className="eyebrow">
{"Batches & Fees"}
</span>
<h2>
Class schedule
</h2>
<p>
Simple monthly fees. No hidden charges.
</p>
</div>
<div style={{ overflowX: "auto" }}>
<table className="tbl">
<tbody>
<tr>
<th>
Course
</th>
<th>
Days
</th>
<th>
Time
</th>
<th>
Level
</th>
<th>
Fee
</th>
</tr>
<tr>
<td>
<b>
Bollywood
</b>
</td>
<td>
Mon · Wed
</td>
<td>
6.00 PM
</td>
<td>
<span className="pill">
Beginner – Advanced
</span>
</td>
<td>
<b>
Rs.900
</b>
/month
</td>
</tr>
<tr>
<td>
<b>
Classical Kathak
</b>
</td>
<td>
Fri · Sat
</td>
<td>
5.00 PM
</td>
<td>
<span className="pill">
Beginner
</span>
</td>
<td>
<b>
Rs.800
</b>
/month
</td>
</tr>
<tr>
<td>
<b>
Contemporary
</b>
</td>
<td>
Thu
</td>
<td>
7.00 PM
</td>
<td>
<span className="pill">
Intermediate
</span>
</td>
<td>
<b>
Rs.1100
</b>
/month
</td>
</tr>
<tr>
<td>
<b>
Hip Hop
</b>
</td>
<td>
Tue · Thu
</td>
<td>
7.30 PM
</td>
<td>
<span className="pill">
All levels
</span>
</td>
<td>
<b>
Rs.1000
</b>
/month
</td>
</tr>
</tbody>
</table>
</div>
</div>
</section>
<section className="sec dark">
<div className="c">
<div className="sh">
<span className="eyebrow">
Meet the Team
</span>
<h2>
Learn from the best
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
<section className="sec alt">
<div className="c">
<div className="sh">
<span className="eyebrow">
Gallery
</span>
<h2>
Moments from our stage
</h2>
</div>
<div className="gal">
<div data-t="Annual Day 2026">
<span className="ph" style={{ backgroundImage: "url(/images/photos/hero.jpg),url(/images/art/hero.svg)" }} />
</div>
<div data-t="Bollywood Night">
<span className="ph" style={{ backgroundImage: "url(/images/photos/bollywood.jpg),url(/images/art/bollywood.svg)" }} />
</div>
<div data-t="Kathak Recital">
<span className="ph" style={{ backgroundImage: "url(/images/photos/kathak.jpg),url(/images/art/kathak.svg)" }} />
</div>
<div data-t="Studio Session">
<span className="ph" style={{ backgroundImage: "url(/images/photos/studio.jpg),url(/images/art/studio.svg)" }} />
</div>
<div data-t="Contemporary Show">
<span className="ph" style={{ backgroundImage: "url(/images/photos/contemporary.jpg),url(/images/art/contemporary.svg)" }} />
</div>
<div data-t="Hip Hop Battle">
<span className="ph" style={{ backgroundImage: "url(/images/photos/hiphop.jpg),url(/images/art/hiphop.svg)" }} />
</div>
</div>
</div>
</section>
<section className="sec">
<div className="c">
<div className="sh">
<span className="eyebrow">
Testimonials
</span>
<h2>
Loved by students and parents
</h2>
</div>
<div className="g3">
<div className="quote">
<div className="stars">
★★★★★
</div>
<p>
“My confidence has grown so much. The teachers are patient and every class feels like a celebration.”
</p>
<div className="who">
<i>
AR
</i>
<div>
<b>
Ananya R.
</b>
<small>
Bollywood student
</small>
</div>
</div>
</div>
<div className="quote">
<div className="stars">
★★★★★
</div>
<p>
“Best crew and best coaches. I went from shy beginner to performing on annual day!”
</p>
<div className="who">
<i>
RK
</i>
<div>
<b>
Rohan K.
</b>
<small>
Hip Hop student
</small>
</div>
</div>
</div>
<div className="quote">
<div className="stars">
★★★★★
</div>
<p>
“My daughter looks forward to every class. The discipline and grace she has learnt is wonderful.”
</p>
<div className="who">
<i>
MS
</i>
<div>
<b>
Meera S.
</b>
<small>
Parent of Kathak student
</small>
</div>
</div>
</div>
</div>
</div>
</section>
<section className="sec alt">
<div className="c">
<div className="sh">
<h2>
Know us better
</h2>
<p>
Everything about Dance School, our rules and how we look after your information.
</p>
</div>
<div className="pol">
<Link className="pc" to="/website/about">
<em className="pk">
About
</em>
<h3>
About us
</h3>
<p>
Discover Dance School, our instructors, and our sprung-floor studio spaces.
</p>
<span>
Visit About page ↗
</span>
</Link>
<Link className="pc" to="/website/faq">
<em className="pk">
FAQ
</em>
<h3>
{"Questions & Answers"}
</h3>
<p>
Find out what to wear, how trial classes work, and how to manage your bookings.
</p>
<span>
Visit FAQ page ↗
</span>
</Link>
<Link className="pc" to="/website/terms">
<em className="pk">
Terms
</em>
<h3>
{"Terms & Conditions"}
</h3>
<p>
Review enrollment rules, pass validity, rescheduling guidelines, and studio safety.
</p>
<span>
Visit Terms page ↗
</span>
</Link>
<Link className="pc" to="/website/privacy">
<em className="pk">
Privacy
</em>
<h3>
Privacy Policy
</h3>
<p>
See how we collect, use, and protect your personal information and your bookings data.
</p>
<span>
Visit Privacy page ↗
</span>
</Link>
</div>
</div>
</section>
<section className="enq" id="enquiry">
<div className="c">
<div>
<span className="eyebrow">
Quick Enquiry
</span>
<h2>
Book your free demo class today
</h2>
<p className="lead2">
Share your details and our team will call you back with batch timings, fees and a demo slot that suits you.
</p>
<ul>
<li>
<i>
🎁
</i>
First class is free, no commitment
</li>
<li>
<i>
⚡
</i>
Call back within one working day
</li>
<li>
<i>
🎓
</i>
Kids, teens and adults welcome
</li>
</ul>
</div>
<div className="card2">
<h3>
Get a call back
</h3>
<p>
Takes less than 30 seconds.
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
Book free demo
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
