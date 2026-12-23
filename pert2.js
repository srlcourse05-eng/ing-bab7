Object.assign(MEET[1],{ready:true,desc:"How tall are you? He is tall.",
intro:"Let's ask and answer about height. (Ayo bertanya dan menjawab tentang tinggi badan.)",
goals:["Ask about someone's height.","Answer questions about height.","Describe physical appearance.","Use the correct subject and to be."],
think:{pics:"🧍‍♂️ 📏 🧒",tip:"Gunakan pertanyaan 'How tall are you?' dan jawaban 'I am ... centimeters tall.'",
mc:[["To ask a new friend's height, you say …",["How old are you?","How tall are you?"],1],["A boy is 160 cm. His friends are 130 cm. The boy is …",["tall","short"],0],["Choose the correct one for two children.",["They is tall.","They are tall."],1],["Picture: 👧 (a girl, 110 cm, in Grade 5).",["She is short.","He is short."],0]],
open:["Describe your physical appearance in English.",["i am","tall","short","hair","young","big","small","long","centimeter"]]}});
MEET[1].quiz=[
["'How tall are you?' means …","Berapa umurmu?","Berapa tinggi badanmu?","Siapa namamu?","Di mana rumahmu?",1,"Tall berkaitan dengan tinggi."],
["Complete: How … are you? I am 140 cm tall.","old","long","tall","big",2,"Menanyakan tinggi badan."],
["A: How tall are you? B: …","I am ten years old.","I am 140 centimeters tall.","My name is Andi.","I am fine.",1,"Jawab dengan tinggi badan."],
["I … tall.","is","are","am","be",2,"I berpasangan dengan am."],
["You … short.","are","am","is","be",0,"You berpasangan dengan are."],
["He … 150 centimeters tall.","am","are","be","is",3,"He berpasangan dengan is."],
["We … young.","is","are","am","be",1,"We berpasangan dengan are."],
["The cat is small. 'It' replaces …","the cat","the boys","my mother","you and I",0,"Hewan atau benda tunggal: it."],
["My mother is tall. … is tall.","He","They","She","It",2,"Ibu: she."],
["Budi and Doni are short. … are short.","He","It","She","They",3,"Lebih dari satu: they."],
["How tall is your brother? …","She is 150 cm tall.","He is 150 cm tall.","I am 150 cm tall.","They are tall.",1,"Brother: he."],
["How tall … your sister?","are","am","is","do",2,"Your sister tunggal: is."],
["Choose the correct sentence.","She are tall.","She tall is.","Tall she is very a.","She is tall.",3,"Subject + to be + adjective."],
["Arrange: are / tall / you / How / ?","How tall are you?","How are tall you?","Are you how tall?","Tall how you are?",0,"Pola tetap: How tall are you?"],
["📏 The ruler is 30 cm. The pencil is 10 cm. The ruler is …","short","long","young","old",1,"Penggaris lebih panjang."],
["🐘 🐁 Which is correct?","The mouse is big.","The elephant is small.","The elephant is big.","They is small.",2,"Gajah besar."],
["A: Are you tall? B: Yes, …","I are.","you am.","he is.","I am.",3,"Jawaban singkat untuk diri sendiri."],
["A: Is your father tall? B: Yes, …","he is.","she is.","he are.","I am.",0,"Father: he is."],
["Dialog: 'My name is Andi. I am 145 cm tall.' How tall is Andi?","135 cm","145 cm","154 cm","125 cm",1,"Andi 145 cm."],
["Lina is 135 cm. Sari is 142 cm. Which is true?","Lina is taller.","They are the same.","Sari is taller.","Sari is 135 cm.",2,"142 lebih besar dari 135."]];
const TOBE=[["I","am"],["You","are"],["He","is"],["She","is"],["It","is"],["We","are"],["They","are"]];
const DIALOG=[["A","Hello! What is your name?","Halo! Siapa namamu?"],["B","My name is Andi.","Namaku Andi."],["A","How tall are you?","Berapa tinggimu?"],["B","I am 145 centimeters tall.","Tinggiku 145 cm."],["A","Are you tall?","Apakah kamu tinggi?"],["B","Yes, I am.","Ya."],["A","How tall is your brother?","Berapa tinggi kakakmu?"],["B","He is 150 centimeters tall.","Tingginya 150 cm."]];
const speak=t=>`<button class="alt" data-s="${t}" onclick="say(this.dataset.s)">🔊</button>`;
function learn2(){show("<h2>Let's Learn!</h2><h3>Asking About Height</h3><p><b>How tall are you?</b> = Berapa tinggi badanmu?</p>"+DIALOG.map(([w,e,i])=>`<p><b>${w}:</b> ${e} ${speak(e)}<br><i>${i}</i></p>`).join("")+
"<h3>Subject + To Be + Adjective</h3><table><tr><th>Subject</th><th>To Be</th><th>Example</th></tr>"+TOBE.map(([s,b],i)=>`<tr><td>${s}</td><td>${b}</td><td>${s} ${b} ${["tall","tall","tall","short","small","tall","young"][i]}.</td></tr>`).join("")+"</table><h3>Describing Objects</h3>"+["The ruler is long.","The pencil is short.","The elephant is big.","The mouse is small."].map(t=>`<p>${t} ${speak(t)}</p>`).join("")+btn("Let's Practice! ➡","practice()"))}
let made=[];
function practice2(){made=[];show(`<h2>Measure the Height</h2><p>Geser penunjuk (skala sentimeter).</p><input type="range" min="100" max="180" value="140" oninput="ruler(+this.value)"><div id="ruler"></div>
<h2>Arrange the Words</h2><p>Ketuk kata sesuai urutan.</p>${["tall","you","How","are"].map(w=>btn(w,`pickWord(this,'${w}')`,"alt")).join("")}<p id="made"></p>${btn("Ulangi","practice()","alt")}
<h2>am, is, or are?</h2>`+[["I","am"],["She","is"],["They","are"],["It","is"]].map(([s,a])=>`<p>${s} ___ tall. ${["am","is","are"].map(o=>btn(o,`toast('${o==a?"✅ Correct!":"❌ Try again"}')`,"alt")).join("")}</p>`).join("")+btn("Summary ➡","summary()"));ruler(140)}
function ruler(v){$("#ruler").innerHTML=`<div style="display:flex;align-items:flex-end;justify-content:center;gap:40px;height:200px"><div style="text-align:center"><span style="font-size:${v}px;line-height:1">🧍</span></div><div style="text-align:center"><span style="font-size:140px;line-height:1">🧒</span></div></div><p><b>You: ${v} cm</b> · Friend: 140 cm → ${v>140?"You are taller.":v<140?"You are shorter.":"You are the same height."}</p>`}
function pickWord(el,w){made.push(w);el.disabled=true;$("#made").textContent=made.join(" ");if(made.length==4)toast(made.join(" ")=="How tall are you"?"✅ Correct!":"❌ Tekan Ulangi")}
function summary2(){show("<h2>Summary</h2>"+["How tall are you?","I am 140 centimeters tall.","He is tall.","She is short.","They are young."].map(t=>`<p><b>${t}</b> ${speak(t)}</p>`).join("")+btn("Quiz Time! ➡","quiz()"))}
