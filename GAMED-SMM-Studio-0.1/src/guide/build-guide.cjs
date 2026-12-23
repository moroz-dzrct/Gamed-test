const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const {marked}=require('marked'),JSZip=require('jszip')
module.exports=async function buildGuide(outDir){
 const src=path.resolve(__dirname,'..'),out=path.resolve(outDir)
 const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8').trim()
 const write=(f,v)=>fs.writeFileSync(path.join(out,f),v)
 const rules=read('rules.md')
 const [policy,usage]=rules.split('## Using Studio')
 write('how-to.html',read('how-to.html').replace('<!--RULES-->',marked.parse(policy)).replace('<!--USAGE-->',marked.parse(usage)))
 write('HOW-TO.md',rules+'\n')
 const model=vm.runInNewContext(fs.readFileSync(path.join(src,'paint.js'),'utf8')+'\n;({dims,formats,characters,gameArt,mascotArt,landscapes,occasions,festive,holidays,holidayFormats,pages:initial()})')
 const {dims,formats,characters,gameArt,mascotArt,landscapes,occasions,festive,holidays,holidayFormats,pages}=model
 const lighting={2874:'Haze',7761:'Blue',8076:'Ice',8417:'Amber',14788:'Gold'}
 const catalog=new Set(Object.keys({...characters,...landscapes,...lighting}).map(id=>id+'.webp'))
 const assets=new Map()
 for(const f of fs.readdirSync(path.join(__dirname,'source')))if(!f.startsWith('.'))assets.set(f,path.join(__dirname,'source',f))
 for(const f of fs.readdirSync(path.join(src,'assets')))if(catalog.has(f)||/\.(svg|woff2|txt)$/.test(f))assets.set(f,path.join(src,'assets',f))
 assets.set('paint.js',path.join(src,'paint.js'))
 fs.mkdirSync(path.join(out,'brand'),{recursive:true})
 for(const [f,file] of assets)fs.copyFileSync(file,path.join(out,'brand',f))
 const group=items=>Object.entries(items).map(([id,name])=>{
   const file=id==='none'?null:'brand/'+id+(id==='9000'?'.svg':'.webp')
   if(file&&!fs.existsSync(path.join(out,file)))throw Error(file)
   if(items===characters&&gameArt[id])return {id,name,file,category:'illustrations',usage:'No greetings or holiday posts. Never use Kratos in religious content.',character:gameArt[id][0],game:gameArt[id][1],occasion:occasions[id]}
   if(items===characters&&mascotArt[id])return {id,name,file,category:'mascot',pose:mascotArt[id],usage:'Last resort for informal greetings only. Never in H or G.',occasion:occasions[id]}
   return {id,name,file,occasion:occasions[id]}
 })
 const refs=Array.from({length:9},(_,i)=>'0'+(i+1))
 const data={version:1,rules:'HOW-TO.md',holidayTemplates:{template:'H',formats:holidayFormats,hero:'none',defaultStyle:'Abstract',occasions:holidays.map(({name},i)=>({name,abstract:i,scenic:holidays.length+i}))},guide:'GAMED.md',studio:'index.html',project:'brand/project.json',base:'Paths are relative to GAMED.md',dimensions:dims,
  logo:'brand/logo.svg',mark:'brand/9000.svg',ribbonEnd:'brand/end.svg',display:'brand/Display.woff2',body:'brand/Inter.woff2',
  background:group(landscapes),hero:group(characters),lighting:group(lighting),
  mascotGeneration:{provider:'Higgsfield',model:'nano_banana_3',aspect_ratio:'4:5',resolution:'2k',background:'transparent',output_format:'png',references:['brand/6729.webp','brand/6737.webp','brand/6721.webp']},
  characterGeneration:{"provider":"Higgsfield","model":"nano_banana_3","aspect_ratio":"4:5","resolution":"2k","background":"transparent","output_format":"png","use_case":"characters","count":1,"prompt":"brand/nano-banana-3.txt"},
  references:refs.map(i=>'brand/'+i+'.jpg'),baseline:'brand/baseline.txt',candidate:'brand/candidate.txt',testPrompt:'brand/prompt.txt',
  original:'brand/original.png',test:'brand/Chun-Li.png',files:Array.from(assets.keys(),f=>'brand/'+f)}
 const project={t:'G',f:'lark',pos:Object.fromEntries(Object.keys(pages).map(k=>[k,0])),pages}
 write('brand/project.json',JSON.stringify({project,media:[]},null,2))
 write('brand/manifest.json',JSON.stringify(data,null,2))
 const names={post:'Post',wide:'Banner',story:'Stories',linkedin:'LinkedIn · 1.91:1',portrait:'LinkedIn · 4:5',square:'LinkedIn · 1:1',lark:'Lark · 8:3'}
 const values={RULES:rules.slice(rules.indexOf('## How to')).replace(/^## /gm,'### '),HOLIDAYS:['| Occasion | Abstract index | Scenic index |','| --- | --- | --- |',...holidays.map(({name},i)=>'| '+name+' | '+i+' | '+(i+holidays.length)+' |')].join('\n'),PRODUCTION:read('source/nano-banana-3.txt'),FORMATS:['| Format | Key | PNG size (px) |','| --- | --- | --- |',...Object.keys(formats).map(f=>'| '+names[f]+' | '+f+' | '+dims[f].join(' × ')+' |')].join('\n'),
  HEROES:['| Character | Game | Hero ID |','| --- | --- | --- |',...data.hero.filter(x=>x.game&&!x.occasion).map(x=>'| ['+x.character+']('+x.file+') | '+x.game+' | `'+x.id+'` |')].join('\n'),
  SEASONAL:['| Occasion | Mascot · informal use only | Background · bg ID |','| --- | --- | --- |',...festive.map(([occasion,,,bg,name,pet,pose])=>'| '+occasion+' | ['+pose+'](brand/'+pet+'.webp) · '+pet+' | ['+name+'](brand/'+bg+'.webp) · '+bg+' |')].join('\n'),
  REFS:refs.map(i=>'['+i+'](brand/'+i+'.jpg)').join(' · '),BASELINE:read('source/baseline.txt')}
 const md=read('content.md').replace(/\{\{(\w+)\}\}/g,(_,k)=>values[k])
 write('GAMED.md',md+'\n')
 const ids=['start','identity','type','formats','lark','characters','comparison','art','export']
 const toc=[],sections=md.split(/^## /m).slice(1).map((text,n)=>{
   const [heading,...rest]=text.split('\n'),id=ids[n],num=('0'+(n+1)).slice(-2)
   toc.push('<a href="#'+id+'"><span>'+num+'</span>'+heading+'</a>')
   let html=marked.parse(rest.join('\n'))
   if(id==='characters')html=html.replace('<p>The current Nano Banana 3 examples', '<div class="scenes">'+[9203,9202,9204].map(k=>'<a href="brand/'+k+'.webp"><img loading="lazy" src="brand/'+k+'.webp" alt="'+gameArt[k][0]+'"></a>').join('')+'</div><p>The current Nano Banana 3 examples')
   if(id==='characters')html=html.replace(marked.parse(values.REFS).trim(),'<div class="refs">'+refs.map(i=>'<a href="brand/'+i+'.jpg"><img loading="lazy" src="brand/'+i+'.jpg" alt="Reference '+i+'"><span>'+i+'</span></a>').join('')+'</div>')
   if(id==='identity')html='<div class="marks">'+['logo','9000','end'].map((k,i)=>'<a href="brand/'+k+'.svg" download><img src="brand/'+k+'.svg" alt="'+['GAMED','G','Ribbon end'][i]+'"><small>'+['Wordmark','Mark','Ribbon end'][i]+' · SVG ↓</small></a>').join('')+'</div>'+html.replace(/<td>(#[\dA-F]{6})<\/td>/g,'<td><i style="background:$1"></i><code>$1</code></td>')
   if(id==='type')html='<div class="specimen"><strong>PRODUCT<br>REVIEW</strong><span>24 January · 15:00 UTC</span></div>'+html
   if(id==='art')html='<div class="scenes">'+['9101','9102','9103'].map((k,i)=>'<a href="brand/'+k+'.webp"><img loading="lazy" src="brand/'+k+'.webp" alt="'+['Canyon','Cloudbank','Summit'][i]+'"></a>').join('')+'</div>'+html.replace('<p><strong>Mascot.', '<div class="pets">'+[6737,6721,6725].map(k=>'<a href="brand/'+k+'.webp"><img loading="lazy" src="brand/'+k+'.webp" alt="GAMED mascot"></a>').join('')+'</div><p><strong>Mascot.')
   html=html.replace(/<table>/g,'<div class="table"><table>').replace(/<\/table>/g,'</table></div>').replace(/<p>(<img src="([^"]+)"[^>]*>)<\/p>/g,'<a class="example" href="$2">$1</a>')
   return '<section id="'+id+'"><h2><span>'+num+'</span>'+heading+'</h2>'+html+'</section>'
 })
 if(sections.length!==ids.length)throw Error('Update the guide navigation')
 const template=read('page.html')
 const page=online=>template.replace('<!--NAV-->',()=>toc.join('')).replace('<!--CONTENT-->',()=>sections.join('\n')).replace('<!--ZIP-->',online?'<a class="primary" href="GAMED-Agent-Kit.zip" download>Download ZIP ↓</a>':'<a class="primary" href="brand/project.json" download>Project JSON ↓</a>').replace('<!--OFFLINE-->',online?'Send the ZIP file with your brief. This local link only works on this computer.':'Send your agent GAMED.md, the brand folder and the index.html editor.')
 write('agents.html',page(true))
 const zip=new JSZip()
 for(const f of ['GAMED.md','HOW-TO.md','how-to.html','index.html','brand/manifest.json','brand/project.json',...data.files])zip.file(f,fs.readFileSync(path.join(out,f)))
 zip.file('agents.html',page(false))
 write('GAMED-Agent-Kit.zip',await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE',compressionOptions:{level:4}}))
}
