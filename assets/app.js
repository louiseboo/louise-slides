'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const assets=JSON.parse($('#assets').textContent),d=JSON.parse($('#data').textContent);
const en=d.lang==='en';
const tr=(zh,english)=>en?english:zh;
const passed=status=>['已通过','passed','approved'].includes(status.trim().toLowerCase());
for(const key of Object.keys(assets)){
 const [h,b]=assets[key].split(',');const raw=atob(b),u=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);
 assets[key]=URL.createObjectURL(new Blob([u],{type:h.slice(5,h.indexOf(';'))}))
}
function wordmark(color,cls=''){
 const title=esc(d.brand);
 const width=Math.min(120,Math.max(42,Array.from(d.brand).reduce((v,c)=>v+(/[一-鿿]/.test(c)?18:10),0)));
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 148 32" class="'+cls+'" preserveAspectRatio="xMinYMid meet" fill="'+color+'"><g transform="translate(0 5)"><rect x="1" width="6" height="22"/><path d="M10 0h12L10 12zM22 10v12H10z"/></g><text class="brandLetters" x="27" y="22.5" font-family="Folio Sans,Arial,sans-serif" font-size="18" font-weight="760" textLength="'+width+'" lengthAdjust="spacingAndGlyphs">'+title+'</text></svg>'
}
for(const key of ['black','white'])assets[key]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(wordmark(key==='black'?'#191F23':'white'));
$('#brand img').src=assets.black;
const styles=[
 ['J','早餐特集','有趣 有品位','生活方式调研、早餐场景','Folio Sans','把题目编成一份早餐特集。粗黑刊名负责远看，短问句和边栏提供第二条阅读线。数字始终与单位同排。'],
 ['K','瑞士网格','专业','经营复盘、指标比较','Folio Sans','用字重、位置和留白拉开主次。三项指标从同一零点起算，适合先看基准再看变化。'],
 ['L','时装画册','有品位','新品提案、季节企划','Folio Serif 与 Folio Sans','把层层酥皮当作面料来拍。封面用两组大字包住主图，内页让细宋体负责标题，黑体负责说明与数字。'],
 ['M','试味手账','有趣 专业','试样记录、配方迭代','Folio Sans 与 Folio Note','点阵纸、照片贴片和铅笔旁注对应研发过程。手写字只用于短提示，条件和结论都用清楚的印刷体。'],
 ['N','展览图录','有品位 专业','单品剖析、技术分享','Folio Serif 与 Folio Sans','让切面像展品一样单独出现。小号目录、展签和边注帮人区分观察与推断。'],
 ['F','粉纸剪报','有趣','趣味调研、顾客偏好','Folio Sans 粗体','让食物保持全彩，撕纸、手绘圈和剪报构成固定的读法。换色后沿用原来的名字，便于找回。'],
 ['G','烘焙纪实','有品位 专业','门店走访、操作复盘','Folio Serif 与 Folio Sans','用宽银幕和字幕组织观察。封面用金色酥皮和黑白环境，现场照片原色整张呈现，字幕不压照片。'],
 ['A','蓝墨图谱','专业 有品位','研发报告、感官测试','Folio Serif 与 Folio Sans','竖排书名、蓝墨水彩、页边书口与图注贯穿整册。标题行用宋体，表格和小字由黑体承接。']
];
const swatches=JSON.parse($('#palettes').textContent);
/* PALETTE_START */
const paletteTokens=(()=>{
  const papers=new Map([
    ['#172b67#a91853',['#f8c9d7','#fffdf9']],
    ['#112c38#05674b',['#bce7d0','#fbfdf9']],
    ['#212329#ab2719',['#ffd2bd','#fffaf3']],
    ['#372658#68429d',['#e0d5fc','#fcfaff']],
    ['#11395c#185998',['#bddff8','#f9fcff']]
  ]);
  const black='#000000', white='#ffffff';
  const channels=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const normalize=(s,fallback)=>typeof s==='string' && /^#?[0-9a-f]{6}$/i.test(s)
    ? '#'+s.slice(-6) : fallback;
  const mix=(a,b,k)=>{
    const other=channels(b);
    return '#'+channels(a).map((v,i)=>Math.round(v+(other[i]-v)*k)
      .toString(16).padStart(2,'0')).join('');
  };
  const light=hex=>channels(hex).reduce((total,v,i)=>{
    const x=v/255;
    return total+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
  },0);
  const ratio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  // Work with the rounded display colours so borderline contrast never slips below the target.
  function shift(source,target,passes){
    if(passes(light(source)))return source;
    let lo=0,hi=1,best=target;
    for(let step=0;step<11;step++){
      const mid=(lo+hi)/2,trial=mix(source,target,mid);
      if(passes(light(trial))){hi=mid;best=trial}
      else lo=mid;
    }
    return best;
  }
  const lighter=(source,minimum)=>shift(source,white,v=>v>=minimum);
  const darker=(source,maximum)=>shift(source,black,v=>v<=maximum);
  const ramp=(angle,...stops)=>'linear-gradient('+angle+'deg, '+stops.join(', ')+')';
  function bands(values){
    const width=100/values.length;
    return ramp(90,...values.map((col,index)=>col+' '+ +(index*width).toFixed(4)+'% '+ +((index+1)*width).toFixed(4)+'%'));
  }
  return function paletteTokens(p){
    const mode=p.mode,one=mode==='mono',three=mode==='trio';
    const primary=normalize(p.c[0],'#233F36');
    const accent=one?primary:normalize(p.c[1],primary);
    const base=three?normalize(p.c[2],accent):accent;
    const original=mode==='classic' && papers.get((primary+accent).toLowerCase());
    const tint=original?original[0]:lighter(mix(base,white,one?.64:.45),.685);
    const paper=original?original[1]:mix(base,white,.956);
    const backdrop=Math.min(light(tint),light(paper));
    const ceiling=minimum=>(backdrop+.05)/minimum-.05;
    const ink=darker(primary,ceiling(8.0));
    const hot=darker(one?lighter(accent,.12):accent,ceiling(4.65));
    const edge=darker(primary,.078);
    const surface=light(accent);
    const onAccent=ratio(surface,light(ink))>=4.55?ink:ratio(surface,1)>=4.55?white:black;
    const shade=mix(ink,black,.28);
    const grad=one?ramp(118,shade+' 0%',primary+' 50%',tint+' 100%'):accent;
    const wash=one?ramp(128,tint,paper):tint;
    const dark=one?ramp(125,shade,ink,edge):ink;
    const barColor=darker(accent,ceiling(3.02));
    const bar=one?ramp(90,ink,hot+' 58%',barColor):barColor;
    const strip=one?ramp(90,shade,primary,tint):bands(three?[primary,accent,base]:[primary,accent]);
    return {ink,hot,tint,paper,accent,primary,onAccent,grad,wash,dark,bar,edge,strip};
  };
})();

/* PALETTE_END */
const tok=new RegExp([String.raw`Top\s*2\s*Box|[A-Za-z]\s*组`,SlideType.quantity,SlideType.latin,
 '模拟案例|复烤|盲评|静置|装袋|试行两周|酥脆度|好评率|交付时间|百分点'].join('|'),'gi');
