# Contributing

Thank you for helping with the website. A change is welcome when it keeps
the rules in [README.md](README.md): nothing loaded from another host,
and pages that work without JavaScript and with reduced motion. The site
is built with Zola, at the release named in
[`.github/zola/Dockerfile`](.github/zola/Dockerfile).

## Making a change

1. Edit the HTML in `templates/`. Put styles specific to this site in
   `static/css/page.css` and edit the animation in `static/js/page.js`.
   Keep `static/css/site.css` and `static/css/tokens.css` identical across
   the family's sites.
2. Run `zola serve --interface 127.0.0.1` and look at the page at a wide
   and a narrow window, and with your system set to reduce motion.
3. Run `zola build`, then `python3 checks/check.py` from the repository's
   root. It must report no problems.

## Writing

Write plain, direct English. Say what the software does, as its own
documentation says it, and claim nothing it does not do. Avoid marketing
words such as "powerful", "seamless" or "robust", and exclamation marks.

A page that names Tor follows the Tor Project's trademark policy: the
notice "Tor is a trademark of The Tor Project; all rights reserved.", a
link to <https://www.torproject.org>, a line saying the project is not
endorsed or sponsored by, or affiliated with, the Tor Project, and the
™ mark on the first mention of Tor.

## Adding a project

Each project's site lives in a repository of its own, named
`<project>-site` and served at the project's own domain. Add a
`[[extra.projects]]` entry in `config.toml` with the full address of its
site or repository. Entries appear in file order. Set `listed = false`
to hide the row or `listed = true` to show it.
