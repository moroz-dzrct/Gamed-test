const fs=require('fs'),sharp=require('sharp')
process.chdir(__dirname)
const file=f=>fs.readFileSync(f,'utf8'),read=(f,mime)=>'data:'+mime+';base64,'+fs.readFileSync('assets/'+f).toString('base64')
;(async()=>{
let assets={}
for(let f of fs.readdirSync('assets')){
 if(f.endsWith('.webp'))assets[f.split('.')[0]]=read(f,'image/webp')
 if(f.endsWith('.svg'))assets[f.split('.')[0]]=read(f,'image/svg+xml')
}
for(let [k,id,bg,left,top,width] of [['A',1645,1657,157,-99,440],['B',7925,10397,83,-4,600],['C',6737,1649,-65,-130,860]]){
 const crop=await sharp('assets/'+id+'.webp').resize(width).extract({left:Math.max(-left,0),top:-top,width:512-Math.max(left,0),height:304}).png().toBuffer();left=Math.max(0,left);top=0
 assets[k+'t']='data:image/webp;base64,'+(await sharp('assets/'+bg+'.webp').resize(512,304).modulate({brightness:.63}).composite([{input:crop,left,top}]).webp({quality:95}).toBuffer()).toString('base64')
}
const dict={GUIDE:'agents.html',CSS:file('style.css'),ZIP:file('zip.js'),DATA:JSON.stringify(assets),SCRIPT:file('app.js'),PAINT:file('paint.js'),INTER:read('Inter.woff2','font/woff2'),DISPLAY:read('Display.woff2','font/woff2')}
const out=file('app.html').replace(/@([A-Z]+)@/g,(_,k)=>dict[k])+'\n<!--\n'+file('assets/Display.txt')+'\n'+file('assets/Inter.txt')+'\n-->'
fs.writeFileSync('../index.html',out)
await require('./guide/build-guide.cjs')('..')
})()
