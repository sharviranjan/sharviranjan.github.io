const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const toggle = one('.toggle');
function labelTheme() {
  const light = root.dataset.theme === 'light';
  toggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  one('.toggle span').textContent = light ? 'dark' : 'light';
}
labelTheme();
toggle.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  labelTheme();
  draw();
};

const canvas = one('canvas');
const ctx = canvas.getContext('2d');
// Sample the ellipses directly so canvas readback restrictions cannot erase the hare.
const mask = [];
function oval(x,y,w,h,angle,level) {
  mask.push({x,y,w,h,cos:Math.cos(angle),sin:Math.sin(angle),level});
}
function brightness(u,v) {
  // Last painted ellipse wins, including the cutout for the eye.
  for(let i=mask.length-1;i>=0;i--) {
    const {x,y,w,h,cos,sin,level} = mask[i];
    const dx = u-x, dy = v-y;
    const a = (dx*cos+dy*sin)/w;
    const b = (dy*cos-dx*sin)/h;
    if(a*a+b*b<=1) return level;
  }
  return 0;
}
// Ears, chest, back, foreleg, haunch and feet.
oval(188,112,25,109,-.22,175);
oval(200,119,11,88,-.22,72);
oval(263,118,28,119,.54,195);
oval(257,127,13,93,.54,82);
oval(298,384,132,166,-.57,148);
oval(218,335,79,128,-.04,202);
oval(180,454,27,91,.06,171);
oval(150,529,52,16,0,202);
oval(446,460,41,40,0,218);
oval(348,429,102,111,-.6,164);
oval(332,445,77,85,-.6,87);
oval(300,529,99,18,0,185);
oval(179,234,95,75,-.23,207);
oval(119,263,62,41,-.15,179);
oval(66,261,12,9,0,250);
oval(149,224,18,18,0,0);
oval(144,220,5,5,0,255);

