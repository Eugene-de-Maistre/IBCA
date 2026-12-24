#!/usr/bin/env python3
"""
Prepare the IBCA website for WordPress.

What it does
------------
It reads every page of the website (the part between
"PAGE CONTENT STARTS HERE" and "PAGE CONTENT ENDS HERE") and creates,
in the folder  wordpress-export/ :

  * ibca-wordpress-import.xml  -> one file to import ALL pages at once in
                                  WordPress (Tools > Import > WordPress).
                                  Pages are imported as drafts.
  * pages/<page>.html          -> the same content, one file per page, to
                                  copy-paste into a "Custom HTML" block.
  * ibca-content.css           -> the styles, to paste into
                                  Appearance > Customize > Additional CSS
                                  (or Site Editor > Styles > Additional CSS).

Pictures: two possibilities
---------------------------
1) The website is also online somewhere (GitHub Pages, Netlify...):
   the pages simply show the pictures from there.

       python tools/build_wordpress.py --assets-url https://YOUR-NAME.github.io/ibca-website/

2) Everything in WordPress (no GitHub): the pictures go into the
   WordPress Media Library. This takes two runs:

       python tools/build_wordpress.py --prepare-media
         -> creates wordpress-export/media/ : upload ALL these files at once
            in WordPress (Media > Add New). Copy the "File URL" of one of them
            and remove the file name at the end, e.g.
            https://www.your-domain.org/wp-content/uploads/2026/12/

       python tools/build_wordpress.py --media-url https://www.your-domain.org/wp-content/uploads/2026/12/
         -> creates the pages, pointing to the pictures in the Media Library.

Add --wp-url https://www.your-domain.org to any of these to get full
addresses for the links between pages.

Only the Python standard library is used: nothing to install.
"""
import argparse
import html
import os
import re
import shutil
import sys
from datetime import datetime

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.dirname(HERE)
START = "PAGE CONTENT STARTS HERE"
END = "PAGE CONTENT ENDS HERE"

# Page order in WordPress (same order as the menu). The home page comes first.
ORDER = [
    "index.html",
    "bsl-4-progression-in-the-world.html",
    "bsl-3-progression-in-china.html",
    "biosafety-risk.html",
    "biolosafety-laboratories.html",
    "environmental-impact-assessments.html",
    "news-information.html",
    "publications.html",
    "biosafety-standards.html",
    "chinese-publications-on-biosafety-laboratory-design.html",
    "united-states-biodefense-program.html",
    "india-biodefense-program.html",
    "japan-biodefense-program.html",
    "china-biodefense-program.html",
    "french-biodefense-program.html",
]


def page_slug(filename):
    return "accueil" if filename == "index.html" else filename[:-5]


def extract(path):
    text = open(path, encoding="utf-8").read()
    title = re.search(r"<h1>(.*?)</h1>", text, re.S)
    if title:
        title = html.unescape(re.sub(r"<[^>]+>", "", title.group(1))).strip()
    else:  # home page
        title = "Accueil"
    a = text.index(START)
    a = text.index("-->", a) + 3
    b = text.rindex("<!--", 0, text.index(END))
    return title, text[a:b].strip("\n")


def media_name(path):
    """assets/images/news/01-x.jpg -> news-01-x.jpg ; assets/img/logo.png -> img-logo.png"""
    rel = path[len("assets/"):]
    if rel.startswith("images/"):
        rel = rel[len("images/"):]
    return rel.replace("/", "-").lower()


def media_files():
    """All pictures/files used inside the page contents: {served path: flat name}."""
    found = {}
    for fn in ORDER:
        path = os.path.join(SITE, fn)
        if os.path.exists(path):
            _, content = extract(path)
            for m in re.finditer(r'(?:src|href)="(assets/[^"#?]+)"', content):
                found[m.group(1)] = media_name(m.group(1))
    names = list(found.values())
    dupes = {n for n in names if names.count(n) > 1}
    if dupes:
        sys.exit("Two pictures would get the same name in WordPress: " + ", ".join(sorted(dupes)))
    return found


def rewrite(content, assets_url, wp_url, media_url=None):
    if media_url:
        # pictures -> their copy in the WordPress Media Library (one flat folder)
        content = re.sub(r'(src|href)="(assets/[^"#?]+)"',
                         lambda m: m.group(1) + '="' + media_url + media_name(m.group(2)) + '"', content)
    else:
        # pictures and other files -> absolute address where the assets are hosted
        content = re.sub(r'(src|href)="assets/', r'\1="' + assets_url + "assets/", content)

    # links between pages -> WordPress page addresses (/news-information/ ...)
    def page_link(m):
        target, anchor = m.group(1), m.group(2) or ""
        if target == "index.html":
            return 'href="' + wp_url + "/" + anchor + '"'
        return 'href="' + wp_url + "/" + target[:-5] + "/" + anchor + '"'
    content = re.sub(r'href="([a-z0-9-]+\.html)(#[^"]*)?"', page_link, content)
    # HTML comments are removed (the WordPress editor does not need them)
    content = re.sub(r"<!--.*?-->\n?", "", content, flags=re.S)
    return '<div class="ibca">\n' + content.strip() + "\n</div>"


