"""India autocomplete for typo variants + 10-article topics. Read-only, no volumes."""
import json, time, urllib.parse, urllib.request
def sug(q, ds=""):
    u = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "hl": "hi", "gl": "in", "q": q, **({"ds": ds} if ds else {})})
    try: return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=15).read().decode("utf-8", "replace"))[1]
    except Exception as e: return [f"ERR {e}"]
typos = ["manas ji maharaj","manas maharaj","manash ji maharaj","maanas ji maharaj","manas jee maharaj","mans ji maharaj","manas baba","bal vyas manas","balvyas manas","bal vyash manas","bal byas manas","manas ji maharaj katha","manas ji maharaj bhagwat","manas tiwari","मानस जी महाराज","मानस महाराज","बाल व्यास मानस","बालव्यास मानस","मानस जी","manasji maharaj","manas ji maharaj live","manas ji maharaj contact","manas ji maharaj number"]
topics = ["bhagwat katha ke niyam","भागवत कथा के नियम","bhagwat katha kab karani chahiye","भागवत कथा कब करानी चाहिए","bhagwat katha ke labh","भागवत कथा सुनने के लाभ","pitru paksh bhagwat katha","पितरों के लिए भागवत कथा","bhagwat katha 7 din","भागवत कथा सात दिन","bhagwat katha kalash yatra","कलश यात्रा","bhagwat katha yajman","भागवत कथा यजमान","ram katha aayojan","राम कथा कैसे कराएं","shiv mahapuran katha","शिव महापुराण कथा आयोजन","gau seva","गौ सेवा का महत्व","bhagwat katha bihar","bhagwat katha delhi","bhagwat katha in delhi","bhagwat katha patna","bhagwat katha samagri","भागवत कथा सामग्री","bhagwat katha muhurat 2027","भागवत कथा मुहूर्त 2027","bhagwat katha in hindi","bhagwat saptah","भागवत सप्ताह","bhagwat katha ghar par","घर पर भागवत कथा","bhagwat katha online","bhagwat katha live today","bhagwat katha mandir","bhagwat katha village","bhagwat katha invitation card","भागवत कथा निमंत्रण","bhagwat katha daan","bhagwat katha dakshina","katha me kya kare kya na kare","bhagwat katha bhajan","bhagwat katha samapan","भागवत कथा पूर्णाहुति","bhandara","भंडारा कैसे करें"]
out = {}
for q in typos+topics:
    out[q] = {"g": sug(q), "yt": sug(q, "yt")}; time.sleep(0.2)
print("KW_BEGIN"); print(json.dumps(out, ensure_ascii=False)); print("KW_END")
