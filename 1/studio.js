/* Studio Core 1 — shared behaviour for every Studio app.
   Load after icons.js:  <link rel="stylesheet" href="…/studio-core/1/studio.css">
                         <script src="…/studio-core/1/icons.js"></script><script src="…/studio-core/1/studio.js"></script>
   Then: Studio.init({app:'Draw', ver:APP_VER, strings:{…}})
   Everything here was first built and tested in Grade (3.4.3–3.4.4) and Marks (1.1–1.4) and is moved here unchanged in behaviour. */
(function(){'use strict';
const S={};window.Studio=S;
const $=(q,r)=>(r||document).querySelector(q),$$=(q,r)=>Array.from((r||document).querySelectorAll(q));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
S.$=$;S.$$=$$;S.esc=esc;
S.coreVer='1.20.3';

/* ---------- shared settings: language and theme are the same in every Studio app on this site ---------- */
const UIK='studio-ui';
var APP_ACC=null;var CORE_BASE=(document.currentScript&&document.currentScript.src)||location.href;let UI={lang:'ar',theme:'light'};
try{Object.assign(UI,JSON.parse(localStorage.getItem(UIK)||'{}'))}catch(e){}
const saveUI=()=>{try{localStorage.setItem(UIK,JSON.stringify(UI))}catch(e){}};

/* ---------- strings ---------- */
const CORE_STR={
  undo:['تراجع','Undo'],undoD:['يلغي آخر تعديل · ⌘Z','Reverses the last change · ⌘Z'],
  redo:['إعادة','Redo'],redoD:['يعيد ما تراجعت عنه · ⇧⌘Z','Brings back what you undid · ⇧⌘Z'],
  theme:['المظهر','Appearance'],menu:['القائمة','Menu'],dark:['الوضع الداكن','Dark mode'],themeD:['فاتح أو داكن، لكل تطبيقات Studio','Light or dark, for every Studio app'],
  lang:['اللغة','Language'],langD:['العربية أو الإنجليزية، لكل تطبيقات Studio','Arabic or English, for every Studio app'],
  notes:['ملاحظات التعديل','Notes for changes'],notesD:['اكتب ما تريد تغييره، فيصل إلى Claude عبر GitHub','Write what you want changed; it reaches Claude through GitHub'],
  hideUI:['إخفاء اللوحات','Hide panels'],hideUID:['مساحة العمل كاملة · ⌘\\','Full workspace · ⌘\\'],
  showUI:['إظهار اللوحات','Show panels'],
  add:['إضافة','Add'],addD:['كل ما يمكن إضافته، في قائمة واحدة','Everything you can add, in one menu'],
  secAdd:['إضافة','Add'],secDel:['إزالة','Remove'],
  rename:['تسمية','Rename'],
  keysT:['اختصارات لوحة المفاتيح','Keyboard shortcuts'],keysTab:['اختصارات','Shortcuts'],setGen:['عام','General'],keysNote:['بلوحة مفاتيح الآيباد، والعربية أيضاً؛ لا تعمل أثناء الكتابة في حقل.','With the iPad keyboard, Arabic layout too; not while typing in a field.'],
  ghKey:['مفتاح GitHub','GitHub key'],ghChange:['تغيير','Change'],ghLink:['ربط','Link'],ghLinkT:['ربط','Link'],ghLinkTD:['يربط التطبيق بـ GitHub بمفتاحك','Links the app to GitHub with your key'],ghLinkedT:['مربوط','Linked'],ghLinkedTD:['التطبيق مربوط بـ GitHub. اضغط لتغيير المفتاح أو حذفه','The app is linked to GitHub. Tap to change or remove the key'],infoL:['شرح','Explanation'],ghKeyK:['المفتاح','Key'],ghLinked:['مربوط','Linked'],ghNotLinked:['غير مربوط','Not linked'],ghRemoved:['حُذف المفتاح','Key removed'],
  ghKeyHint:['مفتاح واحد لكل تطبيقات Studio: الملاحظات، وصندوق Claude، وما تتبادله التطبيقات.','One key for every Studio app: notes, the Claude inbox, and what the apps share.'],
  secShow:['إظهار','Show'],secShowD:['يُظهر ما في الحقل','Shows what is in the field'],secHide:['إخفاء','Hide'],secHideD:['يُخفي ما في الحقل بدوائر','Hides what is in the field'],
  secCopy:['نسخ','Copy'],secCopyD:['ينسخ ما في الحقل','Copies what is in the field'],secCopied:['نُسخ','Copied'],
  itemSet:['الإعدادات','Settings'],itemSetD:['إعدادات هذا العنصر','Settings of this item'],
  collapse:['طي','Collapse'],expand:['فتح','Expand'],
  close:['إغلاق','Close'],more:['المزيد','More'],
  nWhat:['ما الذي تريد تغييره؟','What do you want changed?'],nAdd:['إرسال إلى Claude','Send to Claude'],nNone:['لا ملاحظات بعد.','No notes yet.'],
  nSent:['وصلت إلى Claude','Reached Claude'],nWait:['بانتظار الإرسال','Waiting to send'],nEdit:['تعديل','Edit'],nSave:['حفظ','Save'],nCancel:['إلغاء','Cancel'],nClear:['مسح المنفّذة','Clear done notes'],nClearQ:['تُحذف الملاحظات المنفّذة من هذا الجهاز ومن ملف Claude.','Done notes are removed from this device and from Claude’s file.'],nClearOk:['مُسحت الملاحظات المنفّذة','Done notes cleared'],nNeedKey:['مفتاح GitHub غير محفوظ في هذا التطبيق، فالملاحظات تبقى على الجهاز. الصقه هنا مرة واحدة لتصل إلى Claude.','No GitHub key in this app, so notes stay on this device. Paste it here once so they reach Claude.'],nHow:['تصل الملاحظات إلى ملف يقرؤه Claude في بداية كل محادثة في مشروع Studio؛ اكتب له «نفّذ الملاحظات».','Notes go to a file Claude reads at the start of every Studio chat; just tell it “do the notes”.'],nDone:['نُفّذ ✓','Done ✓'],
  nCopy:['نسخ الكل','Copy all'],nCopied:['نُسخت الملاحظات','Notes copied'],nNoCopy:['تعذّر النسخ','Could not copy'],
  nKey:['مفتاح GitHub','GitHub key'],nKeyD:['يُلصق مرة واحدة، ويعمل في كل تطبيقات Studio على هذا الموقع. نفس مفتاح Organize.','Paste once; it works in every Studio app on this site. Same key as Organize.'],
  nKeyOk:['المفتاح محفوظ','Key saved'],nNoKey:['بلا مفتاح: الملاحظات تبقى على الجهاز','No key: notes stay on this device'],
  nSending:['جارٍ الإرسال…','Sending…'],nSendOk:['وصلت الملاحظات إلى Claude','Notes reached Claude'],nSendBad:['تعذّر الإرسال، ستُرسل لاحقًا','Could not send; will retry later'],
  nDel:['حذف','Delete'],nDelQ:['حذف هذه الملاحظة؟','Delete this note?'],save:['حفظ','Save'],delSure:['تأكيد الحذف','Confirm delete'],
  about:['عن التطبيق','About'],settings:['الإعدادات','Settings'],coreV:['Studio Core','Studio Core'],
  color:['اللون','Colour'],width:['سماكة الخط','Line width'],
  newVer:['نسخة جديدة','New version'],update:['تحديث','Update'],later:['لاحقًا','Later']
};
let STR={};
S.lang=()=>UI.lang;S.theme=()=>UI.theme;
S.t=k=>{const s=STR[k]||CORE_STR[k];if(!s)return k;return Array.isArray(s)?(UI.lang==='en'?s[1]:s[0]):(s[UI.lang]||s.ar||k)};
S.tr=(ar,en)=>UI.lang==='en'?en:ar;
S.tip=k=>{const d=STR[k+'D']||CORE_STR[k+'D'];return S.t(k)+'|'+(d?S.t(k+'D'):'')};
/* fill [data-t] text, [data-tk] tooltips (name|what it does) and aria-labels */
S.apply=function(root){root=root||document;
  if(root.querySelectorAll)$$('.s-field>input[type=password]:not([data-plain])',root).forEach(i=>S.secret(i));
  if(root.querySelectorAll)$$('[data-s=secopt]:not(.s-switch)',root).forEach(b=>{const sec=b.closest('.s-sec');swSet(b,!(sec&&sec.classList.contains('opt')))});
  $$('[data-t]',root).forEach(e=>{e.textContent=S.t(e.dataset.t)});
  $$('[data-tk]',root).forEach(e=>{e.dataset.tip=S.tip(e.dataset.tk);e.setAttribute('aria-label',S.t(e.dataset.tk))});
  $$('[data-ph]',root).forEach(e=>{e.placeholder=S.t(e.dataset.ph)})};

/* ---------- icons ---------- */
S.ic=(n,cls)=>{const b=(window.STUDIO_ICONS||{})[n];return '<svg class="i'+(cls?' '+cls:'')+'" viewBox="0 0 24 24" aria-hidden="true">'+(b||'')+'</svg>'};
const fillIcons=root=>$$('[data-ic]',root||document).forEach(e=>{if(e.dataset.icDone===e.dataset.ic)return;const old=e.querySelector(':scope>svg.i');const t=document.createElement('template');t.innerHTML=S.ic(e.dataset.ic);if(old)old.replaceWith(t.content);else e.prepend(t.content);e.dataset.icDone=e.dataset.ic});
S.icons=fillIcons;

/* ---------- language, theme, panels ---------- */
let onLang=null,onTheme=null;
S.setLang=function(l){UI.lang=l==='en'?'en':'ar';saveUI();const h=document.documentElement;h.lang=UI.lang;h.dir=UI.lang==='en'?'ltr':'rtl';
  S.apply();themeBtns();if(onLang)onLang(UI.lang)};
const themeBtns=()=>{$$('[data-s=theme]').forEach(b=>{b.dataset.ic=UI.theme==='dark'?'sun':'moon';fillIcons(b.parentElement)});$$('.s-darksw').forEach(b=>swSet(b,UI.theme==='dark'))};
let inited=false;
S.setTheme=function(t){const was=UI.theme;UI.theme=t==='dark'?'dark':'light';saveUI();document.documentElement.dataset.theme=UI.theme;appTint();

  let m=$('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.appendChild(m)}
  const col=UI.theme==='dark'?'#1f1e1d':'#ececeb';m.content=col;  /* = --canvas */
  /* the status bar takes the page colour: written directly on html, body and the app layer */
  const app=$('.s-app');document.documentElement.style.backgroundColor=col;if(document.body)document.body.style.backgroundColor=col;
  if(app)app.style.backgroundColor=col;
themeBtns();if(onTheme)onTheme(UI.theme)};
const motionOK=()=>!!document.body.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches;
const EASE='cubic-bezier(.2,.8,.2,1)';
S.toggleUI=function(force){const a=$('.s-app')||document.body;const min=force==null?!a.classList.contains('s-min'):!!force;
  /* the toolbar that keeps the hide button shrinks to that button, and grows back with its buttons popping in */
  const bars=$$('.s-shrink .s-card.h').map(c=>({c,w:c.offsetWidth}));
  a.classList.toggle('s-min',min);
  $$('[data-s=hideui]').forEach(b=>{b.dataset.ic=min?'minimize':'maximize';b.dataset.tk=min?'showUI':'hideUI';b.classList.toggle('on',min)});fillIcons();S.apply();
  if(motionOK())bars.forEach(({c,w})=>{const w1=c.offsetWidth;if(w===w1)return;c.style.overflow='hidden';
    const an=c.animate([{width:w+'px'},{width:w1+'px'}],{duration:300,easing:EASE});an.onfinish=an.oncancel=()=>{c.style.overflow=''};
    if(!min)$$(':scope>:not([data-s=hideui]):not(.s-stay)',c).forEach((x,i,L)=>{const k=L.length-1-i;x.animate([{opacity:0,transform:'scale(.6)'},{opacity:1,transform:'none'}],{duration:220,delay:60+k*18,easing:EASE,fill:'backwards'})})});
  document.dispatchEvent(new CustomEvent('studio:ui',{detail:{min}}))};
/* change what is inside an element and let its size follow smoothly (properties card when the selection changes, etc.) */
S.morph=function(el,fn,o){o=o||{};if(!el||!motionOK()){fn();return}const h0=el.offsetHeight,w0=el.offsetWidth;fn();const h1=el.offsetHeight,w1=el.offsetWidth;
  if(h0!==h1||w0!==w1){const prev=el.style.overflow;el.style.overflow='hidden';const an=el.animate([{height:h0+'px',width:w0+'px'},{height:h1+'px',width:w1+'px'}],{duration:o.ms||240,easing:EASE});an.onfinish=an.oncancel=()=>{el.style.overflow=prev}}
  if(o.fade!==false&&o.inner)o.inner.animate([{opacity:0},{opacity:1}],{duration:200,easing:'ease-out'})};
/* a new screen or tab: its parts fade and settle in */
S.enter=function(els){if(!motionOK())return;(Array.isArray(els)?els:[els]).forEach((e,i)=>{if(e)e.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,delay:i*30,easing:EASE,fill:'backwards'})})};

/* ---------- workspace insets: how much of each side the floating cards cover (so tables and lists can keep content clear of them) ---------- */
S.insets=function(){const r={top:0,bottom:0,start:0,end:0},W=innerWidth,H=innerHeight,rtl=document.documentElement.dir==='rtl';
  const a=$('.s-app');if(a&&a.classList.contains('s-min'))return r;
  $$('.s-float').forEach(f=>{if(!f.offsetParent||f.classList.contains('s-keep')&&!f.classList.contains('s-cover'))return;const b=f.getBoundingClientRect();if(!b.width)return;
    const left=b.right+12,right=W-b.left+12;
    /* portrait: a short side card (folded, or with little in it) only covers the top; a tall one covers its side */
    if(f.matches('.s-ts,.s-te')&&H>W&&b.height<H*.4)r.top=Math.max(r.top,b.bottom+12);
    else if(f.matches('.s-ts')){rtl?(r.start=Math.max(r.start,right)):(r.start=Math.max(r.start,left))}
    else if(f.matches('.s-te')){rtl?(r.end=Math.max(r.end,left)):(r.end=Math.max(r.end,right))}
    else if(f.matches('.s-tc'))r.top=Math.max(r.top,b.bottom+12);
    /* 1.20.3: a vertical toolbar covers its side, not the bottom */
    else if(f.matches('.s-be')&&f.querySelector('.s-card.v')){rtl?(r.end=Math.max(r.end,left)):(r.end=Math.max(r.end,right))}
    else if(f.matches('.s-bc,.s-bs,.s-be'))r.bottom=Math.max(r.bottom,H-b.top+12)});
  return r};
/* keep CSS variables --in-top/--in-bottom/--in-start/--in-end up to date on an element (e.g. a table's scroll box) */
S.watchInsets=function(el){const set=()=>{const r=S.insets();el.style.setProperty('--in-top',r.top+'px');el.style.setProperty('--in-bottom',r.bottom+'px');el.style.setProperty('--in-start',r.start+'px');el.style.setProperty('--in-end',r.end+'px')};
  const ro=new ResizeObserver(()=>requestAnimationFrame(set));$$('.s-float').forEach(f=>ro.observe(f));addEventListener('resize',set);document.addEventListener('studio:ui',()=>setTimeout(set,200));
  new MutationObserver(()=>requestAnimationFrame(set)).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class','hidden']});set();return set};

/* ---------- cards: collapse; segmented controls ---------- */
document.addEventListener('click',e=>{
  const c=e.target.closest&&e.target.closest('[data-s=collapse]');
  if(c){const card=c.closest('.s-card');S.fold(card,!card.classList.contains('min'),true);return}
  const sf=e.target.closest&&e.target.closest('[data-s=secfold]');
  if(sf){const sec=sf.closest('.s-sec');S.foldSec(sec,!sec.classList.contains('min'));return}
  const inf=e.target.closest&&e.target.closest('.s-inf[data-info]');
  if(inf){e.stopPropagation();if(infEl&&infEl._for===inf){infClose();return}S.infShow(inf);infEl._for=inf;return}
  const sw=e.target.closest&&e.target.closest('.s-switch:not([data-s])');
  if(sw&&!sw.disabled){const on=!sw.classList.contains('on');swSet(sw,on);sw.dispatchEvent(new CustomEvent('change',{bubbles:true,detail:{value:on}}));return}
  const so=e.target.closest&&e.target.closest('[data-s=secopt]');
  if(so){const sec=so.closest('.s-sec');S.secOpt(sec,sec.classList.contains('opt'),true);return}
  const sb=e.target.closest&&e.target.closest('.s-seg>button,.s-tabs>button');
  if(sb&&!sb.disabled){const seg=sb.parentElement;if(sb.classList.contains('on')&&!seg.dataset.toggle)return;$$(':scope>button',seg).forEach(b=>b.classList.toggle('on',b===sb));
    seg.dataset.value=sb.dataset.v||'';if(seg.matches('.s-top>.s-tabs'))showPane(seg,sb.dataset.v,true);
    seg.dispatchEvent(new CustomEvent('change',{bubbles:true,detail:{value:sb.dataset.v}}));return}
  const s=e.target.closest&&e.target.closest('[data-s]');if(!s)return;
  const a=s.dataset.s;if(a==='theme')S.setTheme(UI.theme==='dark'?'light':'dark');else if(a==='lang')S.setLang(UI.lang==='en'?'ar':'en');else if(a==='hideui')S.toggleUI();else if(a==='notes')S.notes();else if(a==='ghkey')S.ghKey({back:!!s.closest('.s-sheet')});else if(a==='keys')S.keys()});
/* fold / unfold a card with a short height animation; the chevron turns (CSS) */
S.fold=function(card,min,remember){const h0=card.offsetHeight;card.classList.toggle('min',!!min);const h1=card.offsetHeight;
  $$('[data-s=collapse]',card).forEach(b=>{b.dataset.ic='chevron-up';b.dataset.tk=min?'expand':'collapse'});fillIcons(card);S.apply(card);
  if(h0!==h1&&motionOK()){card.animate([{height:h0+'px'},{height:h1+'px'}],{duration:240,easing:'cubic-bezier(.2,.8,.2,1)'});
    if(!min)$$(':scope>:not(.s-top)',card).forEach(x=>x.animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'}))}
  if(remember&&card.id)try{localStorage.setItem('studio-card-'+card.id,min?'1':'0')}catch(_){}
  document.dispatchEvent(new CustomEvent('studio:fold',{detail:{card,min}}))};
/* fold / unfold one section of a card; the card's height follows smoothly. Remembered per data-sec key. */
const SECK='studio-secs';let SECS={};try{SECS=JSON.parse(localStorage.getItem(SECK)||'{}')}catch(_){}
S.secFolded=k=>!!SECS[k];
S.foldSec=function(sec,min){const card=sec.closest('.s-card,.s-wcard')||sec.parentElement;
  S.morph(card,()=>{sec.classList.toggle('min',min);$$('[data-s=secfold]',sec).forEach(b=>{b.dataset.tk=min?'expand':'collapse'});S.apply(sec)},{fade:false});
  if(!min&&motionOK())$$(':scope>:not(.s-st)',sec).forEach(x=>x.animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'}));
  const k=sec.dataset.sec;if(k){SECS[k]=min?1:0;try{localStorage.setItem(SECK,JSON.stringify(SECS))}catch(_){}}};
/* 1.14.0: optional section. on=true opens it (the app fills in a value), false closes it to its title row.
   1.17.0: its button is the switch at the end of the title row (user 2026-12-10). A press fires 'studio:secopt' on the section with detail {on}; the app adds or removes the value there.
   The state follows the data (the app sets it when it draws), so it is not remembered. */
S.secOpt=function(sec,on,fire){const card=sec.closest('.s-card,.s-wcard,.s-sheet')||sec.parentElement;
  S.morph(card,()=>{sec.classList.toggle('opt',!on);$$('[data-s=secopt]',sec).forEach(b=>swSet(b,on));S.apply(sec)},{fade:false});
  if(on&&motionOK())$$(':scope>:not(.s-st)',sec).forEach(x=>x.animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'}));
  if(fire)sec.dispatchEvent(new CustomEvent('studio:secopt',{bubbles:true,detail:{on:!!on}}))};
/* 1.14.0: tabs inside one card: the chosen tab shows its [data-pane]; remembered per card id */
const showPane=(tabs,v,remember)=>{const card=tabs.closest('.s-card,.s-wcard,.s-sheet');if(!card)return;
  $$('[data-pane]',card).forEach(p=>{p.hidden=p.dataset.pane!==String(v)});
  if(card.dataset.wide)card.classList.toggle('s-wide',card.dataset.wide.split(',').includes(String(v)));   /* 1.19.2: a wide tab widens its window */
  if(remember&&card.id)try{localStorage.setItem('studio-tab-'+card.id,v)}catch(_){}};
S.tab=function(card,v){const tabs=$('.s-top>.s-tabs',card);if(!tabs)return;
  if(v==null){let m=null;try{m=card.id&&localStorage.getItem('studio-tab-'+card.id)}catch(_){}
    const b=(m&&$$(':scope>button',tabs).find(x=>x.dataset.v===m))||$(':scope>button.on',tabs)||$(':scope>button',tabs);v=b?b.dataset.v:''}
  S.seg(tabs,v);showPane(tabs,v,true);return v};
/* 1.14.0: one «إضافة» button per app: everything that can be added, in one menu. items: as Studio.pop, or a function returning them */
S.addMenu=function(btn,items){btn.dataset.ic=btn.dataset.ic||'plus';btn.dataset.tk=btn.dataset.tk||'add';fillIcons(btn.parentElement);S.apply(btn.parentElement);
  let shut=0;   /* a tap on the open button closes the menu (pointerdown) and must not open it again (click) */
  btn.addEventListener('click',e=>{e.stopPropagation();if(Date.now()-shut<500)return;btn.classList.add('on');
    S.pop(btn,typeof items==='function'?items():items,{onClose:()=>{btn.classList.remove('on');shut=Date.now()}})});return btn};
/* 1.14.0: tree — institution > term > course (user decision 2026-12-10, Grade · Check · Marks).
   nodes: [{id, t, ic, logo, n, noSet, kids:[…]}]; noSet hides the settings button (a group the app makes, e.g. «بلا فصل»). A row with kids folds on a tap (remembered under opt.key); press and hold opens its menu
   (opt.onRename → «تسمية», plus opt.menu(node) items; user 2026-12-10: renaming is the only setting of an institution or term);
   opt.onSet (optional, older) adds a settings button on the row; a row without kids is picked on a tap (opt.onPick: choose it and show its settings).
   opt.sel = id of the chosen row. A node with pick:true and kids (a course with sections) is chosen on a tap of its row
   and folds on a tap of its chevron. Icons: graduation-cap · folder · file (course) · users-round (section, a child of a course); opt.icons to change. */
const TREEK='studio-tree';let TREES={};try{TREES=JSON.parse(localStorage.getItem(TREEK)||'{}')}catch(_){}
S.tree=function(el,nodes,opt){opt=opt||{};const key=opt.key||'tree',shut=TREES[key]||(TREES[key]={}),IC=opt.icons||['graduation-cap','folder','file','users-round'],byId={};
  const row=(nd,lv,up)=>{byId[nd.id]=nd;Object.defineProperty(nd,'_up',{value:up||null,configurable:true,enumerable:false});const kids=nd.kids&&nd.kids.length,isP=!!nd.kids,closed=isP&&!!shut[nd.id];
    const ic=nd.logo?'<img class="logo" alt="" src="'+esc(nd.logo)+'">':S.ic(nd.ic||(nd.pick?IC[2]:isP?IC[Math.min(lv,1)]:up&&up.pick?IC[3]:IC[2]));
    return '<div class="s-li'+(closed?' shut':'')+(nd.id===opt.sel?' on':'')+'" role="treeitem" tabindex="0" data-tid="'+esc(nd.id)+'" style="--lv:'+lv+'"'+(isP?' aria-expanded="'+!closed+'"':'')+'>'+
      '<span class="tw">'+(kids?S.ic('chevron-down'):'')+'</span>'+ic+'<span class="l">'+esc(nd.t)+'</span>'+(nd.n!=null&&nd.n!==''?'<span class="n">'+esc(nd.n)+'</span>':'')+
      /* 1.20.3 (user 2026-12-12, trial in Sketch): a small «+» at the end of a row adds inside it (opt.canAdd(node) → its tooltip; opt.onAdd(node,row)) */
      (opt.canAdd&&opt.canAdd(nd)?'<button class="s-btn s-tadd" data-tadd data-tip="'+esc(opt.canAdd(nd))+'" aria-label="'+esc(opt.canAdd(nd))+'">'+S.ic('plus')+'</button>':'')+
      (isP&&opt.onSet&&!nd.noSet?'<button class="s-btn" data-tset data-tk="itemSet">'+S.ic('sliders-horizontal')+'</button>':'')+'</div>'+
      (kids?'<div class="s-kids" role="group">'+nd.kids.map(k=>row(k,lv+1,nd)).join('')+'</div>':'')};
  el.classList.add('s-tree','s-list');el.setAttribute('role','tree');el.innerHTML=(nodes||[]).map(n=>row(n,0)).join('');S.apply(el);
  el._tree={opt,byId,shut,key};
  if(!el._treeOn){el._treeOn=1;
    const act=e=>{const T=el._tree,r=e.target.closest('[data-tid]');if(!r||!el.contains(r))return;const nd=T.byId[r.dataset.tid];if(!nd)return;
      if(e.target.closest('[data-tadd]')){e.stopPropagation();if(T.opt.onAdd)T.opt.onAdd(nd,r);return}
      if(e.target.closest('[data-tset]')){e.stopPropagation();if(T.opt.onSet)T.opt.onSet(nd,r);return}
      if(nd.kids&&nd.kids.length&&(!nd.pick||e.target.closest('.tw'))){const c=!r.classList.contains('shut');S.morph(el.closest('.s-card,.s-wcard')||el,()=>{r.classList.toggle('shut',c);r.setAttribute('aria-expanded',!c)},{fade:false});
        if(c)T.shut[nd.id]=1;else delete T.shut[nd.id];try{localStorage.setItem(TREEK,JSON.stringify(TREES))}catch(_){}return}
      if(nd.kids&&!nd.pick)return;
      $$('.s-li.on',el).forEach(x=>x.classList.remove('on'));r.classList.add('on');T.opt.sel=nd.id;if(T.opt.onPick)T.opt.onPick(nd,r)};
    /* press and hold (or right-click) on a row: its one menu — «تسمية» (opt.onRename) then the app's items (opt.menu(node) → Studio.pop items) */
    let lp=null,eat=false;
    const menu=(r,at)=>{const T=el._tree,nd=T.byId[r.dataset.tid];if(!nd||nd.noSet)return false;
      const it=[];if(T.opt.onRename)it.push({t:S.t('rename'),act:()=>S.treeRename(r,v=>T.opt.onRename(nd,v))});
      const more=T.opt.menu?T.opt.menu(nd,r)||[]:[];if(it.length&&more.length&&more[0]!=='-')it.push('-');it.push(...more);
      if(!it.length)return false;S.pop(at,it);return true};
    /* one gesture, three outcomes (user 2026-12-10): hold and release = the menu; hold and move (finger) or press and move (mouse) = drag the row
       onto a folder row (opt.onMove(node, target)) or onto the empty space below the rows (target null = no folder); a quick tap = fold / pick. */
    const canMove=nd=>!!el._tree.opt.onMove&&!nd.noSet;
    const inside=(a,b)=>{for(let x=b;x;x=x._up)if(x===a)return true;return false};   /* is b inside a (or a itself) */
    const dropAt=(x,y)=>{const T=el._tree,nd=T.byId[lp.r.dataset.tid],h=document.elementFromPoint(x,y),r=h&&h.closest&&h.closest('[data-tid]');
      if(r&&el.contains(r)){const t=T.byId[r.dataset.tid];if(!t||!t.kids||inside(nd,t)||nd._up===t||(t.pick&&!T.opt.canDrop))return undefined;
        return T.opt.canDrop&&!T.opt.canDrop(nd,t)?undefined:{t,r}}
      if(h&&el.contains(h)&&nd._up)return T.opt.canDrop&&!T.opt.canDrop(nd,null)?undefined:{t:null,r:el};return undefined};
    const mark=d=>{el.classList.remove('drop');$$('.drop',el).forEach(x=>x.classList.remove('drop'));if(d)d.r.classList.add('drop')};
    const lift=()=>{const L=lp,b=L.r.getBoundingClientRect(),g=L.r.cloneNode(true);g.classList.add('s-ghost');g.classList.remove('on');
      g.style.width=b.width+'px';g.style.left=b.left+'px';g.style.top=b.top+'px';document.body.appendChild(g);L.g=g;L.dx=L.x-b.left;L.dy=L.y-b.top;L.r.classList.add('lifted');el.classList.add('dragging');L.drag=true;S.closePop&&S.closePop()};
    el.addEventListener('pointerdown',e=>{const r=e.target.closest('[data-tid]');eat=false;if(!r||e.button>0||e.target.closest('input,[data-tset]'))return;
      const nd=el._tree.byId[r.dataset.tid];
      lp={r,nd,id:e.pointerId,x:e.clientX,y:e.clientY,mouse:e.pointerType==='mouse',armed:false,t:setTimeout(()=>{if(!lp)return;lp.armed=true;
        if(lp.mouse){lp=null;return}r.classList.add('held');if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}},500)}});
    el.addEventListener('pointermove',e=>{if(!lp||lp.id!==e.pointerId)return;const L=lp,d=Math.hypot(e.clientX-L.x,e.clientY-L.y);
      if(!L.drag){if(d<=(L.mouse?5:10))return;
        if((L.mouse||L.armed)&&canMove(L.nd)){clearTimeout(L.t);L.r.classList.remove('held');try{el.setPointerCapture(e.pointerId)}catch(_){}lift()}
        else{clearTimeout(L.t);L.r.classList.remove('held');lp=null;return}}
      L.g.style.left=(e.clientX-L.dx)+'px';L.g.style.top=(e.clientY-L.dy)+'px';L.to=dropAt(e.clientX,e.clientY);mark(L.to)});
    /* while a row is held or dragged, the finger must not scroll the card */
    el.addEventListener('touchmove',e=>{if(lp&&(lp.armed||lp.drag))e.preventDefault()},{passive:false});
    const end=e=>{const L=lp;if(!L||(e&&L.id!==e.pointerId))return;clearTimeout(L.t);lp=null;L.r.classList.remove('held','lifted');
      if(L.drag){L.g.remove();mark(null);el.classList.remove('dragging');eat=true;if(e.type==='pointerup'&&L.to!==undefined){const T=el._tree;T.opt.onMove(L.nd,L.to&&L.to.t)}return}
      if(L.armed&&!L.mouse&&e.type==='pointerup'){if(menu(L.r,{x:L.x,y:L.y}))eat=true}};
    el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);
    el.addEventListener('click',e=>{if(eat){eat=false;e.stopPropagation();e.preventDefault()}},true);
    el.addEventListener('contextmenu',e=>{const r=e.target.closest('[data-tid]');if(r&&menu(r,{x:e.clientX,y:e.clientY}))e.preventDefault()});
    el.addEventListener('click',act);
    el.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-tid]')){e.preventDefault();act(e)}})}
  return el};
/* rename a tree row in place: Enter or leaving the field saves, Esc cancels; cb(newName) only when it changed */
S.treeRename=function(r,cb){const l=r.querySelector(':scope>.l');if(!l)return;const old=l.textContent,inp=document.createElement('input');
  inp.className='s-tin';inp.value=old;l.replaceWith(inp);inp.focus();inp.select();let done=false;
  const fin=ok=>{if(done)return;done=true;const v=inp.value.trim();l.textContent=ok&&v?v:old;inp.replaceWith(l);if(ok&&v&&v!==old)cb(v)};
  inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();fin(true)}else if(e.key==='Escape')fin(false)});
  inp.addEventListener('blur',()=>fin(true));inp.addEventListener('click',e=>e.stopPropagation())};
/* 1.14.0: a small button beside an element, outside it, at the end of the reading direction (user 2026-12-10, Marks: a keyboard button
   beside the chosen cell, like Keynote with the pencil). const b=Studio.anchorBtn({ic:'keyboard', tk:'…', onClick}); b.at(cell, clipEl); b.at(null) hides it.
   It follows the element on scroll and resize, and hides when the element leaves clipEl (e.g. the table's scroll box). */
const rtlDoc=()=>document.documentElement.dir==='rtl';
S.anchorBtn=function(o){o=o||{};const b=document.createElement('button');b.type='button';b.className='s-btn s-abtn';b.hidden=true;b.dataset.ic=o.ic||'ellipsis';if(o.tk)b.dataset.tk=o.tk;
  document.body.appendChild(b);fillIcons(b.parentElement);S.apply(b.parentElement);let el=null,clip=null;
  b.addEventListener('pointerdown',e=>e.preventDefault());   /* keep the focus (and the chosen cell) where it is */
  b.addEventListener('click',e=>{e.stopPropagation();if(o.onClick)o.onClick(el,b)});
  const place=()=>{if(!el||!el.isConnected){b.hidden=true;return}const r=el.getBoundingClientRect();
    if(clip){const c=clip.getBoundingClientRect();if(r.bottom<c.top||r.top>c.bottom||r.right<c.left||r.left>c.right){b.hidden=true;return}}
    b.hidden=false;const bw=b.offsetWidth,bh=b.offsetHeight,x=rtlDoc()?r.left-bw-4:r.right+4;
    b.style.left=Math.max(4,Math.min(innerWidth-bw-4,x))+'px';b.style.top=(r.top+(r.height-bh)/2)+'px'};
  addEventListener('scroll',()=>{if(el)place()},true);addEventListener('resize',()=>{if(el)place()});
  b.at=(e,c)=>{el=e||null;if(c!==undefined)clip=c;place();return b};b.place=place;return b};
/* 1.14.0: put a floating box (a bubble: .s-bubble, or any position:fixed card) beside an element, to its end side so the rows below stay in
   view; flips to the other side when there is no room and stays on screen. opt.dy moves it up or down from the element's top (default -40). */
S.beside=function(box,el,opt){opt=opt||{};if(!box||!el)return;const r=el.getBoundingClientRect(),W=box.offsetWidth,H=box.offsetHeight,g=opt.gap==null?8:opt.gap;
  let x=rtlDoc()?r.left-W-g:r.right+g,y=r.top+(opt.dy==null?-40:opt.dy);
  if(x<8||x+W>innerWidth-8)x=rtlDoc()?r.right+g:r.left-W-g;x=Math.max(8,Math.min(innerWidth-W-8,x));y=Math.max(8,Math.min(innerHeight-H-8,y));
  Object.assign(box.style,{right:'auto',bottom:'auto',left:x+'px',top:y+'px'})};
/* 1.15.0: secret fields (user rule 2026-12-10: only the user sees this device). Every password field gets an eye button
   (show / hide, to check what was typed); a key or token (a long string; data-key on the input) also gets a copy button. Applied by Studio.apply to every .s-field>input[type=password];
   data-plain on the input opts out. */
S.secret=function(inp){if(!inp||inp.dataset.secret)return inp;inp.dataset.secret='1';const f=inp.closest('.s-field')||inp.parentElement;
  const mk=(ic,tk)=>{const b=document.createElement('button');b.type='button';b.className='s-btn s-secb';b.dataset.ic=ic;b.dataset.tk=tk;
    b.addEventListener('pointerdown',e=>e.preventDefault());f.appendChild(b);return b};
  const eye=mk('eye','secShow'),cp=inp.hasAttribute('data-key')?mk('copy','secCopy'):null;
  const tips=()=>$$('[data-tk]',f).forEach(e=>{e.dataset.tip=S.tip(e.dataset.tk);e.setAttribute('aria-label',S.t(e.dataset.tk))});
  eye.addEventListener('click',e=>{e.stopPropagation();const show=inp.type==='password';inp.type=show?'text':'password';
    eye.dataset.ic=show?'eye-off':'eye';eye.dataset.tk=show?'secHide':'secShow';fillIcons(f);tips()});
  if(cp)cp.addEventListener('click',async e=>{e.stopPropagation();const v=inp.value;if(!v)return;
    let ok=false;try{await navigator.clipboard.writeText(v);ok=true}catch(_){try{const t=inp.type;inp.type='text';inp.select();ok=document.execCommand('copy');inp.type=t;inp.setSelectionRange(0,0)}catch(__){}}
    if(ok){cp.dataset.ic='check';fillIcons(f);S.toast(S.t('secCopied'));setTimeout(()=>{cp.dataset.ic='copy';fillIcons(f)},1500)}});
  fillIcons(f);tips();return inp};
/* 1.17.0: the switch (user 2026-12-10): one on/off setting = a switch at the end of its title row, never a two-choice «متوقف | مفعّل».
   Studio.sw(on, attrs) → HTML; Studio.setSw(el, on); a tap toggles it and fires 'change' with detail.value = true / false.
   A section's optional switch ([data-s=secopt]) is the same switch and also opens / folds the section. */
const swSet=(b,on)=>{b.classList.add('s-switch');b.classList.remove('s-btn');delete b.dataset.ic;delete b.dataset.icDone;$$(':scope>svg',b).forEach(x=>x.remove());
  b.classList.toggle('on',!!on);b.setAttribute('role','switch');b.setAttribute('aria-checked',on?'true':'false')};
S.sw=(on,attrs)=>'<button type="button" class="s-switch'+(on?' on':'')+'" role="switch" aria-checked="'+(on?'true':'false')+'"'+(attrs?' '+attrs:'')+'></button>';
S.setSw=(el,on)=>swSet(el,on);
/* 1.17.0: the ⓘ button and its bubble, one for every app (Organize and Marks had their own). Studio.inf(text) → HTML. */
S.inf=t=>'<button type="button" class="s-inf" data-info="'+esc(t)+'" aria-label="'+esc(S.t('infoL'))+'">'+S.ic('info')+'</button>';
let infEl=null;const infClose=()=>{if(infEl){infEl.remove();infEl=null}};
S.infShow=function(btn){infClose();const d=document.createElement('div');d.className='s-tip s-infob';d.textContent=btn.dataset.info||'';document.body.appendChild(d);infEl=d;
  const r=btn.getBoundingClientRect(),w=d.offsetWidth,h=d.offsetHeight;let y=r.bottom+6;if(y+h>innerHeight-8)y=r.top-h-6;
  d.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';d.style.top=Math.max(8,y)+'px'};
document.addEventListener('pointerdown',e=>{if(infEl&&!(e.target.closest&&e.target.closest('.s-inf')))infClose()},true);
addEventListener('scroll',infClose,true);
/* 1.17.0: a settings row (user 2026-12-10): the label (and its ⓘ) at the start, its value right after it, the actions at the far end.
   Studio.setRow({label, info, value, end}) → HTML; end is the HTML of the buttons. */
S.setRow=o=>'<div class="s-set"><span class="l">'+esc(o.label||'')+'</span>'+(o.info?S.inf(o.info):'')+(o.value!=null&&o.value!==''?'<span class="v">'+esc(o.value)+'</span>':'')+'<span class="sp"></span>'+(o.end||'')+'</div>';
S.seg=(seg,v)=>{$$(':scope>button',seg).forEach(b=>b.classList.toggle('on',b.dataset.v===String(v)));seg.dataset.value=v};

/* ---------- pop-up menu ---------- */
let popEl=null,popClose=null;
let popArr=null,popAt=null,popShut={el:null,t:0};
S.closePop=function(){if(popArr){popArr.remove();popArr=null}if(popAt){popAt.classList.remove('s-popon');popAt=null}
  if(popEl){popEl.remove();popEl=null;const f=popClose;popClose=null;if(f)f()}};
/* 1.18.1 (user 2026-12-11, all apps): every dark menu opens from its button with an arrow that points at it; the button stays marked
   (.s-popon, black like a chosen button) while its menu is open, and a second press of it closes the menu. The menu stays inside the
   window with the outer side margin (--m); it is centred on its button when there is room, and the arrow follows the button when it is not. */
const popPlace=function(p,at,o){o=o||{};const M=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--m'))||12,G=10,R=16,W=innerWidth,H=innerHeight,w=p.offsetWidth,h=p.offsetHeight;
  let x,y,dir,ax=0,ay=0;
  /* 1.20.3: a button in a vertical toolbar (.s-card.v) opens its menu beside the bar */
  if(at&&at.closest&&at.closest('.s-card.v'))o.side=true;
  if(at&&at.getBoundingClientRect){const r=at.getBoundingClientRect();
    if(o.side){const rtl=document.documentElement.dir==='rtl';x=rtl?r.left-w-G:r.right+G;if(x<M||x+w>W-M)x=rtl?r.right+G:r.left-w-G;y=r.top+r.height/2-h/2;ay=r.top+r.height/2;dir=x>=r.right?'l':'r'}
    else{ax=r.left+r.width/2;x=ax-w/2;const below=r.bottom+G,above=r.top-h-G;
      if(o.above){y=above;dir='d';if(y<M){y=below;dir='u'}}else{y=below;dir='u';if(y+h>H-M&&above>=M){y=above;dir='d'}}}
    if(at.matches&&at.matches('.s-btn,.s-abtn')){at.classList.add('s-popon');popAt=at}}
  else{ax=at.x;x=ax-w/2;y=at.y-h-G;dir='d';if(y<M){y=at.y+G;dir='u'}}
  x=Math.max(M,Math.min(W-w-M,x));y=Math.max(M,Math.min(H-h-M,y));p.style.left=x+'px';p.style.top=y+'px';
  const a=document.createElement('i');a.className='s-parr';
  if(dir==='u'||dir==='d'){a.style.left=Math.max(x+R,Math.min(x+w-R,ax))+'px';a.style.top=(dir==='u'?y:y+h)+'px'}
  else{a.style.top=Math.max(y+R,Math.min(y+h-R,ay))+'px';a.style.left=(dir==='l'?x:x+w)+'px'}
  document.body.appendChild(a);popArr=a};
/* the press that closed a menu on its own button must not open it again */
addEventListener('click',e=>{if(popShut.el&&Date.now()-popShut.t<600&&popShut.el.contains(e.target)){e.stopImmediatePropagation();e.preventDefault()}popShut.el=null},true);
/* at: an element (menu opens below/beside it) or {x,y}; items: [{ic,t,kbd,on,bad,act}] or '-' for a divider; opt.h = horizontal strip */
/* ---------- colours for items (calendars, tasks, layers): the seven iPad colours, plus any custom hex ---------- */
S.palette=[['red','#e84136','أحمر','Red'],['orange','#ee9234','برتقالي','Orange'],['yellow','#f8d34a','أصفر','Yellow'],['green','#abe68a','أخضر','Green'],
  ['blue','#4191f6','أزرق','Blue'],['purple','#da33ef','بنفسجي','Purple'],['brown','#b68966','بني','Brown']].map(a=>({k:a[0],hex:a[1],ar:a[2],en:a[3]}));
/* numbers 0-9 are the colours of the older pastel palette, read as the nearest new colour (stored data is never rewritten) */
const OLDPAL=['blue','green','red','yellow','purple','blue','orange','green','purple','brown'];
S.color=function(c){if(typeof c==='number')c=OLDPAL[((c%10)+10)%10];const p=S.palette.find(x=>x.k===c);if(p)return p.hex;return /^#[0-9a-f]{6}$/i.test(c||'')?c:S.palette[4].hex};
S.tint=(c,a)=>'color-mix(in srgb,'+S.color(c)+' '+a+'%,var(--card))';   /* light background of the item */
S.shade=c=>'color-mix(in srgb,'+S.color(c)+' 70%,var(--ink))';           /* the colour as readable text */
S.pickColor=function(at,cur,cb){const now=S.color(cur);
  S.pop(at,[...S.palette.map(p=>({t:S.tr(p.ar,p.en),sw:p.hex,on:p.hex===now,act:()=>cb(p.k)})),'-',
    {t:S.tr('مخصص…','Custom…'),sw:S.palette.some(p=>p.hex===now)?'conic-gradient(#e84136,#f8d34a,#abe68a,#4191f6,#da33ef,#e84136)':now,on:!S.palette.some(p=>p.hex===now),act:()=>{
      const r=at.getBoundingClientRect(),inp=document.createElement('input');inp.type='color';inp.value=now;inp.className='s-colin';
      inp.style.left=r.left+'px';inp.style.top=r.bottom+'px';document.body.appendChild(inp);
      inp.addEventListener('change',()=>{cb(inp.value.toLowerCase());inp.remove()});inp.addEventListener('blur',()=>setTimeout(()=>inp.remove(),400));inp.click()}}],{match:false})};
S.pop=function(at,items,opt){opt=opt||{};S.closePop();const p=document.createElement('div');p.className='s-pop'+(opt.h?' h':'');p.setAttribute('role','menu');
  items.forEach((it,i)=>{if(it==='-'){p.appendChild(document.createElement('hr'));return}const b=document.createElement('button');b.type='button';b.setAttribute('role','menuitem');
    if(it.on)b.classList.add('on');if(it.bad)b.classList.add('bad');
    b.innerHTML=(it.sw?'<i class="sw" style="background:'+esc(it.sw)+'"></i>':'')+(it.ic?S.ic(it.ic):'')+'<span class="l">'+esc(it.t)+'</span>'+(it.kbd&&!opt.h?'<span class="kbd">'+esc(it.kbd)+'</span>':'');
    b.onclick=ev=>{ev.stopPropagation();S.closePop();if(it.act)it.act()};p.appendChild(b)});
  document.body.appendChild(p);popEl=p;popClose=opt.onClose||null;
  if(at&&at.getBoundingClientRect&&opt.match){const r0=at.getBoundingClientRect();p.style.minWidth=r0.width+'px';p.style.maxWidth=Math.max(r0.width,320)+'px'}
  popPlace(p,at,{side:opt.side});
  const first=p.querySelector('button');if(first&&opt.focus)first.focus();return p};
document.addEventListener('pointerdown',e=>{if(popEl&&!popEl.contains(e.target)){const a=popAt;S.closePop();if(a&&a.contains(e.target))popShut={el:a,t:Date.now()}}},true);

/* select field: <button class="s-sel" data-sel="key"> — the app gives the list through S.select(btn, items, value, onPick) */
/* 1.11.0 tool options (user rule 2026-12-09): colours, line widths and similar choices of a tool open in a pop-up from the tool's
   own button; they are never spread on the toolbar. groups: [{k:'color', v:current, items:[{v:'#e84136'}...]},
   {k:'width', v:current, items:[{v:2, w:2}...]}]. A colour item draws a dot; a width item draws a bar w px thick.
   Picking marks the choice and calls onPick(k, v); the pop-up stays open (colour and width in one visit) until a tap outside. */
S.toolPop=function(at,groups,onPick){S.closePop();const p=document.createElement('div');p.className='s-pop opt';p.setAttribute('role','menu');
  groups.forEach((g,gi)=>{if(gi)p.appendChild(document.createElement('hr'));const r=document.createElement('div');r.className='r';r.setAttribute('aria-label',S.t(g.k));
    g.items.forEach(it=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','menuitemradio');
      const on=String(it.v)===String(g.v);b.classList.toggle('on',on);b.setAttribute('aria-checked',on);
      b.innerHTML=g.k==='color'?'<i class="cw" style="background:'+esc(S.color(it.v))+'"></i>':(it.ic?S.ic(it.ic):'<i class="lw" style="height:'+(+it.w||+it.v||2)+'px"></i>');
      if(it.t)b.setAttribute('aria-label',it.t);
      b.onclick=ev=>{ev.stopPropagation();g.v=it.v;$$(':scope>button',r).forEach(x=>{const o=x===b;x.classList.toggle('on',o);x.setAttribute('aria-checked',o)});if(onPick)onPick(g.k,it.v)};
      r.appendChild(b)});p.appendChild(r)});
  document.body.appendChild(p);popEl=p;popClose=null;
  popPlace(p,at,{above:true});return p};
/* the tool button shows its current colour as a small dot */
S.toolDot=function(btn,color){if(!btn)return;let d=btn.querySelector('.s-cdot');if(!d){d=document.createElement('i');d.className='s-cdot';btn.appendChild(d)}d.style.background=S.color(color)};

/* 1.20.3 vertical toolbar (user 2026-12-12, Sketch): <div class="s-card v"> holds groups of buttons split by .s-vsep, in a float at the
   bottom end (.s-be). S.vbar(card) lays it out: one column when it fits between the brand bar and the bottom margin, otherwise the
   groups wrap into more columns; the last groups stay in the outer column, so the last button (hide panels) keeps the bottom corner. */
S.vbar=function(card){if(!card)return;$$(':scope>.s-col',card).forEach(c=>{while(c.firstChild)card.insertBefore(c.firstChild,c);card.removeChild(c)});card.classList.remove('cols');
  const cs=getComputedStyle(document.documentElement),px=k=>parseFloat(cs.getPropertyValue(k))||0;
  const max=innerHeight-px('--sat')-($('.s-brand')?px('--brh'):px('--m'))-px('--mb');if(card.offsetHeight<=max)return;
  const groups=[[]];[...card.children].forEach(x=>{if(x.classList.contains('s-vsep'))groups.push([]);else groups[groups.length-1].push(x)});
  const btn=(card.querySelector('.s-btn')||{}).offsetHeight||40,gap=4,sep=13,lim=max-12,hOf=g=>g.length*(btn+gap)-gap;
  const cols=[];let cur=[],h=0;
  for(let i=groups.length-1;i>=0;i--){const g=groups[i],add=hOf(g)+(cur.length?sep+gap:0);if(cur.length&&h+add>lim){cols.unshift(cur);cur=[];h=0;cur.unshift(g);h=hOf(g)}else{cur.unshift(g);h+=add}}
  cols.unshift(cur);card.textContent='';card.classList.add('cols');
  cols.forEach(gs=>{const c=document.createElement('div');c.className='s-col';
    gs.forEach((g,i)=>{if(i){const v=document.createElement('span');v.className='s-vsep';c.appendChild(v)}g.forEach(x=>c.appendChild(x))});card.appendChild(c)})};
S.select=function(btn,items,value,onPick){S.pop(btn,items.map(it=>({t:it.t,sw:it.sw,ic:it.ic,on:String(it.v)===String(value),act:()=>onPick(it.v,it)})),{match:true})};

/* ---------- dialog ---------- */
let veil=null;
S.closeSheet=function(){if(veil){veil.remove();veil=null}};
/* 1.19.0 (user 2026-12-11, all apps): a window that edits something is an edit window: sheet({title, body, onSave, del}).
   Its header is the window's name (e.g. «إعدادات المساق»), never the item's name, and it has no ✕. Its fixed footer has, at the start
   side, the delete button with a trash icon (del:{t:'حذف المساق', act}) — a first press asks «تأكيد الحذف», a second press deletes —
   and at the end side «إلغاء» then «حفظ». Nothing in the window is kept until «حفظ»: onSave(sheet) runs, and returning false keeps the
   window open. Edits in the workspace and in grading tables are not windows: they save themselves at once. */
S.sheet=function(o){S.closeSheet();const v=document.createElement('div');v.className='s-veil';
  const ed=!!(o.onSave||o.del);if(ed)o.modal=true;
  const foot=ed?(o.del?'<button type="button" class="s-btn w bad s-del">'+S.ic('trash-2')+'<span>'+esc(o.del.t||S.t('nDel'))+'</span></button>':'')+'<span class="sp"></span><button type="button" class="s-btn w" data-x>'+esc(S.t('nCancel'))+'</button>'+(o.onSave?'<button type="button" class="s-btn w dark s-save">'+esc(S.t('save'))+'</button>':''):o.foot;
  v.innerHTML='<div class="s-sheet'+(ed?' s-edit':'')+'" role="dialog" aria-modal="true"><div class="s-top"><span class="s-title">'+esc(o.title||'')+'</span>'+(ed?'':'<button class="s-btn" data-x data-tk="close">'+S.ic('x')+'</button>')+'</div><div class="b">'+(o.body||'')+'</div>'+(foot?'<div class="f">'+foot+'</div>':'')+'</div>';
  if(ed){const sh=v.querySelector('.s-sheet'),sv=sh.querySelector('.s-save'),dl=sh.querySelector('.s-del');
    if(sv)sv.onclick=()=>{if(o.onSave(sh)===false)return;S.closeSheet();const bk=o.back===true?S.backToSettings:o.back;if(bk)bk()};
    if(dl){let armed=0;dl.onclick=()=>{if(Date.now()-armed<4000){S.closeSheet();o.del.act&&o.del.act();return}armed=Date.now();dl.classList.add('sure');dl.querySelector('span').textContent=S.t('delSure');
      setTimeout(()=>{if(dl.isConnected&&Date.now()-armed>=4000){dl.classList.remove('sure');dl.querySelector('span').textContent=o.del.t||S.t('nDel')}},4050)}}}
  document.body.appendChild(v);veil=v;S.apply(v);fillIcons(v);
  if(o.modal)v.dataset.modal='1';
  /* 1.13.0: sheet({modal:true}) closes only with x / Cancel / Save — not with a tap outside or Esc */
  v.addEventListener('click',e=>{if((e.target===v&&!o.modal)||e.target.closest('[data-x]')){S.closeSheet();/* 1.12.0: a window opened from Settings goes back to Settings */const bk=o.back===true?S.backToSettings:o.back;if(bk)bk()}});
  if(o.about){const b=v.querySelector('.s-sheet>.b');v.querySelector('.s-sheet').classList.add('s-setw');if(o.dark!==false&&!b.querySelector('.s-darkrow'))b.insertAdjacentHTML('beforeend',S.darkRow());if(o.lang!==false&&!b.querySelector('.s-langrow'))b.insertAdjacentHTML('beforeend',S.langRow());if(o.key!==false&&!b.querySelector('[data-s=ghkey]'))b.insertAdjacentHTML('beforeend',S.keyRow());v.querySelector('.s-sheet').insertAdjacentHTML('beforeend',S.about());
    /* 1.18.0 (user 2026-12-11): the keyboard shortcuts are a tab of the Settings window: «عام | اختصارات» in its header */
    /* 1.19.1: an app may add its own tabs between «عام» and «اختصارات»: settings({tabs:[{v:'rules', t:'القواعد', body:html, wide:true}]}); wide (1.19.2, optional) widens the window to 840 px while that tab is open;
       each tab is its own [data-pane]; the last tab used is remembered (as in every card with tabs) */
    const xt=(o.tabs||[]).filter(x=>x&&x.v&&x.v!=='gen'&&x.v!=='keys'),hasK=KEYS_FN&&o.keys!==false;
    if(hasK||xt.length){const sh=v.querySelector('.s-sheet');sh.id='s-settings';const wd=xt.filter(x=>x.wide).map(x=>x.v);if(wd.length)sh.dataset.wide=wd.join(',');
      const gen=document.createElement('div');gen.dataset.pane='gen';gen.className='s-pane';while(b.firstChild)gen.appendChild(b.firstChild);b.appendChild(gen);
      xt.forEach(x=>b.insertAdjacentHTML('beforeend','<div class="s-pane" data-pane="'+esc(x.v)+'" hidden>'+(x.body||'')+'</div>'));
      if(hasK)b.insertAdjacentHTML('beforeend','<div class="s-pane" data-pane="keys" hidden>'+S.keysBody()+'</div>');
      const tt=v.querySelector('.s-sheet>.s-top>.s-title');if(tt){const t=document.createElement('div');t.className='s-tabs';
        t.innerHTML='<button data-v="gen" class="on">'+esc(S.t('setGen'))+'</button>'+xt.map(x=>'<button data-v="'+esc(x.v)+'">'+esc(x.t||x.v)+'</button>').join('')+(hasK?'<button data-v="keys">'+esc(S.t('keysTab'))+'</button>':'');tt.replaceWith(t);
        t.insertAdjacentHTML('afterend','<span class="sp"></span>');S.tab(sh)}}
    fillIcons(b);S.apply(b)}
  if(o.onOpen)o.onOpen(v.querySelector('.s-sheet'));return v.querySelector('.s-sheet')};
/* 1.11.0: the settings window of an app. Same as sheet(); the about block (app, version, file info, core) sits at its bottom. */
let lastSet=null;
/* 1.16.0: the GitHub key, the same in every app (user rule 2026-12-10, as in Organize): ≡ → الإعدادات → «مفتاح GitHub» at the bottom of
   the settings window (added by Studio.settings; key:false to leave it out) → a small window with the one key field (eye + copy, rule 11).
   Studio.keyRow() = that row; Studio.ghKey({back, hint, onSave}) = that window. The key is kept in studio-gh for every app on the site. */
/* 1.17.1 (user 2026-12-10): the GitHub logo, the name, and one button at the end: «ربط» when no key; green «مربوط» when linked (a tap still opens the key window, to change or remove it) */
S.keyRow=()=>{const on=!!S.gh().token;return '<div class="s-set s-keyrow"><span class="l">'+esc(S.t('ghKey'))+'</span>'+S.ic('github')+'<span class="sp"></span><button type="button" class="s-btn w s-link'+(on?' ok':'')+'" data-s="ghkey" data-tk="'+(on?'ghLinkedT':'ghLinkT')+'">'+(on?S.ic('check'):'')+'<span>'+esc(S.t(on?'ghLinked':'ghLink'))+'</span></button></div>'};
S.ghKey=function(o){o=o||{};const g=S.gh();
  return S.sheet({back:o.back,title:S.t('ghKey'),body:'<div class="s-hint">'+esc(o.hint||S.t('ghKeyHint'))+'</div><label class="s-field"><span class="k">'+esc(S.t('ghKeyK'))+'</span><input id="s-gT" type="password" data-key autocapitalize="off" autocomplete="off" dir="ltr" placeholder="github_pat_…" value="'+esc(g.token||'')+'"></label>',
    onSave:d=>{const v=d.querySelector('#s-gT').value.trim();S.setGh(v);if(o.onSave)o.onSave(v);S.toast(S.t(v?'nKeyOk':'ghRemoved'));S.sendNotes&&S.sendNotes(true)}})};
/* 1.18.0 (user 2026-12-11, all apps): the language and the keyboard shortcuts live in the app's main Settings window, as rows above
   the GitHub key — not as separate buttons in a bar or a menu. Studio.init({keys:()=>[[keys, what], …]}) gives the app's shortcuts. */
let KEYS_FN=null,KEYS_NOTE='';
S.darkRow=()=>S.setRow({label:S.t('dark'),end:S.sw(UI.theme==='dark','class-x')}).replace('class="s-set"','class="s-set s-darkrow"').replace('class="s-switch','class="s-switch s-darksw').replace(' class-x','');
document.addEventListener('change',e=>{const w=e.target.closest&&e.target.closest('.s-darksw');if(w)S.setTheme(e.detail.value?'dark':'light')});
S.langRow=()=>S.setRow({label:S.t('lang'),end:'<div class="s-seg s-langseg"><button data-v="ar" class="'+(UI.lang!=='en'?'on':'')+'">عربي</button><button data-v="en" class="'+(UI.lang==='en'?'on':'')+'">English</button></div>'}).replace('class="s-set"','class="s-set s-langrow"');
S.keysBody=o=>{o=o||{};const L=(o.list||KEYS_FN&&KEYS_FN()||[]);return '<div class="s-hint">'+esc(o.note||KEYS_NOTE||S.t('keysNote'))+'</div><div class="s-keys">'+L.map(([k,n])=>'<div class="r"><span class="k">'+esc(k)+'</span><span>'+esc(n)+'</span></div>').join('')+'</div>'};
/* the shortcuts on their own (e.g. a ⌘/ key): opens Settings on its «اختصارات» tab */
S.keys=function(){if(!lastSet&&!KEYS_FN)return;const sh=S.settings(lastSet||{});const s2=$('.s-sheet');if(s2)S.tab(s2,'keys');return sh};
document.addEventListener('change',e=>{const g=e.target.closest&&e.target.closest('.s-langseg');if(!g)return;S.setLang(e.detail.value)});
S.settings=function(o){o=Object.assign({title:S.t('settings')},o||{});o.about=true;lastSet=o;return S.sheet(o)};
/* 1.12.0 (user rule 2026-12-10, all apps): sheet({back:true}) — closing it with x, Cancel or a tap outside reopens the last Settings window */
S.backToSettings=function(){if(lastSet)S.settings(lastSet)};
/* 1.13.0 (user rule 2026-12-10, all apps): one checkbox and one colour dot for every app.
   S.chk(on) → '<span class="s-chk on">✓</span>' (wrap it in a button or label; toggle with S.setChk(el,on)).
   S.cdot(color) → '<span class="s-cd" style="--c:…"></span>' (18 px circle, the same as the colour picker). */
S.chk=function(on){return '<span class="s-chk'+(on?' on':'')+'">'+S.ic('check')+'</span>'};
S.setChk=function(el,on){const c=el.classList.contains('s-chk')?el:el.querySelector('.s-chk');if(c)c.classList.toggle('on',!!on)};
S.cdot=function(c){return '<span class="s-cd" style="--c:'+esc(c||'var(--ink3)')+'"></span>'};

/* ---------- toast ---------- */
let toastT=0;
S.toast=function(msg,actions,ms){$$('.s-toast').forEach(x=>x.remove());clearTimeout(toastT);const d=document.createElement('div');d.className='s-toast';d.setAttribute('role','status');
  d.innerHTML='<span>'+esc(msg)+'</span>';(actions||[]).forEach(a=>{const b=document.createElement('button');b.type='button';b.textContent=a[0];b.onclick=()=>{d.remove();a[1]()};d.appendChild(b)});
  document.body.appendChild(d);toastT=setTimeout(()=>d.remove(),ms||(actions&&actions.length?6000:2600))};

/* ---------- app, version and file info ----------
   1.11.0 (user rule 2026-12-09): nothing at the bottom of the screen. info(lines) keeps the file info; about() returns the block
   placed at the bottom of the settings window: app + version, the file info lines, then the Studio Core version.
   If the app already shows a piece of this elsewhere, it simply doesn't pass it to info(). */
let APP='',VER='',INFO=[];
S.info=function(lines){INFO=(lines||[]).filter(Boolean).map(String);$$('#s-info,#s-ver').forEach(x=>{x.hidden=true});
  const a=$('.s-veil .s-about');if(a)a.outerHTML=S.about()};
/* 1.19.0 (user 2026-12-11, all apps): the app, its version and Studio Core sit at the bottom of the Settings window, under one line,
   two lines on the left (aligned left): the app and its version, then Studio Core. Studio.info (file details) is not shown in Settings (user 2026-12-11): an app shows such details on its workspace. */
S.about=function(){return '<div class="s-about" aria-label="'+esc(S.t('about'))+'"><div class="v"><b>'+esc(APP+' '+VER)+'</b><span>'+esc(S.t('coreV')+' '+S.coreVer)+'</span></div></div>'};

/* ---------- tooltips: hover 0.4 s (mouse), or long press 0.5 s (finger, Pencil) without running the button ---------- */
(function(){let hT=0,hFor=null,hPend=null,hLp=null,hEat=false;
  const box=()=>{let x=$('#s-tip');if(!x){x=document.createElement('div');x.id='s-tip';x.className='s-tip';x.hidden=true;x.setAttribute('role','tooltip');document.body.appendChild(x)}return x};
  const show=el=>{if(!el.isConnected)return;const v=el.dataset.tip;if(!v)return;const i=v.indexOf('|'),a=i<0?v:v.slice(0,i),b=i<0?'':v.slice(i+1),x=box();
    x.innerHTML='<b>'+esc(a)+'</b>'+(b?esc(b):'');x.hidden=false;const r=el.getBoundingClientRect(),w=x.offsetWidth,h=x.offsetHeight;let y=r.bottom+8;if(y+h>innerHeight-8)y=r.top-h-8;
    x.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';x.style.top=Math.max(8,y)+'px';hFor=el;hPend=null};
  const hide=()=>{clearTimeout(hT);hFor=hPend=null;const x=$('#s-tip');if(x)x.hidden=true};S.hideTip=hide;
  document.addEventListener('pointerover',e=>{if(e.pointerType==='touch'||hLp)return;const el=e.target.closest&&e.target.closest('[data-tip]');if(!el||el===hFor||el===hPend)return;clearTimeout(hT);hPend=el;hT=setTimeout(()=>show(el),400)});
  document.addEventListener('pointerout',e=>{if(e.pointerType==='touch')return;const el=e.target.closest&&e.target.closest('[data-tip]');if(!el||(e.relatedTarget&&el.contains(e.relatedTarget)))return;if(hPend===el){clearTimeout(hT);hPend=null}if(hFor===el)hide()});
  document.addEventListener('pointerdown',e=>{hEat=false;hide();if(hLp){clearTimeout(hLp.t);hLp=null}const el=e.target.closest&&e.target.closest('[data-tip]');if(!el)return;
    hLp={el,id:e.pointerId,x:e.clientX,y:e.clientY,t:setTimeout(()=>{if(!hLp)return;hLp=null;show(el);hEat=true;setTimeout(()=>{if(hFor===el)hide()},3500)},500)}},true);
  document.addEventListener('pointermove',e=>{if(hLp&&hLp.id===e.pointerId&&Math.hypot(e.clientX-hLp.x,e.clientY-hLp.y)>10){clearTimeout(hLp.t);hLp=null}},true);
  const end=e=>{if(hLp&&hLp.id===e.pointerId){clearTimeout(hLp.t);hLp=null}};document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
  document.addEventListener('click',e=>{if(hEat){hEat=false;e.preventDefault();e.stopPropagation()}},true);
  document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('[data-tip]'))e.preventDefault()});
  addEventListener('scroll',()=>{if(hFor)hide()},true);document.addEventListener('keydown',hide,true)})();

