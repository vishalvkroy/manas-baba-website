"""Crawl every sitemap URL on the live domain: status, title, description, h1s, canonical, words, JSON-LD types. Read-only."""
import json, re, urllib.request, html
from concurrent.futures import ThreadPoolExecutor
D = "https://manasjimaharaj.com"
UA = {"User-Agent": "Mozilla/5.0 (compatible; SiteAudit/1.0)"}
def get(u):
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30); return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e: return e.code, ""
    except Exception as e: return 0, str(e)
_, sm = get(D + "/sitemap.xml")
urls = re.findall(r"<loc>([^<]+)</loc>", sm)
def one(u):
    st, b = get(u)
    t = re.search(r"<title>(.*?)</title>", b, re.S); d = re.search(r'<meta name="description" content="([^"]*)"', b)
    body = re.sub(r"<script.*?</script>|<style.*?</style>", " ", b, flags=re.S); main = re.search(r"<main.*?</main>", body, re.S)
    words = len(re.sub(r"<[^>]+>", " ", main.group(0) if main else body).split())
    ld = re.findall(r'"@type":"([A-Za-z]+)"', b)
    return {"u": u.replace(D, ""), "st": st, "title": html.unescape(t.group(1)) if t else None, "tl": len(html.unescape(t.group(1))) if t else 0,
            "dl": len(html.unescape(d.group(1))) if d else 0, "h1": len(re.findall(r"<h1[\s>]", b)), "canon": bool(re.search(r'rel="canonical"', b)),
            "words": words, "ld": sorted(set(ld)), "imgs_noalt": len(re.findall(r"<img(?![^>]*\balt=)[^>]*>", b))}
with ThreadPoolExecutor(6) as ex: res = list(ex.map(one, urls))
_, ll = get(D + "/llms.txt")
print("CRAWL_BEGIN"); print(json.dumps({"n": len(urls), "llms": ll[:200], "pages": res}, ensure_ascii=False)); print("CRAWL_END")
