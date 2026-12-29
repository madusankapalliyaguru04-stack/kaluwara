/* Kaluwara: dish boards, class pictures, the booking letter, the painted map and the night picture */
(() => {
  const $ = id => document.getElementById(id);
  const PHONE = "94741743420";

  /* ---------- Dish boards. [with chicken, with vegetables], each [name, plain words] ---------- */
  const same = (n, d) => [[n, d], [n, d]];
  const DISHES = [
    [["Chicken curry", "in a clay pot"], ["Mushroom curry", "in a clay pot"]],
    same("Pittu", "steamed rice flour and coconut"),
    same("Coconut gravy", "to pour over the pittu"),
    same("Coconut rice", "rice cooked in coconut milk"),
    [["Mushroom curry", "in a clay pot"], ["Soya curry", "in a clay pot"]],
    same("Mango curry", "in a clay pot"),
    same("Potato curry", "in a clay pot"),
    same("String hoppers", "nests of steamed rice noodles"),
    [["Chicken kottu", "roti chopped on a hot plate"], ["Brinjal moju", "fried aubergine, sweet and sour"]],
    same("Lime rice", "rice with lime"),
    same("Fresh pineapple juice", "or mango")
  ];
  const TILT = [-1.1, .8, -.5, 1.2, -.7, .6, 1, -1.2, .5, -.8, .9];
  let veg = 0;
  const face = i => `<b>${DISHES[i][veg][0]}</b><small>${DISHES[i][veg][1]}</small>`;
  $("planks").innerHTML = DISHES.map((d, i) => `<li class="plank" style="--r:${TILT[i]}deg"><span class="board">${face(i)}</span></li>`).join("");
  const choose = v => {
    if (v === veg) return; veg = v;
    $("ask-c").setAttribute("aria-pressed", !v); $("ask-v").setAttribute("aria-pressed", !!v);
    [...$("planks").children].forEach((li, i) => { if (DISHES[i][0][0] === DISHES[i][1][0]) return; li.classList.add("turn"); setTimeout(() => { li.firstElementChild.innerHTML = face(i); li.classList.remove("turn"); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420); });
    $("l-eat").value = v ? "only vegetables" : "chicken"; letter();
  };
  $("ask-c").onclick = () => choose(0); $("ask-v").onclick = () => choose(1);

  /* ---------- Class: white paint on the green board ---------- */
  const pic = s => `<svg viewBox="0 0 200 150" aria-hidden="true" filter="url(#brush)"><g fill="none" stroke="#f7f1e3" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${s}</g></svg>`;
  $("steps").innerHTML = [
    ["Pick the dishes", "Something new to you, or something you can make again at home.", `<path d="M20 78h108c0 38-22 58-54 58S20 116 20 78z"/><path d="M34 76c2-18 14-26 26-22 4-14 26-14 30 0 12-4 24 4 26 22"/><path d="M60 54c-2-16 4-28 14-34M90 54c4-10 12-18 22-20"/><path d="M74 20c-12-8-26-6-34 4 12 8 26 6 34-4zM112 34c4-12 16-18 30-14-4 12-16 18-30 14z"/><path d="M150 132c-8-26-4-52 12-70 16 18 20 44 12 70z"/><path d="M162 62c-2-8 2-16 10-20"/>`],
    ["Make the coconut milk", "From scratch, like everything else in the pot.", `<path d="M22 58c0 32 18 54 44 54s44-22 44-54z"/><path d="M22 58c10-12 78-12 88 0"/><path d="M36 60c0 22 12 36 30 36s30-14 30-36"/><path d="M118 40l28 22M126 28l26 22M136 18l24 20"/><path d="M140 96c0-10 40-10 40 0l-5 38h-30z"/><path d="M144 110c10 5 22 5 32 0"/><path d="M116 74c14 2 24 8 32 16"/>`],
    ["Cook over the fire", "In clay pots, with Ishy next to you.", `<path d="M40 44c-14 38 6 62 58 62s72-24 58-62z"/><path d="M34 42c18-10 110-10 128 0-18 10-110 10-128 0z"/><path d="M122 40L160 8"/><path d="M66 140c-8-12 4-18 4-28 10 6 14 18 8 28M96 142c-10-14 4-20 2-32 14 8 18 22 10 32M126 140c-6-10 4-16 4-26 10 8 12 18 6 26"/><path d="M28 142h146"/>`],
    ["Sit down and eat it", "Everything you made goes on the table.", `<ellipse cx="100" cy="88" rx="82" ry="44"/><path d="M66 84c2-24 66-24 68 0-14 10-54 10-68 0z"/><path d="M84 74c4-6 10-8 16-8"/><ellipse cx="44" cy="82" rx="14" ry="9"/><ellipse cx="156" cy="82" rx="14" ry="9"/><ellipse cx="74" cy="112" rx="15" ry="8"/><ellipse cx="126" cy="112" rx="15" ry="8"/><path d="M82 36c-6-8 6-12 0-22M102 34c-6-8 6-12 0-22M122 36c-6-8 6-12 0-22"/>`]
  ].map(([t, p, s]) => `<li>${pic(s)}<h3>${t}</h3><p>${p}</p></li>`).join("");

  /* ---------- The letter ---------- */
  const F = k => $("l-" + k); let people = 2;
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Colombo", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const today = `${p.year}-${p.month}-${p.day}`;
  F("date").min = today; F("date").value = +p.hour < 14 ? today : new Date(Date.parse(today + "T12:00:00Z") + 864e5).toISOString().slice(0, 10);
  function letter() {
    const d = F("date").value, [h, m] = (F("time").value || "18:00").split(":").map(Number);
    const day = d ? new Date(d + "T12:00:00Z").toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }) : "a day that suits you";
    const at = `${(h + 11) % 12 + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`, no = F("allergy").value.trim(), who = F("name").value.trim();
    F("people").textContent = people; F("word").textContent = people === 1 ? "person" : "people";
    const text = ["Dear Ishy,", "", `We would like ${F("want").value === "class" ? "a cooking class" : "to come and eat"} on ${day} at ${at}.`, `We are ${people} ${people === 1 ? "person" : "people"} and we eat ${F("eat").value}.`, `Allergies: ${no || "none"}`, "", "Is that time free?"].concat(who ? ["", `From ${who}`] : []).join("\n");
    F("send").href = `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  }
  $("letter").oninput = letter; $("letter").onsubmit = e => e.preventDefault();
  F("less").onclick = () => { people = Math.max(1, people - 1); letter(); };
  F("more").onclick = () => { people = Math.min(20, people + 1); letter(); };
  document.querySelectorAll("[data-want]").forEach(a => a.addEventListener("click", () => { F("want").value = a.dataset.want; letter(); }));
  letter();

  /* ---------- Painted map. Turns and distances are from Google Maps, the drawing is not to scale ---------- */
  $("map").innerHTML = `<svg viewBox="0 0 760 420" role="img" aria-label="From Sigiriya Rock go 350 metres to Sigiriya Road, turn right and follow it for 1.9 kilometres, turn right for 170 metres, then left for 240 metres. Kaluwara is on the right.">
    <g filter="url(#brush)"><path d="M548 150c4-34 8-66 24-84 18-14 74-18 104-6 20 16 22 54 32 88z" fill="#c4622f"/><path d="M548 150c4-34 8-66 24-84 10-8 28-12 46-12-14 26-20 62-18 96z" fill="#8d3f1c"/><path d="M572 66c18-14 74-18 104-6l4 9c-34-8-76-8-110 4z" fill="#3f8a4d"/><path d="M640 72c-4 22 0 48 6 74M668 74c4 22 10 46 20 72" stroke="#7a3417" stroke-width="5" fill="none"/>
    <g fill="#3f8a4d"><circle cx="520" cy="142" r="17"/><circle cx="498" cy="150" r="13"/><circle cx="724" cy="146" r="16"/><circle cx="744" cy="152" r="11"/><circle cx="300" cy="196" r="16"/><circle cx="324" cy="204" r="12"/><circle cx="410" cy="368" r="17"/><circle cx="436" cy="376" r="12"/><circle cx="66" cy="318" r="17"/><circle cx="42" cy="326" r="12"/></g>
    <path d="M628 158C626 200 612 226 590 252C500 306 330 262 218 306L200 236L96 204" fill="none" stroke="#f7f1e3" stroke-width="17" stroke-linejoin="round" stroke-linecap="round"/><path d="M590 252C660 232 700 240 760 236M218 306C150 330 80 360 0 372" fill="none" stroke="#f7f1e3" stroke-width="9" opacity=".55" stroke-linecap="round"/>
    <path d="M628 158C626 200 612 226 590 252C500 306 330 262 218 306L200 236L96 204" fill="none" stroke="#e5322f" stroke-width="5" stroke-dasharray="3 15" stroke-linecap="round"/>
    <path d="M62 184v-46h74v46z" fill="#7d4224"/><path d="M48 142l50-46 54 46z" fill="#eab022"/><path d="M88 184v-28h20v28z" fill="#17201c"/><circle cx="58" cy="128" r="6" fill="#2bd97c"/><circle cx="142" cy="128" r="6" fill="#e5322f"/></g>
    <g class="m1" font-size="31"><text x="18" y="76" font-size="44">Kaluwara</text><text x="540" y="38">Sigiriya Rock</text><text x="370" y="332">Sigiriya Road (B162)</text></g>
    <g class="m2" font-size="25"><text x="640" y="206">350 m</text><text x="404" y="252">1.9 km</text><text x="222" y="262">170 m</text><text x="62" y="264">240 m</text><text x="548" y="404">Not to scale</text></g></svg>`;

  /* ---------- Night: the hut with its boards and coloured bulbs ---------- */
  let s = 5; const R = (a = 0, b = 1) => a + (b - a) * ((s = s * 16807 % 2147483647) / 2147483647);
  const tree = (x, y, k, f) => { let o = `<path d="M${x - 9 * k} ${y}q${6 * k} ${-120 * k} ${-2 * k} ${-230 * k}l${16 * k} 0q${-4 * k} ${110 * k} ${8 * k} ${230 * k}z" fill="${f}"/>`; for (let i = 0; i < 9; i++) o += `<ellipse cx="${x + R(-95, 95) * k | 0}" cy="${y - R(190, 330) * k | 0}" rx="${R(48, 84) * k | 0}" ry="${R(34, 58) * k | 0}" fill="${f}"/>`; return o; };
  let thatch = ""; for (let i = 0; i < 150; i++) { const x = R(792, 1268), t = R(0, 34); thatch += `<path d="M${x | 0} ${300 + t | 0}l${R(-7, 7) | 0} ${R(30, 62) | 0}" stroke="${["#8d6a3c", "#6d4d28", "#b08a52", "#55391c"][R(0, 4) | 0]}" stroke-width="${R(4, 8).toFixed(1)}"/>`; }
  let slats = ""; for (let x = 846; x < 1216; x += 19) slats += `<path d="M${x} 340l${R(-3, 3).toFixed(1)} 158" stroke="#2c160b" stroke-width="7"/>`;
  let fern = ""; for (let i = 0; i < 46; i++) { const x = R(540, 850), l = R(40, 100), d = R(-46, 46); fern += `<path d="M${x | 0} 512q${d * .4 | 0} ${-l * .8 | 0} ${d | 0} ${-l * .7 | 0}" stroke="${["#1e5a38", "#17472c", "#2a7748"][R(0, 3) | 0]}" stroke-width="${R(5, 11) | 0}" fill="none"/>`; }
  let stars = ""; for (let i = 0; i < 70; i++) stars += `<circle cx="${R(0, 1600) | 0}" cy="${R(0, 230) | 0}" r="${R(.8, 2.2).toFixed(1)}" fill="#dfeadf" opacity="${R(.3, .9).toFixed(2)}"/>`;
  const bulb = (x, y, c, i) => `<circle cx="${x}" cy="${y}" r="74" fill="url(#b${i})"/><circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`;
  const sign = (x, y, w, t, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0l${w} -3l3 42l-${w + 5} 2z" fill="#17201c"/><text x="${w / 2}" y="31" text-anchor="middle" font-family="Londrina Solid, Impact, sans-serif" font-size="29" fill="#f7f1e3">${t}</text></g>`;
  const glows = ["#2bff8f", "#ff3d3d", "#ff4fb4", "#ffcf70"];
  $("night").innerHTML = `<svg viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice"><defs>${glows.map((c, i) => `<radialGradient id="b${i}"><stop offset="0" stop-color="${c}" stop-opacity=".62"/><stop offset=".4" stop-color="${c}" stop-opacity=".16"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("")}<linearGradient id="sk" x2="0" y2="1"><stop stop-color="#0a1a24"/><stop offset="1" stop-color="#1d4038"/></linearGradient><radialGradient id="in" cx=".5" cy=".72" r=".7"><stop stop-color="#ffd485"/><stop offset=".5" stop-color="#e58a34"/><stop offset="1" stop-color="#6d2d11"/></radialGradient><linearGradient id="gr" x2="0" y2="1"><stop stop-color="#5a2a15"/><stop offset="1" stop-color="#0b1310"/></linearGradient></defs>
    <path fill="url(#sk)" d="M0 0h1600v520H0z"/>${stars}
    <path d="M118 420c4-70 12-138 44-176 40-26 158-32 216-10 36 32 46 108 62 186z" fill="#13291f"/><path d="M162 244c40-26 158-32 216-10l8 14c-70-14-160-14-232 8z" fill="#1b3a2a"/>
    ${tree(60, 520, 1, "#0f241b")}${tree(500, 520, .82, "#112a1f")}${tree(1420, 520, 1.1, "#0f241b")}${tree(1560, 520, .9, "#0c1d16")}
    <path d="M0 500c300-22 700-12 1600 0v100H0z" fill="url(#gr)"/>
    <g fill="#0a1711"><path d="M236 496c-4-40 2-78 34-92 34-14 84-12 104 10 10-14 34-16 44 0 8 14 6 34 2 46 0 20 4 34 14 38-14 6-28-4-28-24-6 2-14 0-18-6-2 10-4 18-4 28h-22l-4-34c-20 6-42 6-58 0l-4 34h-24c0-14-4-24-10-34-6 10-8 22-6 34z"/><path d="M240 420c-10 14-12 34-10 52" stroke="#0a1711" stroke-width="5" fill="none"/></g>
    <path d="M820 340h420l-10 170H828z" fill="#3a1c0e"/><path d="M842 346h374v152H842z" fill="url(#in)"/>
    <g fill="#2a1108"><path d="M900 498v-46h270v46z"/><path d="M934 452c-14-26 62-26 48 0zM1010 452c-18-34 78-34 60 0zM1100 452c-12-22 54-22 42 0z" fill="#7a3417"/><path d="M1034 420c-4-10 6-14 2-26" stroke="#ffe9c4" stroke-width="4" fill="none" opacity=".6"/></g>${slats}<path d="M842 418h374" stroke="#2c160b" stroke-width="8"/>
    <g stroke-linecap="round">${thatch}</g><path d="M760 320L1000 150l70-6 232 174-24 12-240-26-250 26z" fill="#5d4122"/><path d="M760 320L1000 150l70-6-90 168-200 18z" fill="#7a5830"/><g stroke="#3f2a14" stroke-width="4" opacity=".7"><path d="M800 312l216-156M860 310l172-156M930 306l116-154M1090 306l-22-154M1160 310l-86-156M1230 314l-150-160"/></g>
    <path d="M684 520V262" stroke="#3b2110" stroke-width="16"/>${sign(584, 268, 206, "Kaluwara", -3)}${sign(602, 322, 196, "Rice and curry", 2)}${sign(590, 376, 212, "Cooking class", -2)}
    <g fill="none" stroke-linecap="round">${fern}</g>
    <path d="M684 250q170 90 330-90M1070 150q120 170 330 60" stroke="#0a120e" stroke-width="3" fill="none"/>${bulb(724, 268, glows[0], 0)}${bulb(846, 278, glows[1], 1)}${bulb(948, 226, glows[2], 2)}${bulb(1128, 218, glows[1], 1)}${bulb(1226, 268, glows[0], 0)}${bulb(1332, 252, glows[3], 3)}</svg>`;
})();
