"""Read exported URL entries from a flat sitemap or a one-level sitemap index."""
from pathlib import Path
from urllib.parse import urlsplit
import xml.etree.ElementTree as ET


def sitemap_entries(out: Path):
    root = ET.parse(out / 'sitemap.xml').getroot()
    if root.tag == '{http://www.sitemaps.org/schemas/sitemap/0.9}urlset':
        return root.findall('{*}url')
    assert root.tag == '{http://www.sitemaps.org/schemas/sitemap/0.9}sitemapindex', 'Invalid sitemap root'
    entries = []
    seen = set()
    for node in root.findall('{*}sitemap'):
        location = node.findtext('{*}loc')
        assert location, 'Sitemap index entry needs a location'
        url = urlsplit(location)
        filename = url.path.removeprefix('/')
        assert filename.startswith('sitemap-') and filename.endswith('.xml') and '/' not in filename, location
        assert not url.query and not url.fragment and location not in seen, location
        seen.add(location)
        child = ET.parse(out / filename).getroot()
        assert child.tag == '{http://www.sitemaps.org/schemas/sitemap/0.9}urlset', location
        entries.extend(child.findall('{*}url'))
    return entries
