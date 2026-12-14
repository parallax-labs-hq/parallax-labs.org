# Builds the single-file offline copy of /guides/ (claude.ai artifact for networks that
# block parallax-labs.org). Fonts inlined, art dropped, every guide bundled.
# Usage: python scripts/build-offline-guides.py   (writes offline-guides.html; needs curl)
import re, json, base64, subprocess, os
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','site')
js=open(S+'/assets/guides.js').read()
html=open(S+'/guides/index.html').read()
css=open(S+'/assets/site.css').read()+'\n'+open(S+'/assets/guides.css').read()
def font(m):
    p=S+m.group(1)
    if not os.path.exists(p): return 'url(data:,)'
    return 'url(data:font/woff2;base64,'+base64.b64encode(open(p,'rb').read()).decode()+')'
css=re.sub(r'url\("(/assets/fonts/[^"]+)"\)',font,css)
css=re.sub(r'url\("/assets/art/[^"]+"\)','none',css)
# bundle every guide
D={}
for m in re.finditer(r'repo: "([^"]*)", path: "([^"]+)"',js):
    repo,path=m.groups()
    if repo:
        url=f'https://raw.githubusercontent.com/{repo}/main/{path}'
        txt=subprocess.run(['curl','-fsSL',url],capture_output=True,text=True)
        if txt.returncode: raise SystemExit('fetch failed '+url)
        D[url]=txt.stdout
    else:
        D['/'+path]=open(S+'/'+path).read()
# student lab tags (guides.js LABS_URL and STD_URL)
for path in ('docs/labs/labs.json','ui/learn/standards.js'):
    url='https://raw.githubusercontent.com/parallax-labs-hq/vela/main/'+path
    txt=subprocess.run(['curl','-fsSL',url],capture_output=True,text=True)
    if txt.returncode: raise SystemExit('fetch failed '+url)
    D[url]=txt.stdout
shim='''<script>
var D = %s;
(function () {
  var real = window.fetch ? window.fetch.bind(window) : null;
  window.fetch = function (u, o) {
    var key = String(u);
    if (Object.prototype.hasOwnProperty.call(D, key)) return Promise.resolve(new Response(D[key], { status: 200, headers: { "Content-Type": "text/plain" } }));
    return real ? real(u, o) : Promise.reject(new Error("offline"));
  };
  if (!location.hash) location.hash = "#station-builds";
})();
</script>''' % json.dumps(D).replace('</','<\\/')
sitejs=open(S+'/assets/site.js').read()
out=html
out=re.sub(r'\s*<link rel="preload"[^>]*>','',out)
out=out.replace('<link rel="stylesheet" href="/assets/site.css">','<style>\n'+css+'\n</style>')
out=out.replace('  <link rel="stylesheet" href="/assets/guides.css">\n','')
out=out.replace('<script src="/assets/site.js" defer></script>','')
out=out.replace('<script src="/assets/guides.js" defer></script>','')
out=re.sub(r'<link rel="icon"[^>]*>','',out)
out=out.replace('</body>',shim+'\n<script>\n'+sitejs.replace('</','<\\/')+'\n</script>\n<script>\n'+js.replace('</script','<\\/script')+'\n</script>\n</body>')
out=re.sub(r'href="/(?!/)',r'href="https://parallax-labs.org/',out)
out=out.replace('<title>Guides · Parallax Labs</title>','<title>Parallax Labs guides (offline)</title>\n  <meta name="claude:search" content="Offline single-page copy of the Parallax Labs guides: device provisioning guides, station builds, student labs and admin guides for the Vela SOC teaching platform. Pick a guide from the side menu and read it step by step. Dark dashboard-style pages with copyable code blocks, expandable notes and magenta px Hack tips.">')
open(os.environ.get('OUT','offline-guides.html'),'w').write(out)
print(len(out), len(D), 'guides')
