# Khan Academy Tech Tree (Chrome extension)

An alternative front end to Khan Academy: every course laid out as a video-game style tech tree, with foundational skills branching into more advanced ones. Your Khan Academy mastery progress syncs into the tree automatically while you browse khanacademy.org.

## Quick practice links
On Khan Academy's end-of-practice, quiz and test summary, every skill in **Skill level changes** that isn't Mastered yet becomes clickable and opens that skill's practice. Ctrl/Cmd-click opens it in a new tab.

## Install
1. Download or clone this repo.
2. Open `chrome://extensions` and turn on Developer mode.
3. Click "Load unpacked" and pick this folder.
4. Click the extension icon to open the tree.

## Updating without losing your progress
Chrome deletes everything an extension has saved (ticked courses, skill levels, synced Khan progress) when you click **Remove**. So to update:

1. Replace the files in the **same folder** you loaded the extension from with the new ones.
2. On `chrome://extensions`, press the **reload** arrow on the Khan Tech Tree card.

Never use **Remove** to update. If you need to remove or move the extension, open the tree and use **Backup → Save backup file** first, then **Restore from file…** after reinstalling.

## Backup and restore
The **Backup** button saves all progress to a JSON file: courses you ticked, skill levels, add-on choices, and the levels and settings synced from Khan Academy. Restoring can either **merge** the file into what's already there (every tick is kept, and each skill keeps its higher level) or **replace** it.

Manifest V3, plain JS, no build step. Not affiliated with Khan Academy.

## Add-on courses
Khan Academy runs out around early university level, so the tree can keep going with courses from **MIT OpenCourseWare**, **edX**, **FutureLearn** and **Codecademy** (about 300 in total). Switch each provider on or off with the **Add-ons** button.

- Add-on courses have dashed borders and hang off the Khan courses they build on, with prerequisites between them. They unlock the same way as Khan courses.
- Every add-on course is labelled **Free**, **Free to audit** / **Free, limited**, or **Paid**; its panel says exactly what is free and what costs money (prices checked December 2026).
- A gold ⇄ badge means a course covers much of the same material as another one (on Khan or another provider). Select it to see dashed gold lines to its twins.

The course list lives in `addons.js`.
