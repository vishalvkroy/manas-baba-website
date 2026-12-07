"""Collect real search suggestions (Google + YouTube autocomplete, India) and Google Trends relative interest. Read-only."""
import json, time, urllib.parse, urllib.request
def sug(q, hl, ds=""):
    u = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "hl": hl, "gl": "in", "q": q, **({"ds": ds} if ds else {})})
    try:
        r = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=15).read()
        return json.loads(r.decode("utf-8", "replace"))[1]
    except Exception as e: return [f"ERR {e}"]
seeds = {
 "brand": ["manas ji maharaj", "bal vyas manas ji maharaj", "manas ji maharaj katha", "manas baba", "मानस जी महाराज", "बाल व्यास मानस जी महाराज", "bal vyas", "बाल व्यास"],
 "booking": ["bhagwat katha booking", "bhagwat katha vachak", "bhagwat katha karwane", "bhagwat katha kharch", "bhagwat katha speaker", "katha vachak contact number", "katha vachak", "ram katha vachak", "shiv mahapuran katha vachak", "भागवत कथा वाचक", "भागवत कथा कराने", "भागवत कथा बुकिंग", "भागवत कथा खर्च", "कथा वाचक", "राम कथा वाचक", "bhagwat katha kitne din", "bhagwat katha samagri", "bhagwat katha ka aayojan"],
 "city": ["bhagwat katha patna", "bhagwat katha bihar", "bhagwat katha gaya", "bhagwat katha muzaffarpur", "bhagwat katha varanasi", "bhagwat katha gorakhpur", "bhagwat katha lucknow", "bhagwat katha delhi", "bhagwat katha noida", "bhagwat katha jaipur", "bhagwat katha indore", "bhagwat katha ranchi", "bhagwat katha kolkata", "bhagwat katha mumbai", "भागवत कथा पटना", "भागवत कथा बिहार", "कथा वाचक बिहार", "katha vachak bihar", "katha vachak up"],
 "informational": ["bhagwat katha", "shrimad bhagwat katha", "श्रीमद् भागवत कथा", "भागवत कथा", "bhagwat katha in hindi", "bhagwat katha ka mahatva", "भागवत कथा सुनने के फायदे", "bhagwat katha ke niyam", "krishna leela", "गीता उपदेश", "bhakti kya hai", "sanatan dharma kya hai", "ram katha", "शिव महापुराण कथा", "pravachan"],
 "international": ["bhagwat katha uk", "bhagwat katha usa", "bhagwat katha london", "bhagwat katha dubai", "bhagwat katha canada", "bhagwat katha australia", "hindi katha in usa", "ram katha usa"],
}
out = {"date": time.strftime("%Y-%m-%d"), "google": {}, "youtube": {}, "expanded": {}}
for cl, qs in seeds.items():
    for q in qs:
        hl = "hi" if any("ऀ" <= ch <= "ॿ" for ch in q) else "en"
        out["google"][q] = {"cluster": cl, "s": sug(q, hl)}
        out["youtube"][q] = {"cluster": cl, "s": sug(q, hl, "yt")}
        time.sleep(0.25)
for q in ["bhagwat katha", "katha vachak", "bhagwat katha vachak", "manas ji maharaj", "भागवत कथा", "कथा वाचक"]:
    for ch in "abcdefghijklmnopqrstuvwxyz":
        r = sug(f"{q} {ch}", "en"); out["expanded"][f"{q} {ch}"] = r; time.sleep(0.2)
print("SUG_BEGIN"); print(json.dumps(out, ensure_ascii=False)); print("SUG_END")
# Google Trends (unofficial endpoint; often rate-limited from cloud IPs)
try:
    from pytrends.request import TrendReq
    py = TrendReq(hl="en-IN", tz=330, timeout=(10, 25), retries=2, backoff_factor=2)
    groups = [["bhagwat katha", "ram katha", "shiv mahapuran katha", "katha vachak", "bhagwat katha booking"],
              ["भागवत कथा", "राम कथा", "शिव महापुराण कथा", "कथा वाचक", "सुंदरकांड"],
              ["bhagwat katha", "भागवत कथा", "bhagwat katha vachak", "भागवत कथा वाचक"]]
    tr = {}
    for g in groups:
        py.build_payload(g, geo="IN", timeframe="today 5-y")
        df = py.interest_over_time(); tr["|".join(g)] = {"mean_5y": {k: round(float(df[k].mean()), 1) for k in g}, "last_52w_mean": {k: round(float(df[k][-52:].mean()), 1) for k in g}}
        time.sleep(5)
        reg = py.interest_by_region(resolution="REGION", inc_low_vol=True)
        tr["|".join(g) + " regions"] = {k: reg[k].sort_values(ascending=False).head(12).to_dict() for k in g[:2]}
        time.sleep(5)
    print("TRENDS", json.dumps(tr, ensure_ascii=False))
except Exception as e:
    print("TRENDS unavailable:", repr(e)[:300])
