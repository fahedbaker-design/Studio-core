# Studio Core

Shared UI system and behaviour for every Studio app (Grade, Marks, Check, Organize, Design — formerly Draw).

- Demo: https://fahedbaker-design.github.io/Studio-core/
- Version folder: `1/` (breaking changes go to a new folder, so an app never breaks because the core changed).

## Words and options (user rules 2026-12-10, all apps)
1. **Short labels: one word where it is clear.** Buttons, tabs, segments and choices use one word («مهمة», not «مهمة أو جلسة»). Use two words only when one word would not be understood («يوم كامل», «مهمة جديدة», «موعد آخر» — not «موعد» alone). A flag that describes the item is worded as a description of it, not as an action («غير مؤكد», not «تأكيد»). If a label needs more, the control is probably doing two things: split or rethink it; explanations go in an info bubble.
2. **Merge, don't multiply.** Don't give each variant of a thing its own type, button, field or section. One entity with a few properties beats several near-identical types (e.g. Organize: one «مهمة» whose nature comes from its subtasks, time and a couple of flags — not task / assessment / academic date). Before adding a type, a toggle, a field or a second button, check whether an existing one already carries the meaning, or whether the meaning can be read from the data itself. No duplicated concepts, no copied buttons, no extra fields.

3. **Settings is one place you come back to (1.12.0).** A window opened from Settings returns to Settings when it is closed (`x`, Cancel or a tap outside): open it with `Studio.sheet({..., back:true})`. No button that repeats another one (e.g. no «update now» inside a window when the top row already has sync).
4. **One press-and-hold menu for every item of a kind.** The same actions in the same order on every item (Organize 3.0: «نسخ · إلغاء · حذف» on every block).
5. **One shape per UI element, from the core (1.13.0, user rule 2026-12-10).** A checkbox, a colour circle, a button, a field or a window looks and measures the same in every place and every app. Before putting an element in a new place, take it from the core; if the core lacks it, add it to the core, never a local copy in the app. One circle diameter for every colour mark (`--cd` 18 px); the small notice dot on a button corner is the only smaller circle.
6. **Optional sections open with «+» (1.14.0, user decision 2026-12-10).** A section that may have no value (a border, a shadow, an alert) shows only its title row with «+» until it has one; «−» takes the value away and folds it back. Don't show empty sections.
7. **Two cards on the same side become one card with tabs (1.14.0).** Tabs go in the card's top row; folding folds the whole card.
8. **One «إضافة» button (1.14.0).** Everything an app can add (an item, a course, a term, a page …) sits in one menu under one «+» button, each choice one word. No scattered add buttons, no second «new» button that repeats it.
9. **Institution › term › course is one tree in Grade, Check and Marks (1.14.0, user decision 2026-12-10).** `Studio.tree`: institution (`graduation-cap`, or its own logo), term (`folder`), course (`file`). A tap on an institution or a term folds it (remembered); its only setting is the name: press and hold the row for its menu «تسمية · حذف» (renamed in place). A tap on a course chooses it and shows its settings. Adding goes through the one «إضافة» menu (مؤسسة · فصل · مساق). Sections are a fourth level under their course (`users-round`, user 2026-12-10 14:48): a tap on the course row chooses the course, a tap on its chevron folds its sections, a tap on a section chooses the section. The Navigator card that holds the tree has no title row, no divider and no close or fold button (user 2026-12-10, from Marks): the tree starts at the top of the card, and the panel button in the top bar shows or hides it. The top bar starts with the panel button (shows or hides the Navigator) as its own button, then the name of the app or the chosen course in a `.s-name` field exactly as wide as the Navigator (`--cw`), then everything else (1.14.1, user 2026-12-10 16:04). The one «+» (`Studio.addMenu`: مؤسسة · فصل · مساق · شعبة) sits in the top bar with no divider, and the ≡ menu ends the top bar where the full-screen («hide panels», `maximize`) button was: that button goes, because the app is already full screen and the panel button already shows or hides the Navigator; a new item goes into the chosen row's place (a course into the chosen term, a term into the chosen institution, a section into the chosen course; nothing chosen = top level, then drag it). Courses that are in no term show as pages at the top level and are dragged into a term. Marks owns the tree; Grade and Check read it from `marks-index.json`.
10. **Toolbars and tool bubbles use icons, not words (user 2026-12-10, from Grade).** Every toolbar button and every choice in a tool's bubble (`Studio.toolPop`) is an icon with the core tooltip (`data-tk`: name | what it does, on hover or long press). A tool that can be on or off turns off with a second press on its own button: no «بلا …» / «none» / «off» choice inside its bubble. Words stay for menus (`Studio.pop`), dialogs and lists.
11. **Secrets can be seen and copied (1.15.0, user rule 2026-12-10).** Only the user uses these devices, so every password field has an eye button (show / hide) at its end, to check what was typed. A key or token (a long string such as the GitHub key; `data-key` on the input) also has a copy button. Passwords get no copy button (user 2026-12-10 17:09). The core adds them to every `.s-field>input[type=password]` (`Studio.secret(input)` by hand; `data-plain` opts out).
12. **One place for the GitHub key (1.16.0, user rule 2026-12-10, as in Organize).** ≡ → الإعدادات → «مفتاح GitHub» at the bottom of the settings window (with «مربوط / غير مربوط») → a small window with the one key field (eye + copy) and «حفظ · إلغاء»; closing it returns to Settings. `Studio.settings` adds the row by itself; no app puts the key anywhere else (not in the Navigator, not in a send dialog). One key for every app.
13. **No notes box in the apps (1.16.0, user 2026-12-10).** Changes are asked for in the project with Claude, so no app has a «ملاحظات التعديل» / comments box or button. The core hides `data-s="notes"` and `Studio.notes()` does nothing; notes still on a device are sent once to `notes.json`, which stays as the change log. App content such as Organize's day notes is not affected.
14. **Top bars group their icons by meaning, with a divider between groups (1.16.0, user 2026-12-10, from Organize).** Order: navigation (panel, previous / next, views) · what is shown (search, filters) · editing (undo, redo) · «+» (Navigator) and ≡ (Properties, rule 18). A vertical divider `<i class="s-vsep"></i>` stands between groups; «+» and ≡ stay together with no divider between them. A group of one item still gets its divider; no divider at either end of the bar.
15. **One icon stroke everywhere (1.16.1, user 2026-12-10).** Every icon has the same stroke (`--sw`), also on a chosen tab, a chosen row or beside bold text; no icon is drawn heavier. The top-bar name `.s-name` has no background (only on hover with a mouse).
16. **Settings windows (1.17.0, user 2026-12-10, marked-up Marks screenshots; all apps where it fits).**
    - One on/off setting is a **switch** at the end of its title row, next to its ⓘ (`Studio.sw`), never a two-choice «متوقف | مفعّل». An optional section (rule 6) uses the same switch instead of «+ / −». In Settings, a section that turns a feature on or off has this switch **instead of the fold arrow** (user 19:38): on = the feature is on and the section opens; off = the feature is off and the section folds to its title row. Markup: `<div class="s-sec opt"><div class="s-st"><span class="n">…</span>${Studio.inf(…)}<button data-s="secopt"></button></div>…</div>`, no `data-s="secfold"`; the app turns the feature on / off in `studio:secopt` (`detail.on`) and draws the state with `Studio.secOpt(sec, on)`.
    - A settings row puts the label and its ⓘ at the start, its value right after it (e.g. «مربوط»), and its buttons at the far end (`Studio.setRow`, `.s-set`), as «تسجيل الخروج».
    - The GitHub key row (1.17.1): the GitHub logo, «مفتاح GitHub», and one button at the end: «ربط» when there is no key; a green «مربوط» with a tick when linked (a tap on it still opens the key window, to change or remove the key).
    - ⓘ is the core's `Studio.inf(text)` in every app.
    - A window has one line under its header; the first section has no second line. Section lines run the full width of the window.
    - The about block repeats nothing shown above it (e.g. no account e-mail when «الحساب» shows it).
