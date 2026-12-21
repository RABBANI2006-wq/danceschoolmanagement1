import { Link } from 'react-router-dom';
import StaticPage from '../StaticPage';

export default function WebsiteFormHandlingPage() {
  return (
    <StaticPage css="website.css" bodyClass="" title={"Form Handling | Dance School"} demo>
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
Web development notes
</span>
<h1>
Form Handling
</h1>
<p>
Collecting, validating and processing user data, with DOM methods, regular expressions and the RegExp object.
</p>
</div>
</section>
<section className="psec">
<div className="c">
<div className="pcard fhp">
<h2>
1. Form handling notes
</h2>
<figure className="fh-fig">
<img src="/images/notes/form-handling-notes.jpeg" alt="Handwritten notes on form handling: types of forms, validation, form elements, events and the handling flow" loading="lazy" />
<figcaption>
Handwritten notes: Form Handling
</figcaption>
</figure>
<p>
<b>
Form handling
</b>
{" is the process of collecting, validating and processing data from a user through a web form."}
</p>
<div className="fh-tw">
<table className="fh-t">
<tbody>
<tr>
<th>
Type of form
</th>
<th>
Elements
</th>
</tr>
<tr>
<td>
Input form
</td>
<td>
text, email, password etc.
</td>
</tr>
<tr>
<td>
Selection form
</td>
<td>
radio button, checkbox, dropdown
</td>
</tr>
<tr>
<td>
Action form
</td>
<td>
submit, reset, cancel
</td>
</tr>
</tbody>
</table>
</div>
<p>
<b>
Form validation
</b>
{" checks that the entered data is correct (for example email format and required fields)."}
</p>
<h3>
Possible events
</h3>
<div className="fh-tw">
<table className="fh-t">
<tbody>
<tr>
<th>
Event
</th>
<th>
Fires when
</th>
<th>
Used in this site
</th>
</tr>
<tr>
<td>
<code>
onChange()
</code>
</td>
<td>
a value is changed
</td>
<td>
live re-validation after the first visit to a field
</td>
</tr>
<tr>
<td>
<code>
onSubmit()
</code>
</td>
<td>
the form is submitted
</td>
<td>
validate all fields, then process or show errors
</td>
</tr>
<tr>
<td>
<code>
onReset()
</code>
</td>
<td>
the form is reset
</td>
<td>
clear error messages and styles
</td>
</tr>
<tr>
<td>
<code>
onFocus()
</code>
</td>
<td>
a field gets focus
</td>
<td>
highlight the active field
</td>
</tr>
<tr>
<td>
<code>
onBlur()
</code>
</td>
<td>
a field loses focus
</td>
<td>
validate that field
</td>
</tr>
</tbody>
</table>
</div>
<h3>
Handling a form: flow
</h3>
<div className="fh-flow">
<span>
User fills the form and clicks submit
</span>
<i>
↓
</i>
<span>
Validate the data
</span>
<i>
↓
</i>
<span>
Show appropriate message
</span>
<i>
↓
</i>
<span>
If valid → process data
</span>
<span>
Else → show error message → Reset / Clear form
</span>
</div>
<h2>
2. Try it: live form with an event log
</h2>
<p>
Type in the fields, click away, submit and reset. Every event is logged on the right.
</p>
<div className="fh-grid">
<div className="fh-box">
<form id="demoForm" className="qf" data-to="/website/thank-you" method="get">
<div className="fld">
<label htmlFor="dName">
Full name
</label>
<input id="dName" type="text" name="name" placeholder="Your name" required />
</div>
<div className="fld">
<label htmlFor="dEmail">
Email
</label>
<input id="dEmail" type="email" name="email" placeholder="you@email.com" required />
</div>
<div className="fld">
<label htmlFor="dPhone">
Phone
</label>
<input id="dPhone" type="tel" name="phone" placeholder="10-digit mobile" required />
</div>
<div className="fld">
<label htmlFor="dPass">
Password
</label>
<input id="dPass" type="password" name="password" autoComplete="new-password" placeholder="Create password" required />
</div>
<div className="fld">
<label htmlFor="dCourse">
Course (dropdown)
</label>
<select id="dCourse" name="course">
<option>
Bollywood
</option>
<option>
Classical Kathak
</option>
<option>
Contemporary
</option>
<option>
Hip Hop
</option>
</select>
</div>
<div className="fld">
<label>
Level (radio buttons)
</label>
<label className="fh-inl">
<input type="radio" name="level" value="beginner" defaultChecked />
{" Beginner"}
</label>
{" "}
<label className="fh-inl">
<input type="radio" name="level" value="advanced" />
{" Advanced"}
</label>
</div>
<div className="fld">
<label className="fh-inl">
<input type="checkbox" name="terms" required />
{" I agree to the terms"}
</label>
</div>
<div className="fh-actions">
<button className="btn" type="submit">
Submit
</button>
<button className="btn out" type="reset">
Reset
</button>
</div>
</form>
</div>
<div>
<div className="fh-log" id="demoLog" aria-live="polite">
<p>
Event log…
</p>
</div>
</div>
</div>
<h2>
3. DOM (HTML) methods
</h2>
<p>
{"The Document Object Model represents the page as a tree of objects. These methods are used in "}
<code>
js/form-handling.js
</code>
.
</p>
<div className="fh-tw">
<table className="fh-t">
<tbody>
<tr>
<th>
Group
</th>
<th>
Method / property
</th>
<th>
What it does
</th>
</tr>
<tr>
<td>
Select
</td>
<td>
<code>
getElementById()
</code>
</td>
<td>
one element by its id
</td>
</tr>
<tr>
<td>
Select
</td>
<td>
<code>
getElementsByClassName()
</code>
{" "}
<code>
getElementsByTagName()
</code>
</td>
<td>
live collection by class or tag
</td>
</tr>
<tr>
<td>
Select
</td>
<td>
<code>
querySelector()
</code>
{" "}
<code>
querySelectorAll()
</code>
</td>
<td>
first match / all matches for a CSS selector
</td>
</tr>
<tr>
<td>
Create
</td>
<td>
<code>
createElement()
</code>
{" "}
<code>
createTextNode()
</code>
{" "}
<code>
cloneNode()
</code>
</td>
<td>
make or copy nodes
</td>
</tr>
<tr>
<td>
Insert
</td>
<td>
<code>
appendChild()
</code>
{" "}
<code>
append()
</code>
{" "}
<code>
prepend()
</code>
{" "}
<code>
insertBefore()
</code>
{" "}
<code>
insertAdjacentElement()
</code>
{" "}
<code>
insertAdjacentHTML()
</code>
</td>
<td>
put a node into the page
</td>
</tr>
<tr>
<td>
Remove
</td>
<td>
<code>
remove()
</code>
{" "}
<code>
removeChild()
</code>
{" "}
<code>
replaceChild()
</code>
</td>
<td>
delete or swap nodes
</td>
</tr>
<tr>
<td>
Content
</td>
<td>
<code>
textContent
</code>
{" "}
<code>
innerHTML
</code>
{" "}
<code>
value
</code>
</td>
<td>
{"read or set text, HTML or a field value (prefer "}
<code>
textContent
</code>
, it is safe)
</td>
</tr>
<tr>
<td>
Attributes
</td>
<td>
<code>
getAttribute()
</code>
{" "}
<code>
setAttribute()
</code>
{" "}
<code>
removeAttribute()
</code>
{" "}
<code>
hasAttribute()
</code>
{" "}
<code>
dataset
</code>
</td>
<td>
work with HTML attributes
</td>
</tr>
<tr>
<td>
Classes / style
</td>
<td>
<code>
classList.add()
</code>
{" "}
<code>
remove()
</code>
{" "}
<code>
toggle()
</code>
{" "}
<code>
contains()
</code>
{" "}
<code>
style
</code>
</td>
<td>
change CSS classes or inline style
</td>
</tr>
<tr>
<td>
Traversal
</td>
<td>
<code>
parentElement
</code>
{" "}
<code>
children
</code>
{" "}
<code>
nextElementSibling
</code>
{" "}
<code>
closest()
</code>
</td>
<td>
move around the tree
</td>
</tr>
<tr>
<td>
Events
</td>
<td>
<code>
addEventListener()
</code>
{" "}
<code>
removeEventListener()
</code>
{" "}
<code>
preventDefault()
</code>
{" "}
<code>
dispatchEvent()
</code>
</td>
<td>
react to user actions
</td>
</tr>
<tr>
<td>
Form
</td>
<td>
<code>
form.reset()
</code>
{" "}
<code>
form.submit()
</code>
{" "}
<code>
checkValidity()
</code>
{" "}
<code>
reportValidity()
</code>
{" "}
<code>
setCustomValidity()
</code>
{" "}
<code>
focus()
</code>
{" "}
<code>
blur()
</code>
{" "}
<code>
select()
</code>
{" "}
<code>
new FormData(form)
</code>
</td>
<td>
control and read a form
</td>
</tr>
</tbody>
</table>
</div>
<pre>
<code>
{"const form  = document.getElementById(\"demoForm\");\nconst email = form.querySelector(\"input[type=email]\");\n\nconst err = document.createElement(\"span\");\nerr.className = \"fh-err\";\nerr.textContent = \"Enter a valid email\";\nemail.insertAdjacentElement(\"afterend\", err);\n\nform.addEventListener(\"submit\", (e) => {\n  e.preventDefault();               // stop the normal submit\n  /* validate -> process data or show error */\n});"}
</code>
</pre>
<h2>
4. Regular expressions
</h2>
<p>
{"A regular expression (regex) is a pattern used to match text. Write it as a literal "}
<code>
/pattern/flags
</code>
.
</p>
<div className="fh-grid">
<div className="fh-tw">
<table className="fh-t" style={{ minWidth: "0" }}>
<tbody>
<tr>
<th>
Syntax
</th>
<th>
Meaning
</th>
</tr>
<tr>
<td>
<code>
.
</code>
</td>
<td>
any character (except newline)
</td>
</tr>
<tr>
<td>
<code>
{"\\d"}
</code>
{" "}
<code>
{"\\D"}
</code>
</td>
<td>
digit / non-digit
</td>
</tr>
<tr>
<td>
<code>
{"\\w"}
</code>
{" "}
<code>
{"\\W"}
</code>
</td>
<td>
letter, digit or _ / the opposite
</td>
</tr>
<tr>
<td>
<code>
{"\\s"}
</code>
{" "}
<code>
{"\\S"}
</code>
</td>
<td>
whitespace / non-whitespace
</td>
</tr>
<tr>
<td>
<code>
[abc]
</code>
{" "}
<code>
[^abc]
</code>
</td>
<td>
any of / none of
</td>
</tr>
<tr>
<td>
<code>
[a-z]
</code>
{" "}
<code>
[0-9]
</code>
</td>
<td>
range
</td>
</tr>
<tr>
<td>
<code>
^
</code>
{" "}
<code>
$
</code>
</td>
<td>
start / end of the string
</td>
</tr>
<tr>
<td>
<code>
{"\\b"}
</code>
</td>
<td>
word boundary
</td>
</tr>
</tbody>
</table>
</div>
<div className="fh-tw">
<table className="fh-t" style={{ minWidth: "0" }}>
<tbody>
<tr>
<th>
Syntax
</th>
<th>
Meaning
</th>
</tr>
<tr>
<td>
<code>
*
</code>
{" "}
<code>
+
</code>
{" "}
<code>
?
</code>
</td>
<td>
0 or more / 1 or more / 0 or 1
</td>
</tr>
<tr>
<td>
<code>
{"{n}"}
</code>
{" "}
<code>
{"{n,}"}
</code>
{" "}
<code>
{"{n,m}"}
</code>
</td>
<td>
exactly n / at least n / n to m
</td>
</tr>
<tr>
<td>
<code>
a|b
</code>
</td>
<td>
a or b
</td>
</tr>
<tr>
<td>
<code>
(…)
</code>
{" "}
<code>
(?:…)
</code>
</td>
<td>
capture group / non-capturing
</td>
</tr>
<tr>
<td>
<code>
(?=…)
</code>
{" "}
<code>
(?!…)
</code>
</td>
<td>
lookahead (must / must not follow)
</td>
</tr>
<tr>
<td>
<code>
{"\\."}
</code>
{" "}
<code>
{"\\+"}
</code>
</td>
<td>
escape a special character
</td>
</tr>
<tr>
<td>
{"flags "}
<code>
g i m
</code>
</td>
<td>
global, ignore case, multiline
</td>
</tr>
</tbody>
</table>
</div>
</div>
<h3>
Patterns used on this website
</h3>
<div className="fh-tw">
<table className="fh-t">
<tbody>
<tr>
<th>
Field
</th>
<th>
Regex
</th>
<th>
Accepts
</th>
</tr>
<tr>
<td>
Name
</td>
<td>
<code>
{"/^[A-Za-z][A-Za-z .'\\-]{1,59}$/"}
</code>
</td>
<td>
Asha Rao
</td>
</tr>
<tr>
<td>
Email
</td>
<td>
<code>
{"/^[\\w.+\\-]+@[A-Za-z\\d\\-]+(\\.[A-Za-z\\d\\-]+)*\\.[A-Za-z]{2,}$/"}
</code>
</td>
<td>
you@email.com
</td>
</tr>
<tr>
<td>
Phone
</td>
<td>
<code>
{"/^[6-9]\\d{9}$/"}
</code>
</td>
<td>
9876543210
</td>
</tr>
<tr>
<td>
Strong password
</td>
<td>
<code>
{"/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^\\w\\s]).{8,}$/"}
</code>
</td>
<td>
Dance@2026
</td>
</tr>
</tbody>
</table>
</div>
<h2>
5. The RegExp object
</h2>
<p>
{"Besides the literal, a regex can be created with the constructor "}
<code>
new RegExp(pattern, flags)
</code>
. The pattern is a string, so backslashes must be doubled.
</p>
<pre>
<code>
{"const a = /^\\d{10}$/;                    // literal\nconst b = new RegExp(\"^\\\\d{10}$\");       // RegExp object (same pattern)\nconst c = new RegExp(\"dance\", \"gi\");     // with flags"}
</code>
</pre>
<div className="fh-tw">
<table className="fh-t">
<tbody>
<tr>
<th>
Member
</th>
<th>
Description
</th>
</tr>
<tr>
<td>
<code>
regex.test(str)
</code>
</td>
<td>
{"returns "}
<code>
true
</code>
{" or "}
<code>
false
</code>
</td>
</tr>
<tr>
<td>
<code>
regex.exec(str)
</code>
</td>
<td>
{"returns the match array (with groups and "}
<code>
index
</code>
{") or "}
<code>
null
</code>
{"; with "}
<code>
g
</code>
{" it continues from "}
<code>
lastIndex
</code>
</td>
</tr>
<tr>
<td>
<code>
source
</code>
{", "}
<code>
flags
</code>
</td>
<td>
the pattern text and the flags string
</td>
</tr>
<tr>
<td>
<code>
global
</code>
{", "}
<code>
ignoreCase
</code>
{", "}
<code>
multiline
</code>
</td>
<td>
true/false for each flag
</td>
</tr>
<tr>
<td>
<code>
lastIndex
</code>
</td>
<td>
{"where the next "}
<code>
g
</code>
{" search starts"}
</td>
</tr>
<tr>
<td>
<code>
str.match(rx)
</code>
{" "}
<code>
str.matchAll(rx)
</code>
</td>
<td>
get one or all matches
</td>
</tr>
<tr>
<td>
<code>
str.replace(rx, text)
</code>
{" "}
<code>
replaceAll()
</code>
</td>
<td>
replace matches
</td>
</tr>
<tr>
<td>
<code>
str.search(rx)
</code>
{" "}
<code>
str.split(rx)
</code>
</td>
<td>
index of first match / split into an array
</td>
</tr>
</tbody>
</table>
</div>
<h3>
Live RegExp tester
</h3>
<div className="fh-box">
<div className="fld">
<label htmlFor="rxPattern">
Pattern (without slashes)
</label>
<input id="rxPattern" type="text" defaultValue={"\\b[Dd]ance\\b"} spellCheck="false" />
</div>
<div className="fld">
<label htmlFor="rxFlags">
Flags
</label>
<input id="rxFlags" type="text" defaultValue="g" maxLength={6} spellCheck="false" />
</div>
<div className="fld">
<label htmlFor="rxText">
Test string
</label>
<textarea id="rxText" spellCheck="false" style={{ minHeight: "80px" }} defaultValue={"Dance is joy. Learn to dance at Dance School, call 9876543210."} />
</div>
<div className="fld">
<label htmlFor="rxReplace">
Replace with
</label>
<input id="rxReplace" type="text" defaultValue={"[$&]"} />
</div>
<div className="fh-res" id="rxOut" aria-live="polite" />
</div>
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
