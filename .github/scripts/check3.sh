B=https://manasjimaharaj.com
for u in $(curl -s $B/sitemap.xml | grep -oE "<loc>[^<]*/(guide|blog)/[^<]*</loc>" | sed 's/<[^>]*>//g'); do
  n=$(curl -s "$u" | grep -oE "बाल व्यास मानस जी महाराज|Bal Vyas Manas Ji Maharaj" | wc -l); echo "$n $u"; done | sort -n | head -5
echo TOTAL $(curl -s $B/sitemap.xml | grep -oE "/(guide|blog)/" | wc -l)
