"use strict";
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const pad = n => String(n).padStart(2,"0");
const range = (n,start=0) => Array.from({length:n},(_,i)=>i+start);
const esc = s => String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");
const drawings={
 book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 file:'M16 3H5v18h14V6zM9 9h6M9 13h6M9 17h3',
 pen:'M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M17 3a2.8 2.8 0 0 1 4 4L12 16l-5 1 1-5z',
 wave:'M2 12h4l4-9 4 18 4-9h4',
 lab:'M9 3v6L3 19a1.5 1.5 0 0 0 1.3 2h15.4a1.5 1.5 0 0 0 1.3-2L15 9V3M7 3h10M6 14h12',
 sum:'M19 7V4H5l8 8-8 8h14v-3',
 zoomIn:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zm-2 5.5 5 5M7 10.5h7M10.5 7v7',
 zoomOut:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zm-2 5.5 5 5M7 10.5h7',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0zM16 16l5 5',
 moon:'M21 13a9 9 0 1 1-10-10 7.5 7.5 0 0 0 10 10Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
 arrow:'M4 12h16m-7-7 7 7-7 7',next:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',
 down:'m6 9 6 6 6-6',check:'m5 12 4 4 10-10',close:'M6 6l12 12M18 6 6 18',
 list:'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
 reset:'M3 11a9 9 0 1 1 2 7M3 5v6h6',play:'M6 4l14 8-14 8z',pause:'M8 4v16M16 4v16',
 mark:'M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17l-7-5-7 5z',
 print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0zM12 11v6M12 7v.5',
};
function icon(name,size=18){return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${drawings[name]}"/></svg>`}
const siteTools=`<a class="icon-btn" href="https://github.com/DoveXY/Y3S1-Review" target="_blank" rel="noopener noreferrer" title="GitHub 项目页" aria-label="打开 GitHub 项目页（新标签页）">
 <svg aria-hidden="true" width="19" height="19" viewBox="0 0 16 16" fill="currentColor">
  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.65 7.65 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/>
 </svg>
</a>
<button class="icon-btn" id="theme" aria-label="切换主题"></button>`;
const lessons=[], examples=[], sheets=[], labs={};
// Course notes use one line per block. A section's page numbers refer to the source PDF.
function entry(list, body) {
 const [meta,lead,...rest]=body.trim().split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const [id,name,en,refs="",tags=""]=meta.split("¦");
 const obj={id:+id,name,en,refs,tags,lead,intro:[],sections:[],questions:[],body};
 for(const s of rest){
  if(s.startsWith("#")){const [title,src]=s.slice(1).split("¦");obj.sections.push({title,src,lines:[]})}
  else if(s.startsWith("?"))obj.questions.push(s.slice(1).split("¦"));
  else (obj.sections.at(-1)?.lines??obj.intro).push(s);
 }
 list[obj.id]=obj;
}
const lecture = s=>entry(lessons,s), example=s=>entry(examples,s), sheet=s=>entry(sheets,s);
const mathCache=new Map();
function math(tex,display=false){
 const key=display+" "+tex;
 if(!mathCache.has(key)){
  const parts=display?tex.replace(/,\\q{1,2}uad\s*/g,",¦").replace(/\\quad(\\Rightarrow|\\Longleftrightarrow)\\quad/g,"¦$1\\;").split("¦"):[tex];
  const rendered=parts.map(part=>katex.renderToString(part,{throwOnError:true,displayMode:display,strict:"ignore",trust:false})).join("");
  mathCache.set(key,display?`<div class="equation">${rendered}</div>`:rendered);
 }
 return mathCache.get(key);
}
function inline(s){
 return s.split("$").map((part,i)=>i%2?math(part):esc(part).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\[([^\]]+)\]\((#[\w/-]+)\)/g,'<a href="$2">$1</a>')).join("");
}
function blocks(lines){
 let h="";
 for(let i=0;i<lines.length;i++){
  const s=lines[i],value=s.slice(1);
  if(s[0]==="=") h+=math(value,true);
  else if(s[0]==="^"){
   // Only supplementary text goes here. Lab canvases need a visible width on mount.
   const end=lines.indexOf("^",i+1);
   if(!value||end<=i+1||lines.slice(i+1,end).some(l=>/^[~^]/.test(l)))throw Error("Invalid reading note: "+s);
   h+='<details class="further"><summary><span class="extra-label">选读</span><span>'+inline(value)+'</span>'+icon("down",16)+'</summary>'+blocks(lines.slice(i+1,end))+'</details>';
   i=end;
  }
  else if(s[0]==="@"){
   const rows=[value];
   while(lines[i+1]?.startsWith("@"))rows.push(lines[++i].slice(1));
   h+='<pre class="snippet"><code>'+esc(rows.join("\n"))+'</code></pre>';
  }
  else if(s[0]==="~") h+=`<div class="lab" data-lab="${value}"></div>`;
  else if(s[0]==="!") h+=`<aside class="caution">${icon('info',19)}<div>${inline(value)}</div></aside>`;
  else if(s[0]===">") h+=`<aside class="key">${inline(value)}</aside>`;
  else if(s[0]===":") h+=`<h3>${inline(value)}</h3>`;
  else if(s[0]==="|"){
   const row=(s,t)=>"<tr>"+s.slice(1).split("¦").map(cell=>`<${t}>${inline(cell)}</${t}>`).join("")+"</tr>";
   h+='<div class="table-scroll"><table><thead>'+row(s,"th")+'</thead><tbody>';
   while(lines[i+1]?.startsWith("|"))h+=row(lines[++i],"td");
   h+="</tbody></table></div>";
  }else if(s[0]==="+"){
   const item=line=>{
    const [step,sample]=line.slice(1).split("¦");
    return "<li>"+inline(step)+(sample?'<small class="step-example">'+inline(sample)+'</small>':"")+"</li>";
   };
   h+='<ol class="steps">'+item(s);
   while(lines[i+1]?.startsWith("+"))h+=item(lines[++i]);
   h+="</ol>";
  }else h+="<p>"+inline(s)+"</p>";
 }
 return h;
}
