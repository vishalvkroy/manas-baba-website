import json, time, urllib.parse, urllib.request
def sug(q, ds=""):
    u = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "hl": "hi", "gl": "in", "q": q, **({"ds": ds} if ds else {})})
    try: return json.loads(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=15).read().decode("utf-8", "replace"))[1]
    except Exception as e: return [f"ERR {e}"]
qs = ["manaji maharaj","manas ji","manas ji maharaj","manas ji maharaj ka","manas ji maharaj ki","acharya manas ji maharaj","आचार्य मानस जी महाराज","bal vyas","balvyas","बाल व्यास","bal vyas ji","bal vyas manas ji","बाल व्यास मानस जी","dharm rakshak","धर्म रक्षक मानस","youth guru","youth guru ji","यूथ गुरु जी","singrauli ratna","सिंगरौली रत्न","vraj ratna","ब्रज रत्न","youth icon manas","manas marmagya","मानस मर्मज्ञ","bhagwat rasik","भागवत रसिक","bhagwat bhramar","भागवत भ्रमर","bharat gatha","भारत गाथा","bharat gatha manas","bharat gatha chandrashekhar azad","bharat gatha bhagat singh","भारत गाथा भगत सिंह","भारत गाथा चंद्रशेखर आजाद","bharat gatha katha","manas ji maharaj bharat gatha","manas ji maharaj singrauli","manas ji maharaj patna","manas ji maharaj bhajan","manas ji maharaj ki katha","manas ji maharaj live today","manas ji maharaj age","manas ji maharaj biography","manas ji maharaj contact number","manas ji maharaj wife","manas ji maharaj guru"]
out={}
for q in qs: out[q]={"g":sug(q),"yt":sug(q,"yt")}; time.sleep(0.2)
for k,v in out.items(): print("##",k,"| G:"," / ".join(v["g"][:8]),"| YT:"," / ".join(v["yt"][:8]))