let cells = [], frame, start;
function draw() {
  const {width:w,height:h} = canvas.getBoundingClientRect();
  if (!w) return;
  const scale = Math.min(w/520,h/560);
  const d = devicePixelRatio;
  canvas.width = w*d;
  canvas.height = h*d;
  ctx.setTransform(d,0,0,d,0,0);
  const style = getComputedStyle(root);
  const token = name => style.getPropertyValue('--'+name).trim();
  const face = token('font-display');
  const accent = token('color-accent');
  const colors = Array.from({length:8},(_,i)=>token('glyph-'+i));
  const letters = all('[data-fact="skills"],[data-fact="stack"],[data-fact="intro"]').map(el=>el.textContent).join('').replace(/[^a-z]/gi,'');
  cells = [];
  for(let y=7;y<h;y+=15) for(let x=4;x<w;x+=8) {
    const u = Math.floor((x-w/2)/scale+260);
    const v = Math.floor((y-h/2)/scale+280);
    if(u<0 || u>=520 || v<0 || v>=560) continue;
    const ground = v + 15/scale >= 560 && u>30 && u<495;
    const value = ground ? 112 : brightness(u,v);
    if(!value) continue;
    const level = Math.max(0,Math.min(7,Math.floor(value/32+((x*17+y*31)%101)/34-2)));
    cells.push({x,y,level,char:letters[cells.length%letters.length],until:0});
  }
  function paint(now) {
    ctx.clearRect(0,0,w,h);
    const progress = reduced.matches ? 1 : Math.min(1,(now-start)/1500);
    let again = progress<1;
    for(const c of cells) {
      const noise = c.y>progress*h;
      const hot = !reduced.matches && c.until>now;
      again ||= hot;
      ctx.fillStyle = hot ? accent : colors[noise ? Math.max(2,c.level-2) : c.level];
      ctx.font = (hot ? 14 : noise ? 10 : 8+c.level*.72)+'px '+face;
      ctx.fillText(c.char,c.x-4,c.y+4,8);
    }
    canvas.parentElement.classList.add('painted');
    if(again) frame=requestAnimationFrame(paint);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    paint(performance.now());
  }
  canvas.onpointermove = e => {
    if(reduced.matches) return;
    for(const c of cells) {
      const distance = Math.hypot(c.x-e.offsetX,c.y-e.offsetY);
      if(distance<58) c.until=performance.now()+380-distance*5;
    }
    refresh();
  };
  start ??= performance.now();
  refresh();
}
draw();
document.fonts.ready.then(draw);
if ('ResizeObserver' in window) new ResizeObserver(draw).observe(canvas);
else window.addEventListener('resize', draw);
reduced.addEventListener('change',draw);
const panels = all('.panel');
const tabs = panels.map((panel,i)=>{
  const title = panel.querySelector('h3');
  const tab = document.createElement('button');
  tab.className = 'tab';
  tab.id = 'tab-'+i;
  tab.textContent = title.textContent;
  title.hidden = true;
  tab.setAttribute('role','tab');
  tab.setAttribute('aria-controls',panel.id);
  panel.setAttribute('role','tabpanel');
  panel.setAttribute('aria-labelledby',tab.id);
  panel.tabIndex = 0;
  tab.onclick = ()=>selectTab(i);
  tab.onkeydown = event=>{
    const n = panels.length;
    const next = {ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[event.key];
    if(next === undefined) return;
    event.preventDefault();
    selectTab(next);
    tabs[next].focus();
  };
  one('.tabs').append(tab);
  return tab;
});
function selectTab(index) {
  tabs.forEach((tab,i)=>{
    tab.tabIndex = index===i ? 0 : -1;
    tab.setAttribute('aria-selected',index===i);
    panels[i].hidden = index!==i;
  });
}
selectTab(0);

function fact(key) {
  return all('[data-fact="'+key+'"]').map(el=>{
    const list = el.querySelector('ul');
    if(list) return el.querySelector('h3').textContent+': '+[...list.children].map(item=>item.textContent).join(', ');
    return el.textContent.trim().replace(/\s+/g,' ');
  }).join('\n');
}
// Earlier intents win equal scores, from narrow questions to broad summaries.
const intents = {
  contact:'contact email mail reach hire hiring connect',
  certificates:'certificates certification certifications certificate credentials',
  paper:'paper research publication published underwater',
  education:'education university degree college studied study',
  stack:'stack tools tool technologies languages frameworks software',
  results:'results metrics numbers accuracy compression',
  skills:'skills skill strengths expertise abilities',
  work:'work project projects audits audit engine experience jobs roles career',
  identity:'name who role about introduction'
};
const commands = ['skills','work','stack','education','paper','certificates','contact'];
const vocabulary = ['whoami',...commands,'results','ls','help','clear'];
function answer(question) {
  const text = question.toLowerCase();
  if(text==='ls') return vocabulary.join('  ');
  if(text==='help') return ['whoami    show profile','ls        list commands','clear     clear the screen','',...commands.concat('results')].join('\n');
  if(text==='whoami') return fact('identity');
  if(text==='sudo hire') return fact('contact');
  if(text==='rabbit') return ' (\\_/)\n (o.o)\n / > >';
  const words = new Set(text.match(/[a-z]+/g));
  let best, score = 0;
  for(const [key,keywords] of Object.entries(intents)) {
    const hits = keywords.split(' ').filter(word=>words.has(word)).length;
    if(hits>score) { best=key; score=hits; }
  }
  if(!best) return 'I couldn’t match that. Type ls for topics.';
  if(best==='work') {
    const [title,before,...after] = fact('work').split('\n');
    return [fact('roles'),title,'Before: '+before,'After: '+after.join(', ')].join('\n');
  }
  return fact(best);
}
const log = one('[role=log]');
const input = one('#question');
const promptText = 'guest@' + one('strong').textContent + ':~$';
one('label[for=question]').textContent = promptText;
const recall = [];
let cursor = 0;
let draft = '';

let finishReply;
function line(text,query=false,animate=false) {
  const p = document.createElement('p');
  p.className = query ? 'line query' : 'line';
  p.textContent = query ? promptText+' '+text : text;
  const typing = animate && !reduced.matches;
  if(typing) log.setAttribute('aria-busy','true');
  log.append(p);
  // Keep the beginning of long answers visible.
  log.scrollTop = Math.min(log.scrollHeight, p.offsetTop);
  if(!typing) return;

  // Reserve the full reply's space so the prompt stays put while typing.
  const written = document.createTextNode('');
  const tail = document.createElement('span');
  tail.className = 'unwritten';
  p.replaceChildren(written,tail);
  const start = performance.now();
  const duration = Math.min(1800,Math.max(460,text.length*18));
  let frameId;
  finishReply = ()=>{
    cancelAnimationFrame(frameId);
    p.textContent = text;
    log.setAttribute('aria-busy','false');
    finishReply = undefined;
  };
  function type(now) {
    const count = Math.max(1,Math.floor(text.length*(now-start)/duration));
    if(count>=text.length) return finishReply();
    written.data = text.slice(0,count);
    tail.textContent = text.slice(count);
    frameId = requestAnimationFrame(type);
  }
  type(start);
}
reduced.addEventListener('change',()=>{ if(reduced.matches) finishReply?.(); });

const greeting = 'Welcome to '+one('h1').firstChild.textContent+'’s shell.';
const welcome = one('.greeting');
let timer;
function finishGreeting() {
  clearInterval(timer);
  welcome.textContent = greeting;
}
const observer = new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting)) return;
  observer.disconnect();
  if(reduced.matches || welcome.textContent) return finishGreeting();
  let n = 0;
  timer = setInterval(()=>{
    welcome.textContent = greeting.slice(0,++n);
    if(n===greeting.length || reduced.matches) finishGreeting();
  },24);
});
observer.observe(one('.session'));
line('whoami',true);
line(answer('whoami'));

