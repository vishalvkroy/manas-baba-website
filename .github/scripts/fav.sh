UA="Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
curl -s -A "$UA" https://manasjimaharaj.com/ | grep -oE '<link[^>]*(icon|manifest)[^>]*>'
for p in /favicon.ico /icon.png /apple-icon.png; do curl -s -o /tmp/f -A "$UA" -w "$p %{http_code} %{content_type} %{size_download}\n" "https://manasjimaharaj.com$p?v"; done
curl -s https://manasjimaharaj.com/robots.txt
