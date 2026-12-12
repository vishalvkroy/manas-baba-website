"""Real autocomplete suggestions per country (Google + YouTube) and Google Trends worldwide interest. Read-only."""
import json, time, urllib.parse, urllib.request
def sug(q, gl, hl="en", ds=""):
    u = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "hl": hl, "gl": gl, "q": q, **({"ds": ds} if ds else {})})
    try: return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=15).read().decode("utf-8", "replace"))[1]
    except Exception as e: return [f"ERR {e}"]
common = ["bhagwat katha", "ram katha", "katha", "kathavachak", "hindu katha", "satsang", "pandit for katha", "pandit near me", "hindu priest", "sundarkand path", "gita path", "shiv puran katha", "satyanarayan katha", "griha pravesh puja", "hindu temple", "bhagwat saptah", "indian spiritual speaker", "hindi pravachan"]
countries = {
 "gb": ["london", "leicester", "birmingham", "uk"], "us": ["usa", "new jersey", "houston", "new york"], "ca": ["canada", "toronto", "brampton"],
 "au": ["australia", "sydney", "melbourne"], "nl": ["nederland", "netherlands", "den haag", "amsterdam"], "mu": ["mauritius"], "sr": ["suriname", "paramaribo"],
 "fj": ["fiji"], "tt": ["trinidad"], "gy": ["guyana"], "ae": ["dubai", "uae"], "nz": ["new zealand", "auckland"], "sg": ["singapore"], "za": ["south africa", "durban"],
 "id": ["indonesia", "bali"], "vn": ["vietnam"], "np": ["nepal", "kathmandu"], "ke": ["kenya", "nairobi"],
}
extra = {"nl": ["hindoe pandit", "hindoe tempel", "mandir den haag", "bhagwat katha nederland"], "sr": ["hindoe pandit suriname", "mandir paramaribo"], "mu": ["bhagwat katha mauritius", "hindu priest mauritius", "ramayan mauritius"]}
out = {"date": time.strftime("%Y-%m-%d"), "g": {}, "yt": {}}
for gl, places in countries.items():
    out["g"][gl] = {}; out["yt"][gl] = {}
    qs = common + [f"{s} {p}" for s in ["bhagwat katha", "ram katha", "pandit", "hindu temple", "katha"] for p in places] + extra.get(gl, [])
    for q in qs:
        out["g"][gl][q] = sug(q, gl); time.sleep(0.15)
    for q in ["bhagwat katha", "ram katha", "katha", "pravachan", "bhagwat katha live"] + [f"bhagwat katha {p}" for p in places]:
        out["yt"][gl][q] = sug(q, gl, ds="yt"); time.sleep(0.15)
print("SUG_BEGIN"); print(json.dumps(out, ensure_ascii=False)); print("SUG_END")
try:
    from pytrends.request import TrendReq
    py = TrendReq(hl="en-US", tz=0, timeout=(10, 25), retries=2, backoff_factor=2)
    tr = {}
    for g in [["bhagwat katha", "ram katha", "bhagavad gita", "satsang", "hindu temple"]]:
        py.build_payload(g, geo="", timeframe="today 5-y")
        reg = py.interest_by_region(resolution="COUNTRY", inc_low_vol=True)
        tr = {k: {c: int(v) for c, v in reg[k].sort_values(ascending=False).head(25).items() if v} for k in g}
    print("TR_BEGIN"); print(json.dumps(tr)); print("TR_END")
except Exception as e: print("TRENDS_ERR", e)
