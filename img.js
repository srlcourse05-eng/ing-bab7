// Emoji diganti gambar dari assets/ (foto .jpg bila ada, kalau tidak ilustrasi .svg)
const EMO={"🦒":"tall","🐕":"dog","🚌":"bus","🚲":"bike","🐘":"big","🐍":"long","👴":"old","👵":"old","👶":"young","👦":"brother","🐈":"small","🐁":"mouse","🏀":"ball","📏":"ruler","🌳":"tree","🧵":"rope","🐜":"ant","👩":"mother"};
function make(name,cls){const i=new Image();i.alt=name;i.className=cls||"photo";i.onclick=()=>i.classList.toggle("zoom");
 i.onerror=()=>{i.onerror=null;i.src="assets/"+name+".svg"};i.src="assets/"+name+".jpg";return i}
const set=(el,name)=>{el.textContent="";el.append(make(name))};
function real(){const app=document.querySelector("#app");
 app.querySelectorAll(".pic").forEach(el=>{if(el.querySelector("img"))return;const t=el.textContent.trim();
  if(t.startsWith("🧍‍♂️📏"))return set(el,"hero");if(t.startsWith("🧍 🧒 |"))return set(el,"think1");if(t.startsWith("🧍‍♂️ 📏"))return set(el,"dialog");
  if(t.includes("Father 170")){el.innerHTML="<small>"+t.replace(/\p{Extended_Pictographic}\s*/gu,"")+"</small>";return el.prepend(make("family"))}
  const n={"🔤":"tall","📏":"dialog","👨‍👩‍👧":"family"}[t]||EMO[t];if(n)set(el,n)});
 app.querySelectorAll("h3").forEach(el=>{const t=el.textContent,k=["father","mother","brother","sister","friend"].find(k=>t.includes("My "+k));
  if(k){el.textContent="My "+k;el.prepend(make(k!="friend"?k:el.parentNode.textContent.includes("Edo")?"brother":"sister"))}});
 app.querySelectorAll("p>b").forEach(el=>{if(el.querySelector("img"))return;const parts=el.textContent.split(/(🦒|🐕|🚌|🚲|🐘|🐍|👴|👵|👶|👦|🐈|🐁|🏀|📏|🌳|🧵|🐜|👩)/u);
  if(parts.length>1)el.replaceChildren(...parts.map(p=>EMO[p]?make(EMO[p]):p))})}
new MutationObserver(real).observe(document.querySelector("#app"),{childList:true});