/* ---------- keep the page still on iPad, and make every button answer the first tap (Grade 3.4.3) ---------- */
let stageSel='.s-stage';
(function(){const canScroll=el=>{for(let e=el;e&&e!==document.documentElement;e=e.parentElement){if(e.matches('input,textarea,select'))return e;const cs=getComputedStyle(e);
    if((/(auto|scroll)/.test(cs.overflowY)&&e.scrollHeight>e.clientHeight+1)||(/(auto|scroll)/.test(cs.overflowX)&&e.scrollWidth>e.clientWidth+1))return e}return null};
  let x0=0,y0=0,box=null;
  document.addEventListener('touchstart',e=>{box=e.touches.length===1?canScroll(e.target):null;x0=e.touches[0]?e.touches[0].clientX:0;y0=e.touches[0]?e.touches[0].clientY:0},{passive:true});
  document.addEventListener('touchmove',e=>{if(e.touches.length!==1)return;if(Math.hypot(e.touches[0].clientX-x0,e.touches[0].clientY-y0)<10)return;if(!box){if(e.cancelable)e.preventDefault();return}
    if(box.matches('input,textarea,select'))return;const dy=e.touches[0].clientY-y0,top=box.scrollTop<=0,end=box.scrollTop+box.clientHeight>=box.scrollHeight-1;
    if(box.scrollHeight>box.clientHeight+1&&box.scrollWidth<=box.clientWidth+1&&((top&&dy>0)||(end&&dy<0))&&e.cancelable)e.preventDefault()},{passive:false});
  const TAP='button,[data-act],[data-tool],label.sw';let tap=null,pend=null,justSyn=null;
  document.addEventListener('pointerdown',e=>{tap=null;if(e.pointerType==='mouse')return;const el=e.target.closest&&e.target.closest(TAP);if(!el||el.disabled)return;
    const st=el.closest(stageSel);if(st&&!el.closest('.s-float'))return;tap={el,id:e.pointerId,x:e.clientX,y:e.clientY}},true);
  document.addEventListener('pointerup',e=>{const t=tap;tap=null;if(!t||t.id!==e.pointerId||Math.hypot(e.clientX-t.x,e.clientY-t.y)>12||!t.el.isConnected||t.el.disabled)return;
    const el=t.el;pend=el;setTimeout(()=>{if(pend!==el)return;pend=null;if(!el.isConnected||el.disabled)return;justSyn={el,t:Date.now()};el.click()},120)},true);
  document.addEventListener('pointercancel',e=>{if(tap&&tap.id===e.pointerId)tap=null},true);
  document.addEventListener('click',e=>{if(!e.isTrusted)return;if(pend&&pend.contains(e.target))pend=null;
    if(justSyn&&Date.now()-justSyn.t<700&&justSyn.el.contains(e.target)){justSyn=null;e.preventDefault();e.stopPropagation()}},true);
  ['gesturestart','gesturechange'].forEach(n=>document.addEventListener(n,e=>e.preventDefault()));
  document.addEventListener('focusout',()=>setTimeout(()=>{if(!document.activeElement||!document.activeElement.matches('input,textarea,select'))window.scrollTo(0,0)},60))})();

