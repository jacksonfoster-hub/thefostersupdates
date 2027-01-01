# The Fosters

The site at https://thefostersupdates.org. `index.html` is the page, `posts.json` holds the letters, and `img/` holds the photos.

Each entry in a letter's `paras` is `[kind, content]`: `p`, `h`, `sh`, `li`, `toc`, `q` (quote) or `img` (`{src, alt, w, h}`). Text is a string, or a list of strings and `{t, b, href}` pieces for bold words and links. Link to another letter with `#post-<id>`.
