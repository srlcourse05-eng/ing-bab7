// Emoji diganti gambar dari assets/: foto .jpg bila ada, kalau tidak ilustrasi .svg
const EMO={"🦒":"tall","🐘":"big","🐍":"long","👴":"old","👵":"old","👶":"young","🐈":"small","🐁":"mouse","🏀":"ball","📏":"ruler","🌳":"tree","🧵":"rope","🐜":"ant","👩":"mother","👨":"father"};
const TXT={"My father":"father","My mother":"mother","My brother":"brother","My sister":"sister","My friend":"friend","Asking About Height":"dialog","Meeting":""};
function photo(el,name,clear){const i=new Image();i.alt=name;i.className="photo";i.onclick=()=>i.classList.toggle("zoom");
 i.onload=()=>{if(clear)el.childNodes.forEach(c=>{if(c.nodeType==3)c.textContent=c.textContent.replace(clear,"")});el.prepend(i)};i.onerror=()=>{i.onerror=null;i.src="assets/"+name+".svg"};i.src="assets/"+name+".jpg"}
function real(){document.querySelectorAll("#app .pic,#app p>b,#app h3").forEach(el=>{
 if(el.querySelector("img"))return;const t=el.textContent.trim(),emo=/\p{Extended_Pictographic}|\u200D|\uFE0F|\u2642/gu;
 if(t.startsWith("🧍‍♂️📏"))return photo(el,"hero",emo);
 if(t.startsWith("👨 👩")||t.includes("Father 170"))return photo(el,"family",t.includes("Father")?null:emo);
 if(t.startsWith("🧍 🧒 |"))return photo(el,"think1",/.+/);
 if(t.startsWith("🧍‍♂️ 📏"))return photo(el,"dialog",emo);
 const card={"🔤":"tall","📏":"dialog","👨‍👩‍👧":"family"}[t];if(card)return photo(el,card,emo);
 const k=Object.keys(TXT).find(k=>TXT[k]&&t.includes(k));if(k)return photo(el,TXT[k],emo);
 Object.keys(EMO).filter(e=>t.includes(e)).forEach(e=>photo(el,EMO[e],new RegExp(e,"g")))})}
new MutationObserver(real).observe(document.querySelector("#app"),{childList:true});
