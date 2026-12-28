// The world and style viewer on the Faebler page. viewer.js calls openWorlds with the page's shadow root.
{
const STYLES={painted:'Painted realism',decorative:'Decorative illustration',poster:'Vintage poster',sepia:'Sepia ink and wash',photo:'Period photograph',storybook:'Storybook watercolor',animation:'Animation',pulp:'Fantasy paperback'}
// Each world lists its pictures by style: file name, short button label, description for screen readers.
const WORLDS=[
 {name:'Pride and Prejudice',sets:{painted:[
  ['pride-person','Elizabeth Bennet','Elizabeth Bennet in a cream Regency dress, with Mr. Darcy behind her at a window'],
  ['pride-place','Pemberley','Pemberley at golden hour, reflected in its lake'],
  ['pride-scene','In the rain','Elizabeth and Mr. Darcy facing each other in heavy rain']]}},
 {name:'Alice in Wonderland',sets:{decorative:[
  ['alice-garden','Mushroom garden','Alice in a blue dress among glowing mushrooms under a pink sky'],
  ['alice-clocks','Room of clocks','Alice holding a pocket watch in a room full of clocks'],
  ['alice-night','Night garden','Alice reaching toward a mushroom in a dark, densely patterned garden']],poster:[
  ['alice-poster','Poppy garden','Alice in a blue dress among red poppies, painted in yellow light like an old poster']]}},
 {name:'The Little Mermaid',sets:{animation:[
  ['mermaid-person','The mermaid','A red-haired mermaid swimming in green light'],
  ['mermaid-place','Sea kingdom','A coral castle glowing on the sea floor'],
  ['mermaid-scene','Rising','The mermaid looking up at the shadow of a ship above her']]}},
 {name:'Dracula',sets:{painted:[
  ['dracula-person','Count Dracula','Count Dracula in a long red velvet coat'],
  ['dracula-place','The castle','A castle on a cliff under a full moon and storm clouds'],
  ['dracula-scene','The battlements','Dracula on the castle wall at night, his cape in the wind']]}},
 {name:'Peter Rabbit',sets:{storybook:[
  ['rabbit-person','Peter','Peter Rabbit standing in his blue jacket'],
  ['rabbit-place','The garden','Mr. McGregor’s vegetable garden and cottage'],
  ['rabbit-scene','Under the gate','Peter squeezing under the garden gate']]}},
 {name:'Around the World in Eighty Days',sets:{poster:[
  ['world-run','Phileas Fogg','Phileas Fogg running along a railway track with a red suitcase'],
  ['world-balloon','The journey','A hot air balloon above a steamship and a steam train']],painted:[
  ['world-study','Phileas Fogg','Phileas Fogg checking his watch in his study, beside a globe and trunks']]}},
 {name:'Seven Dials Mystery',sets:{sepia:[
  ['dials-person','Bundle Brent','Bundle Brent in a brown 1920s coat and cloche hat'],
  ['dials-place','House and street','A country house above a London street, in sepia ink'],
  ['dials-scene','Seven clocks','A hand setting down one of a row of old clocks']]}},
 {name:'Conan',sets:{pulp:[
  ['conan-king','Conan','Conan with a horned crown above a row of green skulls'],
  ['conan-knight','Trocero','Trocero in steel armor with his arms crossed'],
  ['conan-warrior','The thief','A red-haired warrior holding a sword']]}},
 {name:'Gilded Age',sets:{photo:[
  ['gilded-person','Socialite','A woman in a high-necked beaded gown against a blue backdrop'],
  ['gilded-place','Ballroom','An empty ballroom with gold ceilings and marble columns'],
  ['gilded-scene','The ball','Guests in evening dress crossing a chandeliered hall']]}},
 {name:'Wuthering Heights',sets:{painted:[
  ['heights-person','Heathcliff','Heathcliff on the moor under dark clouds'],
  ['heights-place','The house','A low stone house on a misty moor'],
  ['heights-scene','On the moor','Heathcliff and Catherine holding hands as light breaks through the clouds']]}},
 {name:'Jane Eyre',sets:{painted:[
  ['eyre-person','Jane Eyre','Jane Eyre in a grey dress beside a candle'],
  ['eyre-place','Thornfield Hall','Thornfield Hall at dusk with lit windows'],
  ['eyre-scene','The fire','Jane in a dark corridor beside a door lit by fire']]}},
 {name:'Sherlock Holmes',sets:{painted:[
  ['sherlock-person','Sherlock Holmes','Sherlock Holmes in a dark coat beside an oil lamp'],
  ['sherlock-place','The street','A foggy London street with lit windows'],
  ['sherlock-scene','The clue','Holmes studying a glove through a magnifying glass']]}},
 {name:'Cinderella',sets:{animation:[
  ['cinderella','The glass slipper','A glass slipper on stone steps at night, with a golden carriage behind it']]}},
 {name:'Peter Pan',sets:{animation:[
  ['pan','Over London','Peter Pan flying over London at night beside a crescent moon']]}},
 {name:'The Wizard of Oz',sets:{animation:[
  ['oz','Yellow brick road','The yellow brick road winding through poppies to the Emerald City']]}},
 {name:'Pinocchio',sets:{animation:[
  ['pinocchio','The workshop','Pinocchio sitting in a workshop full of clocks and tools']]}},
 {name:'Agnes Grey',sets:{storybook:[
  ['agnes','The couple','A young woman and a man in loose watercolor']]}},
 {name:'Frankenstein',sets:{painted:[
  ['frankenstein','The laboratory','Victor Frankenstein working at a bench as lightning strikes outside']]}},
 {name:'The Picture of Dorian Gray',sets:{painted:[
  ['dorian','The portrait','Dorian Gray facing the aged portrait of himself']]}},
 {name:'Sense and Sensibility',sets:{painted:[
  ['sense','The sisters','Elinor and Marianne Dashwood in a meadow of flowers']]}},
 {name:'Persuasion',sets:{painted:[
  ['persuasion','By the sea','Anne Elliot looking back over her shoulder beside the sea at dusk']]}},
 {name:'Les Misérables',sets:{painted:[
  ['miserables','The barricade','A bearded man beside a candle on a dark Paris street']]}},
 {name:'Renaissance Europe',sets:{painted:[
  ['renaissance','Florence','A painter at work above the rooftops and dome of Florence']]}}
]
const src=file=>'img/faebler/'+file+'.webp'

window.openWorlds=R=>{
 const $=q=>R.querySelector(q),frame=$('#world-frame'),worldRow=$('#world-list'),styleRow=$('#style-list'),pictureRow=$('#picture-list')
 let world=0,style='painted',slot=0,request=0

 const button=(row,text,pick)=>{
  const b=document.createElement('button')
  b.type='button';b.append(text);b.onclick=pick;row.append(b)
  return b
 }
 const press=(row,on)=>[...row.children].forEach((b,i)=>b.setAttribute('aria-pressed',on(i)))
 // Scrolls only the row, never the page.
 const reveal=(row,b)=>{
  const left=b.offsetLeft-row.offsetLeft
  if(left<row.scrollLeft||left+b.offsetWidth>row.scrollLeft+row.clientWidth)row.scrollLeft=left-16
 }
 const keys=Object.keys(STYLES)

 function show(){
  const w=WORLDS[world],set=w.sets[style]
  slot=Math.min(slot,set.length-1)
  const [file,label,alt]=set[slot]
  press(worldRow,i=>i===world);press(styleRow,i=>keys[i]===style)
  reveal(worldRow,worldRow.children[world]);reveal(styleRow,styleRow.children[keys.indexOf(style)])
  const focused=[...pictureRow.children].indexOf(R.activeElement)
  pictureRow.replaceChildren()
  set.forEach((p,i)=>button(pictureRow,p[1],()=>{slot=i;show()}))
  press(pictureRow,i=>i===slot)
  $('#pictures').hidden=set.length<2
  if(focused>=0)pictureRow.children[slot].focus()
  $('#world-name').textContent=w.name
  $('#world-detail').textContent=label+', '+STYLES[style].toLowerCase()
  const others=Object.keys(w.sets).filter(k=>k!==style)
  $('#world-other').textContent=others.length?'Also in '+others.map(k=>STYLES[k].toLowerCase()).join(' and ')+'.':''

  // Wait for the new picture before fading, and ignore it if another was chosen meanwhile.
  const mine=++request,next=new Image()
  next.alt=alt
  const place=()=>{
   if(mine!==request)return
   const old=frame.querySelector('img')
   if(old&&old.getAttribute('src')===src(file)){old.alt=alt;return}
   frame.classList.toggle('square',next.naturalWidth>next.naturalHeight*.9)
   frame.querySelectorAll('img:not(:last-child)').forEach(i=>i.remove())
   frame.append(next)
   const drop=()=>old&&old.remove()
   if(old&&!matchMedia('(prefers-reduced-motion:reduce)').matches){next.className='in';setTimeout(drop,500)}else drop()
   set.forEach(p=>{new Image().src=src(p[0])})
  }
  next.onload=place;next.onerror=place
  next.src=src(file)
 }
 function pickWorld(i){
  world=(i+WORLDS.length)%WORLDS.length
  if(!WORLDS[world].sets[style])style=Object.keys(WORLDS[world].sets)[0]
  show()
 }
 // Keep the world if it was made in this style. Otherwise go to the next world that was.
 function pickStyle(key){
  style=key
  while(!WORLDS[world].sets[key])world=(world+1)%WORLDS.length
  show()
 }

 WORLDS.forEach((w,i)=>{
  const img=new Image()
  img.loading='lazy';img.alt='';img.src=src('thumb-'+Object.values(w.sets)[0][0][0])
  button(worldRow,img,()=>pickWorld(i)).append(w.name)
 })
 keys.forEach(k=>button(styleRow,STYLES[k],()=>pickStyle(k)))
 $('#world-prev').onclick=()=>pickWorld(world-1)
 $('#world-next').onclick=()=>pickWorld(world+1)
 $('#worlds-app').addEventListener('keydown',e=>{
  if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
  const row=e.target.parentNode,step=e.key==='ArrowRight'?1:-1
  if(![worldRow,styleRow,pictureRow].includes(row))return
  e.preventDefault()
  const n=row.children.length,i=([...row.children].indexOf(e.target)+step+n)%n
  row.children[i].focus();row.children[i].click()
 })
 show()
}
}
