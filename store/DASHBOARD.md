# Privacy practices tab: answers to paste

## Single purpose description
Shows Khan Academy courses (and optional free and paid courses from other providers) as an interactive tech tree, a map of which courses lead to which, and keeps it updated with the user's own Khan Academy progress so they can see what to learn next.

## Permission justifications

**storage**
Saves the user's tree on their own device: courses they ticked as complete, skill levels read from Khan Academy, which add-on course providers are switched on, and settings. Nothing is sent off the device.

**alarms**
Schedules the optional background progress refresh about every 12 hours. It is off by default and only runs if the user switches it on in the extension's Khan sync panel. Progress also updates without it, whenever the user browses Khan Academy.

**Host permission: https://www.khanacademy.org/***
The extension's only purpose is showing the user's Khan Academy progress. Content scripts on khanacademy.org read the user's mastery levels and quiz/test results from the data Khan Academy's own page loads (its /api/internal/graphql responses and skill labels on the page), and make not-yet-mastered skills on Khan's practice summary clickable. When the user presses "Refresh all courses now" (or has switched on the 12-hour refresh, which is off by default), the extension opens Khan Academy course pages in a minimised window so those pages load the latest progress. No other site is accessed.

**Remote code**
No, I am not using remote code. All JavaScript, fonts and data are packaged in the extension.

## Data usage (tick these boxes)
Tick:
- **Website content**: the extension reads the user's progress data (skill mastery levels, quiz and test scores) from khanacademy.org pages.
- **Web history**: a local diagnostics log keeps the paths of the last 20 Khan Academy pages that sent progress data (for troubleshooting the sync). Only khanacademy.org paths, stored on the device.

Leave unticked: Personally identifiable information, Health information, Financial and payment information, Authentication information, Personal communications, Location, User activity.

Tick all three certifications:
- I do not sell or transfer user data to third parties, outside of the approved use cases
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose
- I do not use or transfer user data to determine creditworthiness or for lending purposes

## Privacy policy URL
https://xsvo.github.io/khan-tech-tree/privacy.html

(Live once GitHub Pages is switched on, see SUBMITTING.md step 1.)

## Distribution tab
- Visibility: Public (or Unlisted to test with a link first)
- Regions: All regions
- Pricing: Free
