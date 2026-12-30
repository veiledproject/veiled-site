# The Veiled Project's website

The website of the Veiled Project, served at `https://veiledproject.org/`
and built with [Zola](https://www.getzola.org/). The root page lists the
projects that are ready to be shown, each with a site or repository of its
own; with none listed, it shows the project's name alone.

| Path | What it is |
|------|------------|
| `config.toml` | Zola's settings, and the projects the root page lists: each with its rune word, description and links, and `listed` to show or hide its row. |
| `content/_index.md` | The root page's entry; it holds no text of its own. |
| `templates/index.html` | The root page and the loop that renders each listed project. |
| `templates/partials/policy.html` | The policy that keeps the browser from loading anything from another host. |
| `templates/404.html` | The page for an address that does not exist. |
| `static/css/site.css`, `static/css/tokens.css`, `static/css/grain.svg` | The styles, design tokens and sky texture shared by the family's websites. `site.css` imports `tokens.css`. |
| `static/css/page.css` | How the root page shows the canvas beneath the ice. |
| `static/js/page.js` | The root page's animation beneath the ice. |
| `static/` | Zola copies this directory as it is, including the icons, the web manifest and the image a shared link shows. |
| `checks/pages/files.py` | Reads the files of the built site: links, structure, metadata, the policy, and nothing loaded from another host. |
| `checks/pages/browser.mjs` | Tries the built site in Chrome, with `chrome.mjs`, and in Safari's engine, with `webkit.swift`, beside it. |
| `checks/pages/rules.json` | What the two checks need to know of this site. |
| `.github/workflows/pages.yml` | Builds and deploys the site with GitHub Actions. |
| `.github/zola/Dockerfile` | The Zola release the site is built with: its official image, pinned by digest. |
| `.github/dependabot.yml` | Proposes updates of the pinned actions and the Zola image each week, a week after their release. |
| `LICENSE-MIT`, `MAINTAINERS.md` | The licence of the site, and who maintains it. |

## How the pages are built

`zola build` writes the site to `public/`, which is never committed. The
pages are hand-written HTML in `templates/`; Zola fills in the few values
they take. Styles and scripts carry a hash of their content in their
address, so a browser never pairs a new page with an old copy of them.

Every page keeps these rules:

- **It loads nothing from another host.** No web fonts, scripts, styles,
  images or analytics from elsewhere, so that no third party learns who
  reads the page. Text uses the fonts already on the reader's system, and
  icons are drawn in the page or held in `data:` URLs. The page's
  Content-Security-Policy makes the browser refuse such a load, and the
  checks look for one.
- **It works without JavaScript.** Scripts add the animation; the text
  and the links work without them.
- **It respects reduced motion.** A reader whose system asks for less
  motion sees no animation.

## Building and checking

You need Zola, at the release named in
[`.github/zola/Dockerfile`](.github/zola/Dockerfile),
and Python 3.9 or later.

    zola build
    python3 checks/pages/files.py

The release is named in one place, that Dockerfile. To build with
exactly the image the published site uses:

    docker build --tag zola .github/zola
    docker run --rm --user "$(id -u):$(id -g)" --volume "$PWD:/site" --workdir /site zola build

`files.py` reads `public/` only. It fails on an element left open, an id
used twice, a link or a loaded file that does not exist, a page without a
language, a title or a description, a template value left unfilled, a page
without a strict Content-Security-Policy, and anything that would be loaded
from another host.

After a change to how a page looks or behaves, try it in a browser too:

    node checks/pages/browser.mjs --shots shots public

It needs Node.js 22 or later and Chrome or Chromium. At several sizes it
looks for errors, requests to other hosts, parts wider than the screen and
anything that moves while the page loads. It also tries the page without
scripts, with reduced motion, in forced colours and by keyboard, and measures
contrast. Look at the pictures it leaves in `shots/`. On a Mac with Xcode's
command line tools, `--webkit` tries Safari's engine as well.

To look at the site while you change it:

    zola serve --interface 127.0.0.1

and open `http://127.0.0.1:1111/`. Stop it with Ctrl+C when you are done.

## Publishing

`.github/workflows/pages.yml` builds the site with a pinned Zola release,
runs the checks, and deploys `public/` to GitHub Pages from Actions on
every push to `main` and on demand. The built site is never committed.

To serve it at `https://veiledproject.org/`:

1. In the repository's Pages settings, choose GitHub Actions as the source.
2. Nothing to pin by hand: the workflow's actions are pinned by commit
   hash, and Zola by the image digest in `.github/zola/Dockerfile`;
   Dependabot proposes updates of both.
3. Verify the domain for the GitHub organization, so that no other
   account can claim it for its own Pages.
4. Point the domain at GitHub Pages: `A` records for `185.199.108.153`,
   `185.199.109.153`, `185.199.110.153` and `185.199.111.153`, and `AAAA`
   records for `2606:50c0:8000::153`, `2606:50c0:8001::153`,
   `2606:50c0:8002::153` and `2606:50c0:8003::153`. Check these against
   GitHub's documentation at the time.
5. Set the custom domain in the Pages settings, and turn on HTTPS once
   GitHub has issued the certificate.

`veiledproject.com` and `veiledproject.net` forward to
`veiledproject.org` at the registrar; GitHub Pages serves one domain per
repository.

## Trademarks

The MIT licence covers this site's code and text, not the names and marks
it shows. curl is a registered trademark of Daniel Stenberg. The GitHub
mark is a trademark of GitHub, Inc., drawn from its Octicons (MIT).

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

MIT: see [LICENSE-MIT](LICENSE-MIT).

Maintainers: see [MAINTAINERS.md](MAINTAINERS.md).
