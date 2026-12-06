"""Official YouTube Data API v3: dates, stats and descriptions of the channel's live streams. Prints JSON lines."""
import json, os, urllib.parse, urllib.request
KEY = os.environ["YOUTUBE_API_KEY"]
ids = open(".github/scripts/stream_ids.txt").read().split()
def get(path, **q):
    q["key"] = KEY
    with urllib.request.urlopen(f"https://www.googleapis.com/youtube/v3/{path}?{urllib.parse.urlencode(q)}", timeout=30) as r:
        return json.load(r)
ch = get("channels", part="statistics,snippet", forHandle="@balvyasmanasji")
for c in ch.get("items", []):
    print("CHANNEL", json.dumps({"id": c["id"], "title": c["snippet"]["title"], "published": c["snippet"]["publishedAt"], **c["statistics"]}, ensure_ascii=False))
for i in range(0, len(ids), 50):
    for v in get("videos", part="snippet,liveStreamingDetails,statistics,contentDetails", id=",".join(ids[i:i + 50]))["items"]:
        s, l = v["snippet"], v.get("liveStreamingDetails", {})
        print("V", json.dumps({"id": v["id"], "publishedAt": s["publishedAt"], "start": l.get("actualStartTime") or l.get("scheduledStartTime"),
            "end": l.get("actualEndTime"), "views": v["statistics"].get("viewCount"), "duration": v["contentDetails"]["duration"],
            "title": s["title"], "description": s["description"][:600]}, ensure_ascii=False))