/* ---------- keys ---------- */
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){if(popEl){S.closePop();e.preventDefault();return}if(veil){if(!veil.dataset.modal)S.closeSheet();e.preventDefault();return}}
  if((e.metaKey||e.ctrlKey)&&e.key==='\\'){S.toggleUI();e.preventDefault()}});

/* ---------- updates (Grade 3.4.4): a fresh launch gets the newest files; on return to the app, check once ---------- */
S.registerSW=function(url){if('serviceWorker' in navigator&&location.protocol.indexOf('http')===0)addEventListener('load',()=>{navigator.serviceWorker.register(url||'./sw.js',{updateViaCache:'none'}).catch(()=>{})});
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}};
let beforeReload=null;
function watchUpdates(){let last=0,shown=false;
  async function check(){if(shown||Date.now()-last<60000||!navigator.onLine)return;last=Date.now();
    try{const t=await(await fetch('./index.html?v='+Date.now(),{cache:'no-store'})).text(),m=t.match(/APP_VER\s*=\s*['"]([^'"]+)['"]/);
      if(!m||m[1]===VER)return;shown=true;try{const r=await navigator.serviceWorker.getRegistration();if(r)r.update()}catch(_){}
      const b=document.createElement('div');b.className='s-upd';b.setAttribute('role','status');
      b.innerHTML='<span>'+esc(S.t('newVer'))+' '+esc(m[1])+'</span><button type="button" class="go">'+esc(S.t('update'))+'</button><button type="button" class="x" aria-label="'+esc(S.t('later'))+'">'+S.ic('x')+'</button>';
      b.querySelector('.go').onclick=()=>{try{if(beforeReload)beforeReload()}catch(_){}location.reload()};b.querySelector('.x').onclick=()=>b.remove();document.body.appendChild(b)}catch(_){}}
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')check()});
  addEventListener('pageshow',e=>{if(e.persisted)check()})}

