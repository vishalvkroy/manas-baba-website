#!/usr/bin/env bash
# Health check for the live site: key pages answer 200, their CSS and a photo load, unknown pages 404.
# Usage: health.sh <base-url>. Exits non-zero on failure. Retries to allow for edge propagation.
set -uo pipefail
B="${1:?base url}"
check() {
  local fail=0 html css img code
  for p in / /en /katha /events /katha-aayojan /contact /en/katha-abroad /en/blog /sitemap.xml /robots.txt; do
    code=$(curl -s -o /dev/null -m 15 -w '%{http_code}' "$B$p"); [ "$code" = 200 ] || { echo "FAIL $p -> $code"; fail=1; }
  done
  code=$(curl -s -o /dev/null -m 15 -w '%{http_code}' "$B/no-such-page-$RANDOM"); [ "$code" = 404 ] || { echo "FAIL 404 page -> $code"; fail=1; }
  html=$(curl -s -m 15 "$B/")
  css=$(grep -o '/_next/static/[^"]*\.css' <<<"$html" | head -1)
  img=$(grep -o '/_next/static/media/[^" ]*\.webp' <<<"$html" | head -1)
  for a in "$css" "$img"; do
    [ -n "$a" ] || { echo "FAIL asset link missing on /"; fail=1; continue; }
    code=$(curl -s -o /dev/null -m 15 -w '%{http_code}' "$B$a"); [ "$code" = 200 ] || { echo "FAIL $a -> $code"; fail=1; }
  done
  return $fail
}
for try in 1 2 3; do
  if check; then echo "Healthy: $B"; exit 0; fi
  echo "Attempt $try failed"; sleep 15
done
exit 1
