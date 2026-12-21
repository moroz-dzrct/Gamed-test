const dims={post:[1080,1350],story:[1080,1920],wide:[1920,1080]}
const formats={post:'Post',story:'Stories',wide:'Banner'}
const characters={'1645':'Warrior','3609':'Ice archer','7853':'Engineer','7925':'Hunter','7765':'Merchant','6737':'Mascot · Smile','6721':'Mascot · Joy','6713':'Mascot · Look','6709':'Mascot · Champion','8423':'Ice king','2254':'Guardian',none:'No character'}
const landscapes={'1657':'Storm','1649':'Vortex','1652':'Flash','1654':'Glow','10397':'Rift','8371':'Glacier',none:'Charcoal'}
const defaults=(title,sub,hero,bg,light)=>({title,sub,hero:String(hero),bg:String(bg),light,grid:true,crop:{}})
const initial=()=>({
 A:[defaults('ASK ME\nANYTHING','LIVE ON DISCORD',1645,1657,77),defaults('MATCH\nREVIEW','WATCH THE REPLAY',3609,10397,52)],
 B:[defaults('CONNECT YOUR\nPLATFORMS','Link your gaming accounts to GAMED.',7853,1657,36),defaults('TRACK YOUR\nPROGRESS','See how your stats change after each match.',7925,1657,36),defaults('REDEEM YOUR\nREWARDS','Choose a reward from the catalog.',7765,1657,36)],
 C:[defaults('WHO’S YOUR\nMAIN?','COMMUNITY',6737,1649,32),defaults('ONE MORE\nGAME?','COMMUNITY',6721,1649,32)]
})
const baseCrop=()=>({x:0,y:0,zoom:100,bx:0,by:0,bzoom:100,size:100})
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h))
const images={}, cacheGrid={}
function loadImage(key,src){
 let im=new Image()
 im.src=src
 return im.decode().then(()=>{images[key]=im;return im})
}
const color='#090D13',blue='#398BFF',white='#EDF3FB'
function ramp(c,x,y,x1,y1,...stops){
 const g=c.createLinearGradient(x,y,x1,y1)
 for(let [p,v] of stops)g.addColorStop(p,v)
 return g
}
function gridImage(fmt){
 if(cacheGrid[fmt])return cacheGrid[fmt]
 const [w,h]=dims[fmt],can=document.createElement('canvas')
 can.width=w;can.height=h
 const c=can.getContext('2d')
 c.font='12px Inter';c.letterSpacing='3px';c.fillStyle='#91a0b352';c.strokeStyle='#91a0b325'
 for(let y=0;y<h;y+=180)for(let x=0;x<w;x+=180){
  c.beginPath();c.moveTo(x,y+.5);c.lineTo(x+180.5,y+.5);c.lineTo(x+180.5,y+180);c.stroke()
  c.fillText(String.fromCharCode(65+y/180)+' '+String(1+x/180).padStart(2,'0'),x+10,y+22)
 }
 return cacheGrid[fmt]=can
}
// Reference placements in the native coordinate system. Tall formats have additional headroom.
const positions={
 1645:[[164,-36,1000],[30,-8,1225],[900,-130,1040]],
 3609:[[-410,-171,2273],[-585,-62,2600],[174,-120,2340]],
 7853:[[-410,85,1800],[-590,174,2170],[325,-18,2110]],
 7925:[[-55,114,1200],[-215,221,1480],[767,12,1190]],
 7765:[[-302,106,1540],[-458,210,1930],[600,0,1580]],
 6737:[[-268,520,1610],[-490,777,2050],[432,46,1920]],
 6721:[[-680,554,2400],[-858,757,2850],[-20,18,2920]],
 6713:[[-630,540,2360],[-824,750,2830],[-15,33,2820]],
 6709:[[-32,609,1144],[-126,824,1332],[740,165,1260]],
 8423:[[50,-30,1050],[-36,73,1180],[854,-66,1090]],
 2254:[[-186,-135,1460],[-290,-97,1660],[684,-200,1490]]
}
function placement(t,f,id,im){
 const [w,h]=dims[f], wide=f==='wide', story=f==='story'
 let p=positions[id]?.[wide?2:story?1:0]?.slice()
 const pet=['6737','6721','6713','6709'].includes(id)
 if(!p){
  let hh=wide?1050:story?1600:1230
  if(t==='C'&&!wide)hh*=.72
  const ww=hh*im.width/im.height
  p=[(wide?1390:540)-ww/2,t==='C'||wide?h-hh:story?145:20,ww]
 }else if(!wide){
  if(t==='C'&&!pet)p[1]+=story?704:497
  if(t!=='C'&&pet)p[1]-=story?591:443
  if(t==='B'&&['1645','3609','2254','8423'].includes(id))p[1]+=106
 }
 return p
}
const preset=n=>n<85?70:n<113?100:125
function paint(canvas,t,f,data,index,total){
 if(t==="B"&&data.segments){total=data.segments;index=data.active-1}
 const [w,h]=dims[f],wide=f==='wide',story=f==='story'
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const c=canvas.getContext('2d'),crop=data.crop[f]||baseCrop()
 c.save()
 const fill=(v,x=0,y=0,W=w,H=h)=>{c.fillStyle=v;c.fillRect(x,y,W,H)}
 const vertical=(...stops)=>fill(ramp(c,0,0,0,h,...stops))
 const logo=(x,y,W=210)=>c.drawImage(images.logo,x,y,W,W*14/67)
 const bg=images[data.bg]
 fill(data.bg==='none'?'#151517':color)
 if(bg){
  const k=Math.max(w/bg.width,h/bg.height)*crop.bzoom/100,W=bg.width*k,H=bg.height*k
  c.globalAlpha=data.light/100
  c.drawImage(bg,clamp((w-W)/2+crop.bx,w-W,0),clamp((h-H)/2+crop.by,h-H,0),W,H)
  c.globalAlpha=1
 }
 if(t==='C'){
  let g=c.createRadialGradient(w*.6,h,0,w*.6,h,h*.73)
  g.addColorStop(0,'#398bff88');g.addColorStop(1,'#398bff00');fill(g)
  vertical([0,color],[.37,color+'bf'],[.93,color+'00'])
 }
 if(data.grid)c.drawImage(gridImage(f),0,0)
 let artLayer
 const art=images[data.hero]
 if(art){
  let [x,y,W]=placement(t,f,data.hero,art),H=W*art.height/art.width
  const z=crop.zoom/100
  x+=crop.x+(1-z)*W/2;y+=crop.y+(1-z)*H*(t==='C'?.54:.32);W*=z;H*=z
  const fade=t!=='C'&&y+H<h-1
  const softenTop=y>0&&["1645","3609","7853","8423"].includes(data.hero)
  if(fade||wide||softenTop){
   const buffer=document.createElement('canvas');buffer.width=w;buffer.height=h
   const a=buffer.getContext('2d')
   a.drawImage(art,x,y,W,H);a.globalCompositeOperation='destination-in'
   if(softenTop){a.fillStyle=ramp(a,0,y,0,y+Math.min(130,H*.13),[0,'transparent'],[1,'black']);a.fillRect(0,0,w,h)}
   if(fade){a.fillStyle=ramp(a,0,y+(wide?.78:.72)*H,0,y+H,[0,'black'],[1,'transparent']);a.fillRect(0,0,w,h)}
   if(wide){a.fillStyle=ramp(a,Math.max(740,x),0,Math.max(990,x+90),0,[0,'transparent'],[1,'black']);a.fillRect(0,0,w,h)}
   artLayer=buffer; c.drawImage(buffer,0,0)
  }else c.drawImage(art,x,y,W,H)
 }
 if(wide)fill(ramp(c,0,0,1220,0,[0,color+'c0'],[.61,color+'9c'],[1,color+'00']))
 // Align the whole ice gradient to cap bounds, with one continuous ramp across the lines.
 function display(str,x,Y,maxW,maxH,size,align='left',v='top',shrink=true){
  let lines=str.toUpperCase().trim().split('\n').map(l=>l.trim())
  if(!str.trim())return
  const font=s=>{c.font=s+'px Display'}
  font(160)
  if(shrink&&lines.length===1&&c.measureText(lines[0]).width*size/160>maxW*1.25){
   let best=Infinity,split=lines,words=str.toUpperCase().trim().split(/\s+/)
   for(let j=1;j<words.length;j++){
    const pair=[words.slice(0,j).join(' '),words.slice(j).join(' ')]
    const score=Math.max(...pair.map(a=>c.measureText(a).width))
    if(score<best){best=score;split=pair}
   }
   lines=split
  }
  let span=Math.max(...lines.map(line=>c.measureText(line).width))
  const em=.711+(lines.length-1)*.8
  const cap=Math.min(maxH/em,maxW*160/span)
  const large=Math.min(size,cap*.95)
  let sz=shrink?({70:large*.74,100:large,125:Math.min(cap,size*1.25)})[preset(crop.size)]:Math.min(size,cap)
  font(sz)
  const H=em*sz,y=Y-(v==='bottom'?H:v==='middle'?H/2:0)
  c.fillStyle=ramp(c,0,y+H*.16142,0,y+H*.74016,[0,'#DEF4FF'],[1,'#FFF'])
  c.textAlign=align
  lines.forEach((s,i)=>c.fillText(s,x,y+sz*(.711+i*.8)))
  c.textAlign='left'
 }
 function line(str,x,y,maxW,sz,align='left',weight=400){
  c.font=weight+' '+sz+'px Inter'
  const n=c.measureText(str).width
  if(n>maxW)c.font=weight+' '+(sz*maxW/n)+'px Inter'
  c.textAlign=align;c.fillStyle=white;c.fillText(str,x,y);c.textAlign='left'
 }
 if(t==='A'){
  if(!wide){
   vertical([0,color+'00'],[story?.48:.45,color+'00'],[.74,color+'b5'],[1,color])
   fill(ramp(c,0,0,390,125,[0,color+'96'],[1,color+'00']))
  }
  if(story){
   const shade=c.createRadialGradient(113,273,0,113,273,340)
   shade.addColorStop(0,'#090d13ad');shade.addColorStop(1,'#090d1300');fill(shade)
  }
  logo(72,story?268:72)
  const barY=wide?665:story?1514:1150,barH=wide?114:105
  display(data.title,wide?78:74,barY-(wide?56:53),wide?865:934,wide?448:story?495:415,wide?226:story?220:203,'left','bottom')
  if(data.sub.trim()){
   const endX=(wide?1870:995)-109.223152/86.013184*barH
   const ribbon=document.createElement('canvas');ribbon.width=w;ribbon.height=barH
   const band=ribbon.getContext('2d')
   band.fillStyle=blue;band.fillRect(0,0,endX+1,barH)
   band.drawImage(images.end,endX,0,barH*109.223152/86.013184,barH)
   if(wide&&artLayer){
    // Use the same silhouette and feathering the viewer sees outside the band.
    const mask=document.createElement('canvas');mask.width=w;mask.height=barH
    let a=mask.getContext('2d');a.drawImage(artLayer,0,-barY);a.globalCompositeOperation='destination-in'
    a.fillStyle=ramp(a,0,0,w,0,[0,'transparent'],[.43,'transparent'],[.54,'black'],[.85,'black'],[.9,'transparent']);a.fillRect(0,0,w,barH)
    band.globalCompositeOperation='destination-out';band.drawImage(mask,0,0)
   }
   c.drawImage(ribbon,0,barY)
   display(data.sub,70,barY+barH/2,wide?744:endX-93,barH*.74,wide?88:76,'left','middle',false)
  }
 }else if(t==='B'){
  let y=wide?492:story?1192:904
  if(!wide)vertical([0,color],[story?.16:.1,color+'eb'],[story?.31:.25,color+'00'],[(y-317)/h,color+'00'],[(y+60)/h,color])
  const top=wide?80:story?257:65,part=((wide?790:936)-(total-1)*14)/total
  for(let n=0;n<total;n++){
   const sel=n===index,x=72+n*(part+14)
   fill(sel?white:'#ffffff33',x,top,part,8)
   c.font=(sel?78:45)+'px Display';c.textAlign='center';c.fillStyle=sel?'white':'#91a0b3'
   c.fillText(String(n+1).padStart(2,'0'),x+part/2,top+(sel?84:60))
  }
  c.textAlign='left'
  const cx=wide?460:540,bottom=y+(story?229:205)
  display(data.title,cx,bottom,wide?792:942,wide?313:story?313:242,story?148:133,'center','bottom')
  const rows=data.sub.split('\n').slice(0,2)
  c.font='400 36px Inter'
  if(rows.length===1&&c.measureText(rows[0]).width>(wide?850:980)){
   let s=rows[0],mid=s.length/2,place=s.split('').reduce((best,ch,i)=>ch===' '&&Math.abs(i-mid)<Math.abs(best-mid)?i:best,0)
   if(place)rows.splice(0,1,s.slice(0,place),s.slice(place+1))
  }
  rows.forEach((s,i)=>line(s,cx,bottom+(rows.length===1?73:55)+i*42,wide?794:963,36,'center'))
  logo(cx-86,wide?925:story?1590:1269,172)
 }else{
  const top=story?268:72
  logo(72,top)
  if(data.sub.trim()){
   let end=wide?850:1008
   c.letterSpacing='3px';line(data.sub.toUpperCase(),end,top+31,415,24,'right',600)
   let dx=end-c.measureText(data.sub.toUpperCase()).width-23
   c.letterSpacing='0px';c.save();c.translate(dx,top+8);c.transform(1,0,-.364,1,0,0);fill(blue,0,0,11,25);c.restore()
  }
  display(data.title,78,wide?343:story?431:229,wide?806:934,wide?465:story?327:285,data.hero==='6737'?181:191)
 }
 c.restore()
}
