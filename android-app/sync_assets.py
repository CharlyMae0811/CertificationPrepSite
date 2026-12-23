#!/usr/bin/env python3
"""Copy the study site into build/site for the Android app.

- Copies every certification folder and the root hub page.
- Leaves out notes, raw question exports, PDFs and desktop-only files.
- Links mobile.css into every page (phone layout fixes).
- Swaps the Google Fonts @import for a bundled copy so fonts work offline.
  Fonts are downloaded once into android-app/fonts/ and reused after that.

The desktop site in the parent folder is never modified.
"""
import pathlib, re, shutil, urllib.request

APP = pathlib.Path(__file__).resolve().parent
SITE = APP.parent
OUT = APP / "build" / "site"
FONTS = APP / "fonts"

SKIP_DIRS = {"android-app", "AWS_Question_Bank", ".vscode", ".git", "downloads", "CertPrep-Demo", "CertPrep-Demo-tools", "backend"}
SKIP_SUFFIX = {".md", ".json", ".jsonl", ".pdf", ".command", ".py"}
SKIP_NAMES = {".DS_Store", "_shot.html", "slides-part2.html", "recap-part2.js"}  # Part 2 deck: local only

FONT_CSS_URL = ("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,600"
                "&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap")
UA = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36"
IMPORT_RE = re.compile(r"@import url\('https://fonts\.googleapis\.com/[^']*'\);?")


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def ensure_fonts():
    css_path = FONTS / "fonts.css"
    if css_path.exists():
        return
    FONTS.mkdir(exist_ok=True)
    css = fetch(FONT_CSS_URL).decode()
    def grab(m):
        url = m.group(1)
        name = re.sub(r"[^A-Za-z0-9._-]", "_", url.split("/s/")[-1])
        (FONTS / name).write_bytes(fetch(url))
        return f"url({name})"
    css = re.sub(r"url\((https://fonts\.gstatic\.com/[^)]+)\)", grab, css)
    css_path.write_text(css)


COUNT_JS = r"""
const fs = require('fs'), vm = require('vm');
const out = {};
for (const [id, folder] of Object.entries(JSON.parse(process.argv[1]))) {
  const stub = new Proxy(function () {}, { get: () => stub, apply: () => stub, construct: () => stub });
  const ctx = { document: stub, window: stub, localStorage: stub, location: stub, console };
  vm.createContext(ctx);
  // Count unique progress keys, not raw questions, because history/mastery are stored
  // per key (same rule as study-core.js keyFor: SAA/SAP use the id, others related+stem).
  const keyJs = (id === 'saa' || id === 'sap')
    ? 'q => q.id || String(q.q||"").substring(0,80)'
    : 'q => q.related + "||" + String(q.q||"").substring(0,60)';
  vm.runInContext(fs.readFileSync(process.argv[2] + '/' + folder + '/quiz-data.js', 'utf8') +
    ';this.__n = new Set(quizQuestions.map(' + keyJs + ')).size;', ctx);
  out[id] = ctx.__n;
  // Curated-set size: unique keys of questions whose normalised stem is in curated.js (study-core.js isCurated).
  try {
    vm.runInContext(fs.readFileSync(process.argv[2] + '/' + folder + '/curated.js', 'utf8') +
      ';this.__c = new Set(quizQuestions.filter(q => quizCurated.has(String(q.q||"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim().substring(0,200))).map(' + keyJs + ')).size;', ctx);
    out.curated = out.curated || {}; out.curated[id] = ctx.__c;
  } catch (e) {}
}
console.log(JSON.stringify(out));
"""
CERT_FOLDERS = {"aip": "AIPractitioner", "saa": "AWSSolutionsArchitect",
                "abs": "AIBusinessStrategist", "sap": "AWSSolutionsArchitectPro"}


def write_bank_totals():
    """Question count per certification (whole bank and curated set), read by the Cert Ring widget."""
    import json, subprocess
    res = subprocess.run(["node", "-e", COUNT_JS, json.dumps(CERT_FOLDERS), str(SITE)],
                         capture_output=True, text=True, check=True)
    totals = json.loads(res.stdout)
    (OUT / "bank-totals.json").write_text(json.dumps(totals))
    print("Question totals:", totals)


def main():
    ensure_fonts()
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    for src in SITE.rglob("*"):
        rel = src.relative_to(SITE)
        if rel.parts[0] in SKIP_DIRS or src.is_dir():
            continue
        if src.suffix.lower() in SKIP_SUFFIX or src.name in SKIP_NAMES:
            continue
        dst = OUT / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        if src.suffix == ".html":
            up = "../" * (len(rel.parts) - 1)
            text = src.read_text(encoding="utf-8")
            text = IMPORT_RE.sub(f"@import url('{up}fonts/fonts.css');", text)
            tag = f'<link rel="stylesheet" href="{up}mobile.css">\n'
            text = text.replace("</head>", tag + "</head>", 1) if "</head>" in text else tag + text
            dst.write_text(text, encoding="utf-8")
        else:
            shutil.copy2(src, dst)
    shutil.copy2(APP / "mobile.css", OUT / "mobile.css")
    write_bank_totals()
    shutil.copytree(FONTS, OUT / "fonts")
    pages = len(list(OUT.rglob("*.html")))
    size = sum(f.stat().st_size for f in OUT.rglob("*") if f.is_file()) / 1e6
    print(f"Copied site to {OUT} ({pages} pages, {size:.1f} MB)")


if __name__ == "__main__":
    main()
