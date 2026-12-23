// GANTI dengan URL /exec hasil deploy Apps Script Anda
const API_URL = "https://script.google.com/macros/s/AKfycbwbmoW4n5S-8NBmjA8Tyj2hnayW8f8XXiclTDkndg0EGbdwuU70SbJaFFwVurIx7TcSkw/exec";
// kata, arti, emoji, file gambar (opsional, taruh di assets/), contoh
const VOCAB=[
["tall","tinggi","🦒","tall.jpg",["The boy is tall.","My father is tall.","The giraffe is tall."]],
["short","pendek","👧","short.jpg",["The girl is short.","My brother is short."]],
["big","besar","🐘","big.jpg",["The elephant is big.","This ball is big."]],
["small","kecil","🐈","small.jpg",["The cat is small.","This bag is small."]],
["long","panjang","🐍","long.jpg",["She has long hair.","The snake is long."]],
["old","tua / lama","👴","old.jpg",["My grandfather is old.","This building is old."]],
["young","muda","👶","young.jpg",["My sister is young.","The baby is young."]]];
const MEET=[
{title:"Size and Appearance",desc:"Tall, short, big, small, long, old, young.",ready:true,
intro:"We use adjectives to describe people and things. (Kata sifat dipakai untuk mendeskripsikan orang dan benda.)",
goals:["Identify adjectives of size and appearance.","Understand their meaning.","Use them to describe people and objects."],
think:{pics:"🧍 🧒 | 🐘 🐁 | 👱‍♀️ 👩‍🦱 | 👵 👦",
mc:[["Look! 🦒 🐕 Which one is taller?",["The giraffe","The dog"],0],["Which object is bigger: 🚌 or 🚲?",["The bicycle","The bus"],1],["An adult is 170 cm and a child is 120 cm. What is the difference?",["The child is taller","The adult is taller"],1],["Who is young? 👵 👶",["The baby","The grandmother"],0]],
open:["Why do people have different physical appearances? (Boleh Bahasa Indonesia)",["gen","keturunan","orang tua","parents","umur","usia","age","makan","food","gizi","olahraga","sport","tumbuh","grow"]]}}
,{title:"How Tall are You?",desc:"Asking and describing. (Segera hadir)"},{title:"Family and Friends + Chapter Test",desc:"Describing people. (Segera hadir)"}];
// [soal, A, B, C, D, indeks jawaban, pembahasan]
MEET[0].quiz=[
["What does 'tall' mean?","Pendek","Tinggi","Besar","Muda",1,"Tall = tinggi."],
["'Kecil' in English is …","big","long","small","old",2,"Small = kecil."],
["Which animal is this? 🐘 It is …","small","big","young","short",1,"An elephant is big."],
["🐍 A snake is …","long","old","tall","young",0,"Panjang = long."],
["What does 'young' mean?","Tua","Panjang","Kecil","Muda",3,"Young = muda."],
["👴 My grandfather is …","young","small","old","long",2,"Kakek sudah tua: old."],
["A giraffe has a very high body. It is …","tall","short","small","young",0,"Tall untuk tubuh yang tinggi."],
["The opposite of 'tall' is …","big","short","long","old",1,"Tall ↔ short."],
["The opposite of 'big' is …","young","long","tall","small",3,"Big ↔ small."],
["The opposite of 'old' (for people) is …","young","short","small","big",0,"Old ↔ young."],
["She has … hair. It reaches her waist.","tall","big","long","young",2,"Rambut panjang: long hair."],
["The baby was born last month. The baby is …","old","young","tall","long",1,"Bayi berusia sebulan masih muda."],
["Choose the correct sentence.","The ant is big.","The ant is small.","The ant is old hair.","The ant small is.",1,"Urutan: subject + is + adjective."],
["Budi is 150 cm. Edo is 130 cm. Which is true?","Edo is taller.","They are the same.","Budi is taller.","Budi is short and Edo is tall.",2,"150 cm lebih tinggi dari 130 cm."],
["This house was built 100 years ago. It is …","old","young","short","small",0,"Old juga untuk benda lama."],
["A mouse can go into a tiny hole because it is …","big","tall","old","small",3,"Benda kecil muat di lubang kecil."],
["Rina's hair stops at her ears. Her hair is …","long","short","tall","young",1,"Rambut sebatas telinga: short hair."],
["Which sentence describes age?","He is tall.","He is big.","He is young.","His bag is small.",2,"Young menunjukkan usia."],
["Siti cannot reach a high shelf, but her mother can. Her mother is …","shorter","taller","younger","smaller",1,"Yang bisa menjangkau lebih tinggi (taller)."],
["Choose the best description of 🏀 compared with a marble.","The ball is big.","The ball is small.","The ball is young.","The ball is tall hair.",0,"Bola basket lebih besar dari kelereng."]];
