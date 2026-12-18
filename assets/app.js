
(function(){
"use strict";
var cfg = window.SIPUES || {};
/* Contact email comes only from assets/config.js */
document.querySelectorAll("[data-email]").forEach(function(el){
  el.textContent = cfg.email || "";
  if(el.tagName === "A") el.href = "mailto:" + (cfg.email || "");
});
document.querySelectorAll("[data-mailto]").forEach(function(el){
  el.href = "mailto:" + (cfg.email || "") + (el.getAttribute("data-mailto") || "");
});
/* Theme toggle */
var tbtn = document.getElementById("theme-toggle");
function syncThemeBtn(){
  if(!tbtn) return;
  var dark = document.documentElement.getAttribute("data-theme") === "dark";
  tbtn.textContent = dark ? "☀" : "☾";
  tbtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
}
if(tbtn){ tbtn.addEventListener("click", function(){
  var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try{ localStorage.setItem("sipues-theme", next); }catch(e){}
  syncThemeBtn();
}); syncThemeBtn(); }
/* Mobile menu */
var mbtn = document.getElementById("menu-btn"), mnav = document.getElementById("main-nav");
if(mbtn && mnav){ mbtn.addEventListener("click", function(){
  var open = mnav.classList.toggle("open");
  mbtn.setAttribute("aria-expanded", open ? "true" : "false");
}); }
/* Footer year */
document.querySelectorAll("[data-year]").forEach(function(el){ el.textContent = new Date().getFullYear(); });
/* Install prompt */
var deferred = null, bar = document.getElementById("install-bar");
window.addEventListener("beforeinstallprompt", function(e){
  e.preventDefault(); deferred = e;
  if(bar && !sessionStorage.getItem("sipues-install-dismissed")) bar.classList.add("show");
});
var ibtn = document.getElementById("install-btn");
if(ibtn) ibtn.addEventListener("click", function(){
  if(!deferred) return;
  deferred.prompt();
  deferred.userChoice.then(function(){ deferred = null; if(bar) bar.classList.remove("show"); });
});
var idis = document.getElementById("install-dismiss");
if(idis) idis.addEventListener("click", function(){
  if(bar) bar.classList.remove("show");
  try{ sessionStorage.setItem("sipues-install-dismissed","1"); }catch(e){}
});
var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
if(bar && isIOS && !standalone && !sessionStorage.getItem("sipues-install-dismissed")){
  var ios = document.getElementById("ios-install");
  if(ios) ios.hidden = false;
  bar.classList.add("show");
}
/* Service worker */
if("serviceWorker" in navigator){
  window.addEventListener("load", function(){
    navigator.serviceWorker.register("/sw.js").catch(function(){});
  });
}
function money(n){ return "$" + Math.round(n).toLocaleString("en-US"); }
function round50(n){ return Math.round(n/50)*50; }
/* ---- Estimator ---- */
var estForm = document.getElementById("estimator-form");
if(estForm && cfg.estimator){
  var E = cfg.estimator, out = document.getElementById("estimate-result");
  function compute(){
    var type = estForm.querySelector("[name=type]").value;
    var pages = Math.max(1, parseInt(estForm.querySelector("[name=pages]").value || "1", 10));
    var timeline = estForm.querySelector("[name=timeline]").value;
    var care = estForm.querySelector("[name=care]").checked;
    var t = E.types[type], low = t.base[0], high = t.base[1], chosen = [];
    var extra = Math.max(0, pages - t.included_pages);
    low += extra * E.per_extra_page[0]; high += extra * E.per_extra_page[1];
    estForm.querySelectorAll("[name=feature]:checked").forEach(function(cb){
      var f = E.features[cb.value]; low += f.range[0]; high += f.range[1]; chosen.push(f.label);
    });
    var m = E.timeline[timeline].multiplier;
    low = round50(low*m); high = round50(high*m);
    var summary = "Project estimate (planning range, not a quote)\n" +
      "Type: " + t.label + "\nPages/screens: " + pages + " (" + t.included_pages + " included)\n" +
      "Features: " + (chosen.length ? chosen.join(", ") : "none selected") + "\n" +
      "Timeline: " + E.timeline[timeline].label + "\n" +
      "Estimated range: " + money(low) + " - " + money(high) +
      (care ? "\nCare plan: " + money(E.care_monthly[0]) + " - " + money(E.care_monthly[1]) + "/month" : "") +
      "\nFinal fixed quote before any work starts; owner confirms.";
    document.getElementById("estimate-range").textContent = money(low) + " – " + money(high);
    document.getElementById("estimate-care").textContent = care
      ? "Plus optional care plan: " + money(E.care_monthly[0]) + " – " + money(E.care_monthly[1]) + "/month (estimate)."
      : "Care plan not included in this estimate.";
    var mail = document.getElementById("estimate-mail");
    mail.href = "mailto:" + cfg.email + "?subject=" + encodeURIComponent("Project estimate — SIPUES CO") +
      "&body=" + encodeURIComponent(summary + "\n\nMy name:\nMy business:\nBest way to reach me:\n");
    var copyBtn = document.getElementById("estimate-copy");
    copyBtn.onclick = function(){ copyText(summary, copyBtn); };
    out.hidden = false;
  }
  estForm.addEventListener("input", compute);
  estForm.addEventListener("submit", function(e){ e.preventDefault(); compute(); });
  compute();
}
/* ---- Brief builder ---- */
var brief = document.getElementById("brief-form");
if(brief){
  function val(n){ var el = brief.querySelector("[name="+n+"]"); return el ? el.value.trim() : ""; }
  function buildBrief(){
    var feats = [];
    brief.querySelectorAll("[name=feature]:checked").forEach(function(cb){ feats.push(cb.value); });
    var lines = ["Project brief — SIPUES CO", ""];
    if(val("name")) lines.push("Name: " + val("name"));
    if(val("business")) lines.push("Business: " + val("business"));
    if(val("industry")) lines.push("Industry: " + val("industry"));
    lines.push("Project type: " + val("type"));
    if(val("existing")) lines.push("Current website: " + val("existing"));
    if(val("goals")) lines.push("Goals: " + val("goals"));
    if(feats.length) lines.push("Features wanted: " + feats.join(", "));
    lines.push("Budget range (planning): " + val("budget"));
    lines.push("Timeline: " + val("timeline"));
    if(val("notes")) lines.push("Notes: " + val("notes"));
    lines.push("", "Please reply with next steps and a fixed quote.");
    return lines.join("\n");
  }
  function refresh(){
    var text = buildBrief();
    document.getElementById("brief-preview").textContent = text;
    document.getElementById("brief-mail").href = "mailto:" + cfg.email +
      "?subject=" + encodeURIComponent("Project brief — " + (val("business") || "new project")) +
      "&body=" + encodeURIComponent(text);
  }
  brief.addEventListener("input", refresh);
  brief.addEventListener("submit", function(e){ e.preventDefault(); refresh(); });
  var bc = document.getElementById("brief-copy");
  if(bc) bc.addEventListener("click", function(){ copyText(buildBrief(), bc); });
  refresh();
}
function copyText(text, btn){
  function done(){ var old = btn.textContent; btn.textContent = "Copied ✓"; setTimeout(function(){ btn.textContent = old; }, 1800); }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done).catch(function(){ fallback(); });
  } else fallback();
  function fallback(){
    var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta);
    ta.select(); try{ document.execCommand("copy"); done(); }catch(e){} document.body.removeChild(ta);
  }
}
})();

/* VoiceFlow chat widget loader (2026-12-18) */
(function(){if(window.__vfChatLoader)return;window.__vfChatLoader=true;var s=document.createElement("script");s.src="/assets/chat-widget.js?v=1";s.defer=true;(document.body||document.documentElement).appendChild(s);})();