const chinese=c=>/[\u3400-\u9fff]/.test(c||'');
function typeRun(value){
 const s=String(value??'');let out='',at=0;
 for(const m of s.matchAll(tok)){
 const before=m.index,word=m[0],end=before+word.length;
 out+=esc(s.slice(at,before));
 const glued=chinese(s[before-1])&&/^[a-zA-Z0-9%+￥¥$−]/.test(word),trail=chinese(s[end])&&/[a-zA-Z0-9%％]$/.test(word);
 // Escape after splitting so an apostrophe's HTML entity never becomes a digit run.
 const html=word.split(/([A-Za-z0-9%％$￥¥£€°℃℉+−.,&’'/:–-]+)/g).map((part,i)=>{
  // A spaced range separator keeps the surrounding text face.
  if(!(i%2)||part==='–'||part==='—')return esc(part);
  const pieces=part.split(/([+−-]?\d+(?:[.,:/–-]\d+)*(?:%|％)?)/g)
    .map((v,j)=>j%2?'<span class="digits">'+esc(v)+'</span>':esc(v)).join('');
  return '<span class="roman'+(/^\d{1,2}$/.test(part)?' twin':'')+'">'+pieces+'</span>';
 }).join('');
 const mix=/[\u3400-\u9fff]/.test(s)&&/[A-Za-z]{2}/.test(word)?(/\d/.test(word)?' data-num':' data-latin'):'';
 out+='<span class="unit'+(glued?' pre':'')+(trail?' post':'')+'"'+mix+'>'+html+'</span>';at=end
 }
 return out+esc(s.slice(at))
}
const pairTitle=SlideType.splitTitle;
const fit=(t,cl='',tag='span')=>'<'+tag+' class="fit '+cl+'">'+typeRun(t)+'</'+tag+'>';
const semantic=s=>typeRun(s);

const block=(t,cl='',size=130)=>'<div class="flow '+cl+'" data-h="'+size+'">'+semantic(t)+'</div>';
const art=(name,cl='',alt='')=>'<img draggable="false" class="'+cl+(name==='morning'?' fabricPic':'')+'" alt="'+esc(alt)+'" src="'+assets[name]+'">';
const originalDrawing=wordmark('currentColor','brandDrawing');
const adaptiveMark=(light=false)=>'<b class="adaptive'+(light?' reversed':'')+'" role="img" aria-label="'+esc(d.brand)+'">'+originalDrawing+'</b>';
const logo=(light=false)=>d.hideBrand?'<div class="brand" aria-hidden="true"></div>':'<div class="brand">'+adaptiveMark(light)+art(light?'white':'black','original-logo',d.brand)+'</div>';

const mark=(i,cl)=>'<div class="scrap '+cl+'"><div style="transform:translate('+(-50*(i%2))+'%,'+(i>1?-50:0)+'%)">'+art('pieces')+'</div></div>';
const info=k=>styles.find(r=>r[0]===k),num=n=>String(n).padStart(2,'0');
const flowName=k=>info(k)[1],photoNotes=()=>d.photo?'':d.sample?tr('场景示意图','Illustration'):tr('暂无实拍','No photo');
const sign=()=>fit(d.name,'name'),demo=()=>d.sample?tr('模拟案例','Example'):'';
const manualName=()=>[d.team,demo()].filter(Boolean).join('　');
const titleArt=()=>d.hero||!d.sample||!/(可颂|牛角|croissant)/i.test(d.title);
const titleBlock=(title,sub)=>fit(title,'booktitle','h2')+fit(sub,'sub','h3');
function safePhoto(s,cl){return '<div class="evidence '+cl+'"><img alt="完整照片" class="real" src="'+esc(s)+'"></div>'}
function cover(k){
 const t=d.title,b=d.sub,r=titleBlock(t,b),meta=fit(manualName(),'meta'),personal=sign()+meta;
 const own=titleArt(),main=own&&d.hero?safePhoto(d.hero,'userHero'):'';
 const other=own&&!d.hero?art('orange','sprig'):'';
 const pic=(key,cl)=>own?main+other:art(key,cl);
 const [word1,word2]=pairTitle(t);
 let x='';
 if(k==='J')x=pic('morning','bleed')+logo()+'<div class="column">'+fit(word1,'issue','h2')+fit(word2,'issue','h2')+'</div>'+fit(b,'sub')+personal;
 if(k==='K')x=logo()+fit(t,'booktitle','h2')+fit(b,'sub')+personal+'<div class="orb"></div>'+pic('pastry','obj');
 if(k==='L')x=pic('couture','fabric')+logo()+fit(word1,'silk left','h2')+fit(word2,'silk right','h2')+fit(b,'sub')+personal;
 if(k==='M')x='<div class="leaf"></div><div class="holes"></div>'+logo()+r+personal+'<div class="pinned">'+pic('pastry','obj')+'</div>'+mark(2,'tape')+(own?'':'<div class="sketch">'+art('blue')+'</div>');
 if(k==='N')x=pic('gallery','bleed')+logo()+'<div class="specimen">01</div>'+r+personal;
 if(k==='F'){
  const first=en&&word2?'<h2 class="fit booktitle splitTitle" data-h="190">'+typeRun(word1)+'<br>'+typeRun(word2)+'</h2>'+fit(b,'sub','h3'):r;
  x=art('paper','bleed torn')+pic('pastry','obj')+mark(2,'tape')+mark(3,'circle')+logo()+first+personal
 }
 if(k==='G')x=pic('cinema','bleed')+logo(true)+r+personal;
 if(k==='A')x=(own?main+other:'<div class="wood">'+art('blue')+'</div>')+logo()+r+personal+spine(d.team,1);

 return x
}
function spine(t,n){return '<div class="spine"><i>'+num(n)+'</i><span>'+esc(t)+'</span>'+art('waves')+'</div>'}
function hdr(k,p){
 const c=en?['Cover','Field notes','Results','Decision','Method'][p]:p===4?'过程图解':p===1?'现场记录':p===2?'数据对比':'行动建议';
 return '<div class="mast">'+logo(k==='G'||(k==='K'&&p===3))+fit(c,'cap')+fit(num(plan.indexOf(p)+1),'page')+'</div>'+(k==='A'?spine(c,plan.indexOf(p)+1):'')
}
function foot(k,p){
 return '<div class="footer">'+fit([demo(),p===1&&!d.photo?photoNotes():d.title].filter(Boolean).join('　'))+sign()+'</div>'
}
function field(k){
 return (k==='M'?'<div class="leaf"></div><div class="holes"></div>':'')+fit(d.sceneTitle,'headline','h2')+'<div class="scene">'+safePhoto(d.photo||(d.sample?assets.morning:assets.orange),'location')+'<div class="notes">'+d.obs.map(([l,v])=>'<div>'+fit(l,'','h3')+block(v,'',135)+'</div>').join('')+'</div></div>'
}
const diff=(a,b)=>+(b-a).toFixed(2),delta=(a,b)=>(diff(a,b)>0?'+':'')+diff(a,b);
function dataPage(k){
 const [base,test]=d.labels,[item,a,b]=d.stats[0],gap=delta(a,b);
 const x=fit(d.dataTitle,'headline','h2')+fit(d.study,'method');
 const col=(m,v)=>'<div class="bar"><i style="width:'+v+'%"></i></div>';
 const header='<div class="line titles">'+fit((d.metric||tr('占比','Rate')))+'<span></span>'+fit(base)+fit(test)+fit(tr('差值（百分点）','Gap (pp)'))+'</div>';
 const table='<div class="table">'+header+d.stats.map(([m,v,w])=>'<div class="line">'+fit(m)+'<div class="tracks">'+col(m,v)+col(m,w)+'</div>'+fit(v+'%')+fit(w+'%')+fit(delta(v,w))+'</div>').join('')+'</div>';
 const lead='<div class="lead">'+fit(item)+fit(gap,'keynum')+fit(tr('个百分点','pp'))+(k==='F'?mark(3,'circle'):'')+'</div>';
 if(k==='G'||k==='L'||k==='N')return x+'<div class="vlist">'+d.stats.map(([m,v,w],i)=>'<div class="vcol">'+(k==='N'?fit(num(i+1),'fig'):'')+fit(m,'','h3')+'<div class="values">'+[v,w].map((n,j)=>'<div>'+fit(d.labels[j])+fit(n+'%','pct')+'</div>').join('')+'</div>'+fit(delta(v,w)+tr(' 个百分点',' pp'),'change')+'</div>').join('')+'</div>';
 if(k==='J'||k==='F'||k==='K')return x+lead+table;
 if(k==='M')return '<div class="leaf"></div><div class="holes"></div>'+x+table+fit(item+'  '+gap+tr(' 个百分点',' pp'),'memo')+mark(2,'tape');
 return x+table
}
function closePage(k){
 const heading=k==='G'||k==='N'||k==='K'||k==='L'?block(d.decision,'headline',240):fit(d.decision,'headline','h2');
 return heading+'<div class="steps">'+d.steps.map(([l,v],i)=>'<div class="step">'+fit(num(i+1),'seq')+fit(l,'','h3')+block(v,'',98)+'</div>').join('')+'</div>'+(k==='F'?mark(1,'point'):k==='A'?'<div class="bag">'+art('folio')+'</div>':k==='M'?'<div class="leaf"></div><div class="holes"></div>':k==='L'&&!titleArt()?art('couture','satin'):k==='J'||k==='N'?art('orange','bloom'):'')
}
function slide(k,p=page){
 if(p>=5)return weekSlide(k,p);
 const orig=derived[k]||k,fresh=!!derived[k];
 let body=p===0?(fresh?freshCover(k):cover(k)):hdr(orig,p)+(p===4?drawingPage(orig):p===1?field(orig):p===2?chartPage(orig,ui.chart):closePage(orig))+foot(orig,p);
 if(k==='R'&&p===3)body=body.replace('class="flow headline" data-h="240"','class="flow headline" data-h="133"');
 return '<section aria-label="'+(en?['Cover','Field notes','Results','Decision','Method'][p]:flowName(k)+' '+tabs[p])+'" class="slide '+k+(fresh?' fresh'+(p===0?'':' '+orig):'')+' s'+p+(p===0&&titleArt()?' own':'')+(p===0&&d.title.length>5?' long':'')+(p===1&&d.ratio<1.5?' tall':'')+'">'+body+'</section>'
}
const rgb=h=>h.slice(1).match(/../g).map(x=>parseInt(x,16));
function hue(h){let [r,g,b]=rgb(h),m=Math.max(r,g,b),v=m-Math.min(r,g,b);return v===0?0:((m===r?(g-b)/v:m===g?2+(b-r)/v:4+(r-g)/v)*60+360)%360}
const blend=(h,k)=>'#'+rgb(h).map(n=>Math.round(n*k+255*(1-k)).toString(16).padStart(2,'0')).join('');
const y=h=>rgb(h).map(c=>c/255).reduce((a,x,i)=>a+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4),0);
function paperInk(ink,hot,stock=''){
 const ident='paper'+ink.slice(1)+hot.slice(1)+stock.slice(1);
 if(!$('#inks'))document.body.insertAdjacentHTML('beforeend','<svg aria-hidden="true" width="0" height="0" id="inks" style="position:absolute;pointer-events:none"><defs></defs></svg>');
 if(!document.getElementById(ident)){
 const rows=rgb(hot).map((v,i)=>{
 const a=v/255-.08,b=rgb(ink)[i]/255-.3,x=(.7*a-.22*b)/.7056,z=(.28*a+.92*b)/.7056;
 return [x,1-x-z,z,0,0].map(t=>t.toFixed(4)).join(' ')
 }).join(' ');
 // The collage texture is opaque. Its pale paper is encoded near G=.81,
 // separate from the red and blue ink masks. Preserve the grain and leave
 // the foreground photo and the other transparent scraps untouched.
 let layer='';
 if(stock){
  const grain=rgb(stock).map(v=>'0 .87 0 0 '+(v/255-.705).toFixed(4)).join(' ');
  layer='<feColorMatrix in="SourceGraphic" type="matrix" values="'+grain+' 0 4 0 0 -2" result="stock"/>'+
   '<feComposite in="stock" in2="inks" operator="over"/>';
 }
 $('#inks defs').insertAdjacentHTML('beforeend','<filter id="'+ident+'" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="'+rows+' 0 0 0 1 0" result="inks"/>'+layer+'</filter>')
 }
 return 'url(#'+ident+')'
}
function measure(){
 const fs=all('.frame').filter(x=>x.clientWidth);
 for(const f of fs)f.style.setProperty('--zoom',f.getBoundingClientRect().width/1440);
 const els=fs.flatMap(f=>[...f.querySelectorAll('.fit,.flow')]);
 for(const e of els)e.style.fontSize='';
 for(let r=0;r<12;r++){
 let edits=[];
 for(const e of els){
 if(!e.clientWidth)continue;
 const vertical=e.matches('.A .booktitle,.A .sub');
 const h=vertical?e.clientHeight:+e.dataset.h;
 const scale=Math.min(!vertical&&e.scrollWidth>e.clientWidth+2?(e.clientWidth-1)/e.scrollWidth:1,h&&e.scrollHeight>h+1?(vertical?h/e.scrollHeight:Math.min(.94,Math.sqrt(h/e.scrollHeight))):1);
 if(scale<1)edits.push([e,Math.max(17,Math.floor(parseFloat(getComputedStyle(e).fontSize)*scale*.985))])
 }
 if(!edits.length)break;for(const [e,v] of edits)e.style.fontSize=v+'px';
 }

 for(const f of fs){
 const unify=sel=>{const group=[...f.querySelectorAll(sel)].filter(v=>v.clientWidth);if(group.length<2||!group.some(v=>v.style.fontSize))return;
 const min=Math.min(...group.map(v=>parseFloat(getComputedStyle(v).fontSize)));group.forEach(v=>v.style.fontSize=min+'px')};
 unify('.line:not(.titles)>.fit:not(:first-child)');unify('.line.titles>.fit');unify('.line:not(.titles)>.fit:first-child');unify('.plots .pl-val');unify('.plots .pl-delta');unify('.plots .pl-item');unify('.vcol .values .pct');unify('.vcol .values>div>.fit:first-child');unify('.phaseCopy');unify('.wdPhrase');unify('.wdSubject');unify('.wdStep');unify('.wdOwner');unify('.wdDate');unify('.wdNarrative');unify('.wdBrief');unify('.wdAction');
 if(f.querySelector('.slide:not(.cover).J.s0,.slide.cover.l1,.slide.cover.l5,.slide.cover.l9,.slide.L.s0'))unify('.word,.issue,.silk');unify('.npFirst,.npLast');
 }
}
// The gallery displays sixteen covers or the eight thumbnails of one design.
window.louiseSlidesCheck=()=>{
 if(homeMode)return SlideType.inspect(all('#tiles .slide'));
 const thumbs=all('#thumbs .slide');
 if(thumbs.some(e=>e.clientWidth))return SlideType.inspect(thumbs);
 // The mobile editor hides the thumbnail strip and shows a single page.
 return SlideType.inspect(all('#big .slide'),Math.max(0,plan.indexOf(page)),plan.length);
};
function resize(){cancelAnimationFrame(pass);pass=requestAnimationFrame(measure)}
const watch=new ResizeObserver(resize);
function modal(title,body,act=''){const m=$('#modal');m.innerHTML='<div class="box"><h2>'+title+'</h2>'+body+'<div class="action"><button id="cancel" class="btn">'+(act?'取消':'关闭')+'</button>'+(act?'<button class="btn dark" id="apply">'+act+'</button>':'')+'</div></div>';$('#cancel').onclick=()=>m.close();m.showModal();m.scrollTop=0}
function getVal(path,obj){return path.split('.').reduce((o,i)=>o[i],obj)}
function fileData(f){return new Promise((yes,no)=>{const r=new FileReader();r.onerror=no;r.onload=()=>yes(r.result);r.readAsDataURL(f)})}
function edit(){
 const input=(k,l,n=26,num=false)=>'<label>'+l+'<input required data-path="'+k+'" '+(num?'type="number" min="0" max="100" step="0.1"':'maxlength="'+(en?2*n:n)+'"')+' value="'+esc(getVal(k,d))+'"></label>';
 const pair=(a,b)=>'<div class="pair">'+a+b+'</div>';
 const file=(k,t)=>'<label>'+t+'<input data-f="'+k+'" type="file" accept="image/png,image/jpeg,image/webp"></label>'+(d[k]?'<label><input id="drop'+k+'" type="checkbox"> 移除现有图片</label>':'');
 modal('修改报告内容','<form id="form">'+pair(input('title','标题',22),input('sub','副标题',30))+pair(input('name','汇报人',18),input('team','团队',14))+'<label><input type="checkbox" id="demo" '+(d.sample?'checked':'')+'> 标注模拟案例</label>'+file('hero','封面照片')+'<small>换成其他食品时，请配上对应产品图。照片按原比例展示，空缺时使用几何线稿。</small><h3>图解</h3>'+input('processTitle','标题',36)+d.process.map((v,i)=>pair(input('process.'+i+'.0','步骤 '+(i+1),8),input('process.'+i+'.1','说明',38))).join('')+'<h3>现场</h3>'+input('sceneTitle','标题',30)+file('photo','现场原图')+d.obs.map((v,i)=>pair(input('obs.'+i+'.0','观察项',6),input('obs.'+i+'.1','记录',25))).join('')+'<h3>数据</h3>'+input('dataTitle','标题',45)+input('study','测评口径',54)+pair(input('labels.0','基准组',14),input('labels.1','比较组',14))+d.stats.map((s,i)=>input('stats.'+i+'.0','指标 '+(i+1),6)+pair(input('stats.'+i+'.1','基准值（%）',6,true),input('stats.'+i+'.2','比较值（%）',6,true))).join('')+'<small>差值按比较组减基准组计算。变更后请同时校对标题、样本和决策。</small><h3>决策</h3>'+input('decision','标题',28)+d.steps.map((s,i)=>pair(input('steps.'+i+'.0','事项',6),input('steps.'+i+'.1','内容',34))).join('')+'<small id="msg">只在本机预览，应用后另存 HTML。</small></form>','应用');
 $('#form').onsubmit=e=>e.preventDefault();
 $('#apply').onclick=async()=>{
 if(!$('#form').reportValidity())return;
 const data=JSON.parse(JSON.stringify(d));
 for(const el of all('[data-path]')){let a=el.dataset.path.split('.'),key=a.pop();a.reduce((o,i)=>o[i],data)[key]=el.type==='number'?Number(el.value):el.value.trim()}
 data.sample=$('#demo').checked;$('#apply').disabled=true;
 try{
 for(const el of all('[data-f]')){const k=el.dataset.f,f=el.files[0];if($('#drop'+k)?.checked){data[k]='';if(k==='photo')data.ratio=2.16}
 if(!f)continue;
 if(!['image/png','image/jpeg','image/webp'].includes(f.type)||f.size>18000000)throw Error();
 const im=new Image();im.src=await fileData(f);await im.decode();data[k]=im.src;if(k==='photo')data.ratio=im.width/im.height
 }
 if(!$('#modal').open)return;
 if(weekly?.owner===d.name&&data.name.length<=14)weekly.owner=data.name;
 if(data.title!==d.title&&weekly?.title===d.title+'试点准备')weekly.title=data.title.length<=12?data.title+'试点准备':data.title.length<=16?data.title:'项目进展';
 Object.assign(d,data);$('#modal').close();render()
 }catch(e){$('#msg').textContent='请使用 18 MB 以内的 PNG、JPG 或 WebP 图片。';$('#apply').disabled=false}
 }
}
const attributes=[
 ['干练','DB','让人一眼看清结果和需要做的决定。'],
 ['理性','KT','把依据、差距和判断放在一起。'],
 ['沉稳','CR','让数字、来源与风险都经得起细看。'],
 ['好奇','AM','从一次观察出发，沿着线索找答案。'],
 ['优雅','LN','用留白和节奏，呈现产品的细节。'],
 ['温暖','JG','让人看见产品背后的生活与手艺。'],
 ['有趣','FH','用拼贴或分镜，说清一个有意思的发现。'],
 ['大胆','XV','把最想让人记住的一句话放到最大。']
];
const attributeOf=k=>attributes.find(a=>a[1].includes(k));
const newNames={D:'极简决策',B:'商业快报',T:'技术图解',C:'财经年鉴',R:'经典公报',H:'漫画分镜',X:'巨字海报',V:'先锋视觉'};
Object.entries(newNames).forEach(([k,name])=>styles.push([k,name,attributeOf(k)[0],'','',attributeOf(k)[2]]));
let weekly=d.weekly;
const libraryKeys=attributes.flatMap(v=>[...v[1]]),groupName=k=>attributeOf(k)[0];
let selectedGroup=d.design?attributes.findIndex(a=>a[1].includes(d.design.ref)):-1;

