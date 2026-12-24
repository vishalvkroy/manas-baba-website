#!/bin/bash
B=https://manasjimaharaj.com
for u in /guide/manas-ji-maharaj-kaun-hain /en/guide/manas-ji-maharaj-kaun-hain /guide/bharat-gatha-swatantrata-senani /en/guide/bharat-gatha-swatantrata-senani; do
  h=$(curl -s "$B$u?v=$RANDOM"); c=$(curl -s -o /dev/null -w '%{http_code}' "$B$u")
  w=$(echo "$h" | sed 's/<script.*<\/script>//g;s/<[^>]*>/ /g' | wc -w)
  echo "$u $c words=$w noindex=$(echo "$h" | grep -c 'noindex') title=$(echo "$h" | grep -o '<title>[^<]*' | head -1)"
done
echo "sitemap $(curl -s $B/sitemap.xml | grep -o '<loc>' | wc -l)"
curl -s "$B/about?v=$RANDOM" | grep -o 'उपाधियाँ\|भागवत भ्रमर\|कौन से मानस जी महाराज' | sort | uniq -c
curl -s "$B/?v=$RANDOM" | grep -o 'honorificPrefix":"[^"]*\|कौन से मानस जी महाराज' | sort -u
curl -s "$B/llms.txt" | grep -i 'Titles\|confused' | cut -c1-160
