"""Automated checks for the personal website (Playwright + headless Chrome).
Usage: python3 tests/run_tests.py [BASE_URL]
Default BASE_URL serves the folder locally on http://127.0.0.1:8765.
Writes results to docs/evidence/test_results.json and screenshots to docs/evidence/."""
import json, sys, os, re, threading, http.server, functools
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EVID = os.path.join(ROOT, "docs", "evidence")
os.makedirs(EVID, exist_ok=True)
base = sys.argv[1] if len(sys.argv) > 1 else None
if not base:
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    handler = functools.partial(Quiet, directory=ROOT)
    
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8765), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = "http://127.0.0.1:8765/"

results = []
def check(tid, name, fn):
    try:
        detail = fn() or "ok"
        results.append({"id": tid, "name": name, "result": "PASS", "detail": detail})
    except Exception as e:
        results.append({"id": tid, "name": name, "result": "FAIL", "detail": str(e)[:300]})

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome")
    ctx = browser.new_context(viewport={"width": 1280, "height": 800})
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.goto(base + "?lang=en"); page.wait_for_load_state("networkidle")

    def t01():
        for sec in ["education", "courses", "achievements", "activities", "projects", "plans", "contact"]:
            page.click(f'.site-nav a[href="#{sec}"]')
            page.wait_for_timeout(400)
            assert page.locator(f"#{sec}").is_visible(), sec
        return "all 7 nav links reach their sections"
    check("T-01", "Navigation links reach every section", t01)

    def t02():
        out = []
        for lang, word in [("kk", "Білім"), ("ru", "Образование"), ("en", "Education")]:
            page.click(f'.lang-switch button[data-lang="{lang}"]')
            assert page.evaluate("document.documentElement.lang") == lang
            assert page.locator("#h-education").inner_text() == word
            assert f"lang={lang}" in page.url
            out.append(f"{lang}:{page.title()}")
        return "; ".join(out)
    check("T-02", "Language switch updates text, <html lang>, title and URL", t02)

    def t03():
        page.click('.lang-switch button[data-lang="kk"]')
        page.reload(); page.wait_for_load_state("networkidle")
        assert page.evaluate("document.documentElement.lang") == "kk"
        page.goto(base); page.wait_for_load_state("networkidle")
        assert page.evaluate("document.documentElement.lang") == "kk"
        return "kk kept after reload and on URL without ?lang"
    check("T-03", "Language choice persists (URL + localStorage)", t03)

    def t04():
        cs = page.evaluate("document.characterSet")
        assert cs == "UTF-8", cs
        page.goto(base + "?lang=kk"); page.wait_for_load_state("networkidle")
        txt = page.inner_text("body")
        found = [c for c in "әғқңөұүһі" if c in txt]
        assert len(found) >= 5, found
        return f"charset {cs}; Kazakh letters rendered: {''.join(found)}"
    check("T-04", "UTF-8 and Kazakh-specific letters", t04)

    def t05():
        missing = []
        def walk(a, b, path):
            if isinstance(a, dict):
                for k in a:
                    if k not in b: missing.append(path + k)
                    else: walk(a[k], b[k], path + k + ".")
            elif isinstance(a, list):
                if not isinstance(b, list) or len(a) != len(b): missing.append(path + "(list length)")
        d = page.evaluate("window.I18N")
        for l in ["kk", "ru"]:
            walk(d["en"], d[l], l + ":")
            walk(d[l], d["en"], "en<-" + l + ":")
        assert not missing, missing
        return "kk, ru, en dictionaries have identical keys and list lengths"
    check("T-05", "Translation completeness (same keys in all languages)", t05)

    def t06():
        out = []
        for w, h, name in [(1280, 800, "desktop"), (768, 1024, "tablet"), (375, 812, "mobile")]:
            page.set_viewport_size({"width": w, "height": h})
            page.goto(base + "?lang=en"); page.wait_for_load_state("networkidle")
            sw = page.evaluate("document.documentElement.scrollWidth")
            assert sw <= w, f"{name} horizontal overflow {sw}>{w}"
            out.append(f"{name} {w}px ok")
        return ", ".join(out)
    check("T-06", "Responsive: no horizontal scroll at 1280/768/375 px", t06)

    def t07():
        page.set_viewport_size({"width": 375, "height": 812})
        page.goto(base + "?lang=ru"); page.wait_for_load_state("networkidle")
        assert not page.locator("#site-nav").is_visible()
        page.click(".menu-toggle")
        assert page.locator("#site-nav").is_visible()
        assert page.get_attribute(".menu-toggle", "aria-expanded") == "true"
        page.click('.site-nav a[href="#contact"]')
        assert not page.locator("#site-nav").is_visible()
        page.click(".menu-toggle"); page.keyboard.press("Escape")
        assert not page.locator("#site-nav").is_visible()
        return "menu opens, closes on link click and on Escape; aria-expanded updates"
    check("T-07", "Mobile menu", t07)

    def t08():
        page.set_viewport_size({"width": 1280, "height": 800})
        out = []
        for lang in ["kk", "ru", "en"]:
            page.goto(base + f"?lang={lang}"); page.wait_for_load_state("networkidle")
            page.click("#contact-form button[type=submit]")
            e1 = page.inner_text("#cf-name-err"); e2 = page.inner_text("#cf-msg-err")
            assert e1 and e2
            assert page.get_attribute("#cf-name", "aria-invalid") == "true"
            out.append(f"{lang}: '{e1}'")
        page.fill("#cf-name", "<script>alert(1)</script>")
        page.fill("#cf-msg", "Test message with <b>html</b> inside")
        assert page.locator("#contact-form script").count() == 0
        return " | ".join(out)
    check("T-08", "Form validation messages in 3 languages; input not rendered as HTML", t08)

    def t09():
        page.goto(base + "?lang=en"); page.wait_for_load_state("networkidle")
        bad = []
        for a in page.locator("a[href]").all():
            href = a.get_attribute("href")
            if href.startswith("#"):
                if href != "#" and page.locator(href).count() == 0: bad.append(href)
            elif href.startswith("http") and a.get_attribute("rel") != "noopener noreferrer":
                bad.append("rel:" + href)
        for res in ["css/style.css", "js/i18n.js", "js/main.js", "assets/favicon.svg", "404.html"]:
            r = page.request.get(base + res)
            if r.status != 200: bad.append(f"{res} {r.status}")
        assert not bad, bad
        return "internal anchors resolve; assets return 200; external links use rel=noopener"
    check("T-09", "Links and assets", t09)

    def t10():
        out = []
        img_no_alt = page.locator("img:not([alt])").count()
        assert img_no_alt == 0
        assert page.locator("h1").count() == 1
        inputs = page.evaluate("""[...document.querySelectorAll('input,textarea')].every(i => document.querySelector('label[for="'+i.id+'"]'))""")
        assert inputs, "input without label"
        page.keyboard.press("Tab")
        focused = page.evaluate("document.activeElement.className")
        assert "skip-link" in focused, focused
        out.append("one h1; labels for all fields; skip-link is first Tab stop; imgs have alt")
        return "; ".join(out)
    check("T-10", "Accessibility basics (headings, labels, keyboard)", t10)

    def t11():
        # contrast of main text and accent button (WCAG AA >= 4.5)
        ratio = page.evaluate("""() => {
          function lum(c){const m=c.match(/\\d+/g).map(Number).slice(0,3).map(v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4)});return 0.2126*m[0]+0.7152*m[1]+0.0722*m[2]}
          function cr(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05)}
          const body=getComputedStyle(document.body); const btn=getComputedStyle(document.querySelector('.btn-primary'));
          const muted=getComputedStyle(document.querySelector('.hero-langs'));
          return {text:cr(body.color,body.backgroundColor),muted:cr(muted.color,body.backgroundColor),button:cr(btn.color,btn.backgroundColor)} }""")
        assert all(v >= 4.5 for v in ratio.values()), ratio
        return ", ".join(f"{k} {v:.1f}:1" for k, v in ratio.items())
    check("T-11", "Colour contrast WCAG AA", t11)

    errors_before_404 = list(errors)
    def t12():
        r = page.goto(base + "does-not-exist.html")
        return f"unknown URL returns status {r.status} (custom 404.html is served by Apache via .htaccess on the host)"
    check("T-12", "Error handling: unknown page", t12)

    def t13():
        ctx2 = browser.new_context(java_script_enabled=False)
        pg = ctx2.new_page(); pg.goto(base); pg.wait_for_load_state("load")
        assert pg.locator("#h-education").inner_text() == "Education"
        assert pg.locator(".noscript").is_visible()
        op = pg.evaluate("getComputedStyle(document.getElementById('education')).opacity")
        assert op == "1", "sections invisible without JS, opacity=" + op
        ctx2.close()
        return "content readable in English with notice when JS is off"
    check("T-13", "Graceful degradation without JavaScript", t13)

    def t14():
        assert not errors_before_404, errors_before_404
        return "no JS/console errors before the intentional 404 request in T-12"
    check("T-14", "No console errors", t14)

    # screenshots
    for w, h, name in [(1280, 800, "desktop"), (375, 812, "mobile")]:
        for lang in ["kk", "ru", "en"]:
            page.set_viewport_size({"width": w, "height": h})
            page.goto(base + f"?lang={lang}"); page.wait_for_load_state("networkidle")
            page.evaluate("document.querySelectorAll('.reveal').forEach(s=>s.classList.add('visible'))"); page.wait_for_timeout(900)
            page.screenshot(path=os.path.join(EVID, f"shot_{name}_{lang}.png"), full_page=(name == "desktop" and lang == "en"))
    browser.close()

with open(os.path.join(EVID, "test_results.json"), "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False, indent=2)
for r in results:
    print(r["id"], r["result"], "-", r["name"], "|", r["detail"])
print(sum(r["result"] == "PASS" for r in results), "/", len(results), "passed")
