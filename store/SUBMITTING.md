# Publishing on the Chrome Web Store, step by step

Only you can do these steps: they need your Google sign-in, a one-time payment and 2-Step Verification.
Everything to upload or paste is ready in this folder.

| What | Where |
|---|---|
| Upload package | `free-learning-tech-tree-1.4.0.zip` (rebuild any time with `sh tools/build-store-zip.sh`) |
| Listing text and images | `LISTING.md`, `images/` |
| Privacy tab answers | `DASHBOARD.md` |
| Privacy policy page | `docs/privacy.html`, served by GitHub Pages |

## 1. Put the privacy policy online (5 minutes)
1. Merge the store-release pull request into `main` (it sits on top of the earlier stacked PRs, so merge those first, or merge this one and it brings them along).
2. On GitHub open the repo **Settings → Pages**. Under **Build and deployment** pick **Deploy from a branch**, branch **main**, folder **/docs**, and **Save**.
3. After a minute, check that https://xsvo.github.io/khan-tech-tree/privacy.html opens.

## 2. Register as a Chrome Web Store developer (once)
1. Make sure the Google account you want to publish under has **2-Step Verification** turned on (myaccount.google.com → Security). Google requires it to publish.
2. Go to https://chrome.google.com/webstore/devconsole and sign in with that account.
3. Accept the developer agreement and pay the **one-time registration fee** (US$5 at the time of writing; the page shows the current amount).
4. In **Account**:
   - **Publisher display name**: for example your name, or "Free Learning Tech Tree". Don't use "Khan Academy" or another provider's name in it.
   - **Contact email**: this is shown publicly on your store listing. Use an address you are happy to show (a separate alias works) and verify it from the email Google sends.
   - **Trader / non-trader declaration** (EU law): if this is a free hobby project and you are not running it as a business, pick **non-trader**. Traders must publish an address and phone number.
   - Note: the account email can't be changed later without moving to a new developer account.

## 3. Upload the extension
1. In the dashboard click **New item** and upload `free-learning-tech-tree-1.4.0.zip`.
2. **Store listing** tab: paste the fields from `LISTING.md` and upload the images from `images/`.
3. **Privacy** tab: paste from `DASHBOARD.md` (single purpose, a justification per permission, "No" for remote code, the data boxes to tick, the three certifications, privacy policy URL).
4. **Distribution** tab: Free, all regions. Choose **Public**, or **Unlisted** if you want to try it through a link before anyone can find it.
5. Click **Submit for review**. You can tick "publish automatically after approval" or publish by hand later.

Review usually takes from a day to a few weeks. You'll get an email either way. If it's rejected, the email names the policy; send it to me and I'll fix it.

## 4. After it's published: move your own progress across
The store version gets a different extension ID from your unpacked copy, so it starts with an empty tree.
1. In your **current** (unpacked) tree, press **Backup → Save backup file**.
2. Install the store version, open it, **Backup → Restore from file…**, pick the file.
3. Then switch off or remove the unpacked copy at `chrome://extensions`, so the two don't both sync and both refresh in the background.

## 5. Publishing updates later
1. Raise `"version"` in `manifest.json` (for example 1.4.0 → 1.4.1). The store refuses a package with the same or a lower version.
2. Run `sh tools/build-store-zip.sh`.
3. In the dashboard open the item → **Package → Upload new package**, then **Submit for review**. Users get the update automatically, and their progress is kept.

## Review risks to know about
- **Name and trademark.** "Free Learning Tech Tree" names no one else's brand, which removes the main trademark risk. The description still names Khan Academy and the other providers, only to say what the extension works with, and the listing, the tree page and the website say it is not affiliated with any of them. Keep their logos and colours out of the icon and images.
- **"Free" in the name.** The store rejects misleading names. The extension itself is free, but some add-on courses are paid, so the listing says so plainly and every paid course is labelled Paid with its price. If a reviewer still objects, the fallback is a name without "Free".
- **The background refresh** opens about 90 Khan Academy pages in a minimised window. It is now off by default: it runs when the user presses "Refresh all courses now", or every 12 hours only if they switch that on in Khan sync. It is explained in the permission justification and the privacy policy.
- **Reading Khan Academy's data requests.** `inject.js` wraps `fetch`/`XMLHttpRequest` on khanacademy.org to copy Khan's own progress responses. It only looks at `/api/internal/graphql/` responses and sends nothing off the device. That is stated in the host permission justification; be ready to repeat it if asked.
- Khan Academy's terms discourage automated access to its site. The extension only loads pages as the signed-in user would, at a low rate, but it's worth knowing.
