const $=id=>document.getElementById(id)
const shapes={
 undo:'M9 5 4 10l5 5M4 10h10a6 6 0 0 1 0 12h-2',redo:'m15 5 5 5-5 5m5-5H10a6 6 0 0 0 0 12h2',
 cloud:'M6 18a5 5 0 1 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1-1 8M9 15l2.5 2.5L16 13',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4.7 2.5Q12 12 12 14m0 3v.1',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',reset:'M4 10a8 8 0 1 1 2 8M4 4v6h6',
 move:'M2 12h20m-3-3 3 3-3 3M5 9l-3 3 3 3M12 2v20M9 5l3-3 3 3M9 19l3 3 3-3',
 plus:'M12 5v14M5 12h14',close:'M6 6l12 12M6 18 18 6',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
 safe:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M7 7h10v10H7Z',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.25',
 post:'M4.5 3h15v18h-15Z',story:'M6 2h12v20H6Z',wide:'M2 6h20v12H2Z',
 check:'m4 12 5 5L20 6',none:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M5 19 19 5'
}
function icon(name){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+shapes[name]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(a=>a.innerHTML=icon(a.dataset.i))
$('wordmark').src=assets.logo
let project={t:'A',f:'post',pos:{A:0,B:0,C:0},pages:initial()},moving='hero',db,ready=false,undo=[],redo=[],lastEdit='',lastTime=0,timer,raf,busy=false
const custom={},names={A:'Poster',B:'Series',C:'Question'},examples={A:['Live session','Match review'],C:['Favorite hero','One more game']}
const page=()=>project.pages[project.t][project.pos[project.t]], crop=()=>page().crop[project.f]??=baseCrop()
function message(str){$('toast').hidden=false;$('toast').textContent=str;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,3200)}
function button(id,fn){$(id).onclick=fn}
function safeText(value){return String(value).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]))}
function show(title,html){
 $('modalTitle').textContent=title;$('modalBody').innerHTML=html
 if(!$('modal').open)$('modal').showModal()
}
function ask(title,body,cb){
 show(title,'<p>'+body+'</p><div style="text-align:right"><button id="no">Cancel</button> <button class="primary" id="yes">Confirm</button></div>')
 button('yes',()=>{$('modal').close();cb()});button('no',()=>$('modal').close())
}
button('close',()=>$('modal').close())
$('modal').onclick=e=>{if(e.target===$('modal')&&!$('modal').matches(':hover'))$('modal').close()}
button('help',()=>show('Using Studio','<p>Choose a template and format. Copy and images are shared across formats. Headline size and framing are saved separately.</p><p>Drag the selected layer on the canvas. Use + to import images. The safe area overlay stays out of exports.</p><p>Use the arrows to reorder series cards. Segment controls override automatic numbering for the current card. Use Auto to follow the series order.</p><p>Download a PNG or use the arrow for ZIP options. Projects are stored locally in this browser.</p><button id="backup" class="primary">Save project</button> <button id="restore">Open project</button>'))
button('typeInfo',()=>show('GAMED headlines','Roboto Flex ExtraBold 800 · Width 44 · Slant −10 · Grade −200 · Tracking 0% · Line height 80%.<p>Ice blue to white gradient at 50% over white. Use up to three lines. Long text scales down to fit.</p>'))
function persist(){
 try{
  localStorage.setItem('gamed-studio-v1',JSON.stringify(project))
  $('save').lastElementChild.textContent=Object.values(custom).some(x=>x.temp)?'Temporary media':'Saved locally'
 }catch{$('save').lastElementChild.textContent='This tab only'}
}
async function storage(){
 try{
  db=await new Promise((ok,fail)=>{
   const req=indexedDB.open('gamed-studio-images',1)
   req.onupgradeneeded=()=>req.result.createObjectStore('media',{keyPath:'key'})
   req.onsuccess=()=>ok(req.result);req.onerror=fail
  })
  let records=await new Promise((ok,fail)=>{let r=db.transaction('media').objectStore('media').getAll();r.onsuccess=()=>ok(r.result);r.onerror=fail})
  for(const record of records)await addMedia(record,false).catch(()=>{})
 }catch{db=null}
 try{
  let saved=JSON.parse(localStorage.getItem('gamed-studio-v1'))
  if(saved&&valid(saved))project=saved
 }catch{}
}
function valid(p){
 return p&&Object.hasOwn(names,p.t)&&Object.hasOwn(dims,p.f)&&Object.keys(names).every(k=>{
  const list=p.pages?.[k]
  return Array.isArray(list)&&list.length>=1&&list.length<=6&&(k==='B'||list.length===2)&&Number.isInteger(p.pos?.[k])&&!!list[p.pos[k]]&&list.every(item=>(!item.segments||(Number.isInteger(item.segments)&&item.segments>=1&&item.segments<=10&&Number.isInteger(item.active)&&item.active>=1&&item.active<=item.segments))&&typeof item.title==='string'&&typeof item.sub==='string'&&item.title.length<=100&&item.sub.length<190&&typeof item.grid==='boolean'&&Number.isFinite(item.light)&&[item.bg,item.hero].every(v=>typeof v==='string'&&/^(none|[0-9]+|u[a-z0-9-]+)$/.test(v))&&item.crop&&Object.entries(item.crop).every(([f,props])=>Object.hasOwn(dims,f)&&Object.keys(baseCrop()).every(i=>Number.isFinite(props[i]))))
 })
}
async function addMedia(r,save=true){
 if(!/^u[a-z0-9-]+$/.test(r.key)||!/^data:image\/(png|jpeg|webp|avif);base64,/.test(r.data)||!['bg','hero'].includes(r.kind))throw Error('Invalid image')
 await loadImage(r.key,r.data)
 let im=images[r.key],thumb=document.createElement('canvas');thumb.width=thumb.height=180
 let s=180/Math.min(im.width,im.height)
 thumb.getContext('2d').drawImage(im,(180-im.width*s)/2,(180-im.height*s)/2,im.width*s,im.height*s)
 assets[r.key+'t']=thumb.toDataURL('image/webp',.85)
 if(save)try{await new Promise((ok,fail)=>{let tx=db.transaction('media','readwrite');tx.oncomplete=ok;tx.onabort=fail;tx.objectStore('media').put({...r,temp:false})});r.temp=false}catch{r.temp=true}
 custom[r.key]=r
}
function remember(id=''){
 const now=Date.now()
 if(!id||id!==lastEdit||now-lastTime>750){
  undo.push(JSON.stringify(project));if(undo.length>60)undo.shift()
 }
 lastEdit=id;lastTime=now;redo=[]
}
function historyStep(from,to){
 if(!from.length)return
 lastEdit='';to.push(JSON.stringify(project));project=JSON.parse(from.pop());refresh()
}
button('undo',()=>historyStep(undo,redo));button('redo',()=>historyStep(redo,undo))
function redraw(){
 cancelAnimationFrame(raf)
 raf=requestAnimationFrame(()=>{
  let {t,f,pages,pos}=project
  paint($('art'),t,f,page(),pos[t],pages[t].length)
  const thumb=$('variants').querySelector('.on canvas')
  if(thumb)paint(thumb,t,'post',page(),pos[t],pages[t].length)
 })
 $('undo').disabled=!undo.length;$('redo').disabled=!redo.length
 $('count').textContent=page().title.length+' / 70';persist()
}
function fit(){
 let [w,h]=dims[project.f],width=$('stage').clientWidth,height=$('stage').clientHeight
 const z=Math.min(width/w,height/h)
 $('paper').style.width=w*z+'px';$('paper').style.height=h*z+'px'
 $('res').textContent=w+' × '+h+' px'
 $('guide').style.setProperty('--zone',project.f==='story'?'13.021% 5.55% 14.063%':'5%')
}
new ResizeObserver(fit).observe($('stage'))
function choices(kind){
 const isbg=kind==='bg'
 const list=isbg?['1657','1649','1652','1654','10397','8371']:['1645','3609','8423','2254','7853','7925','7765','6737','6721','6713','6709']
 if(!isbg&&project.t==='B')list.unshift(...list.splice(4,3))
 if(!isbg&&project.t==='C')list.unshift(...list.splice(7,4))
 return [...Object.keys(custom).filter(k=>custom[k].kind===kind).reverse(),...list,'none']
}
function pickHTML(kind,full){
 const id=page()[kind],items=choices(kind)
 if(!full){if(!items.slice(0,4).includes(id))items.unshift(id);items.length=4}
 const records=kind==='bg'?landscapes:characters
 return items.map(k=>{
  let title=safeText(custom[k]?.name||records[k]||'File unavailable')
  return '<button class="pick '+(k===id?'on':'')+'" data-key="'+k+'" title="'+title+'" aria-label="'+title+'">'+(assets[k+'t']?'<img alt="" src="'+assets[k+'t']+'">':icon('none'))+(full?'<span>'+title+'</span>':'')+'</button>'
 }).join('')+'<button class="pick upload" data-key="upload" title="Upload images" aria-label="Upload images">'+icon('plus')+'</button>'
}
function setAsset(kind,key){
 remember();page()[kind]=key
 for(const x of Object.values(page().crop))Object.assign(x,kind==='hero'?{x:0,y:0,zoom:100}:{bx:0,by:0,bzoom:100})
 if(kind==='bg'&&custom[key])page().light=85
 moving=kind;refresh()
}
function picks(kind,container,full=false){
 container.innerHTML=pickHTML(kind,full)
 container.onclick=e=>{
  let b=e.target.closest('button[data-key]');if(!b)return
  if(full)$('modal').close()
  if(b.dataset.key==='upload'){$('file').dataset.kind=kind;$('file').click()}
  else setAsset(kind,b.dataset.key)
 }
}
function selectLayer(kind){
 moving=kind
 for(const key of ['hero','bg'])$('move'+key).classList.toggle('on',key===moving)
 $('bgZoomRow').hidden=kind!=='bg'
}
for(let kind of ['hero','bg']){
 button('all'+kind,()=>{
  show(kind==='hero'?'Characters':'Backgrounds','<div class="picks" id="palette"></div><p>'+(kind==='hero'?'Use PNG or WebP with transparency for characters.':'Select multiple backgrounds at once. Adjust framing for each format.')+'</p>')
  picks(kind,$('palette'),true)
 })
 button('move'+kind,()=>{selectLayer(kind);message(kind==='hero'?'Drag the character on the canvas':'Drag the background on the canvas')})
 button('reset'+kind,()=>{remember();Object.assign(crop(),kind==='bg'?{bx:0,by:0,bzoom:100}:{x:0,y:0,zoom:100});refresh()})
}
const encode=file=>new Promise((resolve,reject)=>{let r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})
$('file').onchange=async e=>{
 let input=e.target,kind=input.dataset.kind,files=[...input.files],ok=0,last
 input.value=''
 for(const file of files)try{
  let key='u'+crypto.randomUUID(),r={key,kind,name:file.name.slice(0,32),data:await encode(file)}
  await addMedia(r);last=key;ok++
 }catch{}
 if(ok)setAsset(kind,last)
 if(files.length&&last&&custom[last].temp)message('Temporary files. Save your project via Help.')
 else if(files.length)message(ok?'Uploaded '+ok+' of '+files.length+' · All images':'Select PNG, JPG, WebP or AVIF files.')
}
function range(id){
 const el=$(id)
 el.nextElementSibling.textContent=el.value+'%'
 el.style.setProperty('--val',100*(el.value-el.min)/(el.max-el.min)+'%')
}
function segmentUI(){
 const {t,pos,pages}=project
 $('segments').hidden=t!=='B'
 if(t!=='B')return
 const item=page(), total=item.segments||pages.B.length
 const options=n=>Array.from({length:n},(_,i)=>'<option value="'+(i+1)+'">'+String(i+1).padStart(2,'0')+'</option>').join('')
 $('total').innerHTML=options(10);$('total').value=total
 $('active').innerHTML=options(total);$('active').value=item.active||pos.B+1
 $('auto').classList.toggle('on',!item.segments)
}
for(const k of ['active','total'])$(k).onchange=()=>{
 remember();page().segments=+$('total').value;page().active=Math.min(+$('active').value,page().segments);refresh()
}
button('auto',()=>{remember();delete page().segments;delete page().active;refresh()})
for(const b of $('sizes').children)b.onclick=()=>{remember();crop().size=+b.dataset.size;refresh()}
function refresh(){
 segmentUI()
 for(const b of $('sizes').children)b.classList.toggle('on',+b.dataset.size===preset(crop().size))
 let {t,f,pos,pages}=project
 document.body.dataset.t=t
 for(const group of ['templates','formats'])for(const b of $(group).children){
  const active=b.dataset.k===(group==='templates'?t:f)
  b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)
 }
 $('variantLabel').textContent=t==='B'?'Steps':'Variants'
 $('manage').hidden=t!=='B';$('prevStep').disabled=pos.B===0;$('nextStep').disabled=pos.B===pages.B.length-1;$('remove').disabled=pages.B.length<=1;$('add').disabled=pages.B.length>=6
 $('series').hidden=$('bundle').hidden=t!=='B'
 $('variants').className=t==='B'?'':'pair'
 $('variants').replaceChildren()
 pages[t].forEach((item,i)=>{
  let b=document.createElement('button');b.title=examples[t]?.[i]||'Step '+(i+1);b.setAttribute('aria-label',b.title)
  b.className='thumb'+(i===pos[t]?' on':'')
  b.innerHTML='<canvas></canvas>'+(i===pos[t]?'<i>'+icon('check')+'</i>':'')
  paint(b.firstChild,t,'post',item,i,pages[t].length)
  b.onclick=()=>{lastEdit='';pos[t]=i;moving='hero';refresh()};$('variants').append(b)
 })
 $('title').value=page().title;$('sub').value=page().sub
 $('subLabel').textContent={A:'Ribbon text',B:'Description',C:'Category'}[t]
 $('sub').maxLength={A:42,B:110,C:24}[t];$('sub').rows=t==='B'?2:1
 $('grid').checked=page().grid
 for(const k of ['zoom','bzoom','light']){$(k).value=k==='light'?page().light:crop()[k];range(k)}
 for(const k of ['hero','bg']){
  picks(k,$(k));$('move'+k).disabled=page()[k]==='none'
 }
 $('zoom').disabled=page().hero==='none'
 $('bzoom').disabled=$('light').disabled=page().bg==='none'
 if(page()[moving]==='none')moving=moving==='hero'?'bg':'hero'
 selectLayer(moving);fit();redraw()
}
for(const k of ['title','sub']){
 $(k).oninput=e=>{
  remember(k)
  const max=k==='title'?3:project.t==='B'?2:1
  let value=e.target.value.split('\n').map((s,i)=>i>=max?' '+s:s).reduce((a,s,i)=>a+(i&&i<max?'\n':'')+s,'')
  if(value!==e.target.value)e.target.value=value
  page()[k]=value;redraw()
 }
}
for(const k of ['zoom','bzoom','light'])$(k).oninput=()=>{
 remember(k);(k==='light'?page():crop())[k]=+$(k).value
 range(k);if(k==='zoom')selectLayer('hero');redraw()
}
$('grid').onchange=()=>{remember();page().grid=$('grid').checked;redraw()}
function moveStep(by){
 const from=project.pos.B,to=from+by,list=project.pages.B
 if(to<0||to>=list.length)return
 remember();list.splice(to,0,list.splice(from,1)[0]);project.pos.B=to;refresh()
}
button('prevStep',()=>moveStep(-1));button('nextStep',()=>moveStep(1))
button('add',()=>{
 if(project.pages.B.length>=6)return
 remember();let n=++project.pos.B
 project.pages.B.splice(n,0,defaults('NEXT\nSTEP','Add a short description.',8423,1657,36));refresh()
})
button('remove',()=>{
 if(project.pages.B.length<=1)return
 remember();project.pages.B.splice(project.pos.B,1);project.pos.B=Math.min(project.pos.B,project.pages.B.length-1);refresh()
})
button('reset',()=>ask('Reset layout?','Restore the original copy, images and framing for this variant in all formats? Other variants will stay unchanged.',()=>{
 remember();const {t,pos,pages}=project
 pages[t][pos[t]]=initial()[t][pos[t]]||defaults('NEXT\nSTEP','Add a short description.',8423,1657,36)
 refresh()
}))
button('guides',()=>{$('guide').hidden=!$('guide').hidden;$('guides').classList.toggle('on',!$('guide').hidden)})
button('expand',()=>document.body.classList.toggle('full'))
let drag
$('art').onpointerdown=e=>{
 if(!ready||e.button!==0||page()[moving]==='none')return
 const bg=moving==='bg',x=bg?'bx':'x',y=bg?'by':'y'
 drag={x,y,px:e.clientX,py:e.clientY,a:crop()[x],b:crop()[y],s:$('art').width/$('art').getBoundingClientRect().width}
 $('art').setPointerCapture(e.pointerId)
}
$('art').onpointermove=e=>{
 if(!drag)return
 const d=drag
 if(!d.changed){remember();d.changed=true}
 const [w,h]=dims[project.f]
 crop()[d.x]=clamp(Math.round(d.a+(e.clientX-d.px)*d.s),-w,w)
 crop()[d.y]=clamp(Math.round(d.b+(e.clientY-d.py)*d.s),-h,h)
 if(d.x==='bx'){
  const img=images[page().bg],s=Math.max(w/img.width,h/img.height)*crop().bzoom/100
  for(const [k,v] of [['bx',img.width*s-w],['by',img.height*s-h]])crop()[k]=clamp(crop()[k],-v/2,v/2)
 }
 redraw()
}
$('art').onlostpointercapture=()=>drag=null
document.addEventListener('keydown',e=>{
 if($('modal').open)return
 if(e.key==='Escape'){document.body.classList.remove('full');$('menu').hidden=true}
 if(e.target.matches('input,textarea'))return
 if((e.metaKey||e.ctrlKey)&&e.code==='KeyZ'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
})
function download(blob,name){
 let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
button('more',()=>$('menu').hidden=!$('menu').hidden)
document.addEventListener('click',e=>{if(!e.target.closest('#more'))$('menu').hidden=true})
async function toPNG(canvas){
 // Yield once per frame to show progress and keep the editor responsive.
 await new Promise(done=>setTimeout(done,8))
 let raw=atob(canvas.toDataURL('image/png').split(',')[1])
 const bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return new Blob([bytes],{type:'image/png'})
}
async function exportFiles(mode){
 if(busy||!ready)return
 busy=true;$('png').disabled=$('more').disabled=true;$('png').lastElementChild.textContent='Exporting…'
 try{
  const {t,f,pages,pos}=structuredClone(project)
  let mixed=mode==='bundle'||mode==='batch',all=mode==='series'||mode==='bundle'
  const zip=new Archive(),canvas=document.createElement('canvas')
  let num=0,total=(mixed?3:1)*(all?pages[t].length:1)
  for(const fmt of mixed?Object.keys(dims):[f]){
   for(let i=0;i<pages[t].length;i++){
    if(i!==pos[t]&&!all)continue
    $('png').lastElementChild.textContent='Exporting '+(++num)+' / '+total
    paint(canvas,t,fmt,pages[t][i],i,pages[t].length)
    const file=await toPNG(canvas),name='GAMED-'+t+(i+1)+'-'+fmt+'-'+dims[fmt].join('x')+'.png'
    if(mode==='png')download(file,name)
    else zip.file(name,file)
   }
  }
  if(mode!=='png')download(await zip.generateAsync({type:'blob'}),'GAMED-'+t+'-'+mode+'.zip')
  message(mode==='png'?'PNG ready':'Archive ready')
 }catch(e){console.error(e);message('Export failed. Check your images and retry.')}
 finally{busy=false;$('png').disabled=$('more').disabled=false;$('png').lastElementChild.textContent='Download PNG'}
}
for(let mode of ['png','batch','series','bundle'])button(mode,()=>exportFiles(mode))
$('modalBody').addEventListener('click',e=>{
 if(e.target.id==='backup')download(new Blob([JSON.stringify({project,media:Object.values(custom)})],{type:'application/json'}),'GAMED-project.json')
 if(e.target.id==='restore'){
  const file=document.createElement('input');file.type='file';file.accept='.json'
  file.onchange=async()=>{
   try{
    const data=JSON.parse(await file.files[0].text())
    if(!valid(data.project)||!Array.isArray(data.media))throw Error()
    ask('Open project?','Replace current layouts? You can undo this action.',async()=>{
     try{for(let r of data.media)await addMedia(r);remember();project=data.project;refresh();message('Project opened')}
     catch{message('Could not read project images')}
    })
   }catch{show('Could not open project','Choose a GAMED-project.json file from Studio.')}
  };file.click()
 }
})
async function init(){
 document.querySelector('main').inert=true
 $('png').disabled=$('more').disabled=true
 const jobs=[storage(),document.fonts.load('124px Display'),document.fonts.load('400 24px Inter'),document.fonts.load('600 24px Inter')]
 for(let key of Object.keys(assets))if(!key.endsWith('t'))jobs.push(loadImage(key,assets[key]))
 await Promise.all(jobs)
 for(let [k,label] of Object.entries(names)){
  let b=document.createElement('button');b.className='tile';b.dataset.k=k
  b.innerHTML='<img alt="" src="'+assets[k+'t']+'"><small>'+k+'</small><strong>'+label+'</strong>'
  b.onclick=()=>{project.t=k;moving='hero';lastEdit='';refresh()}
  $('templates').append(b)
 }
 for(let [k,label] of Object.entries(formats)){
  let b=document.createElement('button');b.dataset.k=k
  b.innerHTML=icon(k)+label+'<small>'+({post:'4:5',story:'9:16',wide:'16:9'})[k]+'</small>'
  b.onclick=()=>{project.f=k;lastEdit='';refresh()}
  $('formats').append(b)
 }
 ready=true;refresh();document.querySelector('main').inert=false;$('png').disabled=$('more').disabled=false
}
init().catch(err=>{console.error(err);show('Loading failed','Open the downloaded HTML in Chrome.')})
