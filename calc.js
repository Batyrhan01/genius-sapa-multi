
const $ = (id) => document.getElementById(id);
const ids = ["tarih","math","oqu","p1","p2"];
const names = ["Қазақстан тарихы","Мат. сауаттылық","Оқу сауаттылығы","1-таңдау пәні","2-таңдау пәні"];
function upd(){
  let sum = 0; const lines = [];
  ids.forEach((id,i)=>{const el=$(id); sum+=+el.value; $(id+"-o").textContent=el.value+" / "+el.max; lines.push(names[i]+": "+el.value);});
  const goal = Math.min(140, Math.max(0, +$("goal").value || 0));
  $("sum").textContent = sum;
  $("bar").style.width = (sum/140*100)+"%";
  $("diff").textContent = goal > sum ? "Мақсатқа дейін " + (goal-sum) + " балл қалды." : "Мақсатыңа жеттің. Енді нәтижені тұрақты ұстау керек.";
  const text = "Сәлеметсіз бе! Сайттағы калькуляторды толтырдым.\n" + lines.join("\n") + "\nЖиыны: " + sum + " / 140\nМақсатым: " + goal + "\nТаңдау пәндерім: " + $("combo").value + "\nДайындыққа жазылғым келеді.";
  $("send").href = "https://wa.me/77012934710?text=" + encodeURIComponent(text);
}
document.querySelectorAll("[data-s],#goal,#combo").forEach(el=>el.addEventListener("input",upd));
upd();
