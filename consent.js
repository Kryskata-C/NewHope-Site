(function () {
    var KEY = 'nh_cookie_consent';
    var GA_ID = 'G-CDYMNR14RB';
    var PIXEL_ID = '2351974405321468';
    var loaded = false;

    function getChoice() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }

    function setChoice(value) {
        try { localStorage.setItem(KEY, value); } catch (e) {}
    }

    function loadTracking() {
        if (loaded) return;
        loaded = true;

        var ga = document.createElement('script');
        ga.async = true;
        ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(ga);
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', GA_ID);

        !function (f, b, e, v, n, t, s) {
            if (f.fbq) return; n = f.fbq = function () {
                n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
            };
            if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0';
            n.queue = []; t = b.createElement(e); t.async = !0;
            t.src = v; s = b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t, s);
        }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
        window.fbq('init', PIXEL_ID);
        window.fbq('track', 'PageView');
    }

    function clearTrackingCookies() {
        var host = location.hostname.replace(/^www\./, '');
        document.cookie.split(';').forEach(function (c) {
            var name = c.split('=')[0].trim();
            if (/^(_ga|_gid|_gat|_fbp|_fbc)/.test(name)) {
                ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
                    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
                });
            }
        });
    }

    function buildBanner() {
        var el = document.getElementById('cookieConsent');
        if (el) return el;
        el = document.createElement('div');
        el.id = 'cookieConsent';
        el.setAttribute('role', 'dialog');
        el.setAttribute('aria-label', 'Бисквитки');
        el.style.cssText = 'display:none; position:fixed; bottom:0; left:0; right:0; z-index:9999; background:rgba(5,5,5,0.95); border-top:1px solid rgba(212,175,55,0.3); padding:20px 24px; backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); font-family:\'Poppins\',sans-serif;';
        el.innerHTML =
            '<div style="max-width:1200px; margin:0 auto; display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap;">' +
                '<p style="color:#b0b0b0; font-size:14px; margin:0; flex:1; min-width:250px; line-height:1.5;">' +
                    'Използваме необходими технологии за работата на сайта. С ваше съгласие използваме и аналитични и маркетингови бисквитки. Изберете „Приемам“ или „Отказвам“. ' +
                    '<a href="/cookie-policy" style="color:#D4AF37; text-decoration:underline;">Научете повече</a>' +
                '</p>' +
                '<div style="display:flex; gap:12px; flex-shrink:0;">' +
                    '<button type="button" data-consent="accepted" style="background:#D4AF37; color:#050505; border:none; padding:10px 24px; border-radius:30px; font-weight:600; font-size:13px; cursor:pointer; font-family:\'Poppins\',sans-serif; letter-spacing:0.5px;">Приемам</button>' +
                    '<button type="button" data-consent="declined" style="background:transparent; color:#b0b0b0; border:1px solid rgba(255,255,255,0.15); padding:10px 24px; border-radius:30px; font-weight:600; font-size:13px; cursor:pointer; font-family:\'Poppins\',sans-serif; letter-spacing:0.5px;">Отказвам</button>' +
                '</div>' +
            '</div>';
        el.addEventListener('click', function (ev) {
            var btn = ev.target.closest('[data-consent]');
            if (!btn) return;
            choose(btn.getAttribute('data-consent'));
        });
        document.body.appendChild(el);
        return el;
    }

    function showBanner() {
        buildBanner().style.display = 'block';
    }

    function choose(value) {
        var previous = getChoice();
        setChoice(value);
        var el = document.getElementById('cookieConsent');
        if (el) el.style.display = 'none';
        if (value === 'accepted') {
            loadTracking();
        } else {
            clearTrackingCookies();
            if (previous === 'accepted' && loaded) location.reload();
        }
    }

    window.nhCookieSettings = function (ev) {
        if (ev && ev.preventDefault) ev.preventDefault();
        showBanner();
    };

    if (getChoice() === 'accepted') loadTracking();

    function init() {
        document.querySelectorAll('[data-cookie-settings]').forEach(function (a) {
            a.addEventListener('click', window.nhCookieSettings);
        });
        if (!getChoice()) showBanner();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
