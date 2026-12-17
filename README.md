# Free Learning Tech Tree (Chrome extension)

An alternative front end to Khan Academy: every course laid out as a video-game style tech tree, with foundational skills branching into more advanced ones. Your Khan Academy mastery progress syncs into the tree automatically while you browse khanacademy.org.

## Quick practice links
On Khan Academy's end-of-practice, quiz and test summary, every skill in **Skill level changes** that isn't Mastered yet becomes clickable and opens that skill's practice. Ctrl/Cmd-click opens it in a new tab.

## Fading answer banners
On Khan Academy exercises, the "Not quite yet... / Show a step" and "Way to go!" popups that appear after Check no longer need closing. Their text shows as a banner at the top of the screen that ignores the mouse and fades out after about two seconds, and focus stays on the answer box (wrong) or the Next question button (right), so you can keep going with Enter. Hints stay available from Khan's Hints button. Turn it off in the tree's Sync panel.

## Install
1. Download or clone this repo.
2. Open `chrome://extensions` and turn on Developer mode.
3. Click "Load unpacked" and pick this folder.
4. Click the extension icon to open the tree.

## Updating without losing your progress
Chrome deletes everything an extension has saved (ticked courses, skill levels, synced Khan progress) when you click **Remove**. So to update:

1. Replace the files in the **same folder** you loaded the extension from with the new ones.
2. On `chrome://extensions`, press the **reload** arrow on the Free Learning Tech Tree card.

Never use **Remove** to update. If you need to remove or move the extension, open the tree and use **Backup → Save backup file** first, then **Restore from file…** after reinstalling.

## Backup and restore
The **Backup** button saves all progress to a JSON file: courses you ticked, skill levels, add-on choices, and the levels and settings synced from Khan Academy. Restoring can either **merge** the file into what's already there (every tick is kept, and each skill keeps its higher level) or **replace** it.

Manifest V3, plain JS, no build step. Independent project, not affiliated with or endorsed by Khan Academy.

## Add-on courses
Khan Academy runs out around early university level, so the tree can keep going with courses from **MIT OpenCourseWare**, **edX**, **FutureLearn** and **Codecademy** (about 300 in total). Switch each provider on or off with the **Add-ons** button.

- Add-on courses have dashed borders and hang off the Khan courses they build on, with prerequisites between them. They unlock the same way as Khan courses.
- Every add-on course is labelled **Free**, **Free to audit** / **Free, limited**, or **Paid**; its panel says exactly what is free and what costs money (prices checked December 2026).
- A gold ⇄ badge means a course covers much of the same material as another one (on Khan or another provider). Select it to see dashed gold lines to its twins.

The course list lives in `addons.js`.

## Privacy
Everything stays in your browser: no servers, analytics or remote code, and the only site the extension talks to is khanacademy.org. See the [privacy policy](https://xsvo.github.io/khan-tech-tree/privacy.html) (source in `docs/privacy.html`).

## Chrome Web Store release
- `sh tools/build-store-zip.sh` builds the upload zip in `dist/` (only the files the extension needs, `manifest.json` at the root).
- `store/` has the listing text, images, privacy-tab answers and step-by-step submission notes (`store/SUBMITTING.md`).
- `docs/` is the GitHub Pages site (home page and privacy policy).
