"""Read-only: per-video metadata (views, dates) for the public channel's recent uploads. Prints JSON lines."""
import json, subprocess
CH = "https://www.youtube.com/@balvyasmanasji"
F = ("id", "title", "view_count", "like_count", "comment_count", "duration", "upload_date", "live_status", "channel_follower_count", "tags")
for tab, n in (("streams", 150), ("videos", 150), ("shorts", 0)):
    if not n: continue
    r = subprocess.run(["yt-dlp", "-j", "--skip-download", "--ignore-errors", "--no-warnings", "--sleep-requests", "0.5",
                        "--playlist-end", str(n), f"{CH}/{tab}"], capture_output=True, text=True, timeout=1300)
    rows = [json.loads(l) for l in r.stdout.splitlines() if l.startswith("{")]
    print("TAB", tab, len(rows), "stderr:", r.stderr[-300:].replace("\n", " "))
    for d in rows: print("F", tab, json.dumps({k: d.get(k) for k in F}, ensure_ascii=False))
