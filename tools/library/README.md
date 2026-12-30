# AXIOM Library builder

These scripts make the books in `books/` and the catalogue in `js/axl-cat.js`.
They are not part of the website (`.vercelignore` keeps this folder off the site).

You need Python 3 with `beautifulsoup4`, `lxml`, `pillow` and `latex2mathml`:

    pip install beautifulsoup4 lxml pillow latex2mathml

## Files
- `books.py`: the book list, as (id, Project Gutenberg number, shelf, options).
- `meta1.py` … `meta4.py`: title, author, year, and the Russian and Uzbek titles, plus a one-line description in EN/RU/UZ for every book. Format: `id|Title|Author|Year|RU title|UZ title|EN|RU|UZ`.
- `convert.py`: turns one Gutenberg HTML file into the reader's format. It handles chapters, contents, footnotes, maths and pictures.
- `fetchall.py`: downloads the HTML of every listed book into `raw/`.
- `prefetch_imgs.py`: downloads the pictures of illustrated books into `imgcache/`.
- `build.py`: converts books into `../../books/<id>.json.gz`. Give ids to build only those, and add `--force` to rebuild.
- `gen_cat.py`: writes `../../js/axl-cat.js`. It downloads Gutenberg's catalogue (`pg_catalog.csv`) the first time.
- `built.json`: stats from the last build (words, size, pictures), which `gen_cat.py` reads.

## Add a book
1. Check the rule: the book is public domain in the US, **and every author, translator, editor and writer of an included introduction or notes died before 1956**. Look at the book's own title pages, not only Gutenberg's catalogue: introductions and notes are often by someone else.
2. Add a line to `books.py` and to one of the `meta*.py` files. In the Uzbek text use ʻ (U+02BB) and ʼ (U+02BC).
3. Run:

       python3 tools/library/fetchall.py
       python3 tools/library/prefetch_imgs.py      # only if the book is illustrated
       python3 tools/library/build.py <id>
       python3 tools/library/gen_cat.py

4. Open the book in the app, check that it starts at the first chapter and that pages fit, then raise `CACHE` in `sw.js`.

## Options in books.py
- `img`: keep pictures. `maxImg`: the most pictures to keep. `imgW`: maximum picture width. `q`: WebP quality.
- `start` / `end`: regex for the first / last block to keep.
- `startAt`: regex for the contents entry where reading starts.
- `cut`: a list of (from-heading, to-heading) regex pairs. Each removes everything from the first heading up to, but not including, the second. Use it for introductions or notes by people who died too recently.
- `drop`: CSS selectors to remove. `dropHead`: regex of section headings to skip.
