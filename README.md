# Atlas · Family planner

[Open Atlas](https://vikaschajjed-cloud.github.io/atlas-family/) · [Update an installed copy](https://vikaschajjed-cloud.github.io/atlas-family/update.html)

Atlas brings your calendar, tasks, habits, goals, wellness logs, food diary, notes and history together in an installable web app. Each invited person has a separate planner. You can open the site in Chrome or Safari without a ChatGPT or GitHub account.

## Atlas v8

Daily steps now fills the right column on Today. On wider screens, Wellness aligns steps, water and sleep in a single row and shows progress toward your targets. The phone layout keeps the compact controls.

## Atlas v7

Daily steps in Wellness and Today use your personal step target. Tap a preset to add a walk or use Other for any amount. Choose Set total for a reading from your watch, or drag the mountain trail and confirm. Steps above the target count. Undo reverses the last saved change. Logging steps is manual and independent of habits.

## Atlas v6

Dashboard opens with a local sky. Tap the sky icon to preview the other times of day. Open any summary to see its details, or pick a consistency square to review that date.

Your forest grows from dated records. Earn up to 10 XP daily. A sapling takes 7 days and 50 XP, a fruit tree 30 days and 210 XP, and a forest 365 days and 2,560 XP. Missing days never resets progress. Use the arrows to preview stages.

Breathe in Wellness offers optional offline sound. Keep the app open for the session. Completed sessions appear in History under Timers.

## Atlas v5

- **Today** opens with a moving mountain scene and quick entry. Tap the rings for your daily insights. The phone dock includes a central + for tasks, meals and other entries.
- **Year** shows one tile per date. Drag the helix to rotate it, switch to Orbit or Wall, or use the slider, date picker or month labels. The wall runs January through December, Monday first. Switch Months to Activity to find days with entries. Open day takes you to the date you selected.
- **Goal map** starts with an existing goal. Add up to eight focus areas, each with eight actions. Tap a focus to open it. Press an action to complete it for the selected day. Tap again to reopen it. On a small screen, tap a group in the overview to zoom in. The calendar button beside an action creates a linked task. Task completion, action completion and the numeric goal total are separate. Use Log progress for the total.
- **Focus timer** opens from the clock icon. Choose a duration, switch between sunset and night, or minimise the session while you work. A finished timer appears in History. Use Phone alerts for reminders outside the app.
- **Settings → Reduce motion** limits animation. Atlas also follows your device’s reduced motion preference.
- **Try test mode** uses temporary examples. New personal planners still start empty.

Version 6 uses the same family sync deployment as version 4. Leave your Google Sheet and Apps Script in place. Save pending changes on all devices and update each installed copy. Keep the ZIP files, demo and source code out of the public repository. The additional art and font files must be uploaded with the app. DM Sans is bundled under the SIL Open Font License.

## Update an older installation

If the login screen includes a six-character account suffix or Settings has no update button, use the [Atlas updater](https://vikaschajjed-cloud.github.io/atlas-family/update.html). Open it on the same phone in Atlas or the browser you used to install it. Tap **Update Atlas**. When it confirms the new version, open Atlas and use your existing PIN. Finish saving and close any older windows that are still open. Keep your app and browser data intact.

Version 5 displays the version number on the unlock screen and in Settings. If the phone cannot verify your role, check your connection and tap **Retry**.

## Manage family

The administrator can open **Settings → Manage family** on a connected device.

- **Members** shows the administrator, active members, disabled members and join dates. Disabling access stops cloud access. Saved offline copies and scheduled reminders may remain. Reactivate to restore access to the same planner.
- **Pending** lists unused links by recipient, creation time and expiry. Add a private label to an older link, resend a replacement, or revoke it. Resending invalidates the old link. Share the replacement yourself.
- **Past links** includes expired and revoked invitations. An expired invitation can be replaced.
- **Join notifications** appear on the next sync. To receive alerts while Atlas is closed, set up and enable Phone alerts, then enable join alerts in Manage family. The optional ntfy message contains no member names.

New members choose a username that the administrator can see at registration. Names are self-reported. Older accounts can be labelled by the administrator. Labels are private to the administrator and do not verify who received a link. The directory does not display planner entries, PINs or recovery codes.

## Join the family

1. Open your personal invitation link. Each link works for one person and expires after 24 hours.
2. Choose a username and a 4–8 digit PIN. Set up your goals and habits.
3. Save your personal recovery code privately. On a new device, choose **Use recovery code** to connect your existing planner.

You can add Atlas to your home screen from the Chrome menu on Android or the Safari Share menu on iPhone. If the installed app opens separately after you joined, use your recovery code there. Find it on your existing device under **Settings → Storage & export → Connect another device**.

## Invitations and updates

- **Invite family** — The administrator can open **Settings → Invite family**, then choose **Share link** or **Copy link**. Send a fresh link privately to each person. Anyone who receives an unused link can claim it.
- **Update now** — When a new version is ready, tap **Update now** to reload Atlas. You can also use **Settings → Check for updates**. Finish syncing changes before updating.

## Publish a website update

1. Extract the latest Atlas PWA release ZIP.
2. Open [Upload files](https://github.com/vikaschajjed-cloud/atlas-family/upload/main) on the main branch. Drag the extracted files directly into the repository root, with index.html and sw.js at the top level. Keep the filenames unchanged.
3. Review the changed files and commit them together to main. Keep the existing .nojekyll and README.md if the file picker omits them.
4. Wait for [GitHub Pages deployment](https://github.com/vikaschajjed-cloud/atlas-family/actions) to finish, then open Atlas and check for updates.

Every release should include its matching sw.js so installed copies can detect changed files. The website URL stays the same. Changes to the private sync service may require a separate Google Apps Script deployment.

## Keep personal data private

This repository is public. Publish only the website files and public documentation. Keep the sync script, private spreadsheet, source backups, exports, invitation links, PINs and recovery codes out of GitHub.

Atlas.gs.txt is an optional monthly reporting helper for a separate spreadsheet containing a CSV export. Keep the private family sync project separate.