/* ---------- GitHub key: one key for every Studio app on this site (falls back to the key already saved in Organize) ---------- */
const GHK='studio-gh',GH='https://api.github.com';
S.gh=function(){let g={};try{g=JSON.parse(localStorage.getItem(GHK)||'{}')}catch(e){}
  if(!g.token){try{const o=JSON.parse(localStorage.getItem('organize-db')||'{}');const og=o&&o.set&&o.set.gh;if(og&&og.token)g={token:og.token,owner:og.owner,repo:og.repo}}catch(e){}}
  g.owner=g.owner||'fahedbaker-design';g.repo=g.repo||'organize-inbox';return g};
S.setGh=function(token){const g=S.gh();g.token=String(token||'').trim();try{localStorage.setItem(GHK,JSON.stringify(g))}catch(e){}};
const b64=s=>{const u=new TextEncoder().encode(s);let b='';for(let i=0;i<u.length;i+=0x8000)b+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(b)};
const unb64=s=>new TextDecoder().decode(Uint8Array.from(atob(String(s).replace(/\s/g,'')),c=>c.charCodeAt(0)));
/* 1.15.0: optional repo (same owner, same key), e.g. 'marks-bus'; default gh().repo (organize-inbox) */
S.ghFile=async function(path,repo){const g=S.gh();if(!g.token)throw new Error('nokey');
  const r=await fetch(GH+'/repos/'+g.owner+'/'+(repo||g.repo)+'/contents/'+path,{headers:{Authorization:'Bearer '+g.token,'X-GitHub-Api-Version':'2022-11-28'},cache:'no-store'});
  if(r.status===404)return{sha:null,text:null};if(!r.ok)throw new Error('GitHub '+r.status);const j=await r.json();return{sha:j.sha,text:unb64(j.content)}};
