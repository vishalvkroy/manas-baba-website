"""Live SEO audit of the preview site and production domain. Read-only: GET/HEAD requests only."""
import json, re, socket, sys, time, urllib.parse, urllib.request
from html.parser import HTMLParser
from concurrent.futures import ThreadPoolExecutor

B = "https://manas-baba-preview.netlify.app"
UA = {"User-Agent": "Mozilla/5.0 (compatible; SiteAudit/1.0)"}
out = {"date": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}

def get(url, follow=True, method="GET"):
    class NoRedir(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k): return None
    opener = urllib.request.build_opener() if follow else urllib.request.build_opener(NoRedir)
    req = urllib.request.Request(url, headers=UA, method=method)
    t = time.time()
    try:
        r = opener.open(req, timeout=30); body = r.read() if method == "GET" else b""
        return r.status, dict(r.headers), body.decode("utf-8", "replace"), round(time.time() - t, 3), r.geturl()
    except urllib.error.HTTPError as e:
        return e.code, dict(e.headers), e.read().decode("utf-8", "replace") if method == "GET" else "", round(time.time() - t, 3), url
    except Exception as e:
        return None, {}, str(e), None, url

# Production domain
prod = {}
for h in ["manasjimaharaj.com", "www.manasjimaharaj.com"]:
    try: prod[h] = {"dns": sorted({a[4][0] for a in socket.getaddrinfo(h, 443)})}
    except Exception as e: prod[h] = {"dns": f"no DNS: {e}"}
    s, hd, body, _, final = get(f"https://{h}/")
    prod[h].update(status=s, final=final, server=hd.get("Server") or hd.get("server"), title=(re.search(r"<title>(.*?)</title>", body or "", re.S) or [None, None])[1] if s else None, err=None if s else body[:200])
out["production"] = prod

class P(HTMLParser):
    def __init__(s): super().__init__(); s.d = {"links": [], "h1": [], "h2": 0, "imgs": [], "alts_missing": 0, "jsonld": [], "meta": {}, "hreflang": {}, "canonical": None, "title": ""}; s._t = None; s._ld = False; s._buf = ""
    def handle_starttag(s, tag, a):
        a = dict(a)
        if tag == "a" and a.get("href"): s.d["links"].append(a["href"])
        if tag == "h1": s._t = "h1"; s._buf = ""
        if tag == "h2": s.d["h2"] += 1
        if tag == "title": s._t = "title"; s._buf = ""
        if tag == "img":
            s.d["imgs"].append(a.get("src", "")[:80])
            if not a.get("alt") and a.get("alt") != "": s.d["alts_missing"] += 1
        if tag == "meta":
            k = a.get("name") or a.get("property")
            if k: s.d["meta"][k] = a.get("content", "")
        if tag == "link" and a.get("rel") == "canonical": s.d["canonical"] = a.get("href")
        if tag == "link" and a.get("rel") == "alternate" and a.get("hreflang"): s.d["hreflang"][a["hreflang"]] = a.get("href")
        if tag == "script" and a.get("type") == "application/ld+json": s._ld = True; s._buf = ""
    def handle_endtag(s, tag):
        if tag in ("h1", "title") and s._t == tag:
            (s.d["h1"].append(s._buf.strip()) if tag == "h1" else s.d.__setitem__("title", s._buf.strip())); s._t = None
        if tag == "script" and s._ld:
            s._ld = False
            try:
                j = json.loads(s._buf); items = j if isinstance(j, list) else [j]
                for it in items:
                    for g in (it.get("@graph") or [it]): s.d["jsonld"].append(g.get("@type"))
            except Exception as e: s.d["jsonld"].append(f"INVALID:{e}")
    def handle_data(s, data):
        if s._t or s._ld: s._buf += data

# robots + sitemap
s, hd, robots, _, _ = get(B + "/robots.txt"); out["robots"] = {"status": s, "body": robots[:800]}
s, hd, sm, _, _ = get(B + "/sitemap.xml")
locs = re.findall(r"<loc>(.*?)</loc>", sm); alts = re.findall(r'hreflang="([^"]+)" href="([^"]+)"', sm)
out["sitemap"] = {"status": s, "urls": len(locs), "alternates": len(alts), "sample": locs[:5], "hosts": sorted({urllib.parse.urlparse(u).netloc for u in locs})}
# Map sitemap URLs (which use the canonical host) onto the preview host for crawling.
paths = sorted({urllib.parse.urlparse(u).path for u in locs} | {urllib.parse.urlparse(h).path for _, h in alts})
pages = {}
def audit(path):
    s, hd, body, t, final = get(B + path)
    p = P(); p.feed(body or "")
    d = p.d
    return path, {"status": s, "ttfb_total_s": t, "final": final.replace(B, ""), "x_robots": hd.get("X-Robots-Tag") or hd.get("x-robots-tag"),
        "cache": hd.get("Cache-Status") or hd.get("cache-status") or hd.get("x-nextjs-cache"), "title": d["title"], "title_len": len(d["title"]),
        "desc": d["meta"].get("description", ""), "desc_len": len(d["meta"].get("description", "")), "robots_meta": d["meta"].get("robots"),
        "canonical": d["canonical"], "hreflang": d["hreflang"], "h1": d["h1"], "h2": d["h2"], "jsonld": d["jsonld"],
        "og": {k: v[:90] for k, v in d["meta"].items() if k.startswith("og:")}, "twitter": d["meta"].get("twitter:card"),
        "imgs": len(d["imgs"]), "alts_missing": d["alts_missing"], "links": d["links"], "bytes": len(body or "")}
