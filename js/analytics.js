// Google Analytics (GA4), loaded only after the visitor accepts.
(function () {
  var GA_ID = "G-82M9547WQ4";
  if (!/(^|\.)planetestra\.com$/.test(location.hostname)) return; // live site only
  var KEY = "cookie-consent";

  function loadGA() {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", GA_ID);
  }

  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === "granted") return loadGA();
  if (choice === "denied") return;

  var box = document.createElement("div");
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", "Cookie consent");
  box.style.cssText = "position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;padding:16px;border-radius:10px;background:#111;color:#fff;font:14px/1.45 system-ui,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)";
  var text = document.createElement("p");
  text.style.cssText = "margin:0 0 12px;color:#fff";
  text.textContent = "This site uses cookies to understand how it's visited, via Google Analytics. You're welcome to decline.";
  box.appendChild(text);

  function button(label, value, primary) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.style.cssText = "margin-right:8px;padding:8px 18px;border-radius:6px;border:1px solid #fff;cursor:pointer;font:600 14px system-ui,sans-serif;" + (primary ? "background:#fff;color:#111" : "background:transparent;color:#fff");
    b.addEventListener("click", function () {
      try { localStorage.setItem(KEY, value); } catch (e) {}
      box.remove();
      if (value === "granted") loadGA();
    });
    box.appendChild(b);
  }
  button("Decline", "denied");
  button("Accept", "granted", true);
  document.body.appendChild(box);
})();
