Object.assign(MEET[2],{ready:true,title:"Family and Friends + Chapter Test",desc:"Describe family and friends.",
intro:"Let's describe our family and friends. (Ayo mendeskripsikan keluarga dan teman.)",
goals:["Describe family members and friends.","Use adjectives correctly.","Ask and answer about physical appearance.","Present descriptions orally and in writing."],
think:{reason:true,tip:"Jelaskan bahwa setiap orang unik dan perlu dihargai, lalu beri alasan dengan 'karena'.",
pics:"👨 Father 170 cm · 👩 Mother 160 cm · 👦 Brother 140 cm · 👶 Baby 70 cm",
mc:[["Who is the tallest?",["Mother","Father"],1],["Who is the youngest?",["The baby","The brother"],0],["Best description of Mother (long hair):",["She has long hair.","He has short hair."],0],["Best description of a friend who helps reach a high shelf:",["She is small.","She is tall."],1]],
open:["Why should we respect people with different physical appearances?",["respect","harga","hormat","unik","different","beda","sama","perasaan","ciptaan","kind","baik"]]}});
// 5 kosakata, 5 How tall/to be, 5 deskripsi, 5 dialog & teks
MEET[2].quiz=[
["🌳 The tree is higher than the house. The tree is …","short","tall","young","small",1,"Tall = tinggi."],
["A baby elephant is only 1 month old. It is …","old","long","young","short hair",2,"Umur 1 bulan: young."],
["A watermelon next to a grape is …","big","small","old","young",0,"Semangka lebih besar."],
["🧵 This rope is 10 meters. It is …","tall","young","short","long",3,"Panjang: long."],
["My grandmother is 80. She is …","young","old","small hair","long",1,"80 tahun: old."],
["How tall is your father? … is 170 cm tall.","She","It","He","They",2,"Father: he."],
["How tall … your friends?","are","is","am","be",0,"Friends jamak: are."],
["Which question gets the answer 'She is 130 cm tall.'?","How old is she?","How tall is he?","Who is she?","How tall is your sister?",3,"Sister: she, tinggi: how tall."],
["My brother and I … short.","is","are","am","be",1,"Dua orang: are."],
["Is your sister tall? No, …","he isn't.","I am not.","she isn't.","they aren't.",2,"Sister: she."],
["👩 My mother's hair reaches her back. …","She has long hair.","She is long.","He has long hair.","She has short hair.",0,"Rambut: has long hair."],
["Choose the correct sentence.","My friend are tall.","My friend tall is.","My friend have tall.","My friend is tall.",3,"Friend tunggal: is."],
["🐜 The ant is very tiny. It is …","big","small","tall","old",1,"Semut kecil."],
["Arrange: has / Siti / hair / short","Siti short has hair.","Hair has Siti short.","Siti has short hair.","Has Siti hair short.",2,"Subject + has + adjective + noun."],
["Your classmate is shorter than others. The kind thing to say is …","He is short, and he is a good friend.","He is too short to be a friend.","Go away, short boy.","Short people cannot play.",0,"Deskripsikan dengan sopan."],
["A: How tall is your sister? B: She is 120 cm. A: Is she tall? B: No, she is …","big.","old.","long.","short.",3,"Lawan tall: short."],
["'This is my brother, Budi. He is 150 cm tall. He has short hair.' What is Budi's hair like?","Long","Short","Old","Big",1,"Teks: short hair."],
["'My name is Rina. My best friend is Siti. She is tall.' Who is tall?","Rina","Rina's mother","Siti","Budi",2,"She = Siti."],
["A: Is your brother tall? B: Yes, …","he is.","she is.","I am.","they are.",0,"Brother: he."],
["'Doni is 10. His grandfather is 70.' Which is true?","Doni is old.","His grandfather is young.","Doni is taller.","Doni is young.",3,"Teks hanya menyebut usia."]];
const SAMPLE="This is my brother. His name is Budi. He is 150 centimeters tall. He is young. He has short hair.";
function learn3(){const fam=[["👨 My father","He is tall. He is old."],["👩 My mother","She is tall. She has long hair."],["👦 My brother","He is young. He is short."],["👧 My sister","She is young. She has long hair."],["🧕 My friend","My name is Rina. My best friend is Siti. She is tall. She has long hair. She is young."],["🧢 My friend","His name is Edo. He is short. He has short hair."]];
show("<h2>Let's Learn!</h2><p><b>He</b> untuk laki-laki, <b>She</b> untuk perempuan.</p><div class='grid'>"+fam.map(([w,t])=>`<div class="card"><h3>${w}</h3><p>${t}</p>${speak(t)}</div>`).join("")+"</div><h3>Writing Practice</h3><p>Name · Relationship · Height · Physical appearance · Description</p><p><i>"+SAMPLE+"</i></p>"+btn("Let's Practice! ➡","practice()"))}
function practice3(){made=[];const ok=c=>`toast('${c?"✅ Correct!":"❌ Try again"}')`;
show(`<h2>1. Look and Describe</h2><div class="pic">👩‍🦰 (Mother, tall, long hair)</div><textarea id="look" placeholder="She is ..."></textarea>${btn("Check","look()")}
<h2>2. Complete the Sentences</h2>${[["🐘 The elephant is ___.","big","small"],["👶 The baby is ___.","young","old"],["🐍 The snake is ___.","long","short"]].map(([q,a,b])=>`<p>${q} ${btn(b,ok(0),"alt")}${btn(a,ok(1),"alt")}</p>`).join("")}
<h2>3. Arrange the Words</h2>${["tall","My","is","father"].map(w=>btn(w,`arrange(this,'${w}')`,"alt")).join("")}<p id="made"></p>${btn("Ulangi","practice()","alt")}
<h2>4. My Family and My Friends</h2><input id="pn" placeholder="Name"><input id="ph" type="number" placeholder="Height (cm)"><select id="pr"><option value="brother,He">Brother</option><option value="sister,She">Sister</option><option value="father,He">Father</option><option value="mother,She">Mother</option><option value="friend,He">Friend (boy)</option><option value="friend,She">Friend (girl)</option></select><select id="pa"><option>tall</option><option>short</option></select><select id="pb"><option>short hair</option><option>long hair</option></select>${btn("Buat Kartu Profil","profile()")}<div id="cards" class="grid"></div>
<h2>5. Speaking Practice</h2><p>Dengarkan, lalu ucapkan dengan nyaring.</p>${["How tall is your father?","He is 170 centimeters tall.","How tall is your sister?","She is 130 centimeters tall.","Is your brother tall?","Yes, he is."].map(t=>`<p>${t} ${speak(t)}</p>`).join("")}${btn("Summary ➡","summary()")}`);cards()}
function look(){const v=$("#look").value.toLowerCase();toast(/\bshe (is|has)\b/.test(v)&&/tall|long/.test(v)?"✅ Good description!":"Gunakan 'She is …' atau 'She has …' dengan tall / long hair.")}
function arrange(el,w){made.push(w);el.disabled=true;$("#made").textContent=made.join(" ");if(made.length==4)toast(made.join(" ")=="My father is tall"?"✅ Correct!":"❌ Tekan Ulangi")}
function profile(){const name=$("#pn").value.trim(),h=+$("#ph").value;if(!name||!h)return toast("Isi nama dan tinggi badan.");const [r,p]=$("#pr").value.split(",");
(S.profiles=S.profiles||[]).push(`This is my ${r}. ${p=="He"?"His":"Her"} name is ${name}. ${p} is ${h} centimeters tall. ${p} is ${$("#pa").value}. ${p} has ${$("#pb").value}.`);save();api("saveProgress",{meeting:3,state:S});cards()}
function cards(){$("#cards").innerHTML=(S.profiles||[]).map(t=>`<div class="card">🪪<p>${esc(t)}</p></div>`).join("")}
function summary3(){show("<h2>Summary: Meetings 1–3</h2><table><tr><th>Topic</th><th>Remember</th></tr><tr><td>Adjectives</td><td>tall, short, big, small, long, old, young</td></tr><tr><td>Height</td><td>How tall are you? I am … cm tall.</td></tr><tr><td>To be</td><td>I am · He/She/It is · You/We/They are</td></tr><tr><td>Hair</td><td>He/She has long/short hair.</td></tr></table>"+btn("Asesmen Sumatif Bab 7 ➡","quiz()"))}