S.ghPut=async function(path,text,sha,msg,repo){const g=S.gh();if(!g.token)throw new Error('nokey');
  const r=await fetch(GH+'/repos/'+g.owner+'/'+(repo||g.repo)+'/contents/'+path,{method:'PUT',headers:{Authorization:'Bearer '+g.token,'X-GitHub-Api-Version':'2022-11-28','Content-Type':'application/json'},
    body:JSON.stringify({message:msg||('Studio '+path),content:b64(text),sha:sha||undefined})});if(!r.ok){const e=new Error('GitHub '+r.status);e.status=r.status;throw e}return r.json()};

/* ---------- notes for changes: kept on the device, and sent to notes.json in the inbox repo so Claude reads them ---------- */
const NK='studio-notes';
const notesAll=()=>{try{return JSON.parse(localStorage.getItem(NK)||'[]')}catch(e){return[]}};
const notesSet=L=>{try{localStorage.setItem(NK,JSON.stringify(L))}catch(e){}};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
let sending=false;
/* ids removed on this device that must also leave notes.json (deleted, or cleared after being done) */
const NDK='studio-notes-del';
const delAll=()=>{try{return JSON.parse(localStorage.getItem(NDK)||'[]')}catch(e){return[]}};
const delSet=L=>{try{localStorage.setItem(NDK,JSON.stringify(L))}catch(e){}};
S.sendNotes=async function(quiet){const L=notesAll(),wait=L.filter(n=>!n.sent||n.ed),gone=delAll();if((!wait.length&&!gone.length)||sending||!navigator.onLine||!S.gh().token)return false;sending=true;
  try{for(let k=0;k<3;k++){const f=await S.ghFile('notes.json');let o={notes:[]};try{if(f.text)o=JSON.parse(f.text)}catch(e){}o.notes=o.notes||[];
      const gid=new Map(gone.map(g=>[g.id,g.done]));o.notes=o.notes.filter(n=>!(gid.has(n.id)&&(!n.done||gid.get(n.id))));
      const byId=new Map(o.notes.map(n=>[n.id,n]));
      wait.forEach(n=>{const r=byId.get(n.id);if(!r)o.notes.push({id:n.id,app:n.app,ver:n.ver,d:n.d,t:n.t,done:null});else if(!r.done&&r.t!==n.t){r.t=n.t;r.ed=today()}});
      try{await S.ghPut('notes.json',JSON.stringify(o,null,1),f.sha,'Studio notes from '+APP);break}catch(e){if(e.status!==409&&e.status!==422||k===2)throw e}}
    const ids=new Set(wait.map(n=>n.id));notesSet(notesAll().map(n=>ids.has(n.id)?Object.assign(n,{sent:1,ed:0}):n));
    const gs=new Set(gone.map(g=>g.id));delSet(delAll().filter(g=>!gs.has(g.id)));if(!quiet&&wait.length)S.toast(S.t('nSendOk'));return true}
  catch(e){if(!quiet)S.toast(S.t('nSendBad'));return false}finally{sending=false;const d=$('#s-notes');if(d)d.dispatchEvent(new Event('redraw'))}};