def cdata(s):
    return "<![CDATA[" + s.replace("]]>", "]]]]><![CDATA[>") + "]]>"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    where = ap.add_mutually_exclusive_group(required=True)
    where.add_argument("--assets-url",
                       help="address where the website (and its assets folder) is online, "
                            "e.g. https://your-name.github.io/ibca-website/")
    where.add_argument("--prepare-media", action="store_true",
                       help="only copy the pictures into wordpress-export/media/, "
                            "ready to upload to the WordPress Media Library")
    where.add_argument("--media-url",
                       help="address of the Media Library folder where the pictures were uploaded, "
                            "e.g. https://www.your-domain.org/wp-content/uploads/2026/12/")
    ap.add_argument("--wp-url", default="",
                    help="address of the WordPress site, e.g. https://www.ibca.org "
                         "(leave empty to use links such as /publications/)")
    ap.add_argument("--status", default="draft", choices=["draft", "publish"],
                    help="status of the imported pages (default: draft)")
    args = ap.parse_args()
    wp_url = args.wp_url.rstrip("/")
    out = os.path.join(SITE, "wordpress-export")

    if args.prepare_media or args.media_url:
        media = media_files()
        mdir = os.path.join(out, "media")
        if os.path.isdir(mdir):
            shutil.rmtree(mdir)
        os.makedirs(mdir)
        for src, name in sorted(media.items()):
            shutil.copy(os.path.join(SITE, *src.split("/")), os.path.join(mdir, name))
        print(f"  {len(media)} pictures copied to wordpress-export/media/")
        if args.prepare_media:
            print("\nNext steps:")
            print("  1. In WordPress, open Media > Add New and upload ALL the files of")
            print("     wordpress-export/media/ in one go.")
            print("  2. Click one of them in the Media Library and copy its File URL.")
            print("     Remove the file name at the end, keep the folder, e.g.")
            print("     https://www.your-domain.org/wp-content/uploads/2026/12/")
            print("  3. Run:  python tools/build_wordpress.py --media-url <that address>")
            return 0

    media_url = args.media_url.rstrip("/") + "/" if args.media_url else None
    assets_url = args.assets_url.rstrip("/") + "/" if args.assets_url else None
    os.makedirs(os.path.join(out, "pages"), exist_ok=True)

    now = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    items = []
    for i, fn in enumerate(ORDER, start=1):
        path = os.path.join(SITE, fn)
        if not os.path.exists(path):
            print("  (skipped, file not found)", fn)
            continue
        title, content = extract(path)
        block = rewrite(content, assets_url, wp_url, media_url)
        open(os.path.join(out, "pages", fn), "w", encoding="utf-8").write(block + "\n")
        body = "<!-- wp:html -->\n" + block + "\n<!-- /wp:html -->"
        items.append(f"""  <item>
    <title>{cdata(title)}</title>
    <dc:creator>{cdata("admin")}</dc:creator>
    <description></description>
    <content:encoded>{cdata(body)}</content:encoded>
    <excerpt:encoded>{cdata("")}</excerpt:encoded>
    <wp:post_id>{1000 + i}</wp:post_id>
    <wp:post_date>{cdata(now)}</wp:post_date>
    <wp:post_date_gmt>{cdata(now)}</wp:post_date_gmt>
    <wp:comment_status>{cdata("closed")}</wp:comment_status>
    <wp:ping_status>{cdata("closed")}</wp:ping_status>
    <wp:post_name>{cdata(page_slug(fn))}</wp:post_name>
    <wp:status>{cdata(args.status)}</wp:status>
    <wp:post_parent>0</wp:post_parent>
    <wp:menu_order>{i}</wp:menu_order>
    <wp:post_type>{cdata("page")}</wp:post_type>
    <wp:post_password>{cdata("")}</wp:post_password>
    <wp:is_sticky>0</wp:is_sticky>
  </item>""")
        print("  page:", title)

    xml = f"""<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0"
  xmlns:excerpt="http://wordpress.org/export/1.2/excerpt/"
  xmlns:content="http://purl.org/rss/1.0/modules/content/"
  xmlns:wfw="http://wellformedweb.org/CommentAPI/"
  xmlns:dc="http://purl.org/dc/elements/1.1/"
  xmlns:wp="http://wordpress.org/export/1.2/">
<channel>
  <title>International Biological Confidence Agency (IBCA)</title>
  <link>{html.escape(wp_url or "https://example.org")}</link>
  <description>IBCA website pages</description>
  <language>en</language>
  <wp:wxr_version>1.2</wp:wxr_version>
  <wp:author><wp:author_id>1</wp:author_id><wp:author_login>{cdata("admin")}</wp:author_login><wp:author_display_name>{cdata("admin")}</wp:author_display_name></wp:author>
{chr(10).join(items)}
</channel>
</rss>
"""
    open(os.path.join(out, "ibca-wordpress-import.xml"), "w", encoding="utf-8").write(xml)
    shutil.copy(os.path.join(SITE, "assets", "css", "content.css"), os.path.join(out, "ibca-content.css"))
    print("\nDone. Files written to:", out)
    print("  - ibca-wordpress-import.xml (WordPress: Tools > Import > WordPress)")
    print("  - ibca-content.css          (WordPress: Additional CSS)")
    print("  - pages/*.html              (one Custom HTML block per page)")


if __name__ == "__main__":
    sys.exit(main())
