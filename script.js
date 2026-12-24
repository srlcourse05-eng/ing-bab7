const $=s=>document.querySelector(s), app=$("#app");
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
let user=get("srl_user",""), S, ans=[], n=0, pick="", cur=0;
const esc=t=>String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const key=()=>"srl_"+user.toLowerCase();
const fresh=()=>({date:new Date().toISOString(),m:[{},{},{}],history:[]});
const toast=t=>{$("#toast").textContent=t;setTimeout(()=>$("#toast").textContent="",3500)};
const say=t=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.8;speechSynthesis.speak(u)};
async function api(action,data){
 if(!API_URL){toast("Tersimpan di perangkat saja (API belum diatur).");return null}
 try{const r=await fetch(API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action,username:user,...data})});
  const j=await r.json();if(!j.success)throw Error(j.message);if(action!="getUser")toast("✅ Data tersimpan");return j}
 catch(e){toast("⚠️ Gagal terhubung ke server: "+e.message);return null}}
const save=()=>localStorage.setItem(key(),JSON.stringify(S));
let last="";
const show=h=>{const k=(h.match(/<h[12]>(.*?)<\/h[12]>/)||[0,h])[1];app.innerHTML='<div class="page'+(k!=last?' anim':'')+'">'+h+'</div>';if(k!=last)scrollTo(0,0);last=k};
["hero","family","think1","dialog","tall","short","big","small","long","old","young"].forEach(n=>{new Image().src="assets/"+n+".svg"});
const btn=(t,f,c="")=>`<button class="${c}" onclick="${f}">${t}</button>`;
const bar=v=>`<div class="bar"><i style="width:${v}%"></i></div>`;
const done=m=>(m.pre!=null)/3+!!m.read/3+(m.best!=null)/3;
const progress=()=>Math.round(S.m.reduce((a,m)=>a+done(m),0)/3*100);
const pic=(e,f,w)=>`<div class="pic"><img src="assets/${f}" alt="${w}" onclick="this.classList.toggle('zoom')" onerror="this.onerror=null;this.src=this.src.replace('.jpg','.svg')"></div>`;

