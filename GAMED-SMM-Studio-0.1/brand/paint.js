const dims={post:[1080,1350],story:[1080,1920],wide:[1920,1080],linkedin:[1200,627],square:[1200,1200],portrait:[1200,1500],lark:[4096,1536]}
const formats={post:'Post',story:'Stories',wide:'Banner',linkedin:'LinkedIn',square:'LinkedIn',portrait:'LinkedIn',lark:'Lark'}
function layout(f){
 const [W,H]=dims[f],wide=W>H,scale=wide?H/1080:W/1080
 return {w:W/scale,h:H/scale,scale,wide,story:f==='story'}
}
const gameArt={
 1645:['Wraith','Apex Legends'],
 2254:['Shadowheart','Baldur’s Gate 3'],
 3609:['Crystal Maiden','Dota 2'],
 7853:['Engineer','Team Fortress 2'],
 7925:['Illidan Stormrage','World of Warcraft'],
 8423:['The Lich King','World of Warcraft'],
 7765:['The Merchant','Resident Evil 4'],
 9201:['Chun-Li','Street Fighter'],
 9202:['Kratos','God of War Ragnarök'],
 9203:['Lara Croft','Tomb Raider'],
 9204:['Geralt of Rivia','The Witcher 3: Wild Hunt'],
 9205:['Master Chief','Halo Infinite'],
 9208:['Arjun Devraj','Saros'],
 9209:['Kliff','Crimson Desert'],
 9210:['Grace Ashcroft','Resident Evil Requiem'],
 9211:['Leon S. Kennedy','Resident Evil Requiem']
}
// Each collection groups independently selectable layers by occasion.
const festive=[
 ['Christmas',9301,9204,9401,'Frostbound Lodge',9501,'Gift Surprise'],
 ['Christmas',9302,3609,9402,'The Winter Tree',9502,'Tree Trimming'],
 ['New Year',9303,9203,9403,'Midnight in Dubai',9503,'Midnight Spark'],
 ['New Year',9304,7853,9404,'The Countdown',9504,'Countdown'],
 ['Eid Al Etihad',9305,9202,9405,'Union Peak',9505,'Flag Wave'],
 ['Ramadan',9306,2254,9406,'Lantern at Dusk',9506,'Lantern Glow'],
 ['Eid Al Fitr',9307,9201,9407,'Evening Courtyard',9507,'Eid Treats'],
 ['Eid Al Adha',9308,9211,9408,'Oasis at Dawn',9508,'Coffee Welcome']
]
const occasions={}
for(const [occasion,hero,original,bg,,mascot] of festive){
 gameArt[hero]=gameArt[original]
 occasions[hero]=occasions[bg]=occasions[mascot]=occasion
}
const mascotArt={
 6737:'Smile',6721:'Joy',6713:'Look',6709:'Champion',5716:'Lean',
 6725:'Wink',6729:'Curious',6741:'Tilt',6717:'Surprise',
 ...Object.fromEntries(festive.map(([,,,,,id,pose])=>[id,pose]))
}
const characters={
 ...Object.fromEntries(Object.entries(gameArt).map(([id,pair])=>[id,[...pair,occasions[id]].filter(Boolean).join(' · ')])),
 ...Object.fromEntries(Object.entries(mascotArt).map(([id,pose])=>[id,['Mascot',pose,occasions[id]].filter(Boolean).join(' · ')])),
 9000:'GAMED mark',none:'No character'
}
const landscapes={9101:'Canyon',9102:'Cloudbank',9103:'Summit',2864:'Shale','1657':'Storm','1649':'Vortex','1652':'Flash','1654':'Glow','10397':'Rift','8371':'Glacier',none:'Charcoal'}
for(const [,,,bg,name] of festive)landscapes[bg]=name
const defaults=(title,sub,hero,bg,light)=>({title,sub,hero:String(hero),bg:String(bg),light,grid:true,crop:{}})
const internal=(title,sub,bg,light,tag='')=>({...defaults(title,sub,'none',bg,light),grid:false,tag})
const holidayFormats=['linkedin','square','portrait','lark']
const holidays=[
 {name:'Christmas',title:'MERRY\nCHRISTMAS',sub:'Warm wishes from all of us at GAMED',abstract:9101,scene:9402,align:'left',glow:'#82BCFF'},
 {name:'New Year',title:'HAPPY\nNEW YEAR',sub:'Here’s to a bright year ahead',abstract:1652,scene:9403,align:'center',glow:'#398BFF'},
 {name:'Eid Al Etihad',title:'EID AL\nETIHAD',sub:'Celebrating the unity of the UAE',abstract:9103,scene:9405,align:'center',glow:'#C9AE7A'},
 {name:'Ramadan',title:'RAMADAN\nKAREEM',sub:'Wishing you a peaceful month',abstract:9102,scene:9406,align:'right',glow:'#C9AE7A'},
 {name:'Eid Al Fitr',title:'EID AL FITR\nMUBARAK',sub:'Wishing you and your loved ones a joyful Eid',abstract:1654,scene:9407,align:'center',glow:'#82BCFF'},
 {name:'Eid Al Adha',title:'EID AL ADHA\nMUBARAK',sub:'May this Eid bring you peace and joy',abstract:1657,scene:9408,align:'left',glow:'#C9AE7A'}
]
const holidayCount=holidays.length
const holidayStyle=i=>i<holidayCount?'Abstract':'Scenic'
const holidayName=i=>holidays[i%holidayCount].name
const initial=()=>({
 H:['abstract','scene'].flatMap(style=>holidays.map(h=>internal(h.title,h.sub,h[style],style==='scene'?97:74))),
 G:[
  internal('ALL HANDS','Thursday, 18 January   /   16:00 UTC',9103,85),
  internal('PRODUCT\nDEMO','15:00 UTC   /   Lark Meeting',1657,39,'24 JAN'),
  internal('STUDIO\nNEWS','January edition',9102,94),
  internal('WELCOME\nABOARD','Meet the newest members of our team','none',100),
  internal('RELEASE NOTES','Platform update   /   Version 2.4',9101,96),
  internal('PLAYTEST','Sign up in Lark',2864,63,'FRIDAY   17:00 UTC')
 ],
 A:[defaults('ASK ME\nANYTHING','LIVE ON DISCORD',1645,1657,77),defaults('MATCH\nREVIEW','WATCH THE REPLAY',3609,10397,52)],
 B:[defaults('CONNECT YOUR\nPLATFORMS','Link your gaming accounts to GAMED.',7853,1657,36),defaults('TRACK YOUR\nPROGRESS','See how your stats change after each match.',7925,1657,36),defaults('REDEEM YOUR\nREWARDS','Choose a reward from the catalog.',7765,1657,36)],
 D:[{...defaults('GAMED\nUPDATE','Smarter  /  Faster  /  More human',9000,1657,62),tag:'Winter edition'},{...defaults('PATCH\nNOTES','New features  /  Fixes  /  Balance',6709,1649,58),tag:'Release 02'}],
 E:[{...defaults('TEAM\nALL-HANDS','16:00 UTC  /  Lark Meeting',6721,1652,52),tag:'18 JAN'},{...defaults('DESIGN\nREVIEW','14:30 UTC  /  Studio A',7925,10397,65),tag:'24 JAN'}],
 F:[{...defaults('PRODUCT\nDESIGNER','Full-time  /  Remote',7853,8371,56),tag:'We’re hiring'},{...defaults('GAMEPLAY\nENGINEER','Engineering  /  Hybrid',2254,1654,74),tag:'Open role'}],
 C:[defaults('WHO’S YOUR\nMAIN?','COMMUNITY',6737,1649,32),defaults('ONE MORE\nGAME?','COMMUNITY',6721,1649,32)]
})
// Vertical centers for wide crops of the square seasonal paintings.
const sceneCenters={9401:.505,9402:.338,9403:.41,9404:.477,9405:.367,9406:.444,9407:.48,9408:.482}
function backgroundCrop(bg,f){
 const result={bx:0,by:0,bzoom:100}
 if(!sceneCenters[bg]||!dims[f])return result
 const {w,h,wide}=layout(f)
 if(wide)result.by=Math.round((.5-sceneCenters[bg])*w)
 else result.bx=-Math.round((h-w)*.44)
 return result
}
const baseCrop=(bg,f)=>({x:0,y:0,zoom:100,...backgroundCrop(bg,f),size:100})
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
 const {w,h}=layout(fmt),can=document.createElement('canvas')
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
// Horizontal anchor, top margin in the PNG and relative scale of the full figure.
const figureFraming={
 9201:[.50,.017,.78],9202:[.487,.096,.88],9203:[.49,.049,1],
 9204:[.48,.027,.93],9205:[.49,.039,1.08],
 9207:[.50,.084,.69], // Preserve framing in previously saved projects only.
 9208:[.524,.037,.97],9209:[.52,.045,.94],9210:[.485,.044,1.06],9211:[.51,.031,1.04],
 9301:[.49,.019,1.05],9302:[.495,.037,.98],9303:[.51,.043,1.02],9304:[.519,.064,.91],
 9305:[.54,.059,.92],9306:[.48,.032,.95],9307:[.51,.044,1.06],9308:[.49,.03,1.09]
}
function placement(t,f,id,im){
 const {w,h,wide,story}=layout(f)
 if(mascotArt[id]&&occasions[id]){
  // Seasonal portraits end at the waist. Anchor them to the edge on wide layouts.
  const question=t==='C',sq=f==='square'
  const H=wide?1010:question?(story?1110:sq?594:760):story?1370:sq?882:1090
  const W=H*im.width/im.height
  const y=wide||question?h-H:story?185:sq?75:104
  return [(wide?w*.744:w/2)-W/2,y,W]
 }
 // Full figures use a closer crop for social posts. Leave room for the title in C.
 if(figureFraming[id]){
  const [anchor,margin,factor]=figureFraming[id],question=t==='C'&&!wide
  const H=(wide?1770:story?2080:f==='square'?1490:1750)*factor*(question?.81:1)
  const W=H*im.width/im.height
  const top=wide?68:question?(story?790:f==='square'?452:548):t==='B'?(story?354:177):story?260:110
  return [(wide?w*.751:553)-W*anchor,top-H*margin,W]
 }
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
 if(['5716','6725','6729','6741','6717'].includes(id)){
  const H=wide?1050:t==='C'?(story?1110:750):story?1430:1060,W=H*im.width/im.height
  return [(wide?w*.744:540)-W/2,wide||t==='C'?h-H:story?150:20,W]
 }
 if(id==='9000'){
  const W=wide?(f==='lark'?875:708):story?786:540
  return [(wide?w*.757:540)-W/2, (wide?540:t==='C'?h*.69:story?740:h*.33)-W*.4,W]
 }
 if(wide)p[0]+=(w-1920)*.79
 else if(f==='square')p[1]-=t==='C'?65:80
 if(id==='6709'&&t==='D')p[1]-=wide?85:55
 if(!wide&&['D','E','F'].includes(t)&&pet)p[1]+=story?220:60
 return p
}
const preset=n=>n<85?70:n<113?100:125
function paint(canvas,t,f,data,index,total,mini=false){
 if(t==="B"&&data.segments){total=data.segments;index=data.active-1}
 const [Wpx,Hpx]=mini?[512,Math.round(512*dims[f][1]/dims[f][0])]:dims[f],{w,h,wide,story}=layout(f),scale=Wpx/w,sq=f==='square',extra=w-1920
 if(canvas.width!==Wpx||canvas.height!==Hpx){canvas.width=Wpx;canvas.height=Hpx}
 const c=canvas.getContext('2d'),crop=data.crop[f]||baseCrop(data.bg,f)
 c.save();c.scale(scale,scale)
 if(t==='A')c.letterSpacing='0px'
 const fill=(v,x=0,y=0,W=w,H=h)=>{c.fillStyle=v;c.fillRect(x,y,W,H)}
 const vertical=(...stops)=>fill(ramp(c,0,0,0,h,...stops))
 const logo=(x,y,W=210)=>c.drawImage(images.logo,x,y,W,W*14/67)
 const bg=t==='H'&&characters[data.bg]?null:images[data.bg]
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
 const news=t==='D',event=t==='E',hire=t==='F'
 if(news||event||hire){
  const cx=wide?w*.76:540,cy=wide?540:story?690:370
  let glow=c.createRadialGradient(cx,cy,0,cx,cy,wide?950:800)
  glow.addColorStop(0,'#398bffb0');glow.addColorStop(1,'#398bff00');fill(glow)
  if(hire){
   c.save();c.translate(cx,cy);c.transform(1,0,-.36,1,0,0)
   fill(blue,-295,-1500,535,3000);fill('#82bcff',270,-1500,28,3000);c.restore()
  }
 }
 if(t!=='G'&&t!=='H'&&['2874','7761','8076','8417','14788'].includes(data.fx)){
  const im=images[data.fx],W=w,H=h
  c.drawImage(im,0,0,W,H)
 }
 if(data.grid&&t!=='H')c.drawImage(gridImage(f),0,0)
 // Poster contrast belongs to the background and artwork, leaving the ribbon brand blue.
 const barY=wide?665:story?1514:sq?903:1150,barH=wide?114:105
 const tip=barH*109.223152/86.013184,endX=(wide?w-50:995)-tip
 const wideShade=ctx=>ramp(ctx,0,0,1220+extra*.45,0,[0,color+'c0'],[.61,color+'9c'],[1,color+'00'])
 function shadePoster(ctx){
  const shade=g=>{ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}
  if(wide)return shade(wideShade(ctx))
  shade(ramp(ctx,0,0,0,h,[0,color+'00'],[story?.48:.45,color+'00'],[.74,color+'b5'],[1,color]))
  shade(ramp(ctx,0,0,390,125,[0,color+'96'],[1,color+'00']))
  if(story){
   const g=ctx.createRadialGradient(113,273,0,113,273,340)
   g.addColorStop(0,'#090d13ad');g.addColorStop(1,'#090d1300');shade(g)
  }
 }
 if(t==='A'){
  shadePoster(c)
  if(data.sub.trim()){
   fill(blue,0,barY,endX+1,barH)
   c.drawImage(images.end,endX,barY,tip,barH)
  }
 }
 const art=t==='G'||t==='H'?null:images[data.hero]
 if(art&&!(data.hero==='9000'&&['D','E','F'].includes(t))){
  let [x,y,W]=placement(t,f,data.hero,art),H=W*art.height/art.width
  const z=crop.zoom/100
  x+=crop.x+(1-z)*W/2;y+=crop.y+(1-z)*H*(t==='C'?.54:.32);W*=z;H*=z
  const fade=data.hero!=='9000'&&t!=='C'&&y+H<h-1
  const softenTop=y>0&&["1645","3609","7853","8423"].includes(data.hero)
  if(t==='A'||fade||wide&&data.hero!=='9000'||softenTop||data.hero==='6709'){
   const buffer=document.createElement('canvas');buffer.width=Wpx;buffer.height=Hpx
   const a=buffer.getContext('2d')
   a.scale(scale,scale);a.drawImage(art,x,y,W,H)
   if(t==='A'){
    // Keep the original alpha at every position and zoom, including the ribbon tip.
    a.globalCompositeOperation='source-atop'
    shadePoster(a)
   }else{
    a.globalCompositeOperation='destination-in'
    if(softenTop||data.hero==='6709'){a.fillStyle=ramp(a,0,y,0,y+Math.min(130,H*.13),[0,'transparent'],[1,'black']);a.fillRect(0,0,w,h)}
    if(fade){a.fillStyle=ramp(a,0,y+(wide?.78:.72)*H,0,y+H,[0,'black'],[1,'transparent']);a.fillRect(0,0,w,h)}
    if(wide){a.fillStyle=ramp(a,Math.max(740,x),0,Math.max(990,x+90),0,[0,'transparent'],[1,'black']);a.fillRect(0,0,w,h)}
   }
   c.drawImage(buffer,0,0,w,h)
  }else c.drawImage(art,x,y,W,H)
 }
 if(wide&&!['G','H','A'].includes(t))fill(wideShade(c))
 // Measure the whole headline for layout, but restart the fill at each cap line.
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
  const capHeight=sz*.711
  c.textAlign=align
  lines.forEach((s,i)=>{
   const top=y+sz*i*.8
   c.fillStyle=ramp(c,0,top+capHeight*.16142,0,top+capHeight*.74016,[0,'#DEF4FF'],[1,'#FFF'])
   c.fillText(s,x,top+capHeight)
  })
  c.textAlign='left'
 }
 function line(str,x,y,maxW,sz,align='left',weight=400){
  c.font=weight+' '+sz+'px Inter'
  const n=c.measureText(str).width
  if(n>maxW)c.font=weight+' '+(sz*maxW/n)+'px Inter'
  c.textAlign=align;c.fillStyle=white;c.fillText(str,x,y);c.textAlign='left'
 }
 if(t==='H'){
  const scene=index>=holidayCount,theme=holidays[index%holidayCount],lark=f==='lark'
  const align=scene?'left':theme.align,center=align==='center',right=align==='right'
  const pad=w*.066,x=center?w/2:right?w-pad:pad
  const logoW=wide?(lark?304:260):228
  if(scene){
   if(wide)fill(ramp(c,0,0,w,0,[0,color+'9c'],[.47,color+'63'],[.68,color+'00']))
   else vertical([0,color+'63'],[.37,color+'00'],[.56,color+'8c'],[.8,color+'dd'],[1,color])
  }else{
   // Soft directional light over the painted texture, kept clear of the wordmark.
   fill(color+'75')
   function light(x,y,rx,ry,angle,tint,power){
    c.save();c.scale(w,h);c.translate(x,y);c.rotate(angle);c.scale(rx,ry)
    const g=c.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,tint);g.addColorStop(.38,tint+'80');g.addColorStop(1,tint+'00')
    c.globalAlpha=power*data.light/100;c.globalCompositeOperation='screen'
    fill(g,-1,-1,2,2);c.restore()
   }
   const ice='#82BCFF'
   if(center){
    const tilt=index===1?.71:index===2?0:-.49
    light(.05,.96,.72,.24,tilt,blue,.83)
    light(.95,.04,.68,.25,tilt,blue,.73)
    light(.91,.03,.44,.085,tilt,theme.glow,.96)
    light(.11,.92,.44,.098,tilt,theme.glow,.83)
    light(.5,1.08,.54,.32,0,theme.glow,.72)
   }else{
    const px=right?.12:.88,angle=right?1.18:index===0?-1.3:-.83
    light(px,.51,.95,.32,angle,blue,.85)
    light(px,.41,.76,.105,angle,theme.glow,.99)
    light(right?.04:.96,.72,.55,.06,angle*.83,ice,.46)
    light(right?.82:.13,1.12,.47,.23,0,blue,.5)
   }
   if(center)vertical([0,color+'25'],[.52,color+'64'],[1,color+'00'])
   else fill(ramp(c,right?w:0,0,right?0:w,0,[0,color+'60'],[.64,color+'28'],[1,color+'00']))
  }
  logo(center?x-logoW/2:right?x-logoW:x,wide?104:80,logoW)
  const span=wide?(scene?w*.49:center?w*.82:w*.68):w-2*pad
  const bottom=!wide&&scene
  const titleY=bottom?h*.809:wide?(center?532:560):h*.497
  const titleH=bottom?h*.31:wide?548:h*.46
  display(data.title,x,titleY,span,titleH,wide?(lark?358:318):221,align,bottom?'bottom':'middle')
  line(data.sub,x,bottom?h*.92:wide?935:h*.83,span,wide?(lark?57:47):37,align,500)
 }else if(t==='G'){
  const {title,sub,tag=''}=data,L=155,R=w-L,mid=w/2
  // Lark uses a 2880 × 1080 layout space at both thumbnail and export resolution.
  if(index===0){
   logo(mid-170,116,340)
   display(title,mid,537,2480,493,505,'center','middle')
   line(sub,mid,929,2440,68,'center',500)
  }else if(index===1){
   logo(L,110,304)
   display(title,L,611,1360,565,370,'left','middle')
   display(tag,R,532,1110,424,455,'right','middle',false)
   line(sub,R,873,1110,62,'right',500)
  }else if(index===2){
   fill(ramp(c,0,0,w,0,[0,color+'00'],[1,color+'aa']))
   logo(R-306,102,306)
   display(title,R-16,541,1740,592,388,'right','middle')
   line(sub,R,952,1710,68,'right',500)
  }else if(index===3){
   c.drawImage(images['9000'],L,246,735,588)
   display(title,1190,463,1500,582,365,'left','middle')
   line(sub,1190,885,1515,61,'left',500)
  }else if(index===4){
   vertical([0,color+'00'],[.46,color+'0a'],[1,color+'ba'])
   logo(L,108,322)
   line(sub,L,537,2300,64,'left',500)
   display(title,L,609,2550,357,389)
  }else{
   fill(ramp(c,0,0,w,0,[0,color+'bc'],[1,color+'00']))
   logo(L,110,310)
   display(title,L,582,2230,348,398,'left','bottom')
   if(tag.trim()){
    const H=156,end=1410
    fill(blue,0,681,end+1,H)
    c.drawImage(images.end,end,681,H*109.223152/86.013184,H)
    display(tag,L,759,end-L-45,112,124,'left','middle',false)
   }
   line(sub,R,950,1050,62,'right',500)
  }
 }else if(news||event||hire){
  const X=wide?w*.052:72,top=story?270:wide?87:65,base=story?1575:h-(wide?108:83)
  const span=wide?w*.45:930
  if(!wide)vertical([0,color+'c9'],[.25,color+'00'],[.39,color+'00'],[.68,color+'dc'],[.94,color])
  else fill(ramp(c,0,0,w*.58,0,[0,color+'de'],[.68,color+'85'],[1,color+'00']))
  if(data.hero==='9000'){
   const [x,y,W]=placement(t,f,data.hero,art),z=crop.zoom/100
   c.drawImage(art,x+crop.x+W*(1-z)/2,y+crop.y+W*.4*(1-z),W*z,W*.8*z)
  }
  logo(X,top,wide?252:201)
  const tag=(data.tag||'').trim().toUpperCase()
  if(news){
   if(tag){

    line(tag,X+(wide?330:266),top+(wide?39:33),span-330,wide?34:29,'left',600)
   }
   display(data.title,X,wide?538:base-90,span,wide?582:story?470:sq?314:395,wide?350:240,'left',wide?'middle':'bottom')
  }else if(event){
   const y=wide?253:base-(story?590:sq?422:516)
   if(tag){
    c.font='68px Display'
    const len=Math.min(span-48,c.measureText(tag).width+86)
    c.save();c.translate(X+16,y);c.transform(1,0,-.22,1,0,0);fill(blue,0,0,len,96);c.restore()
    display(tag,X+len/2+5,y+48,len-55,65,68,'center','middle',false)
   }
   display(data.title,X,y+132,span,base-y-212,wide?273:221)
  }else{
   const y=wide?300:base-(story?525:sq?371:456)
   if(tag){
    for(let i=0;i<3;i++){c.save();c.translate(X+14+i*23,y-33);c.transform(1,0,-.36,1,0,0);fill(blue,0,0,12,34);c.restore()}
    line(tag,X+97,y,span-105,42,'left',650)
   }
   display(data.title,X,y+48,span,base-y-143,wide?264:220)
   fill('#91a0b37a',X,base-76,span,2)
  }
  if(data.sub.trim()){
   
   line(data.sub,X,base-10,span-80,wide?46:37,'left',500)
  }
 }else if(t==='A'){
  logo(72,story?268:72)
  display(data.title,wide?78:74,barY-(wide?56:53),wide?865+extra*.4:934,wide?448:story?495:415,wide?226:story?220:203,'left','bottom')
  if(data.sub.trim()){
   display(data.sub,70,barY+barH/2,wide?744:endX-93,barH*.74,wide?88:76,'left','middle',false)
  }
 }else if(t==='B'){
  let y=wide?492:story?1192:sq?648:904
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
  logo(cx-86,wide?925:story?1590:sq?1008:1269,172)
 }else{
  const top=story?268:72
  logo(72,top)
  if(data.sub.trim()){
   let end=wide?850:1008
   c.letterSpacing='3px';line(data.sub.toUpperCase(),end,top+31,415,24,'right',600)
   let dx=end-c.measureText(data.sub.toUpperCase()).width-23
   c.letterSpacing='0px';c.save();c.translate(dx,top+8);c.transform(1,0,-.364,1,0,0);fill(blue,0,0,11,25);c.restore()
  }
  display(data.title,78,wide?343:story?431:sq?186:229,wide?806+extra*.4:934,wide?465:story?327:sq?253:285,data.hero==='6737'?181:191)
 }
 c.restore()
}