with ThreadPoolExecutor(8) as ex:
    for path, r in ex.map(audit, paths): pages[path] = r
# Internal link check
internal = set()
for path, r in pages.items():
    for l in r["links"]:
        u = urllib.parse.urljoin(B + path, l)
        if urllib.parse.urlparse(u).netloc == urllib.parse.urlparse(B).netloc: internal.add(urllib.parse.urlparse(u)._replace(fragment="").geturl())
def st(u): return u.replace(B, ""), get(u, follow=False, method="GET")[0]
with ThreadPoolExecutor(8) as ex: link_status = dict(ex.map(st, sorted(internal)))
out["internal_links"] = {"unique": len(internal), "non_200": {k: v for k, v in link_status.items() if v != 200}}
linked_paths = {urllib.parse.urlparse(B + k).path for k in link_status}
out["orphans_in_sitemap"] = sorted(p for p in paths if p not in linked_paths)
for r in pages.values(): r["links"] = len(r["links"])
out["pages"] = pages
# Redirects and edge cases
checks = {}
for u in ["http://manas-baba-preview.netlify.app/", B + "/hi", B + "/hi/events", B + "/en/", B + "/events/", B + "/this-page-does-not-exist", B + "/en/this-does-not-exist", B + "/events/no-such-event", B + "/?utm_source=x"]:
    s, hd, _, _, _ = get(u, follow=False); checks[u.replace(B, "")] = {"status": s, "location": hd.get("Location") or hd.get("location")}
out["redirects"] = checks
s, hd, _, _, _ = get(B + "/en", method="GET"); out["headers_en"] = {k: v[:160] for k, v in hd.items() if k.lower() in ("content-encoding", "cache-control", "x-robots-tag", "strict-transport-security", "content-security-policy", "server", "vary", "cache-status", "netlify-vary", "alt-svc")}
# AI/search bot access
bots = {}
for ua in ["Googlebot/2.1 (+http://www.google.com/bot.html)", "OAI-SearchBot/1.0", "PerplexityBot/1.0", "Claude-SearchBot/1.0", "bingbot/2.0"]:
    req = urllib.request.Request(B + "/", headers={"User-Agent": ua})
    try: bots[ua.split("/")[0]] = urllib.request.urlopen(req, timeout=20).status
    except urllib.error.HTTPError as e: bots[ua.split("/")[0]] = e.code
out["bot_access"] = bots
# PageSpeed Insights (no key; may be rate limited)
psi = {}
for path in []:
    for strat in ["mobile", "desktop"]:
        q = urllib.parse.urlencode({"url": B + path, "strategy": strat, "category": "performance"})
        s, _, body, _, _ = get(f"https://www.googleapis.com/pagespeedonline/v5/runPagespeed?{q}")
        if s == 200:
            j = json.loads(body); a = j["lighthouseResult"]["audits"]
            psi[f"{path} {strat}"] = {"score": round(j["lighthouseResult"]["categories"]["performance"]["score"] * 100), **{k: a[k]["displayValue"] for k in ["largest-contentful-paint", "cumulative-layout-shift", "total-blocking-time", "first-contentful-paint", "speed-index", "server-response-time"] if k in a and "displayValue" in a[k]},
                "crux": (j.get("loadingExperience") or {}).get("overall_category", "no field data")}
        else: psi[f"{path} {strat}"] = f"unavailable (HTTP {s}) {body[:120]}"
out["pagespeed"] = psi
json.dump(out, open("seo-audit.json", "w"), ensure_ascii=False, indent=1)
print("PAGES_BEGIN")
for path, r in sorted(pages.items()):
    print(json.dumps({"path": path, **{k: r[k] for k in ["status", "ttfb_total_s", "title", "title_len", "desc_len", "robots_meta", "canonical", "hreflang", "h1", "h2", "jsonld", "twitter", "imgs", "alts_missing", "links", "bytes"]}, "og_image": r["og"].get("og:image", "")[:80]}, ensure_ascii=False))
print("PAGES_END")
# HTTP (not HTTPS) on the production domain
for h in ["manasjimaharaj.com", "www.manasjimaharaj.com"]:
    s2, hd2, body2, _, final2 = get(f"http://{h}/", follow=False)
    print("PROD_HTTP", h, s2, hd2.get("Location") or hd2.get("location"), hd2.get("Server") or hd2.get("server"), re.sub(r"\s+", " ", (body2 or "")[:300]))
