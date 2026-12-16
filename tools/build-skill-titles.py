#!/usr/bin/env python3
"""Rebuild skill-titles.json (lower-cased exercise title -> exercise slug) from the skills data in tree.html.
Run from the repo root after the skills data changes: python3 tools/build-skill-titles.py"""
import json, re

html = open('tree.html', encoding='utf-8').read()
data = json.loads(re.search(r'id="skdata">(.*?)</script>', html, re.S).group(1))
slugify = lambda t: re.sub(r'^-|-$', '', re.sub(r'[^a-z0-9]+', '-', t.lower()))
out = {}
for e in data['ex']:
    slug, title = (slugify(e), e) if isinstance(e, str) else e
    out.setdefault(' '.join(title.lower().split()), slug)  # first course listing wins for repeated titles
json.dump(out, open('skill-titles.json', 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
print(len(out), 'titles')
