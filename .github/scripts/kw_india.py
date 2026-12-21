"""India autocomplete (Google + YouTube) for kathavachak / place seeds. Read-only, no volumes."""
import json, time, urllib.parse, urllib.request
def sug(q, hl="hi", ds=""):
    u = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "hl": hl, "gl": "in", "q": q, **({"ds": ds} if ds else {})})
    try: return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=15).read().decode("utf-8", "replace"))[1]
    except Exception as e: return [f"ERR {e}"]
seeds = ["best kathavachak", "best kathavachak in india", "famous kathavachak", "top kathavachak", "kathavachak", "katha vachak", "bhagwat katha vachak", "ram katha vachak", "young kathavachak", "bal vyas",
 "कथावाचक", "प्रसिद्ध कथावाचक", "भागवत कथा वाचक", "बाल व्यास", "भागवत कथा कहाँ", "भागवत कथा के लिए", "कथावाचक बिहार", "kathavachak bihar", "kathavachak up", "bhagwat katha bihar", "bhagwat katha patna", "bhagwat katha varanasi", "bhagwat katha vrindavan", "bhagwat katha ayodhya", "bhagwat katha haridwar", "bhagwat katha delhi", "bhagwat katha gaya", "bhagwat katha aurangabad", "bhagwat katha booking", "bhagwat katha kaise karaye", "bhagwat katha place", "best place for bhagwat katha", "bhagwat katha in vrindavan cost", "manas ji maharaj", "bal vyas manas ji maharaj"]
out = {}
for q in seeds:
    out[q] = {"g": sug(q), "yt": sug(q, ds="yt")}; time.sleep(0.2)
print("KW_BEGIN"); print(json.dumps(out, ensure_ascii=False)); print("KW_END")
