// Shared by every page: the cookie banner and Google Tag Manager.
// It lives in one file so the container ID only has to be changed once.
// Google Tag Manager loads only after the visitor clicks Accept.
// Don't also paste Google's own snippet: it would skip this check.
var GTM_ID = 'GTM-M4VHH7QZ';
var KEY = 'analytics-consent';

// Storage can be blocked in private windows; then we simply ask again.
function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

function loadAnalytics() {
  if (document.getElementById('gtm')) return;
  gtag('js', new Date());
  var s = document.createElement('script');
  s.id = 'gtm';
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
  document.head.appendChild(s);
}

function clearAnalyticsCookies() {
  var parts = location.hostname.split('.');
  document.cookie.split(';').forEach(function (c) {
    var name = c.split('=')[0].trim();
    if (name.indexOf('_ga') !== 0) return;
    var end = name + '=; Max-Age=0; path=/';
    document.cookie = end;
    for (var i = 0; i < parts.length - 1; i++) {
      document.cookie = end + '; domain=.' + parts.slice(i).join('.');
    }
  });
}

if (getChoice() === 'yes') loadAnalytics();

// Build the banner here so each new page doesn't need its own copy of the HTML.
document.body.insertAdjacentHTML('beforeend',
  '<section id="consent" aria-label="Cookie choice" hidden>' +
  '<p>Can we use Google Analytics cookies to see how many people visit?</p>' +
  '<div><button id="no" type="button">No thanks</button>' +
  '<button id="yes" type="button">Accept</button></div></section>');

var box = document.getElementById('consent');
box.hidden = getChoice() !== null;
document.getElementById('yes').onclick = function () {
  setChoice('yes'); box.hidden = true; loadAnalytics();
};
document.getElementById('no').onclick = function () {
  setChoice('no'); box.hidden = true; clearAnalyticsCookies();
  // A tag that is already running can't be unloaded, so start clean.
  if (document.getElementById('gtm')) location.reload();
};
document.getElementById('cookie-settings').onclick = function () { box.hidden = false; };
