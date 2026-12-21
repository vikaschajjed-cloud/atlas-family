# Atlas · Family planner

[Open Atlas](https://vikaschajjed-cloud.github.io/atlas-family/)

Atlas brings your calendar, tasks, habits, goals, wellness logs, food diary, notes and history together in an installable web app. Each invited person has a separate planner. You can open the site in Chrome or Safari without a ChatGPT or GitHub account.

## Join the family

1. Open your personal invitation link. Each link works for one person and expires after 24 hours.
2. Choose a username and a 4–8 digit PIN. Set up your goals and habits.
3. Save your personal recovery code privately. On a new device, choose **Use recovery code** to connect your existing planner.

You can add Atlas to your home screen from the Chrome menu on Android or the Safari Share menu on iPhone. If the installed app opens separately after you joined, use your recovery code there.

## What's new in v2

- **Invite family** — The administrator can open **Settings → Invite family**, then choose **Share link** or **Copy link**. Send a fresh link privately to each person. Anyone who receives an unused link can claim it.
- **Update now** — When a new version is ready, tap **Update now** to reload Atlas. You can also use **Settings → Check for updates**. Finish syncing changes before updating.

If you are upgrading from the first version, open Atlas online, close all Atlas tabs and installed windows, then reopen the app. Keep your browser data intact.

## Publish a website update

1. Extract the latest Atlas PWA release ZIP.
2. Open [Upload files](https://github.com/vikaschajjed-cloud/atlas-family/upload/main) on the main branch. Drag the extracted files directly into the repository root, with index.html and sw.js at the top level. Keep the filenames unchanged.
3. Review the changed files and commit them together to main. Keep the existing .nojekyll and README.md if the file picker omits them.
4. Wait for [GitHub Pages deployment](https://github.com/vikaschajjed-cloud/atlas-family/actions) to finish, then open Atlas and check for updates.

Every release should include its matching sw.js so installed copies can detect changed files. The website URL stays the same. Changes to the private sync service may require a separate Google Apps Script deployment.

## Keep personal data private

This repository is public. Publish only the website files and public documentation. Keep the sync script, private spreadsheet, source backups, exports, invitation links, PINs and recovery codes out of GitHub.

Atlas.gs.txt is an optional monthly reporting helper for a separate spreadsheet containing a CSV export. Keep the private family sync project separate.
