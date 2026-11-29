# Budget

A payday budget app for people paid on a schedule: plan each payday, tick off what you move, and watch your accounts, savings goals and debts update together.

**Live app:** https://diyel08.github.io/diy-budget-app/

It runs in the browser and installs to the Home Screen like a native app. There is no account and no server: everything you enter stays on your device.

---

## What it does

### Payday
- **Plan** your net pay, bills, debts and savings once. The plan shows what stays in your main account after everything is set aside, and roughly how much that leaves per day until the next payday.
- **Checklist** on payday: tick each item as you move the money. Only ticked items count, and each tick moves money between your accounts. Items you will not pay this time can be skipped for that payday only.
- **History** keeps every payday, with a search across items, amounts and dates.
- **Pay schedule:** twice a month (any two days), monthly, every two weeks, or weekly. Every date and total follows it.
- **Bills can start on a date** (for example, a new split that begins on the 15th) and can be marked as savings rather than a cost.

### Money
- **Accounts with sub-accounts** (for example, one bank holding several savings pockets), in pesos or US dollars, with the exchange rate fetched automatically.
- **Deposit, withdraw and transfer**, each recorded in the payday log, with Undo.
- **Savings goals linked to real accounts:** pick which accounts hold a goal and its progress updates on its own.

### Debts
- **Debts paid from each payday**, with the number of payments left and a payoff date.
- **Due-date trackers** for installments. A debt and a tracker with the same name stay in sync: ticking it in the checklist marks it paid in both.
- **Extra payments on the principal:** finish sooner or lower each payment, with a preview before you confirm and Undo afterwards.

### Everywhere
- Renaming an account, debt or bill updates every goal, tracker and past entry that refers to it.
- Light, dark and automatic themes.
- Hide amounts with one tap.
- A short setup guide for first-time users.

---

## On phone and desktop

| | Phone | Desktop |
|---|---|---|
| Navigation | Bottom tab bar | Icon rail on the left |
| Delete | Swipe a row left | Hover a row and click the bin, right-click, or press Delete |
| Reorder | Hold a row and drag | Drag the grip, right-click, or press Alt + ↑ / ↓ |
| Editors | Bottom sheets | Centered dialogs |
| Search | | Ctrl + K (or /) for accounts, goals, debts, paydays and commands |
| Shortcuts | | 1–5 for pages, N for Add new, H to hide amounts |

Every action is also available as a button inside its editor (Move up, Move down, Delete), so nothing depends on a gesture alone.

On large monitors the app picks a comfortable size once per device. Browser zoom (Ctrl + / −) works normally, and the size can be changed in Settings › Display.

---

## Your data

- Stored in this browser on this device only (localStorage). Nothing is sent anywhere.
- Phone and computer keep **separate** copies. To move data between them, use **Settings › Export all data** on one and **Import backup** on the other.
- Export a backup regularly. Clearing the browser's site data erases the app's data. A dot on Settings reminds you when the last backup is more than 14 days old.
- Restore and Erase can be undone right after.

---

## Install

- **iPhone / iPad (Safari):** Share › Add to Home Screen.
- **Android, Windows, Mac (Chrome or Edge):** Settings › Install as an app, or the install icon in the address bar.

After the first visit the app works offline.

---

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `style.css` | Layout, colors, themes |
| `script.js` | All logic: calculations, storage, gestures |
| `sw.js` | Offline support (service worker) |
| `manifest.webmanifest` | Name, icons and standalone display for installing |
| `icons/` | App icons |

Built with plain HTML, CSS and JavaScript. No frameworks, no build step and no third-party libraries. The only outside request is the USD to PHP exchange rate.

### Updating

Upload `index.html`, `style.css`, `script.js` and `sw.js` **together**; the version number inside them must match. Then open **Settings › Clear cache and update** (or press Ctrl + Shift + R on a computer). Saved data is not affected.

---

## Limitations

- No sync between devices yet (Export and Import instead).
- No notifications when the app is closed. iPhone limits these for web apps.
- Amounts are in Philippine pesos, with US dollar accounts converted for totals.

---

Designed and maintained by **Diyelo Dulay** · [diyelodulay@gmail.com](mailto:diyelodulay@gmail.com) · [GitHub](https://github.com/Diyel08)