function weekData(){
 const total=weekly.projects.length,hits=weekly.projects.filter(v=>passed(v[3])).length,missing=total-hits;
 const pct=+(hits/total*100).toFixed(1),prior=+(weekly.prior/weekly.priorTotal*100).toFixed(1);
 const change=+(pct-prior).toFixed(1);
 const title=weekly.headline||(en?(missing?hits+' passed, '+missing+' open':total+' of '+total+' passed'):!missing?total+' 个项目全部通过验收':hits===0?total+' 个项目仍待验收':hits+' 项通过验收，'+missing+' 项需跟进');
 return {hits,total,missing,pct,prior,change,title,delta:en?(change===0?'No change':(change>0?'+':'')+change+' pp vs. last week'):change===0?'与上周持平':(change>0?'比上周提高 ':'比上周下降 ')+Math.abs(change)+tr(' 个百分点',' pp'),pending:weekly.projects.filter(v=>!passed(v[3]))}
}
function weekSlide(k,n){
 const dark=k==='G'||k==='V',p=n-5;
 const chapter=(en?['Review','Progress','Next week']:['本周复盘','项目进度','下周安排'])[p];
 return '<section aria-label="'+(en?'':flowName(k)+' ')+chapter+'" class="slide week w'+k+' wp'+p+'"><div class="weekHead"><div class="mark-set '+k+'">'+logo(dark)+'</div>'+fit(weekly.title,'wTitle')+fit(weekly.period,'wPeriod')+fit(weekly.date,'wDate')+'</div><div class="folioBody">'+(p===0?review(k):weekDetail(k,p))+'</div><div class="weekFoot">'+fit(chapter,'wChapter')+fit(weekly.sample?tr('模拟案例','Example'):'','wDemo')+fit(weekly.owner,'wOwner')+'<b>'+num(plan.indexOf(n)+1)+'　/　'+num(plan.length)+'</b></div></section>'
}
function editWeek(){
 const formData=structuredClone(weekly);
 while(formData.projects.length<5)formData.projects.push(['','','','','','']);
 const inp=(path,label,max,num=false,optional=false)=>'<label>'+label+'<input '+(optional?'':'required')+' data-w="'+path+'" '+(num?'type="number" min="'+(path==='prior'?0:1)+'" max="'+(path==='target'?100:9999)+'" step="1"':'maxlength="'+(en?2*max:max)+'"')+' value="'+esc(getVal(path,formData))+'"></label>';
 const group=(fields,cl='')=>'<div class="weekFields '+cl+'">'+fields.join('')+'</div>';
 const rows=formData.projects.map((r,i)=>'<section class="projectSlot"><h4><label><input type="checkbox" data-included="'+i+'" '+(i<weekly.projects.length?'checked':'')+'> 项目 '+num(i+1)+'</label></h4>'+group(['项目','环节','进展或卡点','状态','负责人','日期'].map((n,j)=>inp('projects.'+i+'.'+j,n,[10,8,30,5,7,8][j])),'projectLine')+'</section>').join('');
 const plans=weekly.plans.map((r,i)=>'<section><h4>行动 '+num(i+1)+'</h4>'+group(['日期','行动','说明','负责人'].map((n,j)=>inp('plans.'+i+'.'+j,n,[8,12,38,7][j])),'planLine')+'</section>').join('');
 const body='<form id="weekEdit"><div class="wFormTabs">'+['本周复盘','项目进度','下周安排'].map((t,i)=>'<button type="button" data-wtab="'+i+'">'+t+'</button>').join('')+'</div><div data-wpane="0">'+group([inp('title','页眉标题',16),inp('period','期号',9),inp('date','日期范围',20),inp('owner','汇报人',14)])+group([inp('prior','上周通过数',0,true),inp('priorTotal','上周项目数',0,true),inp('target','通过率目标（%）',0,true)])+inp('headline','本周标题（留空则根据项目状态生成）',24,false,true)+inp('summary','本周观察',52)+inp('ask','需要支持',33)+'<label><input type="checkbox" id="weekDemo" '+(weekly.sample?'checked':'')+'> 标注模拟案例</label><label>复盘配图（可选，默认沿用封面照片）<input type="file" id="wphoto" accept="image/jpeg,image/png,image/webp"></label><small>图谱、剪报、画册、图录、早餐特集和纪实封面使用配图，上传的照片完整保留。关闭模拟案例后不再显示示例食物图。</small>'+(weekly.photo?'<label><input id="wclear" type="checkbox"> 移除已上传的照片</label>':'')+'</div><div data-wpane="1">'+inp('detailTitle','项目进度标题',26)+'<small>勾选 1 至 5 个项目。状态填写「已通过」、Passed 或 Approved 的项目计入通过率，其余计入跟进。首页数字自动更新，文字结论请同步校对。</small>'+rows+'</div><div data-wpane="2">'+inp('planTitle','下周安排标题',26)+plans+inp('decision',tr('待决事项','Decision'),45)+inp('boundary',tr('执行条件','Limit'),45)+'</div><p id="wfAlert" role="status"></p></form>';
 modal('修改周报内容',body,'更新内容');
 const panel=i=>{all('[data-wtab]').forEach(b=>markActive(b,b.dataset.wtab==i));all('[data-wpane]').forEach(el=>el.hidden=el.dataset.wpane!=i)};
 panel(page-5);all('[data-wtab]').forEach(b=>b.onclick=()=>panel(+b.dataset.wtab));
 $('#weekEdit').onsubmit=e=>e.preventDefault();
 function checkSlot(box){const g=box.closest('section').querySelector('.weekFields');g.hidden=!box.checked;g.querySelectorAll('input').forEach(e=>e.disabled=!box.checked)}
 all('[data-included]').forEach(b=>{checkSlot(b);b.onchange=()=>checkSlot(b)});
 $('#apply').onclick=async()=>{
 const obj=structuredClone(formData);
 const enabled=all('[data-included]').map(b=>b.checked);
 if(!enabled.some(Boolean)){panel(1);$('#wfAlert').textContent='请至少勾选一个项目。';return}
 for(const e of all('[data-w]')){
 if(e.disabled)continue;
 if(!e.checkValidity()||(e.required&&!e.value.trim())){panel(e.closest('[data-wpane]').dataset.wpane);e.focus();e.reportValidity();$('#wfAlert').textContent='请补全必填内容。';return}
 let a=e.dataset.w.split('.'),key=a.pop();a.reduce((o,i)=>o[i],obj)[key]=e.type==='number'?+e.value:e.value.trim()
 }
 if(obj.prior>obj.priorTotal){panel(0);$('#wfAlert').textContent='上周通过数不能大于项目数。';return}
 obj.projects=obj.projects.filter((r,i)=>enabled[i]);
 if($('#wclear')?.checked)delete obj.photo;
 const file=$('#wphoto').files[0];if(file){
 try{if(file.size>18000000||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error();
 $('#apply').disabled=true;const photo=new Image();photo.src=await fileData(file);await photo.decode();obj.photo=photo.src;
 }catch{panel(0);$('#wfAlert').textContent='请选取小于 18 MB 的 JPG、PNG 或 WebP。';$('#apply').disabled=false;return}
 if(!modalEl.open)return
 }
 obj.sample=$('#weekDemo').checked;weekly=obj;modalEl.close();render()
 }
}

// Shared content, independent cover compositions. A supplied photo stays uncropped.
const derived={D:'N',B:'K',T:'A',C:'N',R:'L',H:'J',X:'K',V:'G'};
const scopeDial='<svg class="scopeDial" aria-hidden="true" viewBox="0 0 600 600" fill="none" stroke="currentColor">'+
 Array.from({length:60},(_,i)=>'<path transform="rotate('+(i*6)+' 300 300)" stroke-width="'+(i%5?1.45:2.75)+'" d="M300 4v'+(i%5?8:19)+'"/>').join('')+'</svg>';
function freshCover(k){
 const own=titleArt();
 const figure=(id='pastry')=>'<div class="npFigure">'+(own?(d.hero?safePhoto(d.hero,'npUpload'):art('orange','npBotanical')):art(id,'npShot',d.title))+'</div>';
 const cast=fit(manualName(),'npTeam')+fit(d.name,'npAuthor');
 const heading=fit(d.title,'npTitle','h2'),question=fit(d.sub,'npQuestion');
 const text=heading+question,letters=logo(k==='V'||k==='C');
 const [w1,w2]=pairTitle(d.title);
 const split='<div class="npPair">'+fit(w1,'npFirst','h2')+(w2?fit(w2,'npLast','h2'):'')+'</div>';
 const stage=(i,icon=false)=>'<div class="npStage">'+(icon?stamp((ui.icons||initIcons)[i]):'')+'<div>'+fit(num(i+1),'npNo')+fit(d.process[i][0],'npStep')+'</div></div>';
 if(k==='D')return letters+cast+figure()+text+'<div class="npTab" aria-hidden="true"></div>';
 if(k==='B')return letters+cast+'<div class="npMast"></div>'+figure()+text+'<div class="npStrip">'+d.stats.map(([name,a,b])=>'<div>'+fit(name,'npMetric')+fit(a+'% → '+b+'%','npValues')+'</div>').join('')+'</div>'+fit(d.labels.join(' → '),'npKey');
 if(k==='T')return letters+cast+'<div class="npScope" aria-hidden="true"><div></div>'+scopeDial+'</div>'+figure('gallery')+text+'<div class="npScale">'+d.process.map((_,i)=>stage(i)).join('')+'</div>';
 if(k==='C')return letters+cast+'<div class="npMoon"></div>'+figure()+split+question;
 if(k==='R')return letters+cast+figure('blue')+(own?'':art('orange','npSprig left')+art('orange','npSprig right'))+text+'<div class="npEdge" aria-hidden="true"></div>';
 if(k==='H')return letters+cast+heading+'<div class="npComic">'+stage(0,true)+stage(1,true)+'<div class="npBubble">'+figure()+question+'</div></div>';
 if(k==='X')return letters+cast+'<div class="npBand"></div>'+heading+figure()+question;
 if(k==='V')return letters+cast+'<div class="npSet">'+figure('couture')+'</div>'+split+question+'<div class="npSlash" aria-hidden="true"></div>';
 return '';
}

function review(k){
 const v=weekData(), {hits,total,pct,prior,delta,title}=v;
 const metric='<div class="wrStat"><div class="wrStatIntro">'+fit(tr('项目通过率','Pass rate'))+fit(hits+' / '+total+tr(' 项',''),'wrRatio')+'</div><div class="wrAmount ' + (pct===100?'threeDigits':Number.isInteger(pct)?'':'decimal') + '">'+pct+'<small>%</small></div><div class="wrScale" style="grid-template-columns:repeat('+total+',1fr)">'+Array.from({length:total},(_,i)=>'<i class="'+(i<hits?'done':'')+'"></i>').join('')+'</div>'+fit(delta,'wrDelta')+'</div>';
 const h=fit(title,'wrHeadline','h2'),story=block(weekly.summary,'wrCopy',k==='B'?191:'LGNJAMHF'.includes(k)?125:136).replace(/。(?=[^<])/g,'。<wbr>').replace(/。<wbr>/g,weekly.summary.length<=35&&!'HM'.includes(k)?'。<br>':'。'),action=block(weekly.ask,'wrRequest',98);
 const compare='<div class="wrPlot">'+[[tr('上周','Prior'),prior],[tr('本周','Now'),pct],[tr('目标','Goal'),weekly.target]].map(([n,num],i)=>'<div class="wrPlotRow"><b>'+n+'</b><div><i style="width:'+num+'%"></i></div><strong>'+num+'%</strong></div>').join('')+'</div>';
 const support='<div class="wrSupport"><b>'+tr('需要支持','Help needed')+'</b>'+action+'</div>';
 const lead=weekly.headline?block(title,'wrLead','LGJN'.includes(k)?182:218):'<h2 class="wrLead">'+(title.includes('，')?title.split('，').map(t=>fit(t)).join(''):block(title,'',215))+'</h2>';
 const taskList='<div class="wrPending">'+(v.pending.length?v.pending:weekly.projects).slice(0,3).map(([n,step,c,s,owner,time])=>'<div>'+fit(n,'wrItem')+fit(s,'wrState')+fit(time,'wrDue')+'</div>').join('')+((v.pending.length||total)>3?'<small>'+tr('完整列表见下一页','See next page')+'</small>':'')+'</div>';
 const pic=(weekly.photo||d.hero)?safePhoto(weekly.photo||d.hero,'wrReal'):weekly.sample&&!titleArt()?art(({J:'morning',G:'cinema',L:'couture',N:'gallery',F:'pastry',A:'blue'})[k]||'pastry','wrPic','黄油可颂示意图'):'';
 const main='<div class="wrMain">'+lead+story+'</div>';
 const caption='<div class="wrCaption">'+fit(tr('通过率 ','Passed ')+pct+'%')+fit(tr('上周 ','Prior ')+prior+'%')+'</div>';
 const box=(layout,html)=>'<div class="wrReview wr-'+layout+'">'+html+'</div>';
 const strip=(a,b)=>'<div class="wrSide">'+a+b+'</div>';
 if(k==='D')return box('decision',main+metric+support);
 if(k==='B')return box('press',h+'<div class="pressGrid">'+strip(story,support)+strip(metric,compare)+'</div>');
 if(k==='C'||k==='K')return box('ledger',h+'<div class="wrLedger">'+metric+compare+'</div>'+strip(story,support));
 if(k==='T'||k==='R')return box('column',strip(lead,story+support)+strip(metric,taskList));
 if(k==='H'||k==='M')return box('journal',h+'<div class="wrScenes">'+strip('<b>'+tr('01　验收','01  Results')+'</b>',metric)+strip('<b>'+tr('02　进展','02  Progress')+'</b>',story+taskList)+strip('<b>'+tr('03　协作','03  Next')+'</b>',action+stamp(10))+'</div>');
 if(k==='F'||k==='A')return box('catalog',strip(lead,story+support)+strip('<div class="wrDraw">'+pic+'</div>',pic?caption:metric));
 if('LGNJ'.includes(k)&&pic)return box('photo','<div class="wrMedia">'+pic+'</div>'+strip(lead,caption+story+support));
 if(k==='X'||k==='V')return box('poster','<div class="wrPoster">'+metric+'</div>'+strip(lead,story+support));
 return box('decision',main+metric+support)
}

function weekDetail(k,n){
 const d=weekly,phase=n===1;
 const layout=(phase?{D:'ledger',B:'folio',K:'ledger',T:'ledger',C:'ledger',R:'ledger',A:'folio',M:'notes',L:'folio',N:'folio',J:'notes',G:'folio',F:'notes',H:'notes',X:'poster',V:'poster'}:{D:'spread',B:'timeline',K:'rail',T:'timeline',C:'spread',R:'rail',A:'timeline',M:'rail',L:'spread',N:'rail',J:'spread',G:'rail',F:'timeline',H:'spread',X:'spread',V:'rail'})[k];
 const sn=i=>'<em class="wdNumber" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</em>';
 const title=phase?d.detailTitle:d.planTitle;
 const pane=(content)=>'<div class="wdStage wd-'+layout+'">'+content+'</div>';
 if(phase){
  const p=d.projects, done=p.filter(v=>passed(v[3])).length, pending=p.length-done;
  const split=layout==='folio'||layout==='poster';
  const segments=title.split(/[，；]/);
  const heading=split?(segments.length===2&&segments.every(t=>t.length<=9)?'<h2 class="wdTitle wdSplit">'+segments.map(s=>fit(s,'wdPhrase')).join('')+'</h2>':block(title,'wdTitle',235)):fit(title,'wdTitle','h2');
  const metric='<div class="wdMetric"><strong>'+String(pending).padStart(2,'0')+'</strong><span>'+tr('项待跟进','open')+'</span><span class="wdDone">'+done+tr(' 项已通过',' passed')+'</span></div>';
  const headline='<div class="wdIntro">'+heading+metric+'</div>';
  const numCol=k!=='D'&&k!=='R'&&k!=='C';
  const tab=layout==='ledger';
  const keys=en?(tab?['Project','Stage','Update','Status','Owner','Date']:['Project / stage','Update','Status','Owner / date']):tab?['项目','环节','本周进展','状态','责任方','日期']:['项目与环节','本周进展','状态','责任方与日期'];
  const cap='<div class="wdHeads wdGrid" role="row">'+keys.map(txt=>'<div role="columnheader">'+txt+'</div>').join('')+'</div>';
  const rows=p.map(([name,step,desc,status,by,date],i)=>{
   const open=!passed(status),no=numCol?sn(i):'';
   const first='<div class="wdName" role="cell">'+no+'<div class="wdWhat">'+fit(name,'wdSubject')+(tab?'':fit(step,'wdStep'))+'</div></div>';
   const stepNode=tab?'<div role="cell">'+fit(step,'wdStep')+'</div>':'';
   const note='<div role="cell">'+block(desc,'wdNarrative',split?75:tab?71:76)+'</div>';
   const state='<div class="wdStatus" role="cell">'+fit(status,'wdLabel')+'</div>';
   const pair=tab?'<div class="wdWho" role="cell">'+fit(by,'wdOwner')+'</div><div role="cell">'+fit(date,'wdDate')+'</div>':'<div class="wdWho" role="cell">'+fit(by,'wdOwner')+fit(date,'wdDate')+'</div>';
   return '<div class="wdRow wdGrid '+(open?'wdPending':'wdPassed')+'" role="row">'+first+stepNode+note+state+pair+'</div>'
  }).join('');
  return pane(headline+'<div class="wdRecords'+(numCol?' wdIndexed':'')+'" style="--nrows:'+p.length+'" role="table" aria-label="'+tr('项目明细','Project details')+'" >'+cap+rows+'</div>')
 }
 const head='<div class="wdIntro">'+fit(title,'wdTitle','h2')+'</div>';
 const slots=d.plans.map(([date,action,desc,owner],i)=>
  '<div class="wdTask" role="listitem"><div class="wdDateBox">'+sn(i)+fit(date,'wdWhen')+'</div><div class="wdNext">'+fit(action,'wdAction','h3')+block(desc,'wdBrief',layout==='spread'?114:87)+'</div>'+fit(owner,'wdUnit')+'</div>'
 ).join('');
 const agenda='<div class="wdAgenda" role="list" aria-label="'+tr('下周安排','Next week')+'" >'+slots+'</div>';
 const detail=(name,v)=>'<div class="wdCallout"><div class="wdKey">'+name+'</div>'+block(v,'wdValue',layout==='rail'?151:91)+'</div>';
 const decision='<div class="wdDecision">'+detail(tr('待决事项','Decision'),d.decision)+detail(tr('执行条件','Limit'),d.boundary)+'</div>';
 return pane(head+agenda+decision)
}

const markNotes={"D": "中等字重 · 舒展", "B": "略粗 · 紧凑", "K": "略粗 · 紧凑", "T": "中等字重 · 舒展", "C": "细致 · 宽间距", "R": "中等字重 · 舒展", "A": "中等字重 · 均衡", "M": "中等字重 · 均衡", "L": "原字重 · 宽间距", "N": "细致 · 宽间距", "J": "略粗 · 放大", "G": "细致 · 舒展", "F": "略粗 · 放大", "H": "略粗 · 紧凑", "X": "略粗 · 放大", "V": "细致 · 宽间距"};
const tabs=en?['Cover','Photo','Data','Decision','Steps','Review','Status','Plan']:['封面','现场','数据','决策','图解','复盘','进度','安排'];
let page=0,pass=0,playing=false,mono=false;
const ui=d.design||{pal:swatches[0],ref:'J',tone:'base',lockup:'auto'};
let tab=ui.pal.mode,free=false,sel=0;
const templateLabel=k=>k+'　'+flowName(k);
function mixName(){return templateLabel(ui.ref)+' · '+groupName(ui.ref)}
function paint(p,root=document.documentElement){
 const t=paletteTokens(p),a=t.ink,b=t.accent;
 const filter=paperInk(a,(p.mode==='mono'&&y(b)>.55)?t.hot:b),h=hue(a);
 const duotone=p.mode==='mono';
 const stock=p.mode==='trio'?paperInk(a,b,t.tint):filter;
 const dict={...t,...themeFilters(t,p),third:p.mode==='trio'?p.c[2]:t.accent,side:p.mode==='trio'?p.c[2]:t.paper,spark:p.mode==='trio'?p.c[2]:duotone?t.paper:t.onAccent,flare:p.mode==='trio'?p.c[2]:t.accent,rail:p.mode==='trio'?'16px':'0px',grid:blend(a,.2),blue:(h-232)+'deg',rose:(hue(b)-345)+'deg',tape:(h-226)+'deg',paperink:filter,stockink:stock,quiet:duotone?t.wash:t.paper,deepwash:duotone?'linear-gradient(135deg,'+t.paper+','+t.tint+')':t.paper,guide:blend(a,.36)};
 for(const [k,val] of Object.entries(dict))root.style.setProperty('--'+k,val)
}
function showDesign(k,n,state=ui){
 const tag=state.lockup==='official'?'official':'auto';
 return slide(k,n).replace('class="slide ', 'lang="'+(en?'en':'zh-CN')+'" data-style="'+k+'" data-tone="base" data-lockup="'+tag+'" class="slide ')
}
function current(p=page){return showDesign(ui.ref,p)}
const modeNames={classic:'首选',pair:'撞色',mono:'同色渐变',trio:'三色组合'};
const modeMemory=new Map();
const modalEl=$('#modal');
const setNote=msg=>$('#notice').textContent=msg;
const markActive=(e,val)=>e.setAttribute('aria-pressed',String(val));
const families=['全部色系','红','橙','黄','黄绿','绿','青','蓝','紫','粉','棕','中性'];
function family(c){
 const a=rgb(c),h=hue(c),v=Math.max(...a),low=Math.min(...a),sat=v?(v-low)/v:0;
 if(sat<.17||v<48&&sat<.32)return '中性';
 if(h>6&&h<46&&v<160&&a[1]<110&&a[2]<91)return '棕';
 if((h>314||h<12)&&v>159&&low/v>.35)return '粉';
 return h<14||h>=340?'红':h<43?'橙':h<67?'黄':h<97?'黄绿':h<170?'绿':h<194?'青':h<251?'蓝':h<313?'紫':'粉'
}
let familyPick='全部色系',slicePage=0;
const pool=()=>swatches.filter(a=>a.mode===tab&&(familyPick==='全部色系'||a.c.some(x=>family(x)===familyPick)));
const chips=()=>pool().slice(slicePage*12,slicePage*12+12);
function palControls(){
 const total=pool().length,count=Math.max(1,Math.ceil(total/12));
 slicePage=Math.min(count-1,slicePage);
 const show=!free&&tab!=='classic';
 $('#paletteTools').hidden=!show;
 $('#paletteTools').innerHTML='<select id="family" aria-label="按颜色筛选">'+families.filter((f,i)=>!i||swatches.some(p=>p.mode===tab&&p.c.some(x=>family(x)===f))).map(f=>'<option '+(f===familyPick?'selected':'')+'>'+f+'</option>').join('')+'</select><span>'+total+' 组</span><button id="pgp" aria-label="上一组配色" '+(!slicePage?'disabled':'')+'>‹</button><span>'+(slicePage+1)+' / '+count+'</span><button id="pgn" aria-label="下一组配色" '+(slicePage+1>=count?'disabled':'')+'>›</button>';
 $('#family').onchange=e=>{familyPick=e.target.value;slicePage=0;palSelector()};
 $('#pgp').onclick=()=>{slicePage--;palSelector()};$('#pgn').onclick=()=>{slicePage++;palSelector()}
}
function modeTo(m){
 if(!m)return;
 const old=ui.pal;
 modeMemory.set(tab,old);familyPick='全部色系';slicePage=0;tab=m;
 if(free&&m!=='classic'){
 const c=old.c.slice(0,m==='mono'?1:m==='pair'?2:3);
 if(c.length===1&&m!=='mono')c.push(withHue(c[0],(hue(c[0])+180)%360));
 if(m==='trio'&&c.length===2)c.push(blend(c[0],.24));
 choosePal({name:'自选'+modeNames[m],mode:m,c})
 }else{free=false;choosePal(modeMemory.get(tab)||chips()[0])}
}
function themeFilters(t,p){
 const c=t.accent,id='weave'+c.slice(1),inkId='print'+t.ink.slice(1);
 if(!document.getElementById(id)){
 const cc=rgb(c).map(n=>n/255),lo=Math.min(...cc),hi=Math.max(...cc);
 const huePart=cc.map(n=>(n-lo)/Math.max(.20,hi-lo));
 const Y=huePart[0]*.29+huePart[1]*.54+huePart[2]*.17;
 const rows=huePart.map(n=>{const amt=(n-Y)*1.8-.12;return [.25-amt,.58,.17+amt,0,0].map(v=>v.toFixed(4)).join(' ')}).join(' ');
 $('#inks defs').insertAdjacentHTML('beforeend','<filter id="'+id+'" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix in="SourceGraphic" type="matrix" values="'+rows+' -36 0 36 0 0" result="gingham"/><feComposite in="gingham" in2="SourceGraphic" operator="over"/></filter>')
 }
 if(!document.getElementById(inkId)){
 const rows=rgb(t.ink).map(v=>{const n=v/255;return [(1-n)*.3,(1-n)*.6,(1-n)*.1,0,n].join(' ')}).join(' ');
 $('#inks defs').insertAdjacentHTML('beforeend','<filter id="'+inkId+'" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="'+rows+' 0 0 0 1 0"/></filter>')
 }
 return {gingham:'url(#'+id+')',reink:'url(#'+inkId+')'}
}


// Narrow screens retain the canvas and a readable text view of the current slide.
function readingPage(id){
 const mixed=v=>SlideType.format(v,esc);
 let heading='',groups=[],foot='';
 if(id===0){heading=d.title;groups=[[d.sub,d.team,d.name]]}
 if(id===1){heading=d.sceneTitle;groups=d.obs}
 if(id===2){heading=d.dataTitle;groups=d.stats.map(([key,a,b])=>[key,d.labels[0]+' '+a+'%',d.labels[1]+' '+b+'%']);foot=d.study}
 if(id===3){heading=d.decision;groups=d.steps}
 if(id===4){heading=d.processTitle;groups=d.process}
 if(id===5){
  const w=weekData();heading=w.title;
  groups=[[weekly.period,weekly.date,weekly.summary],[w.hits+' / '+w.total+' · '+w.pct+'%',w.delta,tr('目标 ','Target ')+weekly.target+'%'],[tr('需要支持','Support needed'),weekly.ask]];
 }
 if(id===6){heading=weekly.detailTitle;groups=weekly.projects.map(([project,phase,detail,status,owner,date])=>[project,phase+' · '+status,detail,owner+' · '+date]);foot=weekly.boundary}
 if(id===7){heading=weekly.planTitle;groups=weekly.plans.map(([date,act,detail,owner])=>[act,date+' · '+owner,detail]);foot=weekly.decision}
 const tag=demo();
 return '<article class="readingPage"><div class="readPageNo">'+esc(tabs[id])+'　'+num(plan.indexOf(id)+1)+' / '+num(plan.length)+(tag?'　'+esc(tag):'')+'</div><h2>'+mixed(heading)+'</h2>'+
 groups.map(([first,...rest])=>'<div class="readItem"><strong>'+mixed(first)+'</strong>'+rest.filter(Boolean).map(x=>'<p>'+mixed(x)+'</p>').join('')+'</div>').join('')+
 (foot?'<p class="readSummary">'+mixed(foot)+'</p>':'')+'</article>'
}
function mobileReading(){
 const area=$('#mobileReading');
 if(!area)return;
 area.innerHTML=readingPage(page);
 area.hidden=false;
}

function render(){
 syncReportUI();pageTools();
 paint(ui.pal);$('#big').innerHTML=current();
 $('#switcher').innerHTML=plan.map((i,ord)=>'<button data-page="'+i+'" aria-pressed="'+(i===page)+'">'+tabs[i]+'</button>').join('');
 $('#thumbs').innerHTML=plan.map((i,ord)=>'<button data-page="'+i+'" aria-pressed="'+(i===page)+'"><span class="frame">'+current(i)+'</span><small>'+num(ord+1)+'　'+tabs[i]+'</small></button>').join('');
 syncMeta();mobileReading();
 $('.credits').textContent=page>=5?((weekly.sample?'模拟案例。':'')+'项目通过率按「已通过」、Passed 或 Approved 的项数占全部项目的比例计算。'):(page===1&&!d.photo?'场景为设计示意图。':page===0&&!d.hero?'封面为设计示意图。':'')+(d.sample?'数据为模拟案例。':'');
 all('#big .evidence').forEach(e=>{e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label','查看原图')});
 watch.disconnect();all('main .frame').forEach(e=>watch.observe(e));measure()
}
function syncMeta(){
 $('#mixname').textContent=templateLabel(ui.ref);
 const t=catalog[ui.ref].type;
 $('#typeNote').textContent='中文标题 '+ (t.source||t.zh) +'　英文标题 '+t.en+'　英文正文 '+t.body+'　数字 '+t.numbers;
 $('#caption').textContent=groupName(ui.ref)+'　/　'+ui.pal.name+'　/　'+(ui.lockup==='official'?'标准字标':markNotes[ui.ref]);
}
function syncLock(){
 const official=ui.lockup==='official',root=$('#brand');
 all('[data-lock]').forEach(btn=>markActive(btn,btn.dataset.lock===ui.lockup));
 root.className=official?'':'newBrand';
 $('#brandType').innerHTML=official?'':'<b class="mark-set '+ui.ref+'">'+adaptiveMark()+'</b>';
 $('#wordSample').innerHTML=(official?art('black','smallOriginal',d.brand):'<b class="mark-set '+ui.ref+'">'+adaptiveMark()+'</b>')+'<small>'+(official?'标准比例':markNotes[ui.ref])+'</small>'
}
function personality(){syncSeries()}
function setLock(lock){
 ui.lockup=lock==='official'?'official':'auto';
 all('main .slide').forEach(s=>s.dataset.lockup=ui.lockup);
 syncLock();syncMeta();measure();document.fonts.ready.then(resize)
}
$('#lockup').onclick=e=>{const b=e.target.closest('[data-lock]');if(b)setLock(b.dataset.lock)};

function colorLabel(){
 const {name,c}=ui.pal;
 $('#chosenPal').innerHTML='<b>'+esc(name)+'</b><span>'+c.map(k=>k.toUpperCase()).join('　')+'</span>';
 if(!homeMode)syncMeta();
}
function palSelector(){
 palControls();
 $('#palnav').innerHTML=Object.entries(modeNames).map(([m,n])=>'<button data-mode="'+m+'" aria-pressed="'+(m===tab)+'">'+n+'</button>').join('');
 $('#swatches').className=tab;
 $('#swatches').hidden=free;$('#custom').hidden=!free;
 $('#free').textContent=free?'预设色板':'自由配色';
 if(!free)$('#swatches').innerHTML=chips().map((p,i)=>'<button class="chip" data-swatch="'+i+'" aria-pressed="'+(ui.pal.mode===p.mode&&ui.pal.name===p.name)+'" title="'+p.c.join(' / ')+'"><i style="background:'+paletteTokens(p).strip+'"></i>'+p.name+'</button>').join('');
 if(free)drawCustom();
 colorLabel();
}
function choosePal(p){
 ui.pal={...p,c:p.c.slice()};tab=p.mode;let match=pool().findIndex(v=>v.name===p.name);if(match<0){familyPick='全部色系';match=pool().findIndex(v=>v.name===p.name)}slicePage=Math.max(0,Math.floor(match/12));paint(ui.pal);palSelector();syncMeta()
}
function toRGB(h,s,l){
 const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return l-a*Math.max(-1,Math.min(k-3,9-k,1))};
 return '#'+[0,8,4].map(i=>Math.round(255*f(i)).toString(16).padStart(2,'0')).join('').toUpperCase()
}
function withHue(col,h){
 let v=rgb(col).map(n=>n/255),hi=Math.max(...v),lo=Math.min(...v),l=(hi+lo)/2,s=(hi-lo)/(1-Math.abs(2*l-1)||1);
 return toRGB(h,s||.7,l===0||l===1?.5:l)
}
function updateFree(i,hex,fromSlider=false){
 if(!/^#[a-f0-9]{6}$/i.test(hex))return;
 sel=i;ui.pal.c[i]=hex.toUpperCase();ui.pal.name='自选'+modeNames[tab];
 if(!fromSlider)$('#huerange').value=hue(hex);
 $('#hex'+i).value=hex.toUpperCase();$('#c'+i).value=hex;
 $('#rangeLabel').textContent=(['主色','强调色','辅助色'][sel])+'色相';
 paint(ui.pal);colorLabel()
}
function drawCustom(){
 sel=0;
 $('#custom').innerHTML='<div class="codes">'+ui.pal.c.map((hex,i)=>'<label>'+['主色','强调色','辅助色'][i]+'<input type="color" id="c'+i+'" value="'+hex+'"><input id="hex'+i+'" aria-label="色号 '+(i+1)+'" maxlength="7" pattern="#[a-fA-F0-9]{6}" value="'+hex.toUpperCase()+'"></label>').join('')+'</div><input id="huerange" type="range" min="0" max="359" aria-label="色相" value="'+hue(ui.pal.c[0])+'"><div class="palfoot"><span id="rangeLabel">主色色相</span>'+(tab==='mono'?'':'<button id="invert">交换</button><button id="comp">取互补色</button>')+'</div>';
 ui.pal.c.forEach((v,i)=>{
 const x=$('#hex'+i),c=$('#c'+i);
 c.oninput=()=>updateFree(i,c.value);x.oninput=()=>updateFree(i,(x.value.startsWith('#')?'':'#')+x.value);
 x.onblur=()=>x.value=ui.pal.c[i].toUpperCase();
 x.onfocus=c.onfocus=()=>{sel=i;$('#huerange').value=hue(ui.pal.c[i]);$('#rangeLabel').textContent=['主色','强调色','辅助色'][i]+'色相'}
 });
 $('#huerange').oninput=e=>updateFree(sel,withHue(ui.pal.c[sel],+e.target.value),true);
 if($('#comp'))$('#comp').onclick=()=>updateFree(1,withHue(ui.pal.c[0],(hue(ui.pal.c[0])+180)%360));
 if($('#invert'))$('#invert').onclick=()=>{let x=ui.pal.c[0];updateFree(0,ui.pal.c[1]);updateFree(1,x)}
}
$('#free').onclick=()=>{free=!free;if(free&&tab==='classic'){tab='pair';ui.pal={name:'自选撞色',mode:'pair',c:ui.pal.c.slice()};paint(ui.pal)}palSelector()};
$('#palnav').onclick=e=>modeTo(e.target.dataset.mode);
$('#swatches').onclick=e=>{const b=e.target.closest('button');if(b)choosePal(chips()[+b.dataset.swatch])};
function previewDialog(title,html){
 modalEl.className='wide';modalEl.innerHTML='<div class="pop"><div class="linehead"><h2>'+title+'</h2><button class="btn" id="closepop">关闭</button></div>'+html+'</div>';
 $('#closepop').onclick=()=>modalEl.close();modalEl.showModal();modalEl.scrollTop=0;
 all('.pop .frame').forEach(v=>watch.observe(v));measure()
}
modalEl.onclose=()=>{modalEl.className='';if(!modalEl.open){modalEl.innerHTML='';watch.disconnect();all('main .frame').forEach(e=>watch.observe(e));resize()}};
function gallery(){goHome()}
function syncReportUI(){
 $('#editorTitle').textContent=homeMode?'汇报设计':templateLabel(ui.ref);
 $('#edit').textContent='改内容'
}
document.addEventListener('click',e=>{
 const attr=e.target.closest('[data-group]');
 if(attr){selectedGroup=+attr.dataset.group;homePage(homeView)}
});
function homePage(n=plan[0]){
 homeView=plan.includes(n)?n:plan[0];
 syncReportUI();
 $('#groups').innerHTML=attributes.map(([name],i)=>'<button data-group="'+i+'" aria-pressed="'+(i===selectedGroup)+'">'+name+'</button>').join('')+'<button data-group="-1" aria-pressed="'+(selectedGroup===-1)+'">全部 16 套</button>';
 const group=attributes[selectedGroup];
 $('#designName').textContent=group?(d.suggest===group[0]?'推荐 · ':'')+group[0]:(d.intro?'选风格':'全部模板');
 $('#designDetail').textContent=group?(d.suggest===group[0]?'先选一套，再试配色。':'')+group[2]:(d.intro?'点击模板，试三组配色。':'每种性格两套设计。切换页签，可以并排比较同一页。');
 $('#hTabs').innerHTML=plan.map(i=>'<button data-homepage="'+i+'" aria-pressed="'+(i===homeView)+'">'+tabs[i]+'</button>').join('');
 const keys=group?[...group[1]]:pathKeys;
 $('#tiles').classList.toggle('allDesigns',!group);
 $('#tiles').innerHTML=keys.map((k,i)=>{
 const state=perDesign.get(k)||resetSpec(k),p=state.pal;
 return '<button class="sample" data-template="'+k+'"><span class="frame">'+homeSlide(k,state,homeView)+'</span><span class="samtitle"><b><em>'+k+'</em>'+flowName(k)+'</b><span class="temInfo">'+(group?'<i style="background:'+paletteTokens(p).strip+'"></i>'+esc(p.name):groupName(k))+'</span></span></button>'
 }).join('');
 all('#tiles .sample').forEach(b=>{const k=b.dataset.template;paint((perDesign.get(k)||resetSpec(k)).pal,b);b.onclick=()=>openTemplate(k)});
 $('#homeNote').textContent=(homeView===0&&!d.hero?'封面为设计示意图。':homeView===1&&!d.photo?'场景为设计示意图。':'')+((homeView>=5?weekly.sample:d.sample)?'数据为模拟案例。':'')+'　选择模板后可改内容、配色和字标。';
 watch.disconnect();all('#tiles .frame').forEach(f=>watch.observe(f));measure();document.fonts.ready.then(resize)
}
function syncSeries(){syncReportUI();syncLock();syncMeta()}
function compareSibling(){
 const keys=attributeOf(ui.ref)[1].split('');
 const sibling=k=>k===ui.ref?ui:{...(perDesign.get(k)||resetSpec(k)),pal:ui.pal,lockup:ui.lockup,icons:ui.icons};
 const t=keys.map(k=>'<button data-sibling="'+k+'"><span class="frame">'+homeSlide(k,sibling(k),page)+'</span><span class="refline"><b>'+templateLabel(k)+'</b><span>'+(k===ui.ref?'当前模板':'换成这套')+'</span></span></button>').join('');
 previewDialog(groupName(ui.ref)+' · 同色比较','<div class="refgrid pairs">'+t+'</div>');
 all('[data-sibling]').forEach(btn=>btn.onclick=()=>{const k=btn.dataset.sibling;modalEl.close();if(k===ui.ref)return;perDesign.set(ui.ref,copyObj(ui));Object.assign(ui,copyObj(sibling(k)));activeTemplate=k;ui.ref=ui.origin=k;syncSeries();render()})
}
function comparePalette(){
 const choices=chips().map(p=>({name:p.name,desc:p.c.join(' / '),content:current(),p,act(){free=false;choosePal(p)}}));
 const markup='<div class="refgrid pairs">'+choices.map((v,i)=>'<button data-choice="'+i+'"><div class="frame">'+v.content+'</div><span class="refline"><b>'+v.name+'</b><span>'+v.desc+'</span></span></button>').join('')+'</div>';
 previewDialog(templateLabel(ui.ref)+' · 比较配色',markup);
 all('[data-choice]').forEach((b,i)=>{paint(choices[i].p,b);b.onclick=()=>{modalEl.close();choices[i].act()}})
}
function instructions(){
 const k=ui.ref;
 const drawingName=drawingChoices.find(a=>a[0]===(ui.drawing==='default'?defaultsArt[derived[k]||k]:ui.drawing))?.[1]||'模板原版';
 const t=catalog[k].type;
 return '请用 Louise Slides 生成'+(en?'英文':'中文')+' HTML 汇报。中文标题用 '+ (t.source||t.zh) +'，英文标题用 '+t.en+'，英文正文用 '+t.body+'，数字用 '+t.numbers+'。采用「'+templateLabel(k)+'」，主标签为「'+groupName(k)+'」。'+info(k)[5]+'\n'+(ui.lockup==='official'?'使用标准字标。':'使用项目字标，'+markNotes[k]+'，根据版面微调尺寸。')+'\n'+modeNames[ui.pal.mode]+'「'+ui.pal.name+'」 '+ui.pal.c.join(' / ')+'。统一纸张、线条、图表和装饰元素的颜色。'+
 '\n图形偏好为'+(chartChoices.find(c=>c[0]===ui.chart)?.[1]||'原版')+'，图解偏好为'+drawingName+'。仅在资料支持时采用。'+
 '\n用 Louise Slides 自带 scripts/render.py 生成。按原稿选择页面和页数，保留原始单位、时间、证据和缺失项。封面只写报告信息。真实照片不裁切，食物保留自然色泽。不要把示例内容、模板名、色号或操作记录写到报告里。'
}

function download(file,txt,type){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function preferences(){
 modal('保存设计偏好','<p>保存当前模板、字标、配色、插画和图表。下次通过「导入偏好」恢复，不包含报告、照片、姓名或品牌文件。</p><textarea rows="7" id="preftext" readonly>'+esc(instructions())+'</textarea><button id="clipSmall" class="btn">复制给 AI</button>','下载偏好文件');
 $('#clipSmall').onclick=()=>copyText(true);
 $('#apply').onclick=()=>{download('设计性格_'+mixName()+'.json',JSON.stringify({...ui,version:3},null,2),'application/json');modalEl.close()}
}
async function copyText(small=false){
 try{await navigator.clipboard.writeText(instructions());if(small)$('#clipSmall').textContent='已复制';else{$('#copy').textContent='已复制';setTimeout(()=>$('#copy').textContent='复制给 AI',1600)}}
 catch{if(!small)preferences();$('#preftext').select();$('#clipSmall').textContent='选中文本后复制'}
}
$('#readPref').onclick=()=>$('#infile').click();
$('#infile').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{
 if(file.size>30000)throw Error();
 const z=JSON.parse(await file.text());
 const legacy=z.version!==3,template=pathKeys.find(k=>k===z.ref)||pathKeys.find(k=>k===z.origin);
 if(!template)throw Error();
 const p=z.pal;if(typeof p.name!=='string'||p.name.length>28||!Array.isArray(p.c)||!Object.hasOwn(modeNames,p.mode)||p.c.length!==({pair:2,mono:1,trio:3,classic:2})[p.mode]||!p.c.every(x=>typeof x==='string'&&/^#[\da-f]{6}$/i.test(x)))throw Error();
 if(!homeMode)perDesign.set(activeTemplate,copyObj(ui));
 const preferred='base';
 Object.assign(ui,resetSpec(template),{tone:preferred,lockup:z.lockup==='official'?'official':'auto',chart:chartChoices.some(x=>x[0]===z.chart)?z.chart:resetSpec(template).chart,drawing:drawingChoices.some(x=>x[0]===z.drawing)?z.drawing:resetSpec(template).drawing,icons:validArt(z.icons)?z.icons:initIcons.slice(),pal:{name:p.name,c:p.c,mode:p.mode}});
 openTemplate(template,true);setNote(legacy?'已按原模板导入，旧版性格权重已简化。':'偏好已导入。')
 }catch{if(homeMode)modal('未能导入','<p>请选择本页下载的偏好文件。</p>');else setNote('未能导入。请选用本页下载的偏好文件。')}e.target.value=''
};
function save(){
 const clone=document.documentElement.cloneNode(true);clone.querySelector('#confirmChoice').hidden=true;clone.querySelector('#edit').hidden=false;
 for(const q of ['#groups','#tiles','#hTabs','#paletteTools','#extras','#big','#mobileReading','#thumbs','#modal','#pagesPrint','#persona','#swatches','#palnav','#custom','#notice','#switcher','#chosenPal'])clone.querySelector(q).innerHTML='';
 clone.querySelector('#brandType').innerHTML='';clone.querySelector('#photo img').src=$('#brand img').src;
 clone.querySelector('#data').textContent=JSON.stringify({...d,picker:false,design:ui,weekly}).replaceAll('<','\\u003c');
 clone.querySelector('#inks')?.remove();clone.querySelector('body').className='';
 download((d.title+'_'+mixName()).replace(/[\\/:*?"<>|]/g,'')+'.html','<!DOCTYPE html>\n'+clone.outerHTML,'text/html;charset=utf-8')
}
function guide(){
 modal('使用说明','<p>先选性格，再比较两套设计。完整示例有 8 页，依次是产品封面、图解、现场、数据、决策、复盘、项目进度和下周安排。点击页签或按左右方向键翻页。按 Home 回到封面，按 End 跳到末页。</p><p>「改内容」会打开当前页对应的编辑区。前 5 页可替换产品资料、照片和数据。后 3 页可填 1 至 5 个项目及 3 项安排，状态为「已通过」的项目计入通过率。</p><p>「同色对比」让两套设计使用相同的配色和内容。「随模板」保留当前字标文字，根据模板调整字重、间距和大小。选「标准字标」可固定字形。</p><p>「保存偏好」只记录设计选择。「另存报告」保留所选页面、图片和编辑功能。「导出放映版」生成所选页面的离线文件，可按 F 全屏。分享前请核对所有页面。</p>')
}
function stepTo(n){page=plan.includes(n)?n:plan[0];render()}
function leave(){if(!playing)return;document.body.classList.remove('solo','show');playing=false;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});resize()}
function start(){playing=true;document.body.classList.add('solo','show');resize();document.documentElement.requestFullscreen?.().catch(()=>{});setTimeout(()=>document.body.classList.remove('show'),1700)}
function zoom(el){$('#photo img').src=el.querySelector('img').src;$('#photo').showModal()}
$('#big').onclick=e=>{const el=e.target.closest('.evidence');if(el)zoom(el);else if(playing)advance((e.clientX<innerWidth*.33?-1:1))};
$('#photo button').onclick=()=>$('#photo').close();
$('#escape').onclick=leave;$('#show').onclick=start;
$('#manual').onclick=guide;$('#edit').onclick=()=>page>=5?editWeek():edit();$('#save').onclick=save;
$('#switcher').onclick=$('#thumbs').onclick=e=>{const b=e.target.closest('[data-page]');if(b)stepTo(+b.dataset.page)};
$('#brand').onclick=$('#inspire').onclick=gallery;$('#prefs').onclick=preferences;$('#copy').onclick=()=>copyText();
$('#compare').onclick=compareSibling;
$('#vary').onclick=comparePalette;
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&playing)leave();resize()});
document.addEventListener('keydown',e=>{
 if($('dialog[open]')||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea,select'))return;
 if(e.target.matches('#big .evidence')&&['Enter',' '].includes(e.key)){e.preventDefault();return zoom(e.target)}
 if(['ArrowLeft','ArrowRight','PageUp','PageDown','Home','End','Escape','F','f'].includes(e.key))e.preventDefault();
 if(e.key==='Home'||e.key==='End'){
 const dest=e.key==='Home'?plan[0]:plan[plan.length-1];
 if(homeMode)homePage(dest);else stepTo(dest);return
 }
 if(e.key==='Escape'){if(playing)leave();else if(!homeMode)goHome()}
 if(e.key==='f'||e.key==='F')!homeMode&&(playing?leave():start());
 if(['ArrowRight','PageDown'].includes(e.key))advance(1);
 if(['ArrowLeft','PageUp'].includes(e.key))advance(-1)
});
let touchX=0;
$('#big').addEventListener('touchstart',e=>touchX=e.touches[0].clientX,{passive:true});
$('#big').addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-touchX;if(Math.abs(x)>60)advance((x<0?1:-1))},{passive:true});
window.addEventListener('beforeprint',()=>{$('#pagesPrint').innerHTML=plan.map(i=>'<div class="frame">'+current(i)+'</div>').join('');measure()});
window.addEventListener('afterprint',()=>$('#pagesPrint').innerHTML='');
window.addEventListener('resize',resize);document.fonts.addEventListener('loadingdone',resize);
const chartChoices = [
  ['native','原版'], ['column','分组柱形'], ['dumbbell','哑铃对照'],
  ['diff','差值条形'], ['horizontal','双组横条'], ['matrix','矩阵表'], ['slope','斜率图']
];

function chartPage(k,kind) {
  if (!kind || kind==='native' || !chartChoices.some(([key])=>key===kind)) return dataPage(k);
  const head=fit(d.dataTitle,'headline','h2')+fit(d.study,'method');
  const paper=k==='M'?'<div class="leaf"></div><div class="holes"></div>':'';
  const [base,test]=d.labels;
  const rows=d.stats.map(([name,a,b])=>{
    // Round away binary artefacts, retaining the precision of the entered percentages.
    const decimals=x=>Math.max(0,(String(x).split('.')[1]||'').length);
    const gap=+(b-a).toFixed(Math.min(12,Math.max(2,decimals(a),decimals(b))));
    return {name,a:+a,b:+b,values:[a+'%',b+'%'],gap,amount:gap>0?'+'+gap:gap<0?'−'+Math.abs(gap):'0'};
  });
  const wrap=html=>paper+head+'<div class="plots plot-'+kind+'" role="group" aria-label="'+
    esc(chartChoices.find(([id])=>kind===id)[1])+'，百分比，差值为比较组减去基准组">'+html+'</div>';
  const nameCell=(r,i)=>'<div class="pl-name">'+(k==='N'?'<i aria-hidden="true">0'+(i+1)+'</i>':'')+
    fit(r.name,'pl-item')+'</div>';
  const gapText=r=>fit(r.amount+tr(' 个百分点',' pp'),'pl-gaptxt');
  const headerGap=fit(tr('差值（百分点）','Gap (pp)'),'pl-gaphead');
  const numberCell=(r,t)=>fit(r.values[t],'pl-val pl-v'+t);
  const legend=(v,t)=>'<div class="pl-key pl-k'+t+'"><i aria-hidden="true"></i>'+fit(v)+'</div>';
  const series=legend(base,0)+legend(test,1);
  const valueAxis=['0%','50%','100%'];
  const axis=ticks=>'<div class="pl-axis" aria-hidden="true">'+ticks.map(s=>'<span>'+esc(s)+'</span>').join('')+'</div>';
  const rule='<div class="pl-rule" aria-hidden="true"></div>';
  if(kind==='matrix'){
    const header=[(d.metric||tr('占比','Rate')),base,test,tr('差值（百分点）','Gap (pp)')].map(t=>'<th scope="col">'+fit(t)+'</th>').join('');
    return wrap('<table class="pl-table"><thead><tr>'+header+'</tr></thead><tbody>'+
      rows.map((r,i)=>'<tr><th scope="row">'+nameCell(r,i)+'</th>'+
        '<td style="--heat:'+r.a*.16+'%">'+numberCell(r,0)+'</td>'+
        '<td style="--heat:'+r.b*.16+'%">'+numberCell(r,1)+'</td>'+
        '<td>'+fit(r.amount,'pl-delta')+'</td></tr>').join('')+'</tbody></table>');
  }
  if(kind==='column'||kind==='slope'){
    const column=kind==='column';
    const panel=(r,i)=>{
      const pair='<div class="pl-pair">'+numberCell(r,0)+numberCell(r,1)+'</div>';
      const bars=[r.a,r.b].map((v,t)=>'<i class="pl-stick pl-s'+t+'" style="height:'+v+'%"></i>').join('');
      const slope='<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+
        '<line x1="25" x2="75" y1="'+(100-r.a)+'" y2="'+(100-r.b)+'" vector-effect="non-scaling-stroke"/></svg>'+
        '<i class="pl-start" style="left:25%;bottom:'+r.a+'%"></i>'+
        '<i class="pl-end" style="left:75%;bottom:'+r.b+'%"></i>';
      return '<section class="pl-panel">'+nameCell(r,i)+pair+
        '<div class="pl-chart" aria-hidden="true">'+rule+(column?bars:slope)+'</div>'+gapText(r)+'</section>';
    };
    return wrap('<div class="pl-top">'+fit((d.metric||tr('占比','Rate')),'pl-kind')+series+'</div>'+
      '<div class="pl-panels">'+axis([...valueAxis].reverse())+rows.map(panel).join('')+'</div>');
  }
  // Diverging bars share one symmetric domain, including all-zero and all-negative series.
  const peak=Math.max(...rows.map(r=>Math.abs(r.gap)));
  const base10=10**Math.floor(Math.log10(peak||1));
  const limit=+((([1,2,2.5,5,10].find(v=>v*base10>=peak)||10)*base10).toPrecision(10));
  const changes=kind==='diff';
  const ticks=changes?['−'+limit,'0','+'+limit]:valueAxis;
  const figure=r=>{
    if(changes){
      return '<i class="pl-diff'+(r.gap<0?' pl-neg':'')+'" style="width:'+(50*Math.abs(r.gap)/limit)+'%"></i>';
    }
    if(kind==='horizontal'){
      return [r.a,r.b].map((v,t)=>'<i class="pl-band pl-s'+t+'" style="width:'+v+'%"></i>').join('');
    }
    return '<i class="pl-cord" style="left:'+Math.min(r.a,r.b)+'%;width:'+Math.abs(r.a-r.b)+'%"></i>'+
      '<i class="pl-start" style="left:'+r.a+'%"></i><i class="pl-end" style="left:'+r.b+'%"></i>';
  };
  return wrap('<div class="pl-row pl-top">'+fit((d.metric||tr('占比','Rate')),'pl-kind')+axis(ticks)+
    (changes?fit(base,'pl-hval')+fit(test,'pl-hval'):series)+headerGap+'</div>'+
    rows.map((r,i)=>'<div class="pl-row">'+nameCell(r,i)+
      '<div class="pl-track" aria-hidden="true">'+rule+figure(r)+'</div>'+
      numberCell(r,0)+numberCell(r,1)+fit(r.amount,'pl-delta')+'</div>').join(''));
}

const drawingChoices=[['default','模板原版'],['folio','横向图谱'],['strip','过程清单'],['offset','主次图文'],['road','步骤连线']];
const sketchNames=['烤箱','打蛋器','擀面杖','外带杯','计时器','麦穗','厨房秤','温度计','面包刀','纸袋','记录夹','咖啡枝','检索','分析','审核','目标','交付','时间','趋势','预算','文件','协同','日程','迭代'];
const glyphs=[
'M18 18L28 28 M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0',
'M3 3V28H30 M9 22V17M16 22V6M23 22V11',
'M5 3H27V29H5Z M10 16l4 4 9-10',
'M28 16a12 12 0 1 1-12-12 M22 16a6 6 0 1 1-6-6 M16 16L29 3M23 3H29V9',
'M3 10L16 3L29 10V23L16 30L3 23Z M3 10L16 17L29 10M16 17V30',
'M29 16a13 13 0 1 1-26 0a13 13 0 1 1 26 0 M16 8V16L23 20',
'M3 25L12 15L17 19L29 5M20 5H29V14',
'M29 16a13 13 0 1 1-26 0a13 13 0 1 1 26 0 M10 9l6 7 6-7M11 16H21M11 20H21M16 16V24',
'M6 3H19L26 10V29H6Z M19 3V10H26 M10 16H22 M10 21H19',
'M16 10a5 5 0 1 1-10 0a5 5 0 1 1 10 0M2 27a9 8 0 0 1 18 0 M20 5a5 5 0 0 1 0 10M22 19Q30 20 30 27',
'M3 6H29V28H3Z M9 3V9M23 3V9 M3 13H29 M10 20H15',
'M4 13A12 12 0 0 1 26 9L28 13H20 M28 19A12 12 0 0 1 6 23L4 19H12'
];
const initIcons=d.icons||[0,4,10];
function stamp(index){
 if(index>=12)return '<div class="engraving"><svg width="70%" height="70%" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" aria-label="'+sketchNames[index]+'"><path d="'+glyphs[index-12]+'"/></svg></div>';

 let i=index%6;
 return '<div class="engraving"><div class="cropitem n'+index+'"><div style="left:-'+i%3*100+'%;top:-'+Math.floor(i/3)*100+'%">'+art(index<6?'etch':'etch2','etched',sketchNames[index])+'</div></div></div>'
}
const defaultsArt={A:'folio',M:'folio',G:'strip',K:'strip',F:'offset',N:'folio',L:'offset',J:'folio'};
function diagramList(){
 const base=derived[ui.ref]||ui.ref,pref=defaultsArt[base],first=drawingChoices.find(v=>v[0]===pref);
 return [['default',first[1]+' · 原版'],...drawingChoices.slice(1).filter(v=>v!==first)]
}
function drawingPage(k){
 const mode=ui.drawing&&ui.drawing!=='default'?ui.drawing:defaultsArt[k];
 const v=ui.icons||initIcons;
 return (k==='M'?'<div class="leaf"></div><div class="holes"></div>':'')+fit(d.processTitle,'procHead','h2')+
 '<div class="process '+mode+'">'+d.process.map(([t,b],i)=>'<div class="phase">'+stamp(v[i])+ '<div class="explain"><div class="phaseh">'+fit(num(i+1),'phaseNo')+fit(t,'phaseTitle','h3')+'</div>'+block(b,'phaseCopy',119)+'</div></div>').join('')+'</div>'
}
function pickArt(){
 let idx=0,now=(ui.icons||initIcons).slice();
 modal('选择插画','<div id="pickSteps"></div><div id="artgrid"></div><p>选一个步骤，再选择要用的插画。可连续修改三个步骤。</p>','应用');
 function draw(){
 $('#pickSteps').innerHTML=d.process.map(([s],i)=>'<button data-steppick="'+i+'" aria-pressed="'+(idx===i)+'">'+num(i+1)+'　'+esc(s)+'</button>').join('');
 $('#artgrid').innerHTML=sketchNames.map((s,i)=>'<button data-illustration="'+i+'" aria-pressed="'+(now[idx]===i)+'">'+stamp(i)+s+'</button>').join('');
 all('[data-steppick]').forEach(b=>b.onclick=()=>{idx=+b.dataset.steppick;draw()});
 all('[data-illustration]').forEach(b=>b.onclick=()=>{now[idx]=+b.dataset.illustration;draw()})
 }draw();
 $('#apply').onclick=()=>{ui.icons=now;modalEl.close();render()}
}

const pathKeys=libraryKeys;
const catalog=JSON.parse($('#catalog').textContent);
const plan=d.pages||[0,4,1,2,3,5,6,7];
document.documentElement.style.setProperty('--pages',plan.length);
if(plan[0]===5) document.title=d.title+' · Louise Slides';
const copyObj=a=>JSON.parse(JSON.stringify(a));
const homeUI=$('#home'),perDesign=new Map();
let homeMode=false,activeTemplate=ui.origin||ui.ref||'J',homeView=plan[0];
function resetSpec(k){
 const {palette:name,diagram:layout,chart}=catalog[k];
 const pal=d.customPalette||swatches.find(p=>p.name===(d.startPalette||name));
 const drawing=layout===defaultsArt[derived[k]||k]?'default':layout;
 return {tone:'base',lockup:'auto',ref:k,origin:k,icons:initIcons.slice(),pal:copyObj(pal),chart:d.chart||chart,drawing:d.diagram||drawing}
}
function homeSlide(k,p,n){
 const oldC=ui.chart,oldD=ui.drawing,oldI=ui.icons;ui.icons=p.icons;ui.chart=p.chart;ui.drawing=p.drawing;
 const markup=showDesign(k,n,p);
 ui.chart=oldC;ui.drawing=oldD;ui.icons=oldI;
 return markup
}
function goHome(keep=true){
 if(playing)leave();
 if(!homeMode&&keep){perDesign.set(activeTemplate,copyObj(ui));homeView=page}
 document.body.classList.add('onHome');$('#editorTitle').textContent='设计性格';$('#brand').className='';$('#brandType').innerHTML='';homeMode=true;
 homeUI.hidden=false;$('main').hidden=true;$('#big').innerHTML='';$('#thumbs').innerHTML='';
 homePage(homeView);window.scrollTo(0,0)
}
let firstLook=Boolean((d.intro||d.picker)&&!d.design&&!d.startPalette);
function tryColors(){
 const pairs={
  '干练':['石墨电蓝','松绿薄荷','深海烟粉米灰'],
  '理性':['海盐蓝','山岚墨绿','石墨电蓝'],
  '沉稳':['勃艮第红','松绿薄荷','墨灰米白'],
  '好奇':['莓粉靛蓝','苔绿浅藤','石墨湖蓝浅绿'],
  '优雅':['鸢尾紫','墨灰米白','干玫瑰'],
  '温暖':['朱红墨黑','深海陶粉','深海金橘'],
  '有趣':['松墨樱粉','深海金橘','靛蓝莓粉'],
  '大胆':['黑莓青柠','油墨玫粉','群青杏橙']
 };
 const names=[...new Set([ui.pal.name,...pairs[groupName(ui.ref)]])].slice(0,3);
 const list=names.map(n=>swatches.find(p=>p.name===n));
 const cards=list.map((p,i)=>'<button data-try="'+i+'"><span class="frame">'+current()+'</span><span class="refline"><b>'+esc(p.name)+'</b><i style="background:'+paletteTokens(p).strip+'"></i></span></button>').join('');
 previewDialog('选配色 · '+templateLabel(ui.ref),'<div class="refgrid paletteTrio">'+cards+'</div><button id="allInks" class="btn">查看全部 96 组</button>');
 all('[data-try]').forEach((el,i)=>{paint(list[i],el);el.onclick=()=>{choosePal(list[i]);modalEl.close()}});
 $('#allInks').onclick=()=>{modalEl.close();$('#palbook').click()};
}
function openTemplate(k,fromSave=false){
 if(!fromSave)Object.assign(ui,copyObj(perDesign.get(k)||resetSpec(k)));
 ui.ref=k;activeTemplate=k;ui.origin=k;ui.tone='base';if(fromSave||selectedGroup!==-1)selectedGroup=attributes.indexOf(attributeOf(k));ui.chart=ui.chart||resetSpec(k).chart;ui.drawing=ui.drawing||resetSpec(k).drawing;
 page=fromSave?plan[0]:(plan.includes(homeView)?homeView:plan[0]);homeMode=false;homeUI.hidden=true;$('main').hidden=false;document.body.classList.remove('onHome');
 $('#tiles').innerHTML='';$('#editorTitle').textContent=templateLabel(k);
 tab=ui.pal.mode;familyPick='全部色系';slicePage=Math.max(0,Math.floor(pool().findIndex(v=>v.name===ui.pal.name)/12));
 free=tab!=='classic'&&!swatches.some(p=>p.name===ui.pal.name&&p.mode===tab);modeMemory.clear();
 $('#notice').textContent='';personality();palSelector();render();
 if(fromSave)firstLook=false;
 if(firstLook){
  firstLook=false;
  requestAnimationFrame(()=>{if(!homeMode&&!modalEl.open)tryColors()});
 }
 window.scrollTo(0,0)
}
function advance(n){
 const next=plan[Math.max(0,Math.min(plan.length-1,plan.indexOf(homeMode?homeView:page)+n))];
 if(homeMode)homePage(next);else stepTo(next)
}
function pageTools(){
 const list=page===2?chartChoices:page===4?diagramList():[],v=page===2?ui.chart:ui.drawing===defaultsArt[derived[ui.ref]||ui.ref]?'default':ui.drawing;
 $('#extras').hidden=!list.length;
 $('#extras').innerHTML=list.length?'<span>'+(page===2?'图表类型':'插画版式')+'</span><select id="styleDrop" aria-label="'+(page===2?'图表类型':'插画版式')+'">'+list.map(([key,n])=>'<option value="'+key+'" '+(v===key?'selected':'')+'>'+n+'</option>').join('')+'</select><button id="allLooks">'+(page===2?'比较图表':'比较版式')+'</button>'+(page===4?'<button id="replaceArt">换插画</button>':''):'';
 if(!list.length)return;
 const setV=k=>{if(page===2)ui.chart=k;else ui.drawing=k};
 $('#styleDrop').onchange=e=>{setV(e.target.value);render()};
 $('#allLooks').onclick=()=>{
 const grid=list.map(([key,n])=>{setV(key);return '<button data-look="'+key+'"><span class="frame">'+current()+'</span><span class="refline"><b>'+n+'</b><span>采用</span></span></button>'}).join('');
 setV(v);previewDialog(page===2?'同一组数据换图表':'同一组内容换图解','<div class="refgrid pairs">'+grid+'</div>');
 all('[data-look]').forEach(b=>b.onclick=()=>{setV(b.dataset.look);modalEl.close();render()})
 };
 if(page===4)$('#replaceArt').onclick=pickArt
}
$('#hTabs').onclick=e=>{const b=e.target.closest('[data-homepage]');if(b)homePage(+b.dataset.homepage)};
$('#brand').onclick=$('#inspire').onclick=()=>{if(homeMode)homePage(plan[0]);else goHome()};

$('#hImport').onclick=()=>$('#infile').click();
function colorBook(){
 return '<div class="swBook">'+Object.entries(modeNames).map(([m,t])=>{
 const list=swatches.filter(p=>p.mode===m);
 return '<section><h3>'+t+'<span>'+list.length+'</span></h3><div class=" swGrid">'+list.map(p=>'<button data-ink="'+swatches.indexOf(p)+'" title="'+p.c.join('  ')+'" aria-pressed="'+(ui.pal.mode===m&&ui.pal.name===p.name)+'"><i style="background:'+paletteTokens(p).strip+'"></i><span>'+p.name+'</span></button>').join('')+'</div></section>'
 }).join('')+'</div>'
}
$('#palbook').onclick=()=>{
 previewDialog('全部配色',colorBook());
 all('[data-ink]').forEach(b=>b.onclick=()=>{free=false;familyPick='全部色系';modeMemory.set(tab,ui.pal);choosePal(swatches[+b.dataset.ink]);modalEl.close()})
};

function showTypeBook(){
 const examples=pathKeys.map(k=>{
  const t=catalog[k].type;
  return '<button data-style="'+k+'" class="typeCard">'+
   '<span class="typeLabel">'+k+'　'+flowName(k)+'</span>'+
   '<span class="typeZh">黄油可颂</span><span class="typeEn">Butter Croissant</span>'+
   '<span class="typeNum">62% → 76%</span>'+
   '<span class="typeBody">'+SlideType.format('净含量 250 mL · Batch B',esc)+'</span>'+
   '<span class="typeNames">中文标题　'+ (t.source||t.zh) +'<br>英文标题　'+t.en+'<br>英文正文　'+t.body+'<br>数字　　　'+t.numbers+'</span></button>';
 }).join('');
 previewDialog('中英文字体 · 点选模板','<div class="typeGrid">'+examples+'</div>');
 all('.typeCard').forEach(b=>b.onclick=()=>{
  if(!homeMode){perDesign.set(activeTemplate,copyObj(ui));homeView=page}
  modalEl.close();openTemplate(b.dataset.style)
 });
}
$('#typeBook').onclick=showTypeBook;
function validArt(v){return Array.isArray(v)&&v.length===3&&v.every(n=>Number.isInteger(n)&&n>=0&&n<24)}
if(d.suggest&&!d.design)selectedGroup=attributes.findIndex(g=>g[0]===d.suggest);
if(d.picker && location.hostname==='127.0.0.1'){
 const confirm=$('#confirmChoice');
 confirm.hidden=false;$('#edit').hidden=true;
 confirm.onclick=async()=>{
  confirm.disabled=true;
  try{
   const res=await fetch(location.href,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(ui)});
   if(!res.ok)throw Error();
   confirm.hidden=true;$('#edit').hidden=false;d.picker=false;setNote('已确认。报告正在写入本机，可继续预览。');
  }catch{confirm.disabled=false;setNote('连接已结束。可点「另存报告」直接保存。')}
 };
}
if(d.design)openTemplate(activeTemplate,true);
else if(d.startStyle){
 Object.assign(ui,resetSpec(d.startStyle));
 if(d.chart)ui.chart=d.chart;
 if(d.diagram)ui.drawing=d.diagram;
 openTemplate(ui.ref,true);
}else goHome(false);
document.fonts.ready.then(resize);

function readOnlyViewer(){
 const frames=[...document.querySelectorAll('.viewOnly .frame')];let at=0;
 document.body.classList.add('readable');
 const pages=[...document.querySelectorAll('#mobileShow .readingPage')];
 const prev=document.getElementById('readPrev'),nextPage=document.getElementById('readNext');
 prev.onclick=()=>pos(at-1);nextPage.onclick=()=>pos(at+1);
 function pos(next){
 at=Math.min(Math.max(0,next),frames.length-1);
 pages.forEach((el,i)=>el.hidden=i!==at);
 prev.disabled=at===0;nextPage.disabled=at===pages.length-1;
 if(matchMedia('(max-width:900px),(max-height:540px)').matches)window.scrollTo(0,0);
 frames.forEach((el,i)=>{el.classList.toggle('isActive',i===at);el.setAttribute('aria-hidden',String(i!==at))});
 }
 const scale=()=>frames.forEach(f=>{f.style.setProperty('--zoom',String(f.getBoundingClientRect().width/1440))});
 addEventListener('resize',scale);addEventListener('afterprint',scale);
 addEventListener('beforeprint',()=>frames.forEach(f=>f.style.setProperty('--zoom','1')));
 document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||(e.key===' '&&e.target.closest('button')))return;
 if(['ArrowRight','PageDown',' '].includes(e.key)){pos(at+1);e.preventDefault()}
 if(['ArrowLeft','PageUp'].includes(e.key)){pos(at-1);e.preventDefault()}
 if(e.key==='Home')pos(0);
 if(e.key==='End')pos(frames.length-1);
 if(e.key.toLowerCase()==='f'){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>{})}
 });
 let startX=0;
 document.addEventListener('pointerdown',e=>startX=e.clientX);
 document.addEventListener('pointerup',e=>{if(e.button!==0||e.target.closest('#mobileShow')||window.getSelection().toString())return;const n=e.clientX-startX;pos(at+(Math.abs(n)>45?(n<0?1:-1):(e.clientX<innerWidth*.36?-1:1)))});
 pos(0);scale();document.fonts.ready.then(scale)
}
async function exportShow(){
 const btn=$('#exportShow');btn.disabled=true;btn.textContent='生成中';
 try{
 await document.fonts.ready;measure();
 const full=JSON.parse($('#assets').textContent),assetsMap=new Map(Object.keys(full).map(k=>[assets[k],full[k]]));
 const list=all('#thumbs .frame').map((e,i)=>{
 const frame=e.cloneNode(true);frame.removeAttribute('style');
 frame.querySelectorAll('img').forEach(im=>{if(assetsMap.has(im.src))im.src=assetsMap.get(im.src)});
 frame.classList.toggle('isActive',i===0);return frame.outerHTML
 });
 const type=catalog[ui.ref].type;
 const fonts=new Set(['Folio Sans','Folio Serif','Folio Note',type.zh,type.en,type.body,type.numbers]);
 const compact=document.querySelector('style').textContent.replace(/@font-face\{font-family:"([^"]+)"[^}]*\}/g,(rule,family)=>fonts.has(family)?rule:'');
 const style='<style>'+compact+
 '@media screen{body{margin:0;display:grid;place-items:center;background:#111214;overflow:hidden;min-height:100dvh;touch-action:pan-y}.viewOnly#pagesPrint{display:block;position:relative;width:min(100vw,177.77778dvh);aspect-ratio:16/9;isolation:isolate}.viewOnly .frame{position:absolute;inset:0;visibility:hidden;pointer-events:none}.viewOnly .frame.isActive{visibility:visible;pointer-events:auto}}@media print{#pagesPrint .slide{transform:none!important}#inks{display:block!important;position:absolute;top:0;width:0;height:0}}'+
 '</style>';
 const name=d.title;
 const reader='<div id="mobileShow"><div class="readNav"><button id="readPrev">'+tr('上一页','Previous')+'</button><button id="readNext">'+tr('下一页','Next')+'</button></div>'+plan.map(readingPage).join('')+'</div>';
 const lit=['fontLicense','typeLicense'].map(id=>$('#'+id)?.outerHTML||'').join('');
 const txt='<!doctype html><html lang="'+(en?'en':'zh-CN')+'" style=" '+esc(document.documentElement.style.cssText)+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(name)+'</title>'+style+'</head><body>'+$ ('#inks').outerHTML+'<div id="pagesPrint" class="viewOnly">'+list.join('')+'</div>'+reader+lit+'<scr'+'ipt>('+readOnlyViewer.toString()+')();</scr'+'ipt></body></html>';
 download(name.replace(/[\\/:*?"<>|]/g,'')+'_放映.html',txt,'text/html;charset=utf-8');
 setNote('已导出全部 '+plan.length+' 页。点击或按方向键翻页，按 F 全屏。')
 }catch{setNote('放映文件未生成，请重新打开再试。')}
 finally{btn.disabled=false;btn.textContent='导出放映版'}
}
$('#exportShow').onclick=exportShow;
