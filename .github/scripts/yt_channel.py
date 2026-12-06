"""Read-only snapshot of the public YouTube channel + brand searches on YouTube. Prints JSON lines."""
import json, subprocess, sys
CH = "https://www.youtube.com/@balvyasmanasji"
def ydl(url, extra=()):
    r = subprocess.run(["yt-dlp", "-J", "--flat-playlist", "--extractor-args", "youtubetab:approximate_date", *extra, url],
                       capture_output=True, text=True, timeout=600)
    if r.returncode: print("ERR", url, r.stderr[-400:]); return {}
    return json.loads(r.stdout)
def slim(e):
    return {k: e.get(k) for k in ("id", "title", "view_count", "duration", "upload_date", "timestamp", "channel", "channel_id", "live_status")}
for tab in ("videos", "shorts", "streams"):
    d = ydl(f"{CH}/{tab}")
    if tab == "videos":
        print("CHANNEL", json.dumps({k: d.get(k) for k in ("channel", "channel_id", "uploader_id", "channel_follower_count", "description", "tags")}, ensure_ascii=False))
    ents = [slim(e) for e in d.get("entries") or []]
    print("TAB", tab, len(ents))
    for e in ents: print("V", tab, json.dumps(e, ensure_ascii=False))
for q in ["bal vyas manas ji maharaj", "manas ji maharaj", "बाल व्यास मानस जी महाराज", "manas ji maharaj bhagwat katha", "bhagwat katha bihar", "katha vachak bihar"]:
    d = ydl(f"ytsearch20:{q}")
    print("SEARCH", json.dumps({"q": q, "results": [slim(e) for e in d.get("entries") or []]}, ensure_ascii=False))
