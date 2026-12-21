"use strict";
// Only this site's namespaced records are read. No profile or server is involved.
const progressStore=(()=>{
 const fallback=new Map();
 const validKey=key=>Object.hasOwn(courses,key);
 let limited=false;
 function warn(){
  if(limited)return;
  limited=true;
  const status=document.createElement("div");
  status.className="storage-warning";
  status.setAttribute("role","status");
  status.textContent="浏览器限制了本地存储。当前更改只能在这一页保留。";
  document.body.prepend(status);
 }
 function read(id,initial){
  if(fallback.has(id))return fallback.get(id);
  try{return JSON.parse(localStorage.getItem(stateBase+id))??initial}catch{return initial}
 }
 function write(id,value){
  try{localStorage.setItem(stateBase+id,JSON.stringify(value));fallback.delete(id)}
  catch{fallback.set(id,value);warn()}
 }
 // A stable key keeps past answers attached to the prompt after questions are reordered.
 function code(lesson,prompt){
  let id=0;
  for(const ch of prompt)id=(Math.imul(31,id)+ch.codePointAt(0))>>>0;
  return lesson+"-"+id.toString(36);
 }
 function records(key){
  const db=read(key+".answers",{});
  return db&&typeof db==="object"&&!Array.isArray(db)?db:{};
 }
 function record(key,lesson,question,pick,session=""){
  if(!validKey(key)||!Number.isInteger(pick)||pick<0||pick>=question.length-3)return;
  const answers=records(key),k=code(lesson,question[0]),old=answers[k];
  if(session&&old?.session===session)return;
  const right=Number(question[1])===pick;
  answers[k]={choice:pick,right,attempts:(Number(old?.attempts)||0)+1,hits:(Number(old?.hits)||0)+Number(right),at:Date.now(),session};
  write(key+".answers",answers);
 }
 return {read,write,code,records,record};
})();