/* which notes Claude has already built (done = version) */
async function pullDone(){try{const f=await S.ghFile('notes.json');if(!f.text)return;const o=JSON.parse(f.text),m={};(o.notes||[]).forEach(n=>{if(n.done)m[n.id]=n.done});
  notesSet(notesAll().map(n=>m[n.id]?Object.assign(n,{done:m[n.id],sent:1}):n))}catch(e){}}
/* the notes window floats over the app: no dimming, closes only with ✕, can be dragged and folded, remembers its place */
const NWK='studio-nwin';
/* 1.16.0 (user 2026-12-10 17:32): no notes box in the apps any more; changes are asked for in the project with Claude.
   S.notes() does nothing; notes already on a device are still sent once (sendNotes) so none is lost. The old window stays below for reference. */
S.notes=function(){return null};
S.notesOld=function(){let w=$('#s-nwin');if(w){w.classList.remove('min');return w}
  const own=()=>notesAll().filter(n=>n.app===APP);
  w=document.createElement('div');w.id='s-nwin';w.className='s-nwin';w.setAttribute('role','dialog');w.setAttribute('aria-label',S.t('notes'));
  w.innerHTML='<div class="s-top s-nh"><span class="s-title" data-t="notes"></span><button class="s-btn" data-nmin data-ic="chevron-up" data-tk="collapse"></button><button class="s-btn" data-nx data-ic="x" data-tk="close"></button></div>'+
    '<div class="b"><div id="s-nKeyBox"></div>'+
    '<textarea class="s-text" id="s-nT" dir="auto" data-ph="nWhat"></textarea>'+
    '<div class="s-row" style="justify-content:flex-end"><button class="s-btn w dark" id="s-nAdd">'+S.ic('send')+'<span data-t="nAdd"></span></button></div>'+
    '<div class="s-hint" data-t="nHow"></div>'+
    '<div class="s-notes" id="s-notes"></div><div class="s-row" id="s-nClrRow"></div></div>';
  document.body.appendChild(w);S.apply(w);fillIcons(w);
  /* place: remembered, else top centre */
  const place=(x,y)=>{const r=w.getBoundingClientRect(),W=innerWidth,H=innerHeight;x=Math.max(8,Math.min(W-r.width-8,x));y=Math.max(8,Math.min(H-48,y));w.style.left=x+'px';w.style.top=y+'px';return{x,y}};
  let pos=null;try{pos=JSON.parse(localStorage.getItem(NWK)||'null')}catch(e){}
  requestAnimationFrame(()=>{const r=w.getBoundingClientRect();if(pos)place(pos.x,pos.y);else place((innerWidth-r.width)/2,parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat'))+12||24)});
  if(pos&&pos.min)w.classList.add('min');
  const savePos=()=>{try{localStorage.setItem(NWK,JSON.stringify({x:parseFloat(w.style.left)||0,y:parseFloat(w.style.top)||0,min:w.classList.contains('min')}))}catch(e){}};
  const head=w.querySelector('.s-nh');let drag=null;
  head.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={id:e.pointerId,dx:e.clientX-(parseFloat(w.style.left)||0),dy:e.clientY-(parseFloat(w.style.top)||0)};head.setPointerCapture(e.pointerId);w.classList.add('drag')});
  head.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;place(e.clientX-drag.dx,e.clientY-drag.dy)});
  const end=e=>{if(!drag||e.pointerId!==drag.id)return;drag=null;w.classList.remove('drag');savePos()};head.addEventListener('pointerup',end);head.addEventListener('pointercancel',end);
  addEventListener('resize',()=>{if(w.isConnected)place(parseFloat(w.style.left)||0,parseFloat(w.style.top)||0)});
  const list=w.querySelector('#s-notes');let editing=null;
  const draw=()=>{const L=own().slice().reverse(),g=S.gh();
    w.querySelector('#s-nKeyBox').innerHTML=g.token?'':'<div class="s-nkey"><div class="s-hint" data-t="nNeedKey"></div><div class="s-row"><label class="s-field"><input id="s-nTok" type="password" data-key autocomplete="off" placeholder="github_pat_…"></label><button class="s-btn w" id="s-nSave" data-t="save"></button></div></div>';
    list.innerHTML=L.length?L.map(n=>{const st=n.done?'<span class="s-badge ok">'+esc(S.t('nDone')+' '+n.done)+'</span>':'<span class="s-badge'+(n.sent&&!n.ed?' ok':'')+'">'+esc(n.sent&&!n.ed?S.t('nSent'):S.t('nWait'))+'</span>';
      if(editing===n.id)return '<div class="s-note ed" data-id="'+esc(n.id)+'"><textarea class="s-text" dir="auto">'+esc(n.t)+'</textarea><div class="s-row" style="justify-content:flex-end"><button class="s-btn w" data-ncan data-t="nCancel"></button><button class="s-btn w dark" data-nsave data-t="nSave"></button></div></div>';
      return '<div class="s-note'+(n.done?' done':'')+'" data-id="'+esc(n.id)+'"><span class="t" dir="auto">'+esc(n.t)+'</span><span class="m">'+esc(n.d)+'<br>'+st+'</span>'+(n.done?'':'<span class="a"><button class="s-btn" data-ned data-ic="pencil" data-tk="nEdit"></button><button class="s-btn" data-nd data-ic="trash-2" data-tk="nDel"></button></span>')+'</div>'}).join(''):'<div class="s-hint">'+esc(S.t('nNone'))+'</div>';
    const nd=L.filter(n=>n.done).length;w.querySelector('#s-nClrRow').innerHTML=nd?'<button class="s-btn w" id="s-nClr">'+S.ic('trash-2')+'<span>'+esc(S.t('nClear'))+' ('+nd+')</span></button>':'';
    S.apply(w);fillIcons(w);const ta=list.querySelector('.ed textarea');if(ta){ta.focus();ta.setSelectionRange(ta.value.length,ta.value.length)}};
  list.addEventListener('redraw',draw);draw();
  w.addEventListener('click',e=>{const t=e.target;
    if(t.closest('[data-nx]')){w.remove();return}
    if(t.closest('[data-nmin]')){w.classList.toggle('min');savePos();return}
    if(t.closest('#s-nAdd')){const ta=w.querySelector('#s-nT'),v=ta.value.trim();if(!v)return;const L=notesAll();
      L.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),app:APP,ver:VER,d:today(),t:v});notesSet(L);ta.value='';draw();S.sendNotes();return}
    if(t.closest('#s-nSave')){const i=w.querySelector('#s-nTok'),v=i&&i.value.trim();if(!v)return;S.setGh(v);S.toast(S.t('nKeyOk'));draw();S.sendNotes();return}
    const row=t.closest('.s-note'),id=row&&row.dataset.id;
    if(t.closest('[data-ned]')){editing=id;draw();return}
    if(t.closest('[data-ncan]')){editing=null;draw();return}
    if(t.closest('[data-nsave]')){const v=row.querySelector('textarea').value.trim();editing=null;if(v)notesSet(notesAll().map(n=>n.id===id&&!n.done?Object.assign(n,{t:v,ed:n.sent?1:0}):n));draw();S.sendNotes(true);return}
    /* 1.11.2 (user note 2026-12-09 18:44): deleting a note asks first, in every app */
    if(t.closest('[data-nd]')){S.toast(S.t('nDelQ'),[[S.t('nDel'),()=>{const n=notesAll().find(x=>x.id===id);notesSet(notesAll().filter(x=>x.id!==id));if(n&&n.sent)delSet(delAll().concat([{id,done:0}]));draw();S.sendNotes(true)}],[S.t('nCancel'),()=>{}]]);return}
    if(t.closest('#s-nClr')){S.toast(S.t('nClearQ'),[[S.t('nClear'),()=>{const L=notesAll(),dn=L.filter(n=>n.app===APP&&n.done);notesSet(L.filter(n=>!(n.app===APP&&n.done)));delSet(delAll().concat(dn.map(n=>({id:n.id,done:1}))));draw();S.sendNotes(true);S.toast(S.t('nClearOk'))}]]);return}});
  setTimeout(()=>{const x=w.querySelector('#s-nT');if(x&&matchMedia('(hover:hover)').matches)x.focus()},60);
  if(S.gh().token&&navigator.onLine)pullDone().then(draw);
  return w};

