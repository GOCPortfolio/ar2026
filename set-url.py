#!/usr/bin/env python3
"""Put your real website address into every place that needs it.

Usage:   python3 set-url.py https://USERNAME.github.io/REPO/
Updates: index.html (canonical, og:url, og:image, twitter:image) and script.js (CONFIG.site.url).
"""
import re, sys
if len(sys.argv) != 2 or not sys.argv[1].startswith("https://"):
    sys.exit("Please give your full address starting with https://, e.g. python3 set-url.py https://reuben.github.io/wedding/")
url = sys.argv[1].strip()
if not url.endswith("/"): url += "/"
old = r"https://[A-Za-z0-9.\-]+/[A-Za-z0-9._\-/]*?"
h = open("index.html", encoding="utf-8").read()
h = re.sub(r'(<link rel="canonical" href=")[^"]*(")', r'\g<1>' + url + r'\2', h)
h = re.sub(r'(<meta property="og:url" content=")[^"]*(")', r'\g<1>' + url + r'\2', h)
h = re.sub(r'(<meta property="og:image" content=")[^"]*(")', r'\g<1>' + url + r'assets/og-image-2.jpg\2', h)
h = re.sub(r'(<meta name="twitter:image" content=")[^"]*(")', r'\g<1>' + url + r'assets/og-image-2.jpg\2', h)
open("index.html", "w", encoding="utf-8").write(h)
j = open("script.js", encoding="utf-8").read()
j = re.sub(r'(site: \{\s*//[^\n]*\n\s*url: ")[^"]*(")', r'\g<1>' + url + r'\2', j, count=1)
open("script.js", "w", encoding="utf-8").write(j)
print("Done. Address set to", url)
