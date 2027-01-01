# Handoff

Last updated 2026-12-30. Site: https://taresa.github.io (repo Taresa/taresa.github.io, public).

## State

- Live and current with the Trailhead Club card, including its "View the code" link (PRs #2 and #4). PR #5 then tightened the copy, including a new headline. The live page was checked with `curl` on 2026-12-28. PR numbers restarted after the history rewrite.
- `main` was force-pushed with rewritten history. Clones made before that still have old branches and commits; do not push them back.
- Static site on GitHub Pages: `index.html`, `styles.css`, `main.js`, `assets/`. No build step.
- `PRODUCT.md` and `DESIGN.md` were updated on 2026-12-22 to match the live site. `_config.yml` keeps them and this file out of the published site.

## What is on the page

- Hero with WebGL ribbon, couch-free portrait, and two metric chips ($34B utility bills processed annually, 25% of the Fortune 500).
- Five career stories, each with a logo row. Itron has a scrolling strip of eight utilities.
- Projects: Save the Noms (dispatcher screenshot) and Trailhead Club (front page screenshot).
- How I lead, Teaching and speaking, Outside of work, footer with the logo ownership note.
- LinkedIn and resume links open in a new tab.

## Rules from Taresa

- No email address or phone number anywhere, including the resume PDF.
- Claim only what Taresa has supplied. Do not invent testimonials or case studies.
- Publish only when Taresa says to. She confirms each commit, PR and merge.
- Run Humanizer on new copy before showing it.
- Her private email is for attribution only. Never send it to outside services.

## How to publish

Branch from origin, so a stale local `main` does not matter:

```
git checkout -B <name> origin/main
# edit, commit
git push -u origin <name>
gh pr create
gh pr merge <N> --merge
```

Wait about 75 seconds, then `curl` the live page to confirm. Commit trailer: `Co-Authored-By: <model in use> <noreply@anthropic.com>`. PR body trailer: `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.

Visual checks: `.impeccable` launcher (`.../impeccable/4.13.16/skills/impeccable/scripts/impeccable`) with `shot` and `detect`. `detect` currently reports only advisory palette notes.

## Known caveats

- Itron logo is the itron.com SVG. The PNG Taresa pasted could not be used; it arrived truncated.
- Consumers Energy (171x50) and Glendale Water and Power (151x115) logos are small screen captures with their background colors. They look soft if enlarged. Better files would help.
- CenterPoint's logo is recolored from white to navy (#1c2b4a). PG&E's is only 95x100.
- "NG Impact" was taken to mean ENGIE Impact. Taresa supplied that logo, which confirmed it.
- The live page has not been viewed in a browser since the logos went out. Desktop and mobile were checked locally only. Not tested on a physical phone.
- The Itron utility list is Taresa's own choice. Nothing on the page claims Itron's full customer list.
- LinkedIn URL (`/in/taresa`) was never opened to confirm it.

## Other repos

- `Taresa/learning-log`: entries `session-01` to `session-08`. Session 08 covers the photo cleanup and Mountaineers. It has no entry for the logos, the utilities strip or the learning log link removal. The site no longer links to the log.
- `Taresa/save-the-noms`: made public with Taresa's approval.
- `Taresa/Taresa` (profile README): matches the site, including Trailhead Club (updated 2026-12-27). It links the Trailhead Club code too.
- `Taresa/mountaineers`: the Trailhead Club demo. It is public and Taresa has decided it stays public. The site and profile link its live demo and code.
- The club's real site is separate work in the Spokane Mountaineers GitHub organization.

## Photo

The portrait was matted locally with an ONNX model and never uploaded. The scratch scripts were in a temp folder and are not in the repo.
## Open ideas, none requested

- Update the `Taresa/mountaineers` description and website field on GitHub. They still say Spokane Mountaineers and point to the old address.
- The Trailhead Club demo has AI turned on, so visitor use costs money. Decide whether to keep it on or cap it.
- Add a session 09 entry to the learning log.
- Replace the two low-resolution utility logos.
- View the live page once on a phone.
