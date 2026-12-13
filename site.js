
const $ = (id) => document.getElementById(id);
if ($("sum")) {
  const ids = ["tarih","math","oqu","p1","p2"], names = ["Қазақстан тарихы","Мат. сауаттылық","Оқу сауаттылығы","1-таңдау пәні","2-таңдау пәні"];
  const R = JSON.parse($("range").dataset.r);
  const upd = () => {
    let sum = 0; const lines = [];
    ids.forEach((id,i) => { const el = $(id); sum += +el.value; $(id+"-o").textContent = el.value+" / "+el.max; lines.push(names[i]+": "+el.value); });
    const goal = Math.min(140, Math.max(0, +$("goal").value || 0)), c = $("combo").value;
    $("sum").textContent = sum; $("bar").style.width = (sum/140*100)+"%";
    $("diff").textContent = goal > sum ? "Мақсатқа дейін " + (goal-sum) + " балл қалды." : "Мақсатыңа жеттің. Енді нәтижені тұрақты ұстау керек.";
    const s = R[c];
    $("range").textContent = !c ? "" : s ? "Біздің оқушылар (" + c + "), 2026: " + [...s].sort((a,b)=>b-a).join(", ") + " балл." : "Бұл комбинация бойынша нәтиже сайтта әлі жоқ.";
    $("send").href = "https://wa.me/77012934710?text=" + encodeURIComponent("Сәлеметсіз бе! Сайттағы калькуляторды толтырдым.\n" + lines.join("\n") + "\nЖиыны: " + sum + " / 140\nМақсатым: " + goal + "\nТаңдау пәндерім: " + (c || "әлі таңдамадым") + "\nДайындыққа жазылғым келеді.");
  };
  document.querySelectorAll("[data-s],#goal,#combo").forEach((el) => el.addEventListener("input", upd));
  upd();
}
if ($("chips")) $("chips").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $("chips").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  document.querySelectorAll("tbody tr").forEach((tr) => tr.hidden = !!b.dataset.c && tr.dataset.c !== b.dataset.c);
});
if ($("apply")) $("apply").addEventListener("submit", (e) => {
  e.preventDefault();
  const t = "Сәлеметсіз бе! Жазылғым келеді.\nАтым: " + $("f-name").value + "\nСынып: " + $("f-grade").value + "\nКурс: " + $("f-course").value + "\nОқу түрі: " + $("f-mode").value;
  window.open("https://wa.me/77012934710?text=" + encodeURIComponent(t), "_blank", "noopener");
});
