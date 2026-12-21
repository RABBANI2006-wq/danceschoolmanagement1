import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function ManagementIndexPage() {
  return (
    <StaticPage css="style.css" bodyClass="hub" title={"Dance School Management"}>
<div className="blob b1" />
<div className="blob b2" />
<div className="blob b3" />
<main>
<Link className="menu-link" to="/">
← Main menu
</Link>
<h1>
{"Dance School "}
<span>
Management
</span>
</h1>
<p className="sub">
Tap any website to open it
</p>
<div className="grid4">
<Link className="site" to="/management/public-website">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/m1.jpg)" }} />
</div>
<div className="txt">
<h2>
1 · Public Website
</h2>
<p>
{"Classes, 3D gallery, batches & fees, enquiry form"}
</p>
<span className="go">
Open website →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/management/admin-dashboard">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/m2.jpg)" }} />
</div>
<div className="txt">
<h2>
2 · Admin Dashboard
</h2>
<p>
Students, revenue, batches and enrolment charts
</p>
<span className="go">
Open website →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/management/student-portal">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/m3.jpg)" }} />
</div>
<div className="txt">
<h2>
3 · Student Portal
</h2>
<p>
Timetable, attendance, fee status and progress
</p>
<span className="go">
Open website →
</span>
</div>
</Link>
{" "}
<Link className="site" to="/management/instructor-panel">
<div className="art photo">
<span className="pimg" style={{ backgroundImage: "url(/images/hub/m4.jpg)" }} />
</div>
<div className="txt">
<h2>
4 · Instructor Panel
</h2>
<p>
Today's batches, tap-to-mark attendance, notices
</p>
<span className="go">
Open website →
</span>
</div>
</Link>
</div>
</main>
    </StaticPage>
  );
}
