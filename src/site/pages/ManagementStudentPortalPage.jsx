import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function ManagementStudentPortalPage() {
  return (
    <StaticPage css="style.css" bodyClass="" title={"Student Portal"}>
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
Student Portal
</a>
<ul>
<li>
<a href="#schedule">
Schedule
</a>
</li>
<li>
<a href="#attendance">
Attendance
</a>
</li>
<li>
<a href="#fees">
Fees
</a>
</li>
<li>
<a href="#progress">
Progress
</a>
</li>
</ul>
</header>
<main className="portal" id="top">
<h1>
Hi Ananya 👋 · Bollywood Batch A
</h1>
<div className="three">
<div className="box center" id="attendance">
<div className="donut" style={{ "--p": "92" }}>
<span>
92%
</span>
</div>
<b>
Attendance
</b>
</div>
<div className="box" id="fees">
<span className="pill paid">
Paid · Dec
</span>
<h3 style={{ margin: "10px 0 2px" }}>
Rs.900
</h3>
<small>
Next due: 05 Jan
</small>
</div>
<div className="box">
<small>
Next class
</small>
<h3 style={{ margin: "6px 0 2px" }}>
Bollywood
</h3>
<small>
Today · Studio 2
</small>
</div>
</div>
<h2 id="schedule">
This week
</h2>
<div className="sched">
<div>
<b>
Mon
</b>
Bollywood · 6.00 PM
</div>
<div>
<b>
Wed
</b>
Bollywood · 6.00 PM
</div>
<div>
<b>
Fri
</b>
Choreography practice · 6.30 PM
</div>
<div>
<b>
Sat
</b>
Annual day rehearsal · 4.00 PM
</div>
</div>
<h2 id="progress">
Skill progress
</h2>
<div className="panel">
<div className="bar">
Rhythm
<div className="track">
<div className="fill" style={{ width: "85%" }} />
</div>
</div>
<div className="bar">
Expression
<div className="track">
<div className="fill" style={{ width: "72%", animationDelay: ".25s" }} />
</div>
</div>
<div className="bar">
Stamina
<div className="track">
<div className="fill" style={{ width: "64%", animationDelay: ".5s" }} />
</div>
</div>
</div>
</main>
<Link className="back" to="/management">
← All websites
</Link>
    </StaticPage>
  );
}
