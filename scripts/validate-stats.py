"""Accept only the static SVG features used by the profile cards."""
import re
from pathlib import Path
from xml.etree import ElementTree

SVG = "{http://www.w3.org/2000/svg}"
ELEMENTS = {SVG + tag for tag in (
    "svg g title desc style defs clipPath mask rect circle ellipse line path text"
).split()}
ATTRIBUTES = set("""
    aria-labelledby class clip-path cx cy d data-testid direction fill fill-rule
    font-family font-size font-style font-weight height id mask r role rx ry
    stroke stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity
    stroke-width style text-anchor transform vector-effect version viewBox
    width x x1 x2 y y1 y2
""".split())


def validate(file):
    source = file.read_text(encoding="utf-8")
    if "<?" in source or "<!DOCTYPE" in source:
        raise ValueError(f"{file}: unexpected XML declaration")
    root = ElementTree.fromstring(source)
    if root.tag != SVG + "svg":
        raise ValueError(f"{file}: expected SVG")
    for node in root.iter():
        if node.tag not in ELEMENTS or not ATTRIBUTES.issuperset(node.attrib):
            raise ValueError(f"{file}: unsupported element or attribute on {node.tag}")
        for value in [*node.attrib.values(), node.text or ""]:
            if re.search(r"@import|\\|url\s*\(\s*(?!#)", value, re.I):
                raise ValueError(f"{file}: unexpected resource reference")


for card in ("overview", "languages", "streak"):
    for mode in ("light", "dark"):
        validate(Path(f"assets/stats/{card}-{mode}.svg"))
