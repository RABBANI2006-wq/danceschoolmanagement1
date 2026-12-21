import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function ManagementAdminDashboardPage() {
  return (
    <StaticPage css="style.css" bodyClass="admin" title={"Dance Admin · Dashboard"}>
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
<aside className="side">
<div className="logo">
<span>
💃
</span>
{" Dance Admin"}
</div>
<a className="on" href="#dashboard">
Dashboard
</a>
<a href="#students">
Students
</a>
<a href="#batches">
Batches
</a>
<a href="#fees">
Fees
</a>
<a href="#staff">
Staff
</a>
</aside>
<div className="main" id="dashboard">
<h1>
Welcome back, Admin
</h1>
<div className="stats">
<div className="stat">
<small>
Students
</small>
<b>
205
</b>
</div>
<div className="stat">
<small>
Monthly revenue
</small>
<b>
Rs.1,69,920
</b>
</div>
<div className="stat">
<small>
Active batches
</small>
<b>
13
</b>
</div>
<div className="stat">
<small>
Pending fees
</small>
<b>
14 students
</b>
</div>
</div>
<h2>
Enrolment by style
</h2>
<div className="panel">
<div className="bar">
Bollywood · 92
<div className="track">
<div className="fill" style={{ width: "92%", animationDelay: "0.1s" }} />
</div>
</div>
<div className="bar">
Hip Hop · 70
<div className="track">
<div className="fill" style={{ width: "70%", animationDelay: "0.3s" }} />
</div>
</div>
<div className="bar">
Contemporary · 48
<div className="track">
<div className="fill" style={{ width: "48%", animationDelay: "0.5s" }} />
</div>
</div>
<div className="bar">
Kathak · 33
<div className="track">
<div className="fill" style={{ width: "33%", animationDelay: "0.7s" }} />
</div>
</div>
</div>
<h2 id="students">
Recent admissions
</h2>
<table>
<tbody>
<tr>
<th>
Student
</th>
<th>
Course
</th>
<th>
Joined
</th>
<th>
Fee
</th>
</tr>
<tr>
<td>
Ananya R.
</td>
<td>
Bollywood
</td>
<td>
12 Dec
</td>
<td>
<span className="pill paid">
Paid
</span>
</td>
</tr>
<tr>
<td>
Rohan K.
</td>
<td>
Hip Hop
</td>
<td>
11 Dec
</td>
<td>
<span className="pill due">
Due
</span>
</td>
</tr>
<tr>
<td>
Meera S.
</td>
<td>
Kathak
</td>
<td>
10 Dec
</td>
<td>
<span className="pill paid">
Paid
</span>
</td>
</tr>
<tr>
<td>
Isha T.
</td>
<td>
Contemporary
</td>
<td>
09 Dec
</td>
<td>
<span className="pill part">
Part
</span>
</td>
</tr>
<tr>
<td>
Kabir S.
</td>
<td>
Hip Hop
</td>
<td>
08 Dec
</td>
<td>
<span className="pill paid">
Paid
</span>
</td>
</tr>
</tbody>
</table>
<h2 id="batches">
Batches
</h2>
<div className="cards3">
<div className="mini">
<b>
Bollywood A
</b>
<br />
<small>
Mon · Wed · 6.00 PM · 28 students
</small>
</div>
<div className="mini">
<b>
Hip Hop B
</b>
<br />
<small>
Tue · Thu · 7.30 PM · 24 students
</small>
</div>
<div className="mini">
<b>
Kathak Beginners
</b>
<br />
<small>
Fri · Sat · 5.00 PM · 18 students
</small>
</div>
</div>
<h2 id="fees">
Fees overview
</h2>
<div className="cards3">
<div className="mini">
<small>
Collected
</small>
<br />
<b style={{ color: "#15803d" }}>
Rs.1,48,320
</b>
</div>
<div className="mini">
<small>
Pending
</small>
<br />
<b style={{ color: "#b91c1c" }}>
Rs.21,600
</b>
</div>
<div className="mini">
<small>
Collection rate
</small>
<br />
<b style={{ color: "var(--brand)" }}>
87%
</b>
</div>
</div>
<h2 id="staff">
Staff
</h2>
<div className="cards3">
<div className="mini">
<b>
Priya M.
</b>
<br />
<small>
Bollywood · Contemporary
</small>
</div>
<div className="mini">
<b>
Arjun D.
</b>
<br />
<small>
Hip Hop
</small>
</div>
<div className="mini">
<b>
Pt. Sharma
</b>
<br />
<small>
Classical Kathak
</small>
</div>
</div>
</div>
<Link className="back" to="/management">
← All websites
</Link>
    </StaticPage>
  );
}
