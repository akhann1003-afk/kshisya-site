(()=>{const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// вайб
const vs=$('vs'),fg=[...vs.children],N=fg.length;fg.forEach(f=>{const c=f.cloneNode(true);c.setAttribute('aria-hidden','true');vs.append(c)});
const per=()=>vs.children[N].offsetLeft-vs.children[0].offsetLeft;let pos=0,hold=0,over=false,seen=false,last=0,dg=null;
const vu=()=>{$('vb').style.transform=`translateX(${(vs.scrollLeft%per())/per()*400}%)`};vs.addEventListener('scroll',vu,{passive:true});addEventListener('resize',vu);
const rest=ms=>{hold=performance.now()+ms};
const drift=t=>{const dt=Math.min(50,t-last);last=t;if(seen&&!over&&!dg&&t>hold&&!document.hidden){if(Math.abs(pos-vs.scrollLeft)>2)pos=vs.scrollLeft;pos+=dt*.032;if(pos>=per())pos-=per();vs.scrollLeft=pos}requestAnimationFrame(drift)};
const step=d=>{rest(3500);const p=per(),pts=fg.map(f=>f.offsetLeft-fg[0].offsetLeft);let x=vs.scrollLeft;if(d>0&&x>=p)vs.scrollLeft=x-=p;if(d<0&&x<10)vs.scrollLeft=x+=p;const all=[...pts,...pts.map(q=>q+p)];vs.scrollTo({left:d>0?all.find(q=>q>x+10):all.reverse().find(q=>q<x-10),behavior:calm?'auto':'smooth'})};
$('vl').onclick=()=>step(-1);$('vr').onclick=()=>step(1);vs.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}};
vs.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')over=true});vs.addEventListener('pointerleave',()=>{over=false});vs.addEventListener('focus',()=>{over=vs.matches(':focus-visible')});vs.addEventListener('blur',()=>{over=false});
for(const n of['touchstart','touchmove','touchend','wheel'])vs.addEventListener(n,()=>rest(3500),{passive:true});
vs.onpointerdown=e=>{if(e.pointerType==='mouse')dg=[e.clientX,vs.scrollLeft]};addEventListener('pointermove',e=>{if(dg){vs.classList.add('drag');vs.scrollLeft=dg[1]-(e.clientX-dg[0])}});addEventListener('pointerup',()=>{if(dg)rest(1500);dg=null;vs.classList.remove('drag')});
new IntersectionObserver(e=>{seen=e[0].isIntersecting},{threshold:.2}).observe(vs);if(!calm)requestAnimationFrame(drift);
// розклад
const tb=[...$('tabs').children],pn=[...$('wd').children],pi=[...$('ph').children];let day=tb.findIndex(b=>b.getAttribute('aria-selected')==='true'),tm;
// Нове фото зʼявляється лише коли завантажилось, доти видно попереднє
let want;const photo=n=>{if(pi.length<2)return;want=n;const p=pi[n],go=()=>{if(want===n)pi.forEach((x,i)=>x.classList.toggle('on',i===n))};p.loading='eager';if(p.complete&&p.naturalWidth)return go();p.addEventListener('load',go,{once:true});if(p.complete&&p.currentSrc)p.src=p.getAttribute('src')};
pi.forEach(p=>{let k=0;p.addEventListener('error',()=>{if(k++<3)setTimeout(()=>{p.src=p.getAttribute('src')},1500*k)})});
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();pi.forEach(p=>{p.loading='eager'});if(day>=0)photo(day)}},{rootMargin:'1500px'}).observe($('ph'));
const show=n=>{day=n;tb.forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1});photo(n);const t=$('tabs');if(t.scrollWidth>t.clientWidth)t.scrollTo({left:tb[n].offsetLeft-t.offsetLeft-44,behavior:calm?'auto':'smooth'});$('wd').classList.add('out');clearTimeout(tm);tm=setTimeout(()=>{pn.forEach((p,i)=>{p.hidden=i!==n});$('wd').classList.remove('out')},calm?0:250)};
tb.forEach((b,i)=>{b.onclick=()=>show(i);b.onkeydown=e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();const n=(i+k+tb.length)%tb.length;show(n);tb[n].focus({preventScroll:true})}}});
// дача
const lb=$('lb'),hp=[...$('hg').querySelectorAll('img')],li=lb.querySelector('img');let ln=0,tx=null;
const pic=n=>{ln=(n+hp.length)%hp.length;li.src=hp[ln].dataset.full;li.alt=hp[ln].alt;$('lc').textContent=`${hp[ln].alt}  ·  ${ln+1} / ${hp.length}`;if(!calm)li.animate([{opacity:.2},{opacity:1}],{duration:280,easing:'ease-out'})};
$('hg').onclick=e=>{const b=e.target.closest('button');if(!b)return;pic([...$('hg').children].indexOf(b));lb.showModal();document.body.style.overflow='hidden'};
$('lp').onclick=()=>pic(ln-1);$('ln').onclick=()=>pic(ln+1);$('lx').onclick=()=>lb.close();lb.onclose=()=>{document.body.style.overflow='';$('hg').children[ln].focus({preventScroll:true})};lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.onkeydown=e=>{if(e.key==='ArrowRight')pic(ln+1);if(e.key==='ArrowLeft')pic(ln-1)};lb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>40)pic(ln+(d<0?1:-1))},{passive:true});
$('pq').onclick=e=>{const a=e.target.closest('[data-room]');if(a){const r=$(a.dataset.room);r.checked=true;$('rl').textContent=r.value}};
// маршрути й FAQ
const fold=root=>root.addEventListener('click',e=>{const b=e.target.closest('[aria-controls]');if(!b||!root.contains(b))return;const o=b.getAttribute('aria-expanded')!=='true';root.querySelectorAll('[aria-controls]').forEach(x=>{const y=x===b&&o;x.setAttribute('aria-expanded',y);$(x.getAttribute('aria-controls')).classList.toggle('on',y);})});fold($('wg'));fold($('fq'));
// занурення
// Відео: фото видно, доки воно не почне грати. Без руху або з економією трафіку лишається фото
const film=(host,file,near)=>{if(!host||!('video' in host.dataset)||calm||navigator.connection?.saveData)return;const v=document.createElement('video');v.muted=v.defaultMuted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.tabIndex=-1;v.preload='auto';v.addEventListener('playing',()=>v.classList.add('on'),{once:true});v.addEventListener('error',()=>v.remove());
let vis=false;const run=()=>{if(vis&&!document.hidden)v.play().catch(()=>{});else v.pause()};
const go=()=>{v.src=file;host.querySelector(':scope>img').after(v);new IntersectionObserver(e=>{vis=e.at(-1).isIntersecting;run()}).observe(host);document.addEventListener('visibilitychange',run)};
const start=()=>near?new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();go()}},{rootMargin:near}).observe(host):go();document.readyState==='complete'?start():addEventListener('load',start,{once:true})};
film($('hero'),matchMedia('(max-aspect-ratio:3/4)').matches?'/video/hero-m.mp4':'/video/hero.mp4');film($('av'),'/video/about.mp4','300px');
const dv=$('dive'),rolls=[[$('top'),$('about')]];
for(const e of document.querySelectorAll('.pin'))new ResizeObserver(()=>e.style.setProperty('--h',e.offsetHeight+'px')).observe(e);
const cl=v=>Math.min(1,Math.max(0,v)).toFixed(3);let tick=0;
const dive=()=>{tick=0;const vh=innerHeight;for(const [w,n] of rolls)w.style.setProperty('--o',cl((vh-n.getBoundingClientRect().top)/(vh*.6)));const r=dv.getBoundingClientRect();dv.style.setProperty('--p',cl(-r.top/(vh*.7)))};
const ask=()=>{if(!tick)tick=requestAnimationFrame(dive)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);dive();
// форма
const nm=$('name'),em=$('email'),ph=$('phone'),okE=v=>/^\S+@\S+\.\S+$/.test(v),okP=v=>/^\+?[\d\s()-]{9,}$/.test(v);const chk=(b,i,t)=>{$(b).classList.toggle('bad',!t);i.setAttribute('aria-invalid',!t);return t};
const ce=()=>{const e=em.value.trim(),p=ph.value.trim();return chk('fc',em,e?okE(e):!!p)},cp=()=>{const p=ph.value.trim();return chk('fp',ph,!p||okP(p))};
nm.oninput=()=>$('fn').classList.contains('bad')&&chk('fn',nm,nm.value.trim());em.oninput=()=>$('fc').classList.contains('bad')&&ce();ph.oninput=()=>{$('fp').classList.contains('bad')&&cp();$('fc').classList.contains('bad')&&ce()};
const drop=(b,o,l,other)=>{const set=v=>{$(b).setAttribute('aria-expanded',v);$(o).classList.toggle('on',v)};$(b).onclick=()=>{const v=$(b).getAttribute('aria-expanded')!=='true';if(v)other()(false);set(v)};$(o).addEventListener('change',e=>{$(l).textContent=e.target.value});$(o).addEventListener('click',e=>{if(e.target.type==='radio'&&e.detail)set(false)});$(b).parentElement.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);$(b).focus()}});return set};
const so=drop('sb','so','sv',()=>ro),ro=drop('rb','ro','rl',()=>so);
const sv0=$('sv').textContent,rl0=$('rl').textContent;
$('fm').onsubmit=async e=>{e.preventDefault();const a=chk('fn',nm,nm.value.trim()),b=ce(),c=cp();if(!a||!b||!c)return(a?b?ph:em:nm).focus();
const g=$('go'),t=g.firstElementChild,pick=n=>document.querySelector(`#fm [name=${n}]:checked`)?.value||'';g.disabled=true;t.textContent='Надсилаємо…';$('eg').classList.remove('on');
let ok=false;try{const r=await fetch('/api/lead',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:nm.value,email:em.value,phone:ph.value,messenger:pick('m'),date:pick('d'),room:pick('r'),website:$('website').value})});ok=r.ok}catch{}
g.disabled=false;t.textContent='Так, я хочу';if(!ok)return $('eg').classList.add('on');
$('fm').reset();$('sv').textContent=sv0;$('rl').textContent=rl0;$('form').classList.add('sent');$('ok').focus({preventScroll:true});$('form').scrollIntoView({behavior:calm?'auto':'smooth'})};
// меню, тости, перемикач
const mn=o=>{$('menu').classList.toggle('on',o);$('burg').setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';(o?$('shut'):$('burg')).focus({preventScroll:true})};$('burg').onclick=()=>mn(true);$('shut').onclick=()=>mn(false);$('menu').addEventListener('click',e=>{if(e.target.closest('a'))mn(false)});addEventListener('keydown',e=>{if(!$('menu').classList.contains('on'))return;if(e.key==='Escape')mn(false);if(e.key==='Tab'){const f=[...$('menu').querySelectorAll('a,button')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});
let tt;document.addEventListener('click',e=>{const b=e.target.closest('[data-soon]');if(!b)return;$('toast').textContent=b.dataset.soon||'Ця сторінка ще готується';$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),2200)});
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');if(o){mnClose();$(o.dataset.open).showModal()}if(e.target.closest('[data-close]')||e.target.id==='rq')$('rq').close()});const mnClose=()=>{if($('menu').classList.contains('on'))mn(false)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.rv').forEach(e=>io.observe(e));requestAnimationFrame(vu);
})();
