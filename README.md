# Studio Core

Shared UI system and behaviour for every Studio app (Grade, Marks, Check, Organize, Draw, Design, …).

- Demo: https://fahedbaker-design.github.io/studio-core/
- Version folder: `1/` (breaking changes go to a new folder, so an app never breaks because the core changed).

## Use in an app

```html
<link rel="stylesheet" href="https://fahedbaker-design.github.io/studio-core/1/studio.css">
<script src="https://fahedbaker-design.github.io/studio-core/1/icons.js"></script>
<script src="https://fahedbaker-design.github.io/studio-core/1/studio.js"></script>
<script>
const APP_VER='1.0.0';
Studio.init({app:'Draw', ver:APP_VER, strings:{key:['عربي','English']}, sw:'./sw.js'});
</script>
```

Apps on `fahedbaker-design.github.io` can use the relative path `../studio-core/1/…`. Marks (Firebase) loads the same URLs.

## Layout

```
.s-app
  .s-stage                      fixed workspace (canvas, table, calendar)
  .s-float.s-ts  .s-card        top start: project, views, layers
  .s-float.s-tc  .s-card.h      top centre: view switch
  .s-float.s-te  .s-card        top end: actions row + properties of the selection
  .s-float.s-bc  .s-card.h      bottom centre: tools
  .s-float.s-be.s-keep          bottom end: hide / show panels (stays visible)
  .s-float.s-bs  #s-info        bottom start: info lines + version
```

Unit system: button = field = row = 44 px, gap 4 px, card row 48 px, side card 244 px (5 buttons). All in CSS variables at the top of `studio.css`.

## Components

`.s-btn` (`.q` quiet, `.on` chosen, `.dark`, `.bad`, `.w` with a word), `.s-field` (`.k` label, `input`, `.u` unit), `.s-sel` (opens `Studio.select`), `.s-seg` (fires `change` with `detail.value`), `.s-slider`, `.s-li` list row, `.s-val` value row, `.s-sub` section label, `.s-hint`, `.s-head` (stays visible when the card is folded).

Attributes: `data-ic="icon"` (Lucide), `data-tk="key"` (tooltip name|what it does + aria-label), `data-t="key"` (text), `data-s="theme|lang|notes|hideui|collapse"` (built-in actions).

## API

`Studio.init(o)` · `t(key)` · `tr(ar,en)` · `apply(root)` · `ic(name)` · `icons(root)` · `setLang` · `setTheme` · `toggleUI` · `insets()` · `watchInsets(el)` · `pop(at,items,{h})` · `select(btn,items,value,onPick)` · `sheet({title,body,foot,onOpen})` · `toast(msg,actions)` · `info(lines)` · `notes()` · `sendNotes()` · `gh()` · `ghFile(path)` · `ghPut(path,text,sha)` · `registerSW(url)`

Built in (from Grade 3.4.3–3.4.4 and Marks 1.4): first-tap buttons for finger and Pencil, still page, safe area, tooltips on hover or long press, update bar on return to the app, notes window.

## Shared storage (same site)

- `studio-ui`: language and theme, the same in every app.
- `studio-gh`: GitHub key (falls back to the key saved in Organize).
- `studio-notes`: notes for changes; sent to `organize-inbox/notes.json` as `{"notes":[{id,app,ver,d,t,done}]}`. Claude sets `done` to the version that built the note.

Icons: Lucide (ISC license).
