# Notes for agents working on the Studio apps

Read this first, then the README of the repo you are in. The design and wording rules live in `README.md` here (Studio Core) and apply to every app.

## The repos

| Repo | What it is | Published at | Core `?v=` | App version |
|---|---|---|---|---|
| Studio-core | Shared UI (`1/studio.css`, `1/studio.js`, `1/icons.js`), rules, icon set | GitHub Pages | — | 1.20.2 |
| Grade *(app **Sketch**)* | Sketch: grading drawing plates from Moodle (pdf.js inside) + Moodle bookmark tools | GitHub Pages `…/Grade/` | 1.20.1 | 4.23.0 |
| Check | Indicator over Arabic text PDFs: whom to review (pdf.js inside) | GitHub Pages | 1.20.2 | 2.14.1 |
| Marks *(app **Grade**)* | Grade: the grade sheet, Firestore | Firebase Hosting `marks-512a7.firebaseapp.com` (push to `main` deploys) | 1.20.2 | 2.11.2 |
| Organize | Calendar, tasks, notes | GitHub Pages | 1.20.2 | 3.5.2 |
| marks-bus (private) | Data channel for assistant marks (owned by Grade, ex-Marks), read and written with `Studio.ghFile/ghPut(…, 'marks-bus')` | — | — | — |
| organize-inbox (private) | Data channel, no code: `inbox.json` (op batches for Organize), `notes.json` (user change notes from every app), `state.json` (Organize backup) | — | — | — |
| Moodle | **Retired.** Its two files live on in Sketch (repo `Grade`) | — | — | — |

## App names (user decision 2026-12-11, final names 2026-12-12)

| New name | Was | What it is | Repo today |
|---|---|---|---|
| **Grade** | Marks | Grade sheet (table of marks), owner only | `Marks` |
| **Sketch** | Grade | Drawing and correcting plates from Moodle | `Grade` |
| **Check** | — | Text PDF indicator | `Check` |
| **Organize** | — | Calendar, tasks, notes | `Organize` |
| **Design** | (planned «Draw») | Planned, not built | — |
| **Build** | (planned 3D app) | Planned 3D app, not built; plan includes sun-path (solar) analysis (user 2026-12-12) | — |
| **Animate** | — | Planned, not built | — |

The handoff log below keeps the old names (history): before 2026-12-11 «Grade» there means Sketch and «Marks» means Grade.

### Renaming plan
- **Step 1 (done 2026-12-11):** names the user sees only: titles, `manifest.webmanifest`, `Studio.init({app})`, UI text, READMEs, AGENTS.md, the deploy workflow name. Nothing that breaks: repos, URLs, Firebase project, storage keys (`marks-*`, `grade-bus`, `plates-*`), Grade's cache prefix (`marks-`), data files (`marks-index.json`, `marks-in.json`, `marks-bus`) and batch fields keep their names. Grade shows old batches `from:'Grade'` as «Sketch».
- **Step 2 (later, when the user chooses):** rename repo `Grade` → `Sketch` first, then `Marks` → `Grade` (GitHub needs the name free). Before it, the user backs up Sketch on the home screen (≡ → backup), because the URL moves from `…github.io/Grade/` to `…github.io/Sketch/` and a home-screen app has its own storage; then re-add Sketch to the home screen and restore. Send assistants the new Sketch link (their fine-grained key is tied to the repo, not its name, so it keeps working). Update `../Grade/` paths, core links, project settings repo URLs, and the project instructions. Grade's Firebase URL (`marks-512a7`) cannot be renamed; a new Hosting site would mean signing in again and losing local settings, so keep it unless the user asks.
- Recommended to keep for good: `marks-bus`, `marks-index.json`, `marks-in.json` («marks» = the marks themselves). Renaming them breaks assistants until they update.

## How things fit

