# Contributing

Issues and pull requests in this repository are open to its
collaborators only. A change is welcome when it keeps
the rules in [README.md](README.md): nothing loaded from another host,
and pages that work without JavaScript and with reduced motion. The site
is built with Zola, at the release named in
[`.github/zola/Dockerfile`](.github/zola/Dockerfile).

The Veiled Project's
[code of conduct](https://github.com/veiledproject/.github/blob/main/CODE_OF_CONDUCT.md)
applies here.

## Making a change

1. Edit the HTML in `templates/`. Put styles specific to this site in
   `static/css/page.css` and edit the animation in `static/js/page.js`.
   Keep `site.css`, `tokens.css` and `grain.svg` in `static/css/`
   identical across the family's sites.
2. Run `zola serve --interface 127.0.0.1` and look at the page at a wide
   and a narrow window, and with your system set to reduce motion.
3. Run `zola build`, then `python3 checks/pages/files.py` from the repository's
   root. It must report no problems. After a change to how a page looks
   or behaves, run `node checks/pages/browser.mjs --shots shots public` too,
   and look at the pictures.

## Writing

Write plain, direct English. Say what the software does, as its own
documentation says it, and claim nothing it does not do. Avoid marketing
words such as "powerful", "seamless" or "robust", and exclamation marks.

A page that names Tor follows the Tor Project's trademark policy: the
notice "Tor is a trademark of The Tor Project; all rights reserved.", a
link to <https://www.torproject.org>, a line saying the project is not
endorsed or sponsored by, or affiliated with, the Tor Project, and the
™ mark on the first mention of Tor.

## Commit messages

Begin the first line with the area the change touches, then say what the
change does, in the imperative and lowercase, with no full stop and
within about 72 characters: `scene: slow the drift of the fog`. A change
to the whole site names no area. After a blank line, explain why, where
the first line does not say it. A pull request's title takes the same
form, since a squash merge makes it the commit's first line.

| Area | What it covers |
|------|----------------|
| `page` | The markup and text in `templates/` and `content/`. |
| `projects` | The list of projects in `config.toml`. |
| `style` | `static/css/`. |
| `scene` | The animation in `static/js/page.js` and its styles. |
| `icons` | The favicons, icons and web manifest in `static/`. |
| `checks` | `checks/`. |
| `ci` | The workflow in `.github/workflows/`. |
| `deps` | The pinned actions and the Zola image; Dependabot uses this area. |
| `docs` | README.md, CONTRIBUTING.md and MAINTAINERS.md. |

## Adding a project

Each project's site lives in a repository of its own, named
`<project>-site` and served at the project's own domain. Add a
`[[extra.projects]]` entry in `config.toml` with the full address of its
site or repository. Entries appear in file order. Set `listed = false`
to hide the row or `listed = true` to show it.
