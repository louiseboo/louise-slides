// Dev-only. Pass a built gallery HTML and optionally --record to refresh reviewed fixtures.
const fs = require('node:fs');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const assert = require('node:assert/strict');

async function main(){
 const browser = await chromium.launch(process.env.CHROME ? {channel:'chrome'} : {});
 try {
  const page = await browser.newPage({viewport:{width:1440,height:960}});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',r=>{ if(/^https?:/.test(r.url())) errors.push('external request'); });
  await page.goto(pathToFileURL(path.resolve(process.argv[2])).href);
  const report=await page.evaluate(async()=>{
   await document.fonts.ready;
   await Promise.all([...document.fonts].map(f=>f.load()));
   goHome(false);
   selectedGroup=-1;homePage(0);
   const audit={}, problems=[];
   const codes=all('#tiles .samtitle em').map(e=>e.textContent);
   if(codes.join('')!==pathKeys.join(''))problems.push('template codes');
   const contracts = Object.fromEntries(Object.entries(catalog).map(([k,v])=>[k,{...v,pages:{}}]));
   for(const k of pathKeys){
    openTemplate(k);
    await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode().catch(()=>problems.push(k+' broken image'))));
    await document.fonts.ready;
    measure();
    const pages=contracts[k].pages;
    const t=catalog[k].type;
    const family=(e)=>getComputedStyle(e).fontFamily.split(',')[0].replaceAll('"','');
    const top=$('#thumbs .s0 h2');
    if (top && family(top)!==t.zh)problems.push(k+' heading '+family(top));
    const latin=top?.querySelector('.roman');
    if(latin&&family(latin)!==t.en)problems.push(k+' title '+family(latin));
    for(const n of all('#thumbs .digits'))if(family(n)!==t.numbers)problems.push(k+' number '+family(n));
    if(en&&/[\u3400-\u9fff]/.test($('#thumbs').innerText))problems.push(k+' untranslated '+$('#thumbs').innerText.match(/.{0,15}[\u3400-\u9fff].{0,15}/)?.[0]);
    if(weekData().pct!==60)problems.push(k+' wrong percentage');
    for(const [index,frame] of all('#thumbs .frame').entries()){
     const s=frame.querySelector('.slide'), z=s.getBoundingClientRect().width/1440;
     if(!z||s.offsetHeight!==810||s.offsetWidth!==1440)problems.push(k+' canvas');
     const rect=s.getBoundingClientRect();
     const values=[];const seen=new Set();
     for(const el of s.querySelectorAll('.digits,.fit,.flow,.brand,.wrAmount,.wdTitle,.npFigure,.evidence,.engraving,.plots,.process,.scene,.wdRecords,img,.roman,.wrStat,.npPair,.wdStage,.brandLetters,.unit,.lead,.footer,.wrReview,.wdRow,.wdGrid,.phase,.issue,.npMast,.spine,.scrap,.npTab,.orb,.pinned,.npMoon,.npComic,.npSet,.npBand,.npScale,.npScope,.holes,.leaf,.wood,.column,.table,.wrPlot,.npStrip,.npEdge,.npSlash,.npBubble,.vlist,.npAuthor,.line,.mast,.weekHead,.weekFoot')){
      const r=el.getBoundingClientRect(),c=getComputedStyle(el);
      if(!r.width||!r.height)continue;
      const id=el.getAttribute('class')||el.tagName;
      if(el.matches('.fit,.flow') && r.width>3 && (r.left<rect.left-0.5||r.right>rect.right+0.5||r.top<rect.top-0.5||r.bottom>rect.bottom+0.5))problems.push(k+index+' bounds '+id);
      if(el.matches('.fit,.flow')&&el.clientWidth&&el.scrollWidth>el.clientWidth+3&&c.writingMode==='horizontal-tb')problems.push(k+index+' overflow '+id+' '+(el.scrollWidth-el.clientWidth));
      if(el.matches('.flow')&&el.dataset.h&&el.scrollHeight>+el.dataset.h+3)problems.push(k+index+' height '+id);
      if(seen.has(id))continue;seen.add(id);
      const box=[r.left-rect.left,r.top-rect.top,r.width,r.height].map(n=>Math.round(n/z));
      const type=el.matches('.digits,.fit,.flow,.roman,.wrAmount,.brandLetters,.wdTitle,.unit')?[c.fontFamily.split(',')[0].replaceAll('"',''),c.fontSize,c.fontWeight,c.lineHeight,c.letterSpacing,c.color]:[];
      values.push([id,box,...type]);
     }
     pages[tabs[plan[index]]]=values;
    }
    audit[k]=Object.keys(pages).length;
   }
   let contrast=100;
   for(const p of swatches){
    choosePal(p);
    const t=paletteTokens(p);
    const ratio=(a,b)=>(Math.max(y(a),y(b))+.05)/(Math.min(y(a),y(b))+.05);
    contrast=Math.min(contrast,ratio(t.ink,t.paper),ratio(t.ink,t.tint));
    if(ui.pal.name!==p.name || getComputedStyle(document.documentElement).getPropertyValue('--ink').trim().toLowerCase()!==t.ink.toLowerCase())problems.push('palette '+p.name);
   }
   return {problems,contracts,audit,contrast,colors:swatches.length,fonts:[...document.fonts].map(f=>f.status)};
  });
  console.log(report.audit, report.colors, report.fonts, 'min ink contrast',report.contrast, report.problems.length,report.problems.slice(0,30));
  assert.equal(Object.keys(report.audit).length,16);
  assert.ok(Object.values(report.audit).every(n=>n===8));
  assert.equal(report.colors,96);
  assert.deepEqual(errors,[]);
  assert.ok(report.fonts.length>=35 && report.fonts.every(f=>f==='loaded'));
  const dir=path.join(__dirname,'../references/layout');
  fs.mkdirSync(dir,{recursive:true});
  for(const [k,v] of Object.entries(process.argv.includes("--audit")?{}:report.contracts)){
   const file=path.join(dir,k+'.json');
   if(process.argv.includes('--record')) fs.writeFileSync(file,JSON.stringify(v,null,1).replace(/\[\s+("[^"\n]+"),\s+\[\s+(-?\d+),\s+(-?\d+),\s+(-?\d+),\s+(-?\d+)\s+\]((?:,\s+"[^"\n]*")*)\s+\]/g,(_,name,x,y,w,h,rest)=>'['+name+',['+[x,y,w,h]+']'+rest.replace(/,\s+"/g,',"')+']')+'\n');
   else{
    const expected=JSON.parse(fs.readFileSync(file));
    for(const [slide,items] of Object.entries(expected.pages)){
     const actual=v.pages[slide];
     assert.equal(actual.length,items.length,k+' '+slide);
     for(const [i,row] of items.entries()){
      const [klass,box,...type]=actual[i], label=k+' '+slide+' '+klass;
      assert.equal(klass,row[0],label);
      assert.ok(box.every((n,j)=>Math.abs(n-row[1][j])<=3),label+' geometry');
      assert.deepEqual(type,row.slice(2),label+' typography');
     }
    }
   }
  }
  assert.ok(report.contrast>=4.5);
  assert.equal(report.problems.length,0);
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
