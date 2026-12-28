window.openCase=(host,id,back)=>{const R=host.attachShadow({mode:'open'});R.innerHTML=window.CASES[id];
const $=q=>R.querySelector(q),O=document.getElementById('proj'),C=$('.case'),M=$('#menu'),L=[...R.querySelectorAll('aside a')],S=L.map(a=>$(a.getAttribute('href'))),bar=$('aside i');
$('.top a span').textContent=back;
// the sidebar follows the section on screen
let t=0,now;const read=()=>{t=0;if(!host.isConnected){O.removeEventListener('scroll',ask);removeEventListener('resize',ask);return}const k=$('main').getBoundingClientRect().bottom<innerHeight+4?L.length-1:Math.max(0,...S.map((s,i)=>s.getBoundingClientRect().top<innerHeight*.4?i:-1));if(k!==now){now=k;L.forEach((a,i)=>i==k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}bar.style.transform=`translateY(${L[k].offsetTop}px)`;bar.style.height=L[k].offsetHeight+'px'},ask=()=>{t=t||requestAnimationFrame(read)};
O.addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);ask();
const open=o=>{C.classList.toggle('open',o);M.setAttribute('aria-expanded',o)};M.onclick=()=>open(!C.classList.contains('open'));
R.addEventListener('click',e=>{const a=e.target.closest('aside a');if(a){e.preventDefault();open(false);const s=$(a.getAttribute('href'));O.scrollTo({top:s.id=='overview'?0:O.scrollTop+s.getBoundingClientRect().top-44,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})}else if(!e.target.closest('aside,#menu'))open(false)});
R.addEventListener('keydown',e=>{if(e.key=='Escape'&&C.classList.contains('open')){e.stopPropagation();open(false);M.focus()}});
// Faebler stories: the buttons glide the row sideways, and the band takes each story's color
if($('.track')){const T=$('.track'),B=[...R.querySelectorAll('.tabs button')],P=[...T.children],row=$('.tabs');let at=0;
const mark=k=>{if(k===at||!P[k])return;at=k;$('#stories').style.setProperty('--c',P[k].dataset.c);B.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));P.forEach((s,i)=>s.classList.toggle('on',i===k));row.scrollTo({left:B[k].offsetLeft-row.offsetLeft-20,behavior:'smooth'})};
const go=k=>T.scrollTo({left:k*T.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
T.addEventListener('scroll',()=>mark(Math.round(T.scrollLeft/T.clientWidth)),{passive:true});B.forEach((b,i)=>b.onclick=()=>go(i));
T.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();e.stopPropagation();go(Math.max(0,Math.min(P.length-1,at+d)))}});
const K=[...R.querySelectorAll('.kinds button')];K.forEach(b=>b.onclick=()=>{K.forEach(x=>x.setAttribute('aria-pressed',x===b));R.querySelectorAll('.wall figure').forEach(f=>{f.hidden=b.dataset.k!=='all'&&f.dataset.k!==b.dataset.k})})}
if(R.querySelector('dialog')){
/** @param {string} s @param {ParentNode} [scope] */
function $(s,scope=R){
 const el=scope.querySelector(s)
 if(!(el instanceof HTMLElement)) throw Error('Missing page element '+s)
 return el
}
const dialog=/** @type {HTMLDialogElement} */ ($('dialog'))
/** @type {Element[]} */
let group=[]
let current=0
/** @param {number} step */
function show(step){
 current=(current+step+group.length)%group.length
 dialog.scrollTop=0; const figure=group[current]
 const clone=/** @type {HTMLElement} */ ($('.im,img',figure).cloneNode(true))
 clone.removeAttribute('role');clone.removeAttribute('tabindex');clone.removeAttribute('aria-label')
 if(clone.tagName==='IMG')clone.className='full'
 $('#view').className='panel'
 $('#view').replaceChildren(clone)
 $('#caption').innerHTML=$('figcaption',figure).innerHTML
 $('#count').textContent=(current+1)+' / '+group.length
}
R.querySelectorAll('main figure').forEach(figure=>{
 const v=figure.querySelector('video')
 if(v){
  v.controls=true
  v.muted=true
  v.removeAttribute('role')
  v.removeAttribute('autoplay')
  v.pause()
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let pausedByUser=false
  let visible=false
  const update=()=>{
   if(!visible||motion.matches)v.pause()
   else if(!pausedByUser)v.play().catch(()=>{v.controls=true})
  }
  v.addEventListener('pause',()=>{if(visible&&!motion.matches)pausedByUser=true})
  v.addEventListener('play',()=>{pausedByUser=false})
  motion.addEventListener('change',update)
  new IntersectionObserver(entries=>{
   visible=entries[entries.length-1].intersectionRatio>=0.35
   update()
  },{threshold:[0,0.35]}).observe(v)
  return
 }
 const target=$('.im,img',figure)
 target.tabIndex=0;target.setAttribute('role','button');target.setAttribute('aria-label','Enlarge '+$('img',figure).getAttribute('alt'))
 target.onclick=()=>{
  if(!figure.parentNode)return
  group=[...figure.parentNode.querySelectorAll('figure')].filter(x=>!x.hidden&&!x.querySelector('video'))
  current=group.indexOf(figure);show(0)
  $('#next').hidden=$('#prev').hidden=group.length===1
  dialog.showModal();$('#close').focus()
 }
 target.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();target.click()}}
})
$('#prev').onclick=()=>show(-1);$('#next').onclick=()=>show(1)
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
R.addEventListener('keydown',e=>{
 if(dialog.open){e.stopPropagation();if(e.key==='ArrowRight')show(1);if(e.key==='ArrowLeft')show(-1)}
 
})

}
}