17. **Language and keyboard shortcuts are in Settings (1.18.0, user 2026-12-11, all apps).** The app's main Settings window (`Studio.settings`) has, above the GitHub key: «اللغة» with «عربي | English», and the keyboard shortcuts are a **tab** of the Settings window: its header reads «عام | اختصارات» (user 2026-12-11 07:49). No language button in a bar or a menu (the core hides `data-s="lang"`), and no separate shortcuts entry. The Settings window keeps one size, a square as tall as it is wide (1.18.1), so switching tabs never resizes it; a long tab scrolls inside. The app gives its shortcuts once: `Studio.init({keys:()=>[[keys, what], …]})`. Since 1.18.1, above «اللغة» sits «الوضع الداكن» with a switch (`Studio.darkRow`), and no theme button is shown anywhere else (`[data-s=theme]` is hidden). Row-end buttons share one width so they line up in one column; ⓘ sits right after its label; the key row reads «مفتاح GitHub» then the logo.
18. **≡ lives in the Properties panel; the Navigator keeps only «+» (1.18.1, user 2026-12-11, all apps).** The app's ≡ (menu with its settings) is the last button of the Properties card's `.s-top` (the end side: left in Arabic). The Navigator's `.s-top` holds only «+» (add a course, an exercise…). Lists that are not the open item's properties, such as the students list in Grade and Check, become a tab of the Properties card: `<div class="s-top"><div class="s-seg s-tabs"><button data-v="a" class="on">…</button><button data-v="b">…</button></div><button class="s-btn" data-ic="menu" data-tk="menu"></button></div>` then `<div data-pane="a">…</div><div data-pane="b" hidden>…</div>` (`Studio.tab(card,'b')` switches from code). Undo/redo and other tools of the open item move into its pane or the toolbar so the header stays: tabs · ≡. Theme and language are not ≡ items (rule 17).
19. **One style for every dark menu (1.18.1, user 2026-12-11, all apps).** Every menu opens through `Studio.pop` / `Studio.addMenu` / `Studio.toolPop` / `Studio.select`, never a local menu. Its button (`.s-btn`) stays marked black (`.s-popon`) while the menu is open, and a second press of the button closes it. The menu stays inside the window with the outer side margin (`--m`), is centred under its button when there is room, and has an arrow (`.s-parr`) that points at the button; when the menu is pushed to one side, the arrow stays at the button.
20. **Edit windows save with «حفظ»; the workspace saves itself (1.19.0, user 2026-12-11, all apps).** Any window that changes something is `Studio.sheet({title, body, onSave, del})`: its header is the window's name (e.g. «إعدادات المساق»), never the item's name, and has no ✕; its fixed footer has the delete button with a trash icon at the start side (`del:{t:'حذف المساق', act}`; a first press turns it red «تأكيد الحذف», a second press within 4 s deletes) and «إلغاء» then «حفظ» at the end side. Nothing in the window is kept until «حفظ» (`onSave(sheet)`; return false to keep it open); a tap outside does not close it. Its only line is the one under the header (no line above the footer, none between sections), except around a folded section. Edits made in the workspace, grading tables and the like are saved at once, with no button. ⓘ always sits right after its text, in section titles (`.s-st>.n` + `Studio.inf`) as in rows.