/* ---------- init ---------- */
/* 1.20.0 (user 2026-12-12): one colour per app — main buttons, switches, ticks and the app icon. [light, dark, text on it in dark] */
/* one spectrum colour per app (user 2026-12-12): [light accent, dark accent, text on the dark accent]. Keys are the final app names; Marks = old id of Grade */
S.appColors={Grade:['#248a3d','#30d158','#0b2a12'],Marks:['#248a3d','#30d158','#0b2a12'],Check:['#0066cc','#0a84ff','#ffffff'],Sketch:['#c93400','#ff9f0a','#2a1600'],Organize:['#946200','#ffd60a','#2b2200'],Design:['#d70015','#ff453a','#ffffff'],Build:['#0071a4','#64d2ff','#002b3d'],Animate:['#8944ab','#bf5af2','#ffffff']};
/* 1.20.1: brand bar (rule 21). Studio.brand({app, name, into}) puts «mark + name» at the top left of the window (1.20.2: always left, also in Arabic) and returns the element. */
S.brand=function(o){o=o||{};const app=o.app||(APP==='Grade'&&/\/Grade\//.test(location.pathname)?'Sketch':APP),nm=o.name||(app==='Marks'?'Grade':app);
  const host=o.into||document.querySelector('.s-app')||document.body;let b=document.querySelector('.s-brand');
  if(!b){b=document.createElement('div');b.className='s-brand';host.appendChild(b)}
  b.innerHTML='<img alt="" src="'+S.appIcon(app)+'"><span></span>';b.lastChild.textContent=nm;return b};
S.appIcon=(app,kind)=>new URL('brand/'+(app==='Marks'?'Grade':app)+(kind==='icon'?'-icon.svg':kind==='png'?'-512.png':'.svg'),CORE_BASE).href;
const appTint=()=>{const c=APP_ACC,r=document.documentElement.style;if(!c){['--app','--appink','--acc','--accs'].forEach(k=>r.removeProperty(k));return}
  const d=UI.theme==='dark',col=d?c[1]:c[0];r.setProperty('--app',col);r.setProperty('--appink',d?(c[2]||'#fff'):'#ffffff');
  r.setProperty('--acc',col);r.setProperty('--accs','color-mix(in srgb,'+col+' '+(d?18:12)+'%,transparent)')};

S.init=function(o){o=o||{};APP=o.app||'Studio';APP_ACC=o.accent?(Array.isArray(o.accent)?o.accent:[o.accent,o.accent,'#ffffff']):(S.appColors[APP==='Grade'&&/\/Grade\//.test(location.pathname)?'Sketch':APP]||null);/* the drawing app still lives at /Grade/ until its repo is renamed: it is Sketch */VER=o.ver||'';STR=o.strings||{};onLang=o.onLang||null;onTheme=o.onTheme||null;beforeReload=o.beforeReload||null;if(o.stage)stageSel=o.stage;
  const h=document.documentElement;
  if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)h.classList.add('standalone');
  if(!localStorage.getItem(UIK)&&o.lang)UI.lang=o.lang;
  /* cards remember whether they were folded; on a portrait screen the cards marked data-fold="portrait" start folded */
  $$('.s-card[id]').forEach(c=>{let v=null;try{v=localStorage.getItem('studio-card-'+c.id)}catch(_){}const port=innerHeight>innerWidth;
    const min=v!=null?v==='1':(c.dataset.fold==='portrait'&&port);c.classList.toggle('min',min);$$('[data-s=collapse]',c).forEach(b=>{b.dataset.ic='chevron-up';b.dataset.tk=min?'expand':'collapse'})});
  $$('[data-s=hideui]').forEach(b=>{b.dataset.ic='maximize';b.dataset.tk='hideUI'});
  $$('[data-s=secopt]').forEach(b=>swSet(b,!b.closest('.s-sec').classList.contains('opt')));
  $$('.s-top>.s-tabs').forEach(t=>{const c=t.closest('.s-card,.s-wcard');if(c&&$('[data-pane]',c))S.tab(c)});
  fillIcons();S.setTheme(UI.theme);S.setLang(UI.lang);inited=true;
  if(o.sw)S.registerSW(o.sw);
  if(o.update!==false&&location.protocol.indexOf('http')===0)watchUpdates();
  if(o.info)S.info(o.info);
  if(o.keys)KEYS_FN=typeof o.keys==='function'?o.keys:()=>o.keys;if(o.keysNote)KEYS_NOTE=o.keysNote;
  addEventListener('online',()=>S.sendNotes(true));setTimeout(()=>S.sendNotes(true),3000);
  return S};
})();