function login(){$("#nav").innerHTML="";show(`<div class="login"><div class="pic">🧍‍♂️📏🧒 👧</div><div><h1>HOW TALL ARE YOU?</h1><p>Let's Learn English and Describe People Around Us!</p><input id="nm" readonly onfocus="this.removeAttribute('readonly')" name="n${Date.now()}" type="text" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="30" placeholder="Nama Pengguna (contoh: Andi 5A)">${btn("LET'S START","start()")}</div></div>`)}
async function start(){const v=$("#nm").value.trim();if(!v)return toast("Isi nama dulu.");user=v;localStorage.setItem("srl_user",JSON.stringify(v));await boot()}
async function boot(){S=get(key(),null)||fresh();save();api("register",{date:S.date});home()}
function logout(){if(!confirm("Keluar? Progres belajar di perangkat ini akan direset."))return;localStorage.removeItem(key());localStorage.removeItem("srl_user");user="";S=null;ans=[];n=0;last="";login()}
function menu(){$("#nav").innerHTML=btn("Beranda","home()")+btn("Materi","home()")+btn("Progres Belajar","report()")+btn("Hasil Kuis","report()")+btn("Tentang","about()")+btn("Ganti Pengguna / Keluar","logout()","alt")}
function home(){menu();show(`<h2>Hello, ${esc(user)}! Welcome to S.R.L Course.</h2><h1>HOW TALL ARE YOU?</h1><p>In this lesson, you will learn how to describe people's height, size, age, and physical appearance in English.</p>Progress: ${progress()}%${bar(progress())}<div class="grid">`+
MEET.map((x,i)=>`<div class="card"><div class="pic">${["🔤","📏","👨‍👩‍👧"][i]}</div><b>Meeting ${i+1}: ${x.title}</b><p>${x.desc}</p><p>${done(S.m[i])==1?"✅ Selesai":done(S.m[i])?"⏳ Sedang dipelajari":"Belum dimulai"} · Kuis: ${S.m[i].best??"-"}</p>${x.ready?btn("START LEARNING",`intro(${i})`):"🔒"}</div>`).join("")+"</div>")}
const about=()=>show("<h2>Tentang</h2><p>Buku digital Bahasa Inggris Kelas 5 SD, Fase C.<br>S.R.L Course · AHMAD SHOLEH, S.Pd.</p>");
function intro(i){cur=i;const x=MEET[i];show(`<h2>Introduction</h2><p>${x.intro}</p><h3>Learning Objectives</h3>Students are able to:<ul>${x.goals.map(g=>`<li>${g}</li>`).join("")}</ul>`+btn("Let's Think! ➡",S.m[i].pre!=null?"learn()":"think()"))}
function think(){const t=MEET[cur].think;ans=[];show(`<h2>Let's Think!</h2><div class="pic">${t.pics}</div><div class="qs">`+t.mc.map((q,i)=>`<p><b>${i+1}. ${q[0]}</b><br>${q[1].map((o,k)=>`<button class="alt q${i}" onclick="ans[${i}]=${k};document.querySelectorAll('.q${i}').forEach(b=>b.classList.remove('sel'));this.classList.add('sel')">${o}</button>`).join("")}</p>`).join("")+`<p><b>5. ${t.open[0]}</b></p><textarea id="op" placeholder="... karena ..."></textarea></div>`+btn("Nilai Jawabanku","grade()"))}
function grade(){const t=MEET[cur].think,v=$("#op").value.toLowerCase();if(t.mc.some((q,i)=>ans[i]==null)||!v.trim())return toast("Jawab semua pertanyaan.");
 const right=t.mc.filter((q,i)=>ans[i]==q[2]).length,hit=t.open[1].filter(w=>v.includes(w)).length;
 // rubrik: relevansi (kata kunci) + alasan, bukan panjang jawaban
 const open=hit?Math.min(20,(hit>1?15:10)+(t.tip&&!t.reason?(hit>2?5:0):/karena|sebab|because/.test(v)?5:0)):0, score=right*20+open;
 S.m[cur].pre=score;save();api("saveAssessment",{meeting:cur+1,score,answer:v,state:S});
 show(`<h2>Nilai Pengetahuan Awal: ${score}</h2><p>Pilihan ganda benar ${right}/4. Jawaban terbuka ${open}/20.</p><p>${open>=15?"Hebat, alasanmu relevan!":(t.tip||"Coba hubungkan dengan keturunan, usia, atau makanan, lalu jelaskan dengan kata 'karena'.")}</p>`+btn("Let's Learn! ➡","learn()"))}
function learn(){S.m[cur].read=true;save();api("saveProgress",{meeting:cur+1,state:S});if(cur==1)return learn2();if(cur==2)return learn3();show("<h2>Let's Learn!</h2><div class='grid'>"+VOCAB.map(([w,id,e,f,ex])=>`<div class="card">${pic(e,f,w)}<h3>${w}</h3><i>${id}</i>${ex.map(s=>`<p>${s} ${btn("🔊",`say('${s}')`,"alt")}</p>`).join("")}${btn("🔊 "+w,`say('${w}')`)}</div>`).join("")+"</div>"+btn("Let's Practice! ➡","practice()"))}
const mix=a=>[...a].sort(()=>Math.random()-.5);
function practice(){if(cur==1)return practice2();if(cur==2)return practice3();pick="";n=0;show("<h2>Match the Picture</h2><p>Seret kata ke gambar (di HP: ketuk kata, lalu ketuk gambar).</p>"+mix(VOCAB).map(v=>`<button class="alt" draggable="true" id="w_${v[0]}" ondragstart="pick='${v[0]}'" onclick="pick='${v[0]}';toast(pick)">${v[0]}</button>`).join("")+'<div class="grid">'+mix(VOCAB).map(v=>`<div class="card pic" onclick="drop(this,'${v[0]}')" ondragover="event.preventDefault()" ondrop="drop(this,'${v[0]}')">${v[2]}</div>`).join("")+"</div><h2>Choose the Word</h2>"+
 [["🦒",["tall","short"],0],["🐁",["big","small"],1],["👶",["young","old"],0]].map(([e,o,a])=>`<p><span style="font-size:40px">${e}</span> ${o.map((w,k)=>btn(w,`toast('${k==a?"✅ Correct!":"❌ Try again"}')`,"alt")).join("")}</p>`).join("")+btn("Summary ➡","summary()"))}