- Core URLs: `…/Studio-core/1/<file>?v=<core version>`. GitHub Pages always serves the newest file in `1/`; the `?v=` only decides which copy the browser and each app's service worker keep. So: when the core changes, bump `?v=` in the app's `index.html` **and** `sw.js`, and bump the app version (the `sw.js` cache name follows it).
- Breaking core changes go to a new folder (`2/`), never into `1/`.
- Each app is self-contained and installable offline. That is why pdf.js and its wasm files are copied into both Grade and Check: keep it that way unless the user asks (a shared copy would tie two apps' offline caches together).
- User change notes arrive in `organize-inbox/notes.json`; set `done` to the version that built the note.
- Check is **built**: edit `src/*`, then run `python3 src/build.py` (writes `index.html` and `sw.js` at the repo root). Never edit Check's root `index.html` by hand. The build output is reproducible: rebuilding without changes gives identical files.

## Handoff log (newest first)

### 2026-12-12: Grade (ex-Marks) 2.11.2 on core 1.20.2 (Claude, Marks thread; Marks PR 14, deployed)
- `?v=1.20.2`. The brand bar is the core's fixed one at the top left; Marks' full-width `#tcard` starts at `--sat + --brh` (its local absolute bar rule removed).

### 2026-12-12: Check 2.14.1 on core 1.20.2 (Claude, Check thread; Check PR 16, merged)
- The mark + «Check» bar is fixed at the top left in both languages; Check's full-width card starts at `--brh` (52 px).

### 2026-12-12: Organize 3.5.2 on core 1.20.2 (Claude, Organize thread; Organize PR 10, merged)
- The brand is now fixed at the top left (core); Organize's one wide card starts at `--sat + --brh` in both languages (`#obr` stays only as the `Studio.brand({into})` host).

### 2026-12-12: core 1.20.2 (Claude, Studio-core thread)
- Brand bar (user 14:23): always at the top LEFT of the window, also in Arabic (`.s-brand` is fixed, no longer inside `.s-ts`), and 16 px higher: `--brh` 52 px from the safe top. In English the start card starts at `--brh`; in Arabic the card on the right keeps `--m`. Apps: `?v=1.20.2`, nothing else changes.

### 2026-12-12: Grade (ex-Marks) 2.10.0 → 2.11.1 on core 1.20.1 (Claude, Marks thread; Marks PRs 12 (holds PR 11) and 13, deployed)
- Shown name Grade (repo, Firebase project and URLs unchanged); app colour green; icons copied to `brand/Grade-180/192/512.png` for manifest, apple-touch-icon and the offline cache (old icons removed); type scale only (no px sizes).
- `Studio.brand({into:#stage})`: Marks has no `.s-ts`, so the bar is placed absolutely in the stage and `#tcard` starts `--brh` lower.

### 2026-12-12: Check 2.12.0 – 2.14.0 on core 1.20.1 (Claude, Check thread; Check PRs 13, 14, 15)
- One side panel on the start side (right in Arabic, left in English): «مساقات | طلاب | خصائص» · + · ≡; the separate Properties column is gone (2.13.0, with core 1.20.0: blue, warm dark mode, new home-screen icons copied in, type scale only).
- 2.14.0: `Studio.brand({into:#brandBar})` above the card; the card's top moves down by `--brh`; the mark is cached for offline.

### 2026-12-12: Organize 3.5.1 on core 1.20.1 (Claude, Organize thread; Organize PR 9, merged)
- Rule 21 brand bar: Organize has no `.s-ts`, so it calls `Studio.brand({into:#obr})` after `init`; `#obr` sits at the top margin across the screen and `#wcard` starts `var(--brh)` lower. The bare mark is in sw.js's cache.

### 2026-12-12: Sketch 4.22.1 – 4.23.0 (Claude, Sketch/Grade thread; Grade PRs 20, 22)
- 4.22.1: pencil = grainy graphite stamps; pressure darkens/widens; Pencil tilt (altitude/azimuth) gives wide light shading. Points [x, y, pressure, upright, direction].
- 4.23.0: core 1.20.1 (warm dark mode, orange Sketch colour), `Studio.brand()` bar above the panel, home-screen icons = core brand Sketch-512/192/180 copied locally, manifest/title Sketch; the one px font size → `--fs` (rule 22).

### 2026-12-12: Organize 3.5.0 on core 1.20.0 (Claude, Organize thread; Organize PR 8, merged)
- Rule 21: warm dark mode and Organize yellow come from the core; the new icons (`1/brand/Organize-180/192/512.png`) are copied in as `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`. The mark + name bar above the card waits for the core element (1.20.1).
- Rule 22: `--fx` → `--fs`; the Today clock and day number use `--fd` (40) instead of the local clamp(56–96px). Properties pane moved to the start side (right in Arabic).

### 2026-12-12: core 1.20.1 (Claude, Studio-core thread)
- Brand bar above the start card: `Studio.brand({app, name, into})` → `.s-brand` first in `.s-ts` (bare mark 28 px + name SF Medium 24, −0.025em; the one size outside rule 22). The start card's height and max-height subtract `--brh` (56 px), with or without a bottom Toolbar. Apps: call `Studio.brand()` after `Studio.init` (Sketch gets its name from the /Grade/ path; Marks shows «Grade»; pass `name` to override).

### 2026-12-11: renaming step 1 (Claude, rename thread): Sketch 4.22.0, Grade 2.10.0, Check 2.12.0
- 2026-12-12: the user's final names: ex-Grade is **Sketch** (not Draw); planned apps: Design, Build, Animate.
- Shown names only (user decision): ex-Grade → **Sketch** (repo `Grade`), ex-Marks → **Grade** (repo `Marks`). Titles, manifests, `Studio.init({app})`, UI text, docs, sw cache `sketch-4.22.0` (Sketch also clears old `grade-` caches). Repos, URLs, storage keys and data files unchanged; see «App names» above. Studio-core README app list updated; core code untouched. Organize unchanged (its mentions are history or the verb «Grade»).

### 2026-12-11: Grade 4.21.0 (Claude, Grade thread; Grade PR 19)
- Faster pen while recording: during a stroke the finished strokes come from a cached copy (`INKC`), so a move draws only the stroke in hand; the video frame is drawn at the video rate (12/24 fps, not every screen refresh) over a cached plate.

### 2026-12-11: Grade 4.19.0 – 4.20.0 on core 1.19.3 (Claude, Grade thread; Grade PR 18)
- One panel on the start side (`.s-ts`: right in Arabic, left in English). Courses tab = «+ مساق» (top, end side) and the tree only; the exercise/Marks block under the tree is gone. Grading tab: exercise progress + send to Marks, student name with ↑ ↓ and flag, the student's images. Toolbar: undo/redo after the tools; new page (page-with-plus glyph) beside record. English tabs Courses · Roster · Grade.
- Tools: pencil (N, pressure from the Apple Pencil, smoothed), ballpoint pen (P), highlighter (H), eraser. The straight-line tool is gone: «الاستقامة» toggle (L) with free / orthogonal in its bubble, for all three pens; Shift = orthogonal.
- Fix: free-hand points are put in time order (iPad Safari under load, e.g. while recording, sent a move before its coalesced points and drew a straight chord over each curve).

### 2026-12-12: core 1.20.0 (Claude, Studio-core thread)
- Rule 21: warm graphite dark mode (Claude-like steps); app colour `--app`/`--appink` from `Studio.appColors` on main buttons, switches, ticks, focus and chosen rows. Seven spectrum colours by final name: Grade (and old id Marks) green, Check blue, Sketch orange (the app at `/Grade/` that still passes `app:'Grade'` gets Sketch), Organize yellow, Design red, Build cyan, Animate purple.
- App icons approved by the user (faceted 3D object, no lines): `1/brand/` (`<App>.svg` bare mark for the bar above the card, `<App>-icon.svg`, `<App>-512/192/180.png` for manifest and apple-touch-icon); `Studio.appIcon()`. Generator: project files `studio-core/brand/gen7.py` + `facet.py`. Apps: load `?v=1.20.0`; point manifest/apple-touch-icon at the PNGs (or copy them in for offline) and show the bare mark + name above the card.
- Rule 22: type scale only (12/14/16/18, 40 display). Marks and Check still use px sizes (listed in README).

### 2026-12-11: core 1.19.3 (Claude, Studio-core thread)
- Tabs (`.s-tabs`, also in Settings): the space around the word looks equal on every side (6×10 px in Settings, 4×7 px in a card header, line-height 16); the tab group sits as far from the side as from the top. In English, Grade's three tabs fit 264 px with short words (Courses · Roster · Grade). Rule 18: the one panel sits on the start side (`.s-ts`: right in Arabic, left in English).

### 2026-12-11: Marks 2.9.1 (Claude, Marks thread; Marks PR 10, deployed)
- Narrow screens (e.g. iPad portrait): when the tabs don't fit at their own widths, they show icons only with a tooltip (`data-tip`); the chosen tab keeps its name (user 2026-12-11). Wide screens unchanged.

### 2026-12-11: Grade 4.18.0 on core 1.19.2 (Claude, Grade thread; Grade PR 17)
- Edit windows are core `Studio.sheet` with `onSave`/`del` (draft until «حفظ»): «إعدادات التمرين» (name, from, course, section, Marks column, criteria, quick values, instruction items, reference), «إعدادات المساق» (name + presets), new course, new chip. Delete is the core two-step button in the footer.
- Field names inside the fields (`.s-field>.k`); one panel with plain `.s-tabs` and `.sp` before «+» ≡.
- Backup and restore moved from the exercise window to the ≡ menu («نسخة احتياطية…», «استعادة نسخة…»).

### 2026-12-11: core 1.19.2 (Claude, Studio-core thread)
- Fix: menus (`.s-pop`, z 80) now open above windows (`.s-veil`, z 70), e.g. Studio.select inside a sheet. A native `<select>` inside `.s-field` has no browser frame.
- Settings tab option `wide:true` → window `.s-wide` up to 840 px while that tab is open (Check «القواعد», user's choice ج). Other windows unchanged.

### 2026-12-11: Marks 2.9.0 on core 1.19.0 (Claude, Marks thread; Marks PR 9, deployed)
- Course window = core edit window (`onSave`, `del`): «إعدادات المساق»; name · code; «توزيع الدرجات» rows grip · name (column/table icon) · weight % · type select · delete, «+ عمود» «+ جدول» under the name field; «المجموع 100% + 5% إضافي»; «درجة النجاح» field (always on); switches «متاح للمساعدين», «التعديل بالانحراف المعياري». All edits are a draft until «حفظ». Item kinds renamed «عمود تقييم» / «جدول تقييم». Institution/term fields and the students row left the window; «كشف طلاب» / «كشف الدرجات» are top-bar icons.
- Table: header rows 34 px like body rows, header text 14 px; tree rows line up with table rows; band «المشاركة» and «إجمالي» under «المساق» filled.
- Top-bar tabs: six equal slots starting exactly at the table edge, each wide enough for icon, name and lock; on a narrow screen each tab keeps its own width (bar scrolls). Candidate for core: a «weight | type» row grid and fixed tab slots.

### 2026-12-11: core 1.19.1 (Claude, Studio-core thread)
- `Studio.settings({tabs:[{v, t, body}]})`: app tabs between «عام» and «اختصارات» (for Check's «القواعد», user choice ج). Each tab is a `[data-pane]`; the last tab used is remembered (`#s-settings`). No change needed in apps that don't pass `tabs`.

### 2026-12-11: core 1.19.0 (Claude, Studio-core thread)
- Rule 20: edit windows. `Studio.sheet({title, body, onSave, del})` gives the window's name in the header with no ✕, and a fixed footer: «حذف …» with a trash icon (two-step: «تأكيد الحذف») at the start, «إلغاء» «حفظ» at the end. Modal; nothing is kept until «حفظ». The GitHub key window uses it. Workspace and table edits keep autosaving.
- ⓘ right after a section title (`.s-st>.n + .s-inf`). Every window (edit windows and Settings) keeps only the line under its header (a folded section keeps its line). Field names go inside the field (`.s-field>.k`), never above it (user 2026-12-11; Marks, Grade, Check follow).
- Settings window: height follows content (the 1.18.1 square is gone); app · version · Studio Core are its footer (line above, 48 px to the bottom, ≤ 2 lines); shortcuts in two vertical columns.
- Rule 18 rewritten (user 2026-12-11): Navigator and Properties are one card with plain `.s-tabs` at the top (gray background behind the chosen tab, no segmented frame), then «+» and ≡. Only `.s-seg.s-tabs` stretches to fill.
- Apps: load `?v=1.19.0`; move every item window (course, exercise, column…) to `onSave`/`del`, title = window name, drop local ✕/save/delete buttons; put import/export in the top bar, not in the window.

### 2026-12-11: Organize 3.4.0 on core 1.19.1 (Claude, Organize thread; Organize PR 7, merged)
- Rule 20: Settings, Categories and the GitHub key window use `Studio.sheet/settings({onSave})`; the local «حفظ · إلغاء» foot is gone. Field names were already inside fields (`fld()` → `.s-field .k`). The repeat-scope, backup and calendar windows keep their own action buttons (they are choices or actions, not edits).

### 2026-12-11: Organize 3.3.2 → 3.3.3 on core 1.18.1 (Claude, Organize thread; Organize PR 6, merged)
- Rule 17: language and dark mode are the core rows `Studio.darkRow()` · `Studio.langRow()`, placed by Organize just above its own GitHub key row (`Studio.settings({key:false, lang:false, dark:false})`); its own «العربية | English» and «فاتح | داكن» are gone. Shortcuts: `Studio.init({keys:()=>KEYS()})`; ? opens Settings on «اختصارات»; the shortcuts entry left ≡ and Settings.
- Rule 18: ≡ stays at the end of the top bar; Organize's properties pane opens on demand inside the one card and has no `.s-top` of its own.

### 2026-12-11: Marks 2.8.1 on core 1.18.1 (Claude, Marks thread; Marks PR 8, deployed)
- Rules 17–19: language, dark mode and shortcuts (`Studio.init({keys})`) in Settings; ≡ (last in the top bar, which also spans the Properties pane) shows the Google profile picture and holds the account (email, sign out) and «الإعدادات»; the account row left Settings. «+» sits right before the eye.

### 2026-12-11: core 1.18.1 (Claude, Studio-core thread)
- The Settings window (`Studio.settings`) is a fixed square (height = width, `.s-setw`); its content scrolls inside.
- New core row «الوضع الداكن» with a switch (`Studio.darkRow`, added above «اللغة» in every Settings window; `dark:false` leaves it out). `[data-s=theme]` buttons are hidden everywhere: remove the theme item from ≡ and bars.
- `setRow`: ⓘ sits right after the label; key row shows «مفتاح GitHub» then the logo; end buttons share one width (96px) so they form one column.
- Rule 18 (user 2026-12-11): ≡ moves to the end of the Properties card's top bar; the Navigator keeps only «+»; the students list (Grade, Check) becomes a Properties tab (`.s-top>.s-tabs` + `[data-pane]`, existing since 1.14.0). Core string `menu` added.
- Rule 19 (user 2026-12-11): every dark menu has an arrow to its button, centred when it fits; its button is marked black while open (`.s-popon`); a second press closes it; menus keep the `--m` margin from the window edge. Comes free with `Studio.pop`; apps must not open menus of their own.
- Apps: load `?v=1.18.1`, drop their own theme/language items (also from ≡ pop lists), move ≡ per rule 18.

### 2026-12-11: core 1.18.0, language and shortcuts in Settings (Claude, Studio-core thread)
- README rule 17: `Studio.settings` adds «اللغة» (عربي | English) above the GitHub key row; when the app gave `Studio.init({keys})`, the Settings header becomes the tabs «عام | اختصارات» (user 07:49) and `Studio.keys()` opens that tab. `[data-s=lang]` buttons are hidden everywhere. Apps on `?v=1.18.0`: remove their own language button / menu item and their own shortcuts entry; pass the shortcut list to `Studio.init({keys})` (Organize: its `KEYS()`; drop `showKeys` and its menu item / «,» settings link).

### 2026-12-11: Marks 2.7.0 on core 1.17.0 (Claude, Marks thread; Marks PR 7, deployed)
- Top bar: course button (no background, Navigator width) · tabs centred, one word, lock inside the chosen tab · eye | undo redo | + ≡. Search only from a magnifier in the «الطالب» band; «+» for a column in each group band; header one line (no «/ max»), «إجمالي», ordinal names for «تمرين N» (display only).
- Course window (rule 16): no «المساق» title row; name·code, institution / term as separate fields; students row «كشف طلاب» · «كشف الدرجات» · «حذف»; «توزيع الدرجات» inline (autosave) with «درجة النجاح» field + switch (one per course); switch sections «متاح للمساعدين», SD scaling. Settings via `Studio.setRow`; About without email.
- User 2026-12-11: no sharing with colleagues (Marks on the owner's device only); assistants via Grade/Check + marks-bus. Grade file import removed (marks arrive via the bus).

### 2026-12-10: Organize 3.3.1 on core 1.17.0 (Claude, Organize thread; Organize PR 5, merged)
- Settings: ⓘ is `Studio.inf`; the hijri date is a `Studio.sw` switch at the end of its title row (the ±1 offset hides when off); the GitHub key is a `Studio.setRow` «مفتاح GitHub · مربوط» with one button «تغيير / ربط» (Organize keeps its own key window, `key:false`). Rule 15 needed nothing.

### 2026-12-10: Organize 3.3.0 on core 1.16.0 (Claude, Organize thread; Organize PR 4, merged)
- «اليوم» redesigned by the user (mockup https://claude.ai/artifact/VqnWreYn1qfnQTv6Dtkq1u, board «تجربة: الصورة كاملة»): the picture fills the view; day number (start) and clock (end) in the sky; greeting + load and the wisdom above one glass card with three equal parts: month (hours per day in neutral greys, dot = day has a note, tap chooses the day) · chosen day (late items, schedule, «ملاحظة» opens that day's note) · upcoming milestones (strips in the category colour, red when behind plan). The note box left «اليوم».
- «شهر» tab removed (month lives in «اليوم»). Top bar grouped with `.s-vsep` (rule 14); «تحديث من Claude» moved into ≡. 3.2.2 (no change-notes entry in ≡) is included. Organize keeps its own GitHub key row (`Studio.settings({key:false})`).
- Open for the core: the clock/day number use `clamp(56px,8vw,96px)` locally, bigger than `--fd` 40; a display-XL size should move into the core if the user keeps it. Next in Organize: «ملاحظات» as a folder tree with dated notes and foldable headings (mockup board «الملاحظات»).

### 2026-12-10: Organize 3.2.0 (Claude, Organize thread; Organize PR 2, merged)
- The «اليوم» head is a picture at its own 3:2, fully shown; date, clock, greeting, hijri date and wisdom sit in its sky. Six images from the user in `scene/` (dawn · morning · noon · afternoon · sunset · night, WebP ~125 KB total, in the `sw.js` cache), chosen by the hour; sunrise and sunset follow the date (near Gaza). Fade on change. Greeting «صباح الخير» from 3 to 12. Only one (green) set so far; per-season sets can follow with the same six names.
- Superseded: the drawn SVG scene (user: the drawings did not fit).

### 2026-12-10: core 1.17.1, GitHub key row (Claude, Studio-core thread)
- `Studio.keyRow()`: GitHub logo (icon `github`, from Lucide 0.400 — Lucide dropped brand icons later), «مفتاح GitHub», one button at the end: «ربط», or green «مربوط» with a tick when linked (still opens the key window). Nothing to change in the apps beyond `?v=1.17.1`.

### 2026-12-11: Grade 4.14.0 – 4.17.0 (Claude, Grade thread; Grade PR 16, holds closed PRs 13–15)
- 4.14.0: «+ → صفحة» blank white pages (listed under «صفحات» in the tree, delete from its menu). Record button in the toolbar: the plate as seen in the free area + microphone → 16:9 MP4 (WebM fallback) via MediaRecorder; Settings «دقة الفيديو» 480p (default) | 720p and «إطارات الفيديو» 12 (default) | 24.
- 4.15.0: one panel (user decision): Navigator card removed; the one card has plain `.s-tabs` «مساقات | طلاب | تصحيح» (no `.s-seg` frame) then «+» and ≡. Exercise picked → «طلاب»; student tapped → «تصحيح».
- 4.16.0: Marks column linked in «إعدادات التمرين» (`mkLinkHtml` / `mkLinkClick`); the send window only shows it.
- 4.17.0: file info off Settings (`Studio.info([])`); shown in a core `.s-info` box at the bottom end corner of the plate area (left in Arabic).
- Core note: three tabs + «+» + ≡ clip English labels in a 264px card.

### 2026-12-11: Grade 4.12.0 + 4.13.0 on core 1.18.1 (Claude, Grade thread; Grade PR 12, includes closed PR 11)
- Rule 17: language and theme items gone from ≡; shortcuts given once via `Studio.init({keys:KEYS})`, `?` opens the Settings «اختصارات» tab; local shortcuts window removed.
- Rule 18: Navigator top = «Grade» + «+»; Properties top = tabs «التصحيح | الطلاب» + ≡. Students list (filters, sections, prev / next, images) moved to `#stBody` [data-pane=st] (`renderSt`); grading pane starts with the student's name and undo · redo | flag.
- Core note: `.s-top>.s-tabs` buttons don't stretch to fill the bar (core styling, not changed in Grade).

### 2026-12-11: Grade 4.11.0 (Claude, Grade thread; Grade PR 10)
- «سحب من مودل» opens as a core `Studio.sheet` (code field, «نسخ», steps, ✕) instead of `moodle-pull.html` in a new window (no way back in the installed app). Bookmarklet and `moodle-pull.js` unchanged; an assistant uses it with their own Moodle login, no key.

### 2026-12-10: Grade 4.10.0 on core 1.17.0 (Claude, Grade thread; Grade PR 9)
- `?v=1.17.0`. Settings «الرسم بالإصبع» is `Studio.setRow` + ⓘ + `Studio.sw`; the «next student» and export «grades below image» checkboxes are switches; ⓘ is `Studio.inf` (local `.inf` / `.bub` / handler removed).

### 2026-12-10: core 1.17.0, settings windows (Claude, Studio-core thread)
- README rule 16 from the user's marked-up Marks screenshots: `Studio.sw` switch (replaces «متوقف | مفعّل» and the «+ / −» of optional sections), `Studio.inf` ⓘ bubble (apps drop their own `.inf` / `INF`), `Studio.setRow` settings row (label + ⓘ + value at the start, buttons at the end), key row with its button at the end, one line under a window's header and full-width section lines. Apps: move to `?v=1.17.0`, replace two-choice on/off segments with `Studio.sw`, use `Studio.inf` / `Studio.setRow`, and drop the account e-mail from `Studio.info` where «الحساب» shows it (Marks).

### 2026-12-10: core 1.16.1, one icon stroke (Claude, Studio-core thread)
- README rule 15: no heavier icons (the `--swb` rule is gone; `--swb` = `--sw` for older CSS). `.s-name` has no background (hover only). Marks drops its local override when it moves to `?v=1.16.1`.

### 2026-12-10: Marks 2.6.0 on core 1.16.0 (Claude, Marks thread; Marks PR 6, deployed)
- Rule 14: top bar view · show (search, columns) | edit (undo, redo, lock) | + ≡ with two `.s-vsep`.
- Rule 12: the inline key field left Settings; the core «مفتاح GitHub» row opens `Studio.ghKey({back, hint, onSave})` with Marks' hint (Marks catches the row's click to pass them; core's `data-s=ghkey` takes no hint/onSave, a core option for that would be cleaner). After saving, Marks re-checks marks-bus and Organize.

### 2026-12-10: Grade 4.9.0 (Claude, Grade thread; Grade PR 8, merged)
- Core `?v=1.16.0`. GitHub key only in Settings (rule 12): the send dialog lost its key field; without a key a toast opens `Studio.ghKey`. «ملاحظات التعديل» removed from ≡ (rule 13). Sample course removed (`addDemo`, `?sample`); old sample data (`ex.demo`) is deleted on load. Top bars (rule 14): Navigator «Grade · + ≡»; Properties has a divider between undo/redo and the review flag.

### 2026-12-10: core 1.16.0, one place for the GitHub key (Claude, Studio-core thread)
- README rule 14 (user 17:40, from Organize): top-bar icons in groups (navigation · shown · editing · + ≡) with `.s-vsep` between groups, none between + and ≡; `.s-vsep` now also works in a card's `.s-top`. All apps apply it.
- README rule 13 (user 17:32): no notes / comments box in any app. Core hides `[data-s=notes]` and the notes window; `Studio.notes()` does nothing; leftover device notes are still sent once. Apps: remove their notes button and any notes strings. `organize-inbox/notes.json` stays as the change log (Claude adds entries from the project).
- README rule 12: `Studio.settings` ends with «مفتاح GitHub» (status مربوط / غير مربوط) → `Studio.ghKey` window (one field, eye + copy, حفظ · إلغاء, back to Settings). Grade (remove it from «إرسال إلى Marks») and Check (remove it from the Navigator) move to `?v=1.16.0` and drop their own key fields. Organize keeps its own row for now (its key lives in `organize-db`; core `gh()` reads it as a fallback); pass `key:false` to `Studio.settings` there, or switch it to `Studio.ghKey` with `onSave` writing `DB.set.gh`.

### 2026-12-10: Marks 2.5.1 (Claude, Marks thread; Marks PR 5, deployed)
- User rule: no notes/comments box. Removed the «مساق تجريبي» button (and its sample-data code) and «ملاحظات التعديل» from the ≡ menu. Empty state: «أنشئ مساقك الأول.» The column session note stays (grade data).

### 2026-12-10: Grade 4.8.0 (Claude, Grade thread; Grade PR 7, merged)
- Assistants via `marks-bus`: the owner's key reads `organize-inbox` (marks-index.json, marks-in.json) as before; a key that finds nothing there falls back to `marks-bus` (index.json, in.json) and remembers it (`localStorage grade-bus`). `ex.mkSent.id` keeps the batch id; a batch Marks refused (`done.rejected` closed | locked) shows on the exercise and in a toast.

### 2026-12-10: Marks 2.5.0 + marks-bus (Claude, Marks thread; Marks PR 4, deployed)
- New private repo `marks-bus` (user choice: Marks repo is public and deploys on push, so it can't carry marks or an assistant key). Format in marks-bus/README.md.
- Course settings «متاح للمساعدين» (owner only, `bus` on the course). Marks writes `marks-bus/index.json` with open courses only (+ their terms/institutions, `locked`), reads `marks-bus/in.json`; batches for closed/locked courses get `done.rejected`. `organize-inbox/marks-in.json` unchanged for the owner.
- Core `?v=1.15.0`; GitHub key field has `data-key`. Setup: owner key needs marks-bus too; assistants share one key on marks-bus only.

### 2026-12-10: Grade 4.7.1 (Claude, Grade thread; Grade PR 6, merged)
- Core `?v=1.15.0`. The GitHub key in «إرسال إلى Marks» is a `.s-field` password input with `data-key` (eye + copy, rule 11). Next for Grade: assistants via `marks-bus` (waits for Marks).

### 2026-12-10: core 1.15.0, secret fields (Claude, Studio-core thread)
- `Studio.ghFile(path, repo)` / `Studio.ghPut(path, text, sha, msg, repo)`: optional repo, same owner and key; default `organize-inbox`. For Marks' private `marks-bus` repo (assistant marks).
- README rule 11 + `Studio.secret`: every password field gets the eye (show / hide); keys and tokens (`data-key`) also get copy; `Studio.apply` adds them to every `.s-field>input[type=password]`, so the core's own GitHub key field in the notes window has them too. Apps: move to `?v=1.15.0`; a secret input that is not `.s-field>input[type=password]` should become one or call `Studio.secret`.

### 2026-12-11: Check 2.11.0 (Claude, Check thread; Check PR 12, merged)
- Core 1.19.2. Settings «عام | القواعد | اختصارات» (user chose option C): عام = keep + thresholds; القواعد (wide tab) = lists and weights as cards in two columns, «تعديل» opens an onSave window. Course settings use onSave/del. Written in src/p_set.js.

### 2026-12-11: Check 2.10.0 (Claude, Check thread; Check PR 11, merged)
- Core 1.18.1 (rule 18): Properties column has its own top «الخصائص | الطلاب» · ≡ (≡ opens Settings directly); students list moved to the «الطلاب» tab; Navigator keeps the tree + open assignment; «+» after the course name.

### 2026-12-11: Check 2.9.0 (Claude, Check thread; Check PR 10, merged)
- Core 1.18.0 (rule 17): Settings is Studio.settings (base modal becomes its body, handlers in onOpen): «عام | اختصارات» tabs via Studio.init({keys}), language row, key row, about. ≡ = الإعدادات + المظهر; «?» opens the shortcuts tab.

### 2026-12-11: Check 2.8.1 (Claude, Check thread; Check PR 9, merged)
- Core 1.17.0 (rules 15–16): keep-submissions and next-student are switch rows (Studio.setRow + Studio.sw); ⓘ is Studio.inf; key row is the core's «… · مربوط · تغيير».

### 2026-12-10: Check 2.8.0 (Claude, Check thread; Check PR 8, merged)
- Core 1.16.0. GitHub key only in ≡ → الإعدادات (keyRow/ghKey, rule 12); Navigator shows a hint, send dialog has no key field. No sample and no notes (rule 13); an old sample course is dropped at start. Top bar (rule 14): panel · course … ↑ ↓ | + ≡.

### 2026-12-10: Check 2.7.1 (Claude, Check thread; Check PR 7, merged)
- An app on the iPad home screen keeps its own storage, so Check had no GitHub key and showed no institutions/terms. With no key (or a failing one: 401/403/404) the Navigator now asks for it above the tree («ربط»). Core 1.15.0: both key fields are password inputs with `data-key` (eye + copy).

### 2026-12-10: Check 2.7.0 (Claude, Check thread; Check PR 5, merged)
- Press-and-hold menus as Grade: course «الإعدادات · — · حذف», assignment «الإعدادات · نقل · — · حذف». Marks course settings are read-only; a Check-only course has its name. Deleting a Marks course removes only its Check assignments.

### 2026-12-10: Grade 4.7.0 (Claude, Grade thread; Grade PR 5, merged)
- Press-and-hold menus: course «الإعدادات · — · حذف», exercise «الإعدادات · نقل · — · حذف». Deleting a course removes it with its exercises, students, images and presets from the device after a confirmation that counts them; a Marks course stays in Marks and in the tree.

### 2026-12-10: Check 2.6.0 (Claude, Check thread; Check PR 4, merged)
- Move an assignment to another course: drag it onto the course in the tree (`onMove`/`canDrop`; every course row has `kids` and `pick`), or press and hold it: «الإعدادات · نقل» (as Grade). Its section is detected again; a manual section is cleared.

### 2026-12-10: Grade 4.6.0 (Claude, Grade thread; Grade PR 4, merged)
- Move an exercise to another course: drag it onto the course in the tree (every course node is `pick:true` with `kids`, so it takes drops; `canDrop` = exercise onto another course; a Marks-only course gets a local course on drop), or «نقل» in the exercise's press-and-hold menu (`Studio.select` of courses). The section is read again from the new course's roster.

### 2026-12-10: Check 2.5.0 (Claude, Check thread; Check PR 3, merged)
- Sections are a filter, not a tree level (user decision): tree course › assignment. `b.sec` is set from the students via the roster (one section → it, else '' = all) unless set by hand in the assignment settings (`b.secMan`). Filter: core `.s-seg` «الكل · sections» at the top of Students, only when the assignment covers 2+ sections (same as Grade).

### 2026-12-10: Grade 4.5.0 (Claude, Grade thread; Grade PR 3, merged)
- Sections are a filter, not a tree level (user decision): tree = institution › term › course › exercises. On import `ex.sec` is read from the Marks roster (`courses[].stu`, sid then normalised name): one section → it, several → '' (all); `ex.secMan` keeps a hand choice from the exercise settings select. A `.s-seg` («الكل» + sections) above the students filters them when they span several sections. Same as Check.

### 2026-12-10: Marks 2.4.2 (Claude, Marks thread; Marks PR 3, deployed)
- A deleted institution no longer comes back: a term this device knows keeps its own institution, and courses are corrected and saved with it. Only an unknown term can bring in an institution from a course's copy.
- «حذف» shows on every course row the user can edit; only the owner deletes (others get «هذا لمالك المساق فقط»).

### 2026-12-10: Check 2.4.0 on core 1.14.1 (Claude, Check thread; Check PR 2, merged)
- Tree: institution › term › course › assignment (`clipboard-check`, done/all) › section; a section filters that assignment's students. The assignment picker row is gone.
- Top row: panel button · `.s-name` (course name) · «+» … ≡. The card reaches `--mb` at the bottom; no info lines under it.

### 2026-12-10: core 1.14.1, top bar of the tree apps (Claude, Studio-core thread)
- `.s-name`: the name field in the top bar, as wide as the Navigator (`--cw`). Order: panel button (its own button) · `.s-name` · the rest. README rule 9. Check applies it first, then Marks, Grade, Organize.

### 2026-12-10: Marks 2.4.1 (Claude, Marks thread; Marks PR 2, deployed)
- Fixed duplicate institutions (bug since 2.3.0: a course term with an institution name but no id got a new id on every `instData()` call). Now one institution per name; duplicates merge into the first, and courses take their term's institution id. `marks-index.json` is clean after the next open.

### 2026-12-10: Grade 4.4.0 (Claude, Grade thread; Grade PR 2, merged)
- Exercises are rows of the courses tree (`clipboard-check`, n = graded/all), under their section or straight under the course; the exercise picker is gone. Exercise and course settings open from the row's press-and-hold menu. Tapping a course chooses it without opening an exercise.

### 2026-12-10: Check 2.3.0 on core 1.14.0 (Claude, Check thread; Check PR 1, merged)
- One card: the Navigator is its start column (`#navPane`), shown/hidden by the panel button (course name) at the start of the top row; «+» (`Studio.addMenu`: تكليف · تسليمات) after it; ≡ ends the row; no full-screen button.
- Courses are the `Studio.tree` institution › term › course from `marks-index.json` (cached in `localStorage['check-marks-index']`). An assignment belongs to a Marks course by `b.cid`, else its Marks column link, else the same code/name; the rest stand at the top level. Institutions/terms are read-only in Check (no menu, no drag).
- Sections under a course filter the students by the roster `courses[].stu` (sid, then normalised name); no roster, no section rows.
- Import dialog and assignment settings pick the course from the same list.

### 2026-12-10: Organize 3.1.0 (Claude, Organize thread)
- Top bar as in Marks 2.4: one «+» (`Studio.addMenu`: مهمة · ملاحظة · تصنيف) and ≡ at the end (الإعدادات · ملاحظات التعديل · الاختصارات); the settings and change-notes buttons left the bar. Organize already had one card, no Navigator and no full-screen button. Core `?v=1.14.0`.
- Fix: a note added with «+» on the «ملاحظات» page shows while still empty.
- Not merged: Organize PR 2 (3.2.0), a drawn season/hour picture behind the «اليوم» head. User stopped it (2026-12-10: the drawings don't fit); the plan is AI-made images from the user (4 seasons × dawn/day/sunset/night, 3:1), cached offline and chosen by season and hour.

### 2026-12-10: Grade 4.3.0 on core 1.14.0 (Claude, Grade thread; Grade PR 1, merged)
- Navigator: `Studio.tree` from `marks-index.json` (insts › terms › courses › secs), no title row; a Grade course matches a Marks course by `c.mk`, a linked exercise column, then code or name. Courses/terms outside the tree at the top level. Institutions and terms are edited and dragged in Marks only.
- Sections: `ex.sec` (asked at ZIP import, field in exercise settings, kept in backup); picking a section filters its exercises.
- One «+» (`Studio.addMenu`: مساق · تمرين) at the top of the Navigator card. Course settings (name, presets) from the course row's press-and-hold menu; presets left exercise settings.
- Toolbar: straight line (L) back, extended line tool removed (old ones still draw). Grid buttons toggle on/off themselves; eraser options are icons with tooltips. Square grid drawn on the grey background (`#gbg`) across the workspace, centred on the plate, centre lines darker, horizontal one numbered every 5. Kept the hide-panels button (user).

### 2026-12-10: Marks 2.4.0 on core 1.14.0 (Claude, Marks thread; Marks PR 1, deployed)
- **Navigator = `Studio.tree`**: institution › term › course › section. No header row and no close button (the panel button toggles it). Press and hold a row: «تسمية · حذف». Drag a course into a term, a term into an institution, either out to the top. Courses with no term stand at the top as pages.
- **One «+»** (`Studio.addMenu`) at the left end of the top row, beside ≡ (≡ replaced the full-screen button): مؤسسة · فصل · مساق · شعبة, added into the last tapped place.
- **Number pad**: no top-row button; `Studio.anchorBtn` beside the chosen mark cell opens it with `Studio.beside`. Digits only, 184 px (40 px keys), keys in the user's order (× ⌫ ↑ ↓ down the right; next column · 0 · . at the bottom); typed digits show in the cell.
- Sheet columns no longer stretch to the card width. Institutions and terms left app Settings (the tree is their one home).
- **`organize-inbox/marks-index.json`** now `{at, insts:[{id,name}], terms:[{id,name,inst}], courses:[{id,name,code,term,secs,stu:[{sid,name,sec}],cols}]}` (roster approved by the user; repo private). Format in Marks/AGENTS.md. Grade and Check read the tree and sections from it.

### 2026-12-10: core 1.14.0, three patterns from the Framer comparison (Claude, Studio-core thread)
User approved ideas 2, 3 and 4 only (not the docked-panel layout, not a ⌘K bar). Added to `1/` (not breaking), README rules 6–8 and API:
- **Optional section** `.s-sec.opt` + `data-s="secopt"` button, `Studio.secOpt()`, event `studio:secopt`.
- **Tabs in one card**: `.s-top>.s-tabs` + `[data-pane]`, `Studio.tab()`, remembered per card id.
- **One add button**: `Studio.addMenu(btn, items)`.
- **README rule 10 (user 2026-12-10 15:24, from Grade):** toolbars and tool bubbles are icons with `data-tk` tooltips; an on/off tool turns off by pressing its button again, no «none» choice in its bubble.
- **Anchor button and bubble (user 2026-12-10 15:10, from Marks):** `Studio.anchorBtn()` + `Studio.beside()`, `.s-abtn`, `.s-bubble`; generalised from Marks' `kpBtnPlace` / `kpNear`. Marks should switch to them.
- **Tree** institution › term › course: `Studio.tree()`, icons `graduation-cap` and `folder` added (Lucide). README rule 9. Next, in each app's thread: Marks writes institution and term into `organize-inbox/marks-index.json` (today it has only a flat `courses` list) and draws its Navigator with `Studio.tree`; Grade and Check then read that tree (courses not yet linked to Marks go under «بلا فصل»).
- **Tree, user decision 2026-12-10 14:44:** an institution or a term has no settings except its name. No settings button on the rows: press and hold (or right-click) opens one menu «تسمية · حذف» (`onRename`, `menu`); renaming is in place (`Studio.treeRename`). `onSet` stays optional for older code; Marks should drop it.
- **Tree drag (user 2026-12-10 14:46):** courses not in a term show as pages at the top level (no «بلا فصل» group needed) and are dragged into a term: `onMove(node,target)` + `canDrop`. Tested with mouse and touch (hold, then move).
- **Navigator (user 2026-12-10 15:00, from Marks):** the tree card has no title row, divider or close button; «+» (`Studio.addMenu`) and ≡ sit in the top bar with no divider; core CSS drops the line above a card's first section. No full-screen (`data-s=hideui`) button in the top bar; ≡ takes its place at the end (user 15:02). Marks PR 1 did it; Grade and Check follow.
- **Add (user 2026-12-10 14:52):** a new item goes into the chosen row's place (README rule 9).
- **Sections (user 2026-12-10 14:48):** الشعب are a level under the course: course node `{pick:true, kids:[sections]}`; row tap chooses the course, chevron folds, section rows are chosen (`onPick`).
- Apps are still on `?v=1.13.0`; nothing in them changes until they use these. To adopt: Marks (add institution / term / course → one «إضافة» menu) for idea 4; Organize already has one «+» (`#newt`), but it adds a task or a day note depending on the view, and «تصنيف جديد» sits in Settings: a menu would make the choice visible. Idea 3: no app has two cards on the same side today; apply it when one does (Design). Idea 2: Organize's task alerts and Design's properties are the first candidates.

### 2026-12-10: tidy-up across the repos (Claude, chat session)
Nothing in app behaviour changed; build on top of these directly.
- **All apps on core 1.13.0.** Grade 4.2.0→4.2.1, Check 2.2.2→2.2.3, Marks 2.3.0→2.3.1: only the `?v=` of the three core files (in `index.html` and `sw.js`) and the app version / cache name changed. They already received 1.13.0 code on fresh loads (see above); this just makes the offline copies match.
- **Check:** `CORE = '1.13.0'` in `src/build.py`; `APP_VER` in `src/p_head.js`. `build.py` with no argument used to write into `src/`; it now writes to the repo root.
- **Grade:** README version line was stale (3.1.0) → 4.2.1.
- **Marks:** README family line corrected (was «Grade, Draw, Build, Marks»).
- **Studio-core:** README app list → Grade, Marks, Check, Organize, Design (formerly Draw). This file added.
- **Moodle:** marked retired in its README; `moodle-preview.*` were identical to Grade's. Edit the copies in Grade only. The repo can be archived on GitHub.
- Each app repo got a short `AGENTS.md` pointing here.
- Still open for the user to decide (not done): stale comments inside Grade and Marks that say «core 1.11»; Marks' `marks-lib` cache keeps old core copies until cleared.
