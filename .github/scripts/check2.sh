B=https://manasjimaharaj.com
for p in /Katha /gide /guide/bhagwat-katha-kharch /contact-us /donate /abuot /en/abuot /eventz /events/state/bihr "/guide/bhagwat-katha-ke-niyam?x=1" /xyzabc /about; do
  curl -s -o /dev/null -w "$p %{http_code} -> %{redirect_url}\n" "$B$p"; done
curl -s $B/sitemap.xml | grep -c "<loc>"
for s in bhagwat-katha-ke-niyam bhagwat-katha-7-din-ki-kyon bhagwat-katha-samagri-list bhagwat-katha-kalash-yatra bhagwat-katha-kab-karani-chahiye pitru-paksha-bhagwat-katha ghar-par-bhagwat-katha ram-katha-aayojan-kaise-karen bhagwat-katha-nimantran-card bhagwat-katha-samapan-bhandara; do
  for l in "" /en; do
    curl -s "$B$l/guide/$s" -o /tmp/p.html -w "$l/guide/$s %{http_code} "
    python3 -c "
import re,html;s=open('/tmp/p.html',encoding='utf-8').read()
m=re.search(r'<main.*?</main>',s,re.S);t=re.sub(r'<script.*?</script>|<style.*?</style>','',m.group(0) if m else s,flags=re.S);t=html.unescape(re.sub(r'<[^>]+>',' ',t))
print(len(t.split()),'words', 'noindex' if 'noindex' in s else 'index', re.search(r'<title>(.*?)</title>',s).group(1)[:70])"
  done; done
curl -s $B/about | grep -o "अन्य नाम[^<]*" | head -1
curl -s $B/llms.txt | grep "Also written"
