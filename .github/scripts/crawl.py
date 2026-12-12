# Crawls every page in the sitemap plus every internal link found, reports non-200s,
# missing titles/descriptions/canonicals/h1, duplicate titles, and icon/OG checks.
import re, sys, urllib.request, urllib.error, collections, html
B = sys.argv[1]
def get(u):
    req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 site-audit"})
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k): return None
    op = urllib.request.build_opener(NoRedirect)
    try:
        r = op.open(req, timeout=20); return r.status, r.read().decode("utf-8", "replace"), r.headers
    except urllib.error.HTTPError as e:
        return e.code, "", e.headers
code, sm, _ = get(B + "/sitemap.xml")
seeds = [l.replace("http://localhost:8787", B).replace("https://manasjimaharaj.com", B) for l in re.findall(r"<loc>([^<]+)</loc>", sm)]
seeds = [re.sub(r"^https?://[^/]+", B, s) for s in seeds]
seen, queue, bad, refs = set(), list(seeds), [], collections.defaultdict(set)
titles = collections.defaultdict(list); issues = []
while queue and len(seen) < 600:
    u = queue.pop(0)
    if u in seen: continue
    seen.add(u)
    c, body, h = get(u)
    if c != 200:
        bad.append((c, u.replace(B, ""), h.get("location", "") if h else "")); continue
    if "text/html" not in (h.get("content-type") or ""): continue
    p = u.replace(B, "") or "/"
    t = re.search(r"<title>([^<]*)</title>", body); titles[t.group(1) if t else ""].append(p)
    if not t: issues.append(f"no title {p}")
    if not re.search(r'<meta name="description" content="[^"]{30,}', body): issues.append(f"short/no description {p}")
    if not re.search(r'<link rel="canonical"', body): issues.append(f"no canonical {p}")
    if not re.search(r"<h1[\s>]", body): issues.append(f"no h1 {p}")
    if not re.search(r'property="og:image"', body): issues.append(f"no og:image {p}")
    for href in re.findall(r'href="(/[^"#]*)"', body):
        href = html.unescape(href)
        if href.startswith("/_next") or href.startswith("//"): continue
        if re.search(r"\.(png|ico|jpg|webp|xml|txt|webmanifest|css|js)$", href.split("?")[0]): 
            full = B + href
            if full not in seen: seen.add(full); cc,_,_ = get(full); (cc != 200) and bad.append((cc, href, "asset"))
            continue
        full = B + href.split("?")[0]
        refs[full].add(p)
        if full not in seen: queue.append(full)
print(f"pages crawled: {len(seen)}")
print("NON-200:"); [print(" ", c, u, loc, "<- from", sorted(refs.get(B+u, []))[:3]) for c, u, loc in bad]
print("DUP TITLES:"); [print(" ", t[:70], ps[:4]) for t, ps in titles.items() if len(ps) > 1]
print("ISSUES:"); [print(" ", i) for i in issues[:60]]
for a in ["/favicon.ico", "/icon.png", "/apple-icon.png", "/manifest.webmanifest", "/icon-512.png", "/opengraph-image", "/en/opengraph-image"]:
    c, _, h = get(B + a); print("asset", a, c, h.get("content-type") if h else "")