function drop(el,w){if(el.dataset.ok)return;if(pick!=w)return toast("❌ Try again");el.dataset.ok=1;el.append(" ✅ "+w);$("#w_"+w).remove();if(++n==7)toast("🎉 Excellent!")}
function summary(){if(cur==1)return summary2();if(cur==2)return summary3();show("<h2>Summary</h2><table><tr><th>English</th><th>Indonesia</th><th>Example</th></tr>"+VOCAB.map(v=>`<tr><td>${v[0]}</td><td>${v[1]}</td><td>${v[4][0]}</td></tr>`).join("")+"</table>"+btn("Quiz Time! ➡","quiz()"))}
function quiz(){ans=[];n=0;ask()}
function ask(){const Q=MEET[cur].quiz,q=Q[n],c=ans.filter(a=>a!=null).length;show(`<h2>Quiz ${n+1}/${Q.length}</h2>${bar(c*5)}<p><b>${q[0]}</b></p>`+q.slice(1,5).map((o,k)=>`<p>${btn("ABCD"[k]+". "+esc(o),`ans[n]=${k};ask()`,ans[n]==k?"sel":"alt")}</p>`).join("")+(n?btn("Previous","n--;ask()"):"")+(n<Q.length-1?btn("Next","n++;ask()"):btn("Submit","submit()")))}
function submit(){const Q=MEET[cur].quiz,left=Q.filter((q,i)=>ans[i]==null).length;if(left)return toast(left+" soal belum dijawab.");
 const right=Q.filter((q,i)=>ans[i]==q[5]).length,score=right*5,m=S.m[cur];m.best=Math.max(score,m.best??0);S.history.push({meeting:cur+1,score,time:new Date().toISOString()});save();api("saveQuiz",{meeting:cur+1,score,correct:right,state:S});
 show(`<h2>Score: ${score} — ${score>=90?"Excellent!":score>=80?"Very Good!":score>=70?"Good!":"Keep Practicing!"}</h2><p>Benar ${right}, salah ${Q.length-right}. ${score>=70?"Pertahankan semangatmu!":"Ayo baca materi lagi, kamu pasti bisa!"}</p>${btn("Try Again","quiz()")}${btn("Beranda","home()")}`+Q.map((q,i)=>`<p>${ans[i]==q[5]?"✅":"❌"} <b>${i+1}. ${q[0]}</b><br>Jawabanmu: ${q[ans[i]+1]}<br>Kunci: ${q[q[5]+1]}. ${q[6]}</p>`).join(""))}
function report(){const b=S.m.map(m=>m.best).filter(v=>v!=null);show(`<h2>Hasil Belajar: ${esc(user)}</h2><p>Masuk: ${new Date(S.date).toLocaleDateString("id-ID")} · Progres ${progress()}%</p>${bar(progress())}`+S.m.map((m,i)=>`<h3>Meeting ${i+1}</h3>Pengetahuan awal: ${m.pre??"-"}<br>Materi: ${m.read?"Selesai dibaca":"Belum"}<br>Kuis terbaik: ${m.best??"-"}${bar(m.best||0)}`).join("")+`<p>Asesmen sumatif: ${S.m[2].best??"-"}<br>Rata-rata kuis: ${b.length?Math.round(b.reduce((a,c)=>a+c)/b.length):"-"}</p><h3>Riwayat</h3>`+(S.history.map(h=>`<p>Meeting ${h.meeting}: ${h.score} (${new Date(h.time).toLocaleString("id-ID")})</p>`).join("")||"Belum ada."))}
localStorage.removeItem("srl_user");user="";login();