function ask(question) {
  if(!question) return;
  finishGreeting();
  finishReply?.();
  if(recall.at(-1)!==question) recall.push(question);
  cursor = recall.length;
  draft = '';
  if(question.toLowerCase()==='clear') {
    log.replaceChildren();
    one('.welcome').hidden = true;
    return;
  }
  line(question,true);
  line(answer(question),false,true);
  if(input.getBoundingClientRect().bottom > innerHeight) {
    input.scrollIntoView({block:'nearest'});
  }
}

input.onkeydown = event=>{
  if(event.isComposing || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
  if(event.key==='Tab' && input.value) {
    const prefix = input.value.toLowerCase();
    const matches = vocabulary.filter(cmd=>cmd.startsWith(prefix));
    // A second Tab or any ambiguous prefix leaves the field normally.
    if(matches.length===1 && input.value!==matches[0]) {
      event.preventDefault();
      input.value = matches[0];
    }
  }
  if(event.key==='ArrowUp' || event.key==='ArrowDown') {
    if(!recall.length) return;
    event.preventDefault();
    if(cursor===recall.length) draft = input.value;
    cursor = Math.max(0,Math.min(recall.length,cursor+(event.key==='ArrowUp'?-1:1)));
    input.value = recall[cursor] ?? draft;
    input.setSelectionRange(input.value.length,input.value.length);
  }
};
one('.session form').onsubmit = event=>{
  event.preventDefault();
  ask(input.value.trim());
  input.value='';
  input.focus();
};
one('a[href="#ask"]').addEventListener('click',()=>{
  requestAnimationFrame(()=>input.focus({preventScroll:true}));
});
for(const command of [...commands,'clear']) {
  const chip = document.createElement('button');
  chip.className = 'chip';
  chip.textContent = command;
  chip.onclick = ()=>ask(command);
  one('.commands').append(chip);
}

