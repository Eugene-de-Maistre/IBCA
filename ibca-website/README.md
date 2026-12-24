# IBCA website — International Biological Confidence Agency

A plain website: HTML pages, one CSS style sheet for the content, one for the frame,
and one small JavaScript file. There is no database and no build step: **what you edit
is what is published.**

## Folder contents

| File / folder | What it is |
|---|---|
| `index.html` | Home page (Accueil) |
| `news-information.html`, `publications.html`, … | One file per page (same names as the old Google Sites pages) |
| `_template.html` | A blank page to copy when you create a new page |
| `404.html` | "Page not found" page |
| `assets/js/site.js` | **The menu**, the header, the footer, the contact e-mail and the social links (edit the top of the file) |
| `assets/css/content.css` | Styles of the page content. **Colours and fonts are at the top.** |
| `assets/css/layout.css` | Styles of the header, menu and footer |
| `assets/images/<page>/` | Pictures, one folder per page |
| `assets/img/` | Logo and browser icon |
| `tools/build_wordpress.py` | Creates the files needed to publish the pages inside WordPress |

## Editing a page

1. Open the `.html` file in a text editor: **Visual Studio Code** (free) is recommended;
   Notepad also works. Do not use Word.
2. Only edit between the two lines
   `PAGE CONTENT STARTS HERE` and `PAGE CONTENT ENDS HERE`.
3. Each section starts with a comment line that shows its title, e.g.
   `<!-- ===================== 60. New BSL-4 in Italy, 200 sqm ===================== -->`.
   Use *Ctrl + F* to find what you want to change.
4. Change the text between the tags. Common tags:
   - `<h2>Title</h2>`: section title
   - `<p>Text</p>`: paragraph
   - `<strong>bold</strong>`, `<em>italic</em>`
   - `<a href="https://...">link text</a>`: link
   - `<ul><li>item</li></ul>`: bullet list
   - `<p class="date">24 December 2026</p>`: a date (shown with a calendar icon)
5. Save, then refresh the page in your browser to check the result.

## Adding a news item (or a publication)

1. Open `news-information.html` (or `publications.html`).
2. Copy one complete block, from its comment line down to its `</article>`.
3. Paste it just below the line `<div class="card-list" ...>` so it appears at the top.
4. Change the `id` (e.g. `id="news-61"`), the title, the text, the date and the picture.
5. Put the new picture in `assets/images/news/` and write its name in `src="..."`.
   Keep pictures under about 1,400 pixels wide and 500 KB.

The home page shows the three most recent news items automatically.

## Adding a page

1. Copy `_template.html` and rename the copy (lower-case, dashes, no spaces),
   e.g. `germany-biodefense-program.html`.
2. Replace the title and write the content using the ready-made blocks.
3. Add one line to the `MENU` list at the top of `assets/js/site.js`.

## Changing the menu, the e-mail address or social links

Edit the `SITE` and `MENU` lists at the top of `assets/js/site.js`. The header and
footer of every page are updated at once.

## Changing colours or fonts

Edit the variables at the top of `assets/css/content.css` (for example `--ibca-green`).

## Viewing the site on your computer

Double-click `index.html` to open it in your browser. Everything works except the
"Latest news" block of the home page, because browsers block it for files opened
from the disk. To see it too, open a terminal in this folder and run
`python -m http.server`, then visit http://localhost:8000.

## Publishing

Two PDF guides explain how to put the site online:

* *IBCA_3A_Publishing_guide_with_GitHub.pdf*: free hosting on GitHub Pages.
  Once it is set up: save your changes, then in GitHub Desktop click **Commit**
  and **Push origin**. The site is updated online about a minute later.
* *IBCA_3B_Publishing_guide_without_GitHub.pdf*: either drag and drop the folder
  on Netlify, or put everything inside WordPress (pictures in the Media Library).

`tools/build_wordpress.py` prepares the files for WordPress. Run it with `--help`
to see the options.