## Use in an app

```html
<link rel="stylesheet" href="https://fahedbaker-design.github.io/Studio-core/1/studio.css">
<script src="https://fahedbaker-design.github.io/Studio-core/1/icons.js"></script>
<script src="https://fahedbaker-design.github.io/Studio-core/1/studio.js"></script>
<script>
const APP_VER='1.0.0';
Studio.init({app:'Draw', ver:APP_VER, strings:{key:['عربي','English']}, sw:'./sw.js'});
</script>
```

Always add `?v=<core version>` to the three URLs (GitHub Pages caches files for 10 minutes; a new page with an old cached `studio.js` breaks). Apps on `fahedbaker-design.github.io` can use the relative path `../Studio-core/1/…`. Marks (Firebase) loads the same URLs.

## Layout

```
.s-app
  .s-stage                      fixed workspace (canvas, table, calendar)
  .s-float.s-ts  .s-card        top start: project, views, layers
  .s-float.s-tc  .s-card.h      top centre: view switch
  .s-float.s-te  .s-card        top end: actions row + properties of the selection
  .s-float.s-bc  .s-card.h      bottom centre: tools
  .s-float.s-be.s-keep          bottom end: hide / show panels (stays visible)
```

**1.11.2:** deleting a note in the notes window asks first (toast with Delete / Cancel).

