#!/bin/bash
B=https://manasjimaharaj.com
for u in /dakshina /en/dakshina /fees /en/fee; do echo "$u $(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$B$u")"; done
curl -s "$B/dakshina?v=$RANDOM" | grep -o '<title>[^<]*\|noindex\|3,00,000' | sort | uniq -c
echo "sitemap $(curl -s $B/sitemap.xml | grep -o '<loc>' | wc -l) dakshina=$(curl -s $B/sitemap.xml | grep -c dakshina)"
curl -s "$B/llms.txt" | sed -n '1,60p' | grep -n 'dakshina\|^## \|^### \|Who is Manas' | cut -c1-140
for u in / /about /katha-aayojan /guide /contact; do echo "$u links-to-dakshina=$(curl -s "$B$u?v=$RANDOM" | grep -c 'href="[^"]*dakshina')"; done
