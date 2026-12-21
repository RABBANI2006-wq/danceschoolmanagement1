import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function ManagementPublicWebsitePage() {
  return (
    <StaticPage css="style.css" bodyClass="" title={"Dance School · Public Website"}>
<svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
<symbol id="dancer" viewBox="45 18 125 160">
<circle cx="100" cy="40" r="15" fill="#1e1b4b" />
<g stroke="#1e1b4b" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none">
<path d="M100 58 L106 118" />
<path d="M104 80 L66 100" />
<path d="M104 80 L142 66" />
<path d="M106 118 L84 172" />
<path d="M106 118 L134 166" />
</g>
</symbol>
</svg>
<header className="nav">
<a className="logo" href="#top">
Dance School
</a>
<ul>
<li>
<a href="#classes">
Classes
</a>
</li>
<li>
<a href="#gallery">
Gallery
</a>
</li>
<li>
<a href="#fees">
Fees
</a>
</li>
<li>
<a href="#contact">
Contact
</a>
</li>
<li>
<a className="btn" href="#contact">
Join Now
</a>
</li>
</ul>
</header>
<section className="hero" id="top">
<h1>
Move. Express. Shine.
</h1>
<p>
Bollywood · Kathak · Contemporary · Hip Hop
</p>
</section>
<section className="wrap" id="classes">
<h2>
Our Dance Classes
</h2>
<div className="classes">
<article className="cls">
<div className="art photo" style={{ backgroundImage: "url(/images/classes/bollywood.jpg)" }} />
<div className="in">
<span className="tag">
Kids
</span>
<h3>
Bollywood
</h3>
<div className="rate">
{"Rating "}
<b>
4.8
</b>
{" / 5 · 12 students left"}
</div>
<div className="price">
Rs.900/month
</div>
</div>
</article>
<article className="cls">
<div className="art photo" style={{ backgroundImage: "url(/images/classes/kathak.jpg)" }} />
<div className="in">
<span className="tag">
Kids
</span>
<h3>
Classical Kathak
</h3>
<div className="rate">
{"Rating "}
<b>
4.7
</b>
{" / 5 · 16 students left"}
</div>
<div className="price">
Rs.800/month
</div>
</div>
</article>
<article className="cls">
<div className="art photo" style={{ backgroundImage: "url(/images/classes/contemporary.jpg)" }} />
<div className="in">
<span className="tag" style={{ visibility: "hidden" }}>
.
</span>
<h3>
Contemporary
</h3>
<div className="rate">
{"Rating "}
<b>
4.8
</b>
{" / 5 · 15 students left"}
</div>
<div className="price">
Rs.1100/month
</div>
</div>
</article>
<article className="cls">
<div className="art photo" style={{ backgroundImage: "url(/images/classes/hiphop.jpg)" }} />
<div className="in">
<span className="tag">
Popular ★
</span>
<h3>
Hip Hop
</h3>
<div className="rate">
{"Rating "}
<b>
4.9
</b>
{" / 5 · 8 students left"}
</div>
<div className="price">
Rs.1000/month
</div>
</div>
</article>
</div>
</section>
<section className="wrap" id="gallery" style={{ paddingTop: "0" }}>
<h2>
3D Gallery
</h2>
<div className="cf">
<input type="radio" name="g" id="g0" />
<input type="radio" name="g" id="g1" />
<input type="radio" name="g" id="g2" defaultChecked />
<input type="radio" name="g" id="g3" />
<input type="radio" name="g" id="g4" />
<div className="stg">
<div className="sl s0" style={{ backgroundImage: "url(/images/classes/g1.jpg)" }} />
<div className="sl s1" style={{ backgroundImage: "url(/images/classes/g2.jpg)" }} />
<div className="sl s2" style={{ backgroundImage: "url(/images/classes/g3.jpg)" }} />
<div className="sl s3" style={{ backgroundImage: "url(/images/classes/g4.jpg)" }} />
<div className="sl s4" style={{ backgroundImage: "url(/images/classes/g5.jpg)" }} />
</div>
<label className="ar p p0" htmlFor="g4">
‹
</label>
<label className="ar n n0" htmlFor="g1">
›
</label>
<label className="ar p p1" htmlFor="g0">
‹
</label>
<label className="ar n n1" htmlFor="g2">
›
</label>
<label className="ar p p2" htmlFor="g1">
‹
</label>
<label className="ar n n2" htmlFor="g3">
›
</label>
<label className="ar p p3" htmlFor="g2">
‹
</label>
<label className="ar n n3" htmlFor="g4">
›
</label>
<label className="ar p p4" htmlFor="g3">
‹
</label>
<label className="ar n n4" htmlFor="g0">
›
</label>
</div>
</section>
<section className="wrap" id="fees" style={{ paddingTop: "10px" }}>
<h2>
Batches and Fees
</h2>
<table>
<tbody>
<tr>
<th>
Course
</th>
<th>
Timing
</th>
<th>
Monthly Fee
</th>
</tr>
<tr>
<td>
Bollywood
</td>
<td>
6.00 PM
</td>
<td>
Rs.900
</td>
</tr>
<tr>
<td>
Classical Kathak
</td>
<td>
5.00 PM
</td>
<td>
Rs.800
</td>
</tr>
<tr>
<td>
Contemporary
</td>
<td>
7.00 PM
</td>
<td>
Rs.1100
</td>
</tr>
<tr>
<td>
Hip Hop
</td>
<td>
7.30 PM
</td>
<td>
Rs.1000
</td>
</tr>
</tbody>
</table>
</section>
<section className="wrap" id="contact" style={{ paddingTop: "10px" }}>
<h2>
Contact Us
</h2>
<form className="enq" data-to="#contact" method="get">
<input type="text" name="name" placeholder="Your name" required />
<input type="email" name="email" placeholder="Email" required />
<textarea name="message" placeholder="Message" />
<button className="btn" type="submit">
Send enquiry
</button>
</form>
</section>
<footer className="foot">
© 2026 Dance School · Move. Express. Shine.
</footer>
<Link className="back" to="/management">
← All websites
</Link>
    </StaticPage>
  );
}
