B=https://manasjimaharaj.com
for u in /katha-aayojan /en/katha-aayojan /guide/bhagwat-katha-kharcha /en/guide/bhagwat-katha-kharcha; do echo "$u $(curl -s "$B$u?v=$RANDOM" | grep -o '3,00,000' | wc -l)"; done