**1.11.0 (user rules 2026-12-09):**
- No status line at the bottom of the screen. `Studio.info(lines)` keeps the file info; `Studio.settings({body})` opens the settings window with `Studio.about()` at its bottom (app + version, file info, Studio Core version). Pass to `info()` only what the app doesn't already show elsewhere. Old `#s-info` / `#s-ver` boxes are hidden.
- Cards run down to the bottom: bottom margin `--mb` = the side margin `--m` (1.11.1: the same on every screen, also above the iPad's home bar). The Navigator and Properties (one card alone on its side) reach `--mb`; add `.s-short` to opt out. In apps with a bottom Toolbar they stop one margin above it. `.s-wcard.s-wfull` = workspace card inside the margins, top to bottom.
- The layout above is a starting point, not a template: each app places its cards as its work needs (Check: Navigator + one big card; Animate: one full-width card at the bottom for the timeline with floating tools above it). Keep top bars few; they take workspace.
- Tool options (colour, line width …) open from the tool's own button: `Studio.toolPop(btn, groups, onPick)`; `Studio.toolDot(btn, colour)` shows the current colour on the button.

Unit system (1.1): two levels. Top level (card header row `.s-top`, toolbar, view switch): 36 px buttons, 18 px icons. Inside sections (`.s-sec`): 32 px fields, buttons, segmented groups, sliders and list rows, 16 px icons. Card padding 16, gap between items 8, side card 264 px, layout grid `.s-grid` = two equal columns + a 32 px side column. Every button keeps a 40 px touch area invisibly. Font: the device's system font (SF Pro + SF Arabic on iPad) for the interface only; exported content uses free fonts. Icons: `icons/studio-icons.json` (Lucide + Tabler + Studio custom).

## Components

`.s-top` (card header row; stays visible when the card is folded), `.s-sec` + `.s-st` (section and its title row with small actions), `.s-grid` (`.c2`, `.c3` spans), `.s-btn` (quiet by default; `.f` filled, `.on` chosen, `.dark`, `.bad`, `.w` with a word), `.s-field` (`.k` label, `input`, `.u` unit), `.s-sel` (opens `Studio.select`), `.s-seg` (choice; fires `change` with `detail.value`; `.act` = group of actions), `.s-slider`, `.s-list` + `.s-li`, `.s-val`, `.s-hint`, `.s-vsep` (toolbar divider).

Attributes: `data-ic="icon"` (Lucide), `data-tk="key"` (tooltip name|what it does + aria-label), `data-t="key"` (text), `data-s="theme|lang|hideui|collapse|ghkey"` (built-in actions; `notes` is retired in 1.16.0).

## API
- **1.18.0:** `Studio.init({keys, keysNote})` — the app's shortcuts (array or function); `Studio.settings` adds the language row and, with `keys`, the «عام | اختصارات» tabs in its header (`lang:false` / `keys:false` leave them out); `Studio.keys()` (or `data-s="keys"`) opens Settings on the shortcuts tab; `Studio.langRow()` gives the language row.
- **1.17.0:** `Studio.sw(on, attrs)` / `Studio.setSw(el, on)` — the switch (`change` with `detail.value`); `[data-s=secopt]` is drawn as the switch. `Studio.inf(text)` — ⓘ with its bubble. `Studio.setRow({label, info, value, end})` — a settings row. `Studio.keyRow()` now has its button at the end.
- **1.16.0:** `Studio.notes()` is retired (does nothing; rule 13). `notes.json` stays as the change log; Claude writes it from the project.
- **1.16.0:** `Studio.settings({...})` ends with the «مفتاح GitHub» row (`key:false` leaves it out); `Studio.keyRow()` gives the row; `Studio.ghKey({back, hint, onSave})` opens the key window; `data-s="ghkey"` on any button opens it. The key is saved with `Studio.setGh` (`studio-gh`).
- **1.15.0:** `Studio.ghFile(path, repo)` / `Studio.ghPut(path, text, sha, msg, repo)` take an optional repo of the same owner (e.g. `marks-bus`, private, for assistant marks); default `organize-inbox`.
- **1.15.0:** `Studio.secret(input)` — eye (show / hide) in every password field, plus copy when the input has `data-key` (rule 11); `Studio.apply` adds them to every `.s-field>input[type=password]`.
- **1.14.0:**
  - Optional section: `<div class="s-sec opt"><div class="s-st"><span class="n">ظل</span><button class="s-btn" data-s="secopt"></button></div>…</div>`. The core sets the icon («+» closed, «−» open). A press fires `studio:secopt` on the section with `detail.on`; the app adds or removes the value there. `Studio.secOpt(sec,on)` sets the state when the app draws (it follows the data, so it is not remembered).
  - Tabs in one card: `.s-tabs` inside the card's `.s-top`, buttons with `data-v`, content in `[data-pane="<v>"]` inside the same card. The core shows the chosen pane and remembers it per card `id`; `Studio.tab(card,v)` switches by code. The tabs still fire `change`.
  - `Studio.addMenu(btn, items)` — the one add button: `plus` icon, «إضافة» tooltip, opens `Studio.pop` with `items` (an array or a function that returns one, so it can follow the current view); a second tap closes it.
  - `Studio.anchorBtn({ic, tk, onClick})` → a small button that sits outside an element at the end of the reading direction (the keyboard button beside the chosen cell in Marks, like Keynote with the pencil): `b.at(el, clipEl)` shows it beside `el` and keeps it there on scroll and resize, hidden when `el` leaves `clipEl`; `b.at(null)` hides it. It does not take the focus.
  - `Studio.beside(box, el, {gap, dy})` places a floating box (`.s-bubble`, or any fixed card such as Marks' keypad) beside `el`, on its end side so the rows under it stay in view; it flips sides when there is no room and stays on screen.
  - `Studio.tree(el, nodes, {key, sel, onPick, onSet, icons})` — nodes `[{id, t, ic, logo, n, kids:[…]}]`; a node with `kids` (even empty) is a folder row: tap folds (remembered under `key`); press and hold (or right-click) opens its menu: «تسمية» when `onRename(node,name)` is given (inline edit), then the items of `menu(node,row)` (e.g. «حذف»); `onSet(node,row)` is optional and adds a settings button; `onMove(node,target)` turns on drag: press and move (mouse) or hold and move (finger) carries a row onto a folder row (`target`) or onto the space below the rows (`target` null = no folder); hold and release without moving opens the menu; `canDrop(node,target)` limits where it may go (e.g. a course only into a term). `pick:true` on a node with `kids` (a course with sections) makes its row choose it and only its chevron fold it; its children show `users-round`; a course is never a drop target unless `canDrop` allows it. A node without `kids` at the top level is a course not yet placed: it shows as a page (`file`). a node without `kids` is picked: `onPick(node,row)`. `n` is the quiet text at the end (a code, a count). `noSet:true` hides the settings button on a group the app makes itself («بلا فصل», «بلا مؤسسة»). Call it again to redraw.
- **1.13.0:** `Studio.chk(on)` / `Studio.setChk(el,on)` — the one checkbox (`.s-chk`, filled when on). `Studio.cdot(colour)` — the one colour circle (`.s-cd`, `--cd` 18 px; `.s-sel>.sw`, `.s-pop .sw` and the colour picker use the same size). `Studio.sheet({..., modal:true})` — the window closes only with `x`, Cancel or Save, never with a tap outside or Esc. `--fd` 40 px: display numbers only (Organize «اليوم» day and clock; user sketch 2026-12-10), never labels.
- **1.12.0:** `Studio.sheet({..., back:true})` — closing the window (`x`, Cancel, tap outside) reopens the last `Studio.settings()` window; `Studio.backToSettings()` does it by hand. Organize 3.0.0 uses it for its Settings sub-windows.

`Studio.init(o)` · `t(key)` · `tr(ar,en)` · `apply(root)` · `ic(name)` · `icons(root)` · `setLang` · `setTheme` · `toggleUI` · `insets()` · `watchInsets(el)` · `pop(at,items,{h})` · `select(btn,items,value,onPick)` · `sheet({title,body,foot,onOpen})` · `toast(msg,actions)` · `info(lines)` · `about()` · `settings({body,foot,onOpen})` · `toolPop(at,groups,onPick)` · `toolDot(btn,colour)` · `notes()` · `sendNotes()` · `gh()` · `ghFile(path,repo)` · `ghPut(path,text,sha,msg,repo)` · `registerSW(url)`

Built in (from Grade 3.4.3–3.4.4 and Marks 1.4): first-tap buttons for finger and Pencil, still page, safe area, tooltips on hover or long press, update bar on return to the app (the notes window was retired in 1.16.0).

## Shared storage (same site)

- `studio-ui`: language and theme, the same in every app.
- `studio-gh`: GitHub key (falls back to the key saved in Organize).
- `studio-notes`: notes for changes; sent to `organize-inbox/notes.json` as `{"notes":[{id,app,ver,d,t,done}]}`. Claude sets `done` to the version that built the note.

Icons: Lucide (ISC license).

## Icons: one icon = one function (1.10.0, user rule 2026-12-08)
The same function always uses the same icon in every app; two functions never share one. Added in 1.10.0 (Lucide):
`settings` (gear) = app settings · `sliders-horizontal` = settings of an item (assignment, exercise, column) ·
`arrow-up` / `arrow-down` = previous / next item (student) · `chevron-up` = fold only · `chevron-down` = open a drop-down / unfold only ·
`scaling` = fit page (not `scan`, which looks like `maximize` = full screen) · `trash-2` = delete (not `trash`, not `x`) · `x` = close · `menu` = the Navigator menu.
