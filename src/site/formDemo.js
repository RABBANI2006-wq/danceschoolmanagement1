/* eslint-disable */
export default function initDemo() {
  var ctrl = new AbortController(), opts = { signal: ctrl.signal };
  var stop = function () { ctrl.abort(); };
  

  /* ---- Event log for the demo form ---- */
  var form = document.getElementById("demoForm");
  var log = document.getElementById("demoLog");

  function write(evt, detail) {
    var p = document.createElement("p");                 // createElement
    var b = document.createElement("b");
    b.textContent = evt;
    p.appendChild(b);                                    // appendChild
    p.appendChild(document.createTextNode(" " + detail)); // createTextNode
    if (log.firstElementChild && log.firstElementChild.textContent === "Event log…") log.innerHTML = "";
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
  }
  function who(e) { return e.target.name || e.target.id || e.target.tagName; }

  if (form && log) {
    form.addEventListener("focusin",  function (e) { if (e.target.name) write("onFocus()",  who(e)); }, opts);
    form.addEventListener("focusout", function (e) { if (e.target.name) write("onBlur()",   who(e)); }, opts);
    form.addEventListener("change",   function (e) { write("onChange()", who(e) + " = " + (e.target.type === "password" ? "••••••" : (e.target.type === "checkbox" ? e.target.checked : e.target.value))); }, opts);
    form.addEventListener("submit",   function ()  { write("onSubmit()", "validating…"); }, opts);
    form.addEventListener("reset",    function ()  { write("onReset()",  "form cleared"); }, opts);
  }

  /* ---- Live RegExp tester ---- */
  var $ = function (id) { return document.getElementById(id); };
  var out = $("rxOut");
  if (!out) return stop;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function run() {
    var pattern = $("rxPattern").value, flags = $("rxFlags").value, text = $("rxText").value;
    var rx;
    try {
      rx = new RegExp(pattern, flags);                   // RegExp object
    } catch (err) {
      out.innerHTML = "<b style='color:#dc2626'>Invalid regex:</b> " + esc(err.message);
      return;
    }
    var lines = [];
    lines.push("<b>source:</b> " + esc(rx.source) + " &nbsp; <b>flags:</b> " + esc(rx.flags) +
               " &nbsp; <b>global:</b> " + rx.global + " &nbsp; <b>ignoreCase:</b> " + rx.ignoreCase);

    rx.lastIndex = 0;
    lines.push("<b>test():</b> " + rx.test(text));       // test()

    rx.lastIndex = 0;
    var m = rx.exec(text);                               // exec()
    lines.push("<b>exec():</b> " + (m ? "\"" + esc(m[0]) + "\" at index " + m.index : "null"));

    var all = text.match(new RegExp(pattern, flags.indexOf("g") > -1 ? flags : flags + "g")); // match()
    lines.push("<b>all matches (" + (all ? all.length : 0) + "):</b> " + (all ? all.map(function (x) { return "<mark>" + esc(x) + "</mark>"; }).join(", ") : "none"));

    lines.push("<b>search():</b> " + text.search(rx));    // search()
    lines.push("<b>replace():</b> " + esc(text.replace(rx, $("rxReplace").value))); // replace()
    out.innerHTML = lines.join("<br>");
  }

  ["rxPattern", "rxFlags", "rxText", "rxReplace"].forEach(function (id) {
    $(id).addEventListener("input", run, opts);
  });
  run();
  return stop;
}
