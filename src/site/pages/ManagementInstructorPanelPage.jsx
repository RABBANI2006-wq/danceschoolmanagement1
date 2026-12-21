import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function ManagementInstructorPanelPage() {
  return (
    <StaticPage css="style.css" bodyClass="" title={"Instructor Panel"}>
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
Instructor Panel
</a>
<ul>
<li>
<a href="#today">
Today
</a>
</li>
<li>
<a href="#batches">
Batches
</a>
</li>
<li>
<a href="#notices">
Notices
</a>
</li>
</ul>
</header>
<main className="portal" id="top">
<h1>
Good evening, Priya 🎶
</h1>
<h2 id="today">
Today · Bollywood Batch A · 6.00 PM
</h2>
<p style={{ color: "var(--muted)", fontSize: ".85rem", marginBottom: "12px" }}>
Tap a student to mark present.
</p>
<div className="roll">
<input type="checkbox" id="s0" defaultChecked />
<label htmlFor="s0">
<i>
✓
</i>
Rohan K.
</label>
<input type="checkbox" id="s1" defaultChecked />
<label htmlFor="s1">
<i>
✓
</i>
Aarav M.
</label>
<input type="checkbox" id="s2" defaultChecked />
<label htmlFor="s2">
<i>
✓
</i>
Isha T.
</label>
<input type="checkbox" id="s3" defaultChecked />
<label htmlFor="s3">
<i>
✓
</i>
Kabir S.
</label>
<input type="checkbox" id="s4" defaultChecked />
<label htmlFor="s4">
<i>
✓
</i>
Naina P.
</label>
<input type="checkbox" id="s5" />
<label htmlFor="s5">
<i>
✓
</i>
Vikram D.
</label>
<input type="checkbox" id="s6" />
<label htmlFor="s6">
<i>
✓
</i>
Sara A.
</label>
<input type="checkbox" id="s7" />
<label htmlFor="s7">
<i>
✓
</i>
Tanya B.
</label>
</div>
<h2 id="batches">
My batches
</h2>
<div className="batchrow">
<div className="mini">
<b>
Bollywood A
</b>
<br />
<small>
Mon · Wed · 6.00 PM
</small>
</div>
<div className="mini">
<b>
Contemporary
</b>
<br />
<small>
Thu · 7.00 PM
</small>
</div>
<div className="mini">
<b>
Choreography
</b>
<br />
<small>
Fri · 6.30 PM
</small>
</div>
</div>
<h2 id="notices">
Post a notice
</h2>
<form className="noticeform" data-to="#notices" method="get">
<input type="text" name="notice" placeholder="Rehearsal moved to Saturday 4 PM…" />
<button className="btn" type="submit">
Send to batch
</button>
</form>
<h2>
Recent notices
</h2>
<div className="notice">
Annual day rehearsal this Saturday, 4.00 PM · Studio 1
</div>
<div className="notice">
Bring white shoes for the Bollywood group number.
</div>
</main>
<Link className="back" to="/management">
← All websites
</Link>
    </StaticPage>
  );
}
