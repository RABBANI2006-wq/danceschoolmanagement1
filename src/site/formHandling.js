/* eslint-disable */
  /* ---------- 1. REGULAR EXPRESSIONS ----------------------
     (a) Regex LITERALS  /pattern/flags
     (b) RegExp OBJECT   new RegExp("pattern", "flags")        */
  var RX = {
    // letters, spaces, . ' -  (2 to 60 chars, must start with a letter)
    name: /^[A-Za-z][A-Za-z .'\-]{1,59}$/,
    // user@domain.tld
    email: /^[\w.+\-]+@[A-Za-z\d\-]+(\.[A-Za-z\d\-]+)*\.[A-Za-z]{2,}$/,
    // Indian mobile: 10 digits starting 6-9
    phone: /^[6-9]\d{9}$/,
    // 8+ chars with lower, upper, digit and symbol (lookaheads)
    strongPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/
  };

  // RegExp OBJECT built at run time (the pattern is a string).
  // Double backslashes are needed inside a normal string.
  var RX_DIGITS_ONLY = new RegExp("^\\d+$");
  var RX_SPACES_DASH = new RegExp("[\\s-]", "g");         // g = global flag
  var RX_COUNTRY = new RegExp("^(\\+91|91|0)(?=\\d{10}$)"); // optional prefix

  /* ---------- 2. VALIDATION RULES ------------------------- */
  // Each rule returns "" when valid, otherwise an error message.
  function ruleFor(el) {
    var t = (el.type || "").toLowerCase();
    var n = (el.name || "").toLowerCase();
    if (el.tagName === "TEXTAREA") return "message";
    if (el.tagName === "SELECT") return "select";
    if (t === "checkbox") return "checkbox";
    if (t === "email") return "email";
    if (t === "tel") return "phone";
    if (t === "password") {
      return el.getAttribute("autocomplete") === "new-password" ? "newpass" : "password";
    }
    if (n === "name") return "name";
    return "text";
  }

  function cleanPhone(v) {
    // strip spaces/dashes, then an optional +91 / 91 / 0 prefix
    return v.replace(RX_SPACES_DASH, "").replace(RX_COUNTRY, "");
  }

  function check(el) {
    var rule = ruleFor(el);
    var value = el.type === "checkbox" ? "" : el.value.trim();
    var required = el.hasAttribute("required");

    if (rule === "checkbox") {
      return required && !el.checked ? "Please tick this box to continue." : "";
    }
    if (value === "") {
      return required ? "This field is required." : "";
    }
    switch (rule) {
      case "name":
        return RX.name.test(value) ? "" : "Use letters only (min 2 characters).";
      case "email":
        return RX.email.test(value) ? "" : "Enter a valid email, e.g. you@email.com";
      case "phone":
        return RX.phone.test(cleanPhone(value)) ? "" : "Enter a valid 10-digit mobile number (starts with 6-9).";
      case "newpass":
        return RX.strongPassword.test(value) ? "" :
          "Min 8 characters with uppercase, lowercase, number and symbol.";
      case "message":
        return value.length >= 10 ? "" : "Please write at least 10 characters.";
      case "select":
      case "password":
      default:
        return "";
    }
  }

  /* ---------- 3. DOM HELPERS (createElement, insertAdjacent..) ---- */
  function errBox(el) {
    var anchor = el.type === "checkbox" ? el.closest("label") : el;
    var next = anchor.nextElementSibling;
    if (next && next.classList.contains("fh-err")) return next;
    var span = document.createElement("span");          // createElement
    span.className = "fh-err";
    span.setAttribute("role", "alert");                 // setAttribute
    anchor.insertAdjacentElement("afterend", span);     // insertAdjacentElement
    return span;
  }

  function show(el, msg) {
    var box = errBox(el);
    box.textContent = msg;                              // text, not HTML (safe)
    el.classList.toggle("fh-bad", !!msg);               // classList.toggle
    el.classList.toggle("fh-ok", !msg && el.value !== "" && el.type !== "checkbox");
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  function fieldsOf(form) {
    return form.querySelectorAll("input, select, textarea"); // querySelectorAll
  }
  function isField(el) {
    return el.type !== "submit" && el.type !== "reset" && el.type !== "button" && el.type !== "hidden";
  }

  function banner(form, text, ok) {
    var b = form.querySelector(".fh-msg");
    if (!b) {
      b = document.createElement("div");
      b.className = "fh-msg";
      b.setAttribute("role", "status");
      form.insertBefore(b, form.firstChild);            // insertBefore
    }
    b.textContent = text;
    b.classList.toggle("fh-msg-ok", ok);
    b.classList.toggle("fh-msg-bad", !ok);
    return b;
  }

  /* ---------- 4. EVENTS: onChange / onFocus / onBlur / onSubmit / onReset ---------- */
  function onFocus(e) {
    if (!isField(e.target)) return;
    e.target.classList.add("fh-focus");
  }
  function onBlur(e) {
    var el = e.target;
    if (!isField(el)) return;
    el.classList.remove("fh-focus");
    el.dataset.touched = "1";                           // validate once user has left the field
    show(el, check(el));
  }
  function onChange(e) {
    var el = e.target;
    if (!isField(el)) return;
    if (el.dataset.touched) show(el, check(el));        // live feedback after first blur
  }
  function onSubmit(e, done) {
    e.preventDefault();                                 // 1. stop normal submit
    var form = e.currentTarget, firstBad = null, ok = true;

    fieldsOf(form).forEach(function (el) {              // 2. validate the data
      if (!isField(el)) return;
      el.dataset.touched = "1";
      if (!show(el, check(el))) { ok = false; firstBad = firstBad || el; }
    });

    if (!ok) {                                          // 3. else -> show error message
      banner(form, "Please fix the highlighted fields.", false);
      firstBad.focus();
      return;
    }

    var data = {};                                      // 3. valid -> process data
    new FormData(form).forEach(function (v, k) {
      data[k] = /password/i.test(k) ? "********" : v;   // never log passwords
    });
    console.log("Form data:", data);
    banner(form, "Looks good! Submitting…", true);
    return setTimeout(done, 500);                       // then let React Router navigate
  }
  function onReset(e) {                                 // 4. Reset / clear form
    var form = e.currentTarget;
    form.querySelectorAll(".fh-err").forEach(function (n) { n.remove(); });   // remove()
    var b = form.querySelector(".fh-msg"); if (b) b.remove();
    fieldsOf(form).forEach(function (el) {
      el.classList.remove("fh-bad", "fh-ok", "fh-focus");
      el.removeAttribute("aria-invalid");               // removeAttribute
      delete el.dataset.touched;
    });
  }

  /* ---------- 5. ATTACH TO A FORM (returns a cleanup function) ---------- */
export function enhance(form, done) {
  var ctrl = new AbortController(), opts = { signal: ctrl.signal }, timer;
  form.setAttribute("novalidate", "novalidate");
  form.addEventListener("submit", function (e) { clearTimeout(timer); timer = onSubmit(e, done); }, opts);
  form.addEventListener("reset", onReset, opts);
  form.addEventListener("focusin", onFocus, opts);
  form.addEventListener("focusout", onBlur, opts);
  form.addEventListener("input", onChange, opts);
  form.addEventListener("change", onChange, opts);
  return function () { ctrl.abort(); clearTimeout(timer); };
}
