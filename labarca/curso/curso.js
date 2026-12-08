// Ejercicios interactivos de boyas IALA B (aula de muestra)
(() => {
  const C = { red: "#E0312B", green: "#1FA35A", black: "#121212", yellow: "#F7C500", white: "#F7F7F2", blue: "#1E5FD6" };
  const L = { r: "#FF4436", g: "#2BFF8A", w: "#FFFFFF", y: "#FFD21F", b: "#4D8DFF" };
  const rep = (n, on, off) => Array.from({ length: n }).flatMap(() => [[ "w", on ], [null, off]]);
  const PAT = {
    Q: [["w", .35], [null, .65]], Q3: rep(3, .35, .65).concat([[null, 7]]), Q6: rep(6, .35, .65).concat([["w", 2], [null, 7]]),
    Q9: rep(9, .35, .65).concat([[null, 6]]), Fl2: [["w", .45], [null, .8], ["w", .45], [null, 3.3]],
    FlR: [["r", .55], [null, 2.45]], FlG: [["g", .55], [null, 2.45]],
    F21R: [["r", .5], [null, .8], ["r", .5], [null, 1.7], ["r", .5], [null, 5]], F21G: [["g", .5], [null, .8], ["g", .5], [null, 1.7], ["g", .5], [null, 5]],
    MoA: [["w", .45], [null, .6], ["w", 1.5], [null, 4.5]], FlY: [["y", .7], [null, 2.8]], AlBY: [["b", 1], [null, .35], ["y", 1], [null, .35]],
  };
  const B = {
    "lat-r": { n: "Lateral roja (de estribor)", bands: [["red", 1]], top: "cone", pat: "FlR", why: "Roja con cono: entrando a puerto la dejás a estribor." },
    "lat-g": { n: "Lateral verde (de babor)", bands: [["green", 1]], top: "cyl", pat: "FlG", why: "Verde con cilindro: entrando a puerto la dejás a babor." },
    "bif-r": { n: "Bifurcación, preferido a babor", bands: [["red", .38], ["green", .26], ["red", .36]], top: "cone", pat: "F21R", why: "Roja con franja verde: el canal preferido está del lado de las verdes, a babor. De noche, 2 + 1 rojos." },
    "bif-g": { n: "Bifurcación, preferido a estribor", bands: [["green", .38], ["red", .26], ["green", .36]], top: "cyl", pat: "F21G", why: "Verde con franja roja: el preferido está del lado de las rojas, a estribor. De noche, 2 + 1 verdes." },
    N: { n: "Cardinal norte", bands: [["black", .5], ["yellow", .5]], top: "N", pat: "Q", why: "Conos para arriba, negro arriba. De noche destella sin parar (las 12 del reloj)." },
    E: { n: "Cardinal este", bands: [["black", .34], ["yellow", .32], ["black", .34]], top: "E", pat: "Q3", why: "Conos base con base, como un rombo. De noche, 3 destellos (las 3 del reloj)." },
    S: { n: "Cardinal sur", bands: [["yellow", .5], ["black", .5]], top: "S", pat: "Q6", why: "Conos para abajo, negro abajo. De noche, 6 destellos y uno largo (las 6)." },
    W: { n: "Cardinal oeste", bands: [["yellow", .34], ["black", .32], ["yellow", .34]], top: "W", pat: "Q9", why: "Conos punta con punta, como una copa. De noche, 9 destellos (las 9)." },
    ais: { n: "Peligro aislado", bands: [["black", .36], ["red", .28], ["black", .36]], top: "2sph", pat: "Fl2", why: "Negra con franja roja y dos esferas. De noche, luz blanca con 2 destellos. La rodeás con margen." },
    seg: { n: "Aguas seguras", vert: ["red", "white", "red", "white", "red", "white"], top: "sphR", pat: "MoA", why: "Franjas verticales rojas y blancas con una esfera roja. Marca dónde empieza o termina el canal." },
    esp: { n: "Especial", bands: [["yellow", 1]], top: "X", pat: "FlY", why: "Toda amarilla con una X. De noche, luz amarilla. Marca zonas: regatas, buceo, cables." },
    nue: { n: "Nuevo peligro", vert: ["blue", "yellow", "blue", "yellow", "blue", "yellow", "blue", "yellow"], top: "cross", pat: "AlBY", why: "Azul y amarilla con una cruz. De noche alterna azul y amarillo. Es temporal." },
  };
  const NIGHT_LABEL = { Q: "Luz blanca", Q3: "Luz blanca", Q6: "Luz blanca", Q9: "Luz blanca", Fl2: "Luz blanca", MoA: "Luz blanca", FlR: "Luz roja", FlG: "Luz verde", F21R: "Luz roja", F21G: "Luz verde", FlY: "Luz amarilla", AlBY: "Luz azul y amarilla" };
  const cone = (y, up, c) => up ? `<path d="M0 ${y - 26} L28 ${y + 20} L-28 ${y + 20}Z" fill="${c}"/>` : `<path d="M0 ${y + 26} L28 ${y - 20} L-28 ${y - 20}Z" fill="${c}"/>`;
  function topmark(t) {
    const k = C.black;
    return { cone: cone(-300, true, C.red), cyl: `<rect x="-22" y="-330" width="44" height="58" rx="3" fill="${C.green}"/>`,
      N: cone(-340, true, k) + cone(-288, true, k), S: cone(-338, false, k) + cone(-286, false, k), E: cone(-342, true, k) + cone(-290, false, k), W: cone(-338, false, k) + cone(-292, true, k),
      "2sph": `<circle cy="-338" r="21" fill="${k}"/><circle cy="-290" r="21" fill="${k}"/>`, sphR: `<circle cy="-298" r="25" fill="${C.red}"/>`,
      X: `<g stroke="${C.yellow}" stroke-width="13" stroke-linecap="round"><line x1="-24" y1="-330" x2="24" y2="-276"/><line x1="24" y1="-330" x2="-24" y2="-276"/></g>`,
      cross: `<g stroke="${C.yellow}" stroke-width="13" stroke-linecap="round"><line x1="0" y1="-340" x2="0" y2="-270"/><line x1="-28" y1="-318" x2="28" y2="-318"/></g>` }[t];
  }
  const BODY = "M-62 6 L-36 -196 L36 -196 L62 6 Z";
  function buoySVG(type, night) {
    const b = B[type]; let f = "";
    if (b.vert) { const w = 128 / b.vert.length; b.vert.forEach((c, i) => f += `<rect x="${-64 + i * w}" y="-200" width="${w + .6}" height="210" fill="${C[c]}"/>`); }
    else { let y = -196; b.bands.forEach(([c, p]) => { const h = 202 * p; f += `<rect x="-70" y="${y}" width="140" height="${h + .6}" fill="${C[c]}"/>`; y += h; }); }
    return `<g class="bob"><g style="filter:${night ? "brightness(.07)" : "none"}">
      <ellipse cx="0" cy="8" rx="86" ry="15" fill="#000" opacity=".35"/>
      <g clip-path="url(#bc)">${f}<rect x="-70" y="-200" width="140" height="210" fill="url(#shd)"/></g>
      <path d="${BODY}" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="3"/>
      <rect x="-30" y="-214" width="60" height="18" rx="4" fill="#2A2F35"/><rect x="-13" y="-246" width="26" height="32" rx="6" fill="#3A4048"/>
      <line x1="0" y1="-246" x2="0" y2="-272" stroke="#2A2F35" stroke-width="7"/>${topmark(b.top)}</g>
      <circle id="halo" cx="0" cy="-232" r="200" fill="url(#gw)" opacity="0"/><ellipse id="refl" cx="0" cy="60" rx="26" ry="120" fill="url(#gw)" opacity="0"/>
      <circle id="lamp" cx="0" cy="-232" r="14" opacity="0"/></g>`;
  }
  const svg = document.getElementById("scene");
  function scene(type, o = {}) {
    const night = !!o.night;
    svg.innerHTML = `<defs>
      <clipPath id="bc"><path d="${BODY}"/></clipPath>
      <linearGradient id="shd" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${night ? '<stop offset="0" stop-color="#040B14"/><stop offset=".8" stop-color="#0B2236"/><stop offset="1" stop-color="#3A2A45"/>' : '<stop offset="0" stop-color="#5DA9E0"/><stop offset=".8" stop-color="#BFE0F2"/><stop offset="1" stop-color="#FFE2B8"/>'}</linearGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">${night ? '<stop offset="0" stop-color="#0B1E30"/><stop offset="1" stop-color="#02070D"/>' : '<stop offset="0" stop-color="#2D7FA6"/><stop offset="1" stop-color="#0D4A6B"/>'}</linearGradient>
      <radialGradient id="gw"><stop id="g0" offset="0" stop-opacity=".95"/><stop id="g1" offset=".18" stop-opacity=".5"/><stop id="g2" offset=".5" stop-opacity=".12"/><stop id="g3" offset="1" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="400" height="210" fill="url(#sky)"/><rect y="208" width="400" height="92" fill="url(#sea)"/>
    ${night ? Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 190}" r="${(i % 3) * .4 + .5}" fill="#fff" opacity="${.2 + (i % 5) * .12}"/>`).join("") : '<path d="M0 210 L0 185 Q 60 160 120 182 T 240 175 T 400 186 L400 210Z" fill="#8C7A5E" opacity=".8"/>'}
    ${o.banner ? `<g><rect x="12" y="12" rx="14" width="${o.banner.length * 8.6 + 26}" height="30" fill="rgba(6,19,31,.85)"/><text x="25" y="32" fill="#FFC46B" font-family="JetBrains Mono, monospace" font-size="13" font-weight="600">${o.banner}</text></g>` : ""}
    ${o.rose ? `<g transform="translate(350 60)" font-family="Clash Display, sans-serif" font-weight="600" font-size="14" fill="#F3EFE6" text-anchor="middle"><circle r="30" fill="rgba(6,19,31,.6)"/><path d="M0 -18 V18 M-18 0 H18" stroke="#F3EFE6" stroke-width="2"/><text y="-21">N</text><text y="31">S</text><text x="24" y="5">E</text><text x="-24" y="5">W</text></g>` : ""}
    <g transform="translate(200 262) scale(.6)">${buoySVG(type, night)}</g>`;
    state.type = type; state.night = night; state.t0 = performance.now();
  }
  const state = {};
  function lightAt(t, seq) {
    const P = seq.reduce((a, s) => a + s[1], 0); let x = t % P, acc = 0;
    for (const [c, d] of seq) { if (x < acc + d) return c ? [c, Math.min(1, Math.min(x - acc, acc + d - x) / .07)] : [null, 0]; acc += d; }
    return [null, 0];
  }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tick(now) {
    const t = (now - state.t0) / 1000, bob = svg.querySelector(".bob");
    if (bob && !reduce) bob.setAttribute("transform", `translate(0 ${Math.sin(t * 2.1) * 5}) rotate(${Math.sin(t * 1.6) * 3})`);
    const lamp = svg.querySelector("#lamp");
    if (lamp && state.type) {
      const [c, v] = state.night || state.showLight ? lightAt(t, PAT[B[state.type].pat]) : [null, 0];
      if (c) { lamp.setAttribute("fill", L[c]); ["g0", "g1", "g2", "g3"].forEach(id => svg.querySelector("#" + id).setAttribute("stop-color", L[c])); }
      lamp.setAttribute("opacity", v);
      svg.querySelector("#halo").setAttribute("opacity", v * (state.night ? 1 : .35));
      svg.querySelector("#refl").setAttribute("opacity", state.night ? v * .8 : 0);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // --- preguntas
  const $ = id => document.getElementById(id);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  let mode = "dia", score = 0, total = 0, last = null;
  function opts(correct, pool) { return shuffle([correct, ...shuffle(pool.filter(x => x !== correct)).slice(0, 3)]); }
  function newQ() {
    $("qfb").innerHTML = ""; $("qnext").hidden = true; state.showLight = false;
    let q;
    if (mode === "dia") {
      let ty; do ty = pick(Object.keys(B)); while (ty === last); last = ty;
      scene(ty); q = { text: "De día la ves así. ¿Qué boya es?", options: opts(B[ty].n, Object.values(B).map(b => b.n)), ans: B[ty].n, why: B[ty].why };
    } else if (mode === "noche") {
      let ty; do ty = pick(Object.keys(B)); while (ty === last); last = ty;
      scene(ty, { night: true });
      const same = Object.keys(B).filter(k => NIGHT_LABEL[B[k].pat] === NIGHT_LABEL[B[ty].pat]).map(k => B[k].n);
      q = { text: `De noche solo ves esto: ${NIGHT_LABEL[B[ty].pat].toLowerCase()}. Mirá el ritmo. ¿Qué boya es?`, options: shuffle([B[ty].n, ...shuffle(same.filter(x => x !== B[ty].n)).slice(0, 3), ...shuffle(Object.values(B).map(b => b.n).filter(x => !same.includes(x)))].slice(0, 4)), ans: B[ty].n, why: B[ty].why };
    } else {
      const ty = pick(["lat-r", "lat-g", "N", "S", "E", "W"]);
      if (ty.startsWith("lat")) {
        const entering = Math.random() < .6, red = ty === "lat-r";
        scene(ty, { banner: entering ? "ENTRANDO A PUERTO" : "SALIENDO DE PUERTO" });
        const ans = (red === entering) ? "A estribor" : "A babor";
        q = { text: `Vas ${entering ? "entrando a" : "saliendo de"} puerto. ¿De qué lado tiene que quedarte esta boya?`, options: ["A estribor", "A babor"], ans,
          why: `${red ? "Roja" : "Verde"} ${entering ? "entrando" : "saliendo"}: ${ans.toLowerCase()}. Entrando, rojas a estribor y verdes a babor. Saliendo, al revés.` };
      } else {
        scene(ty, { rose: true });
        const dir = { N: "Por el norte", S: "Por el sur", E: "Por el este", W: "Por el oeste" }[ty];
        q = { text: "Hay un banco de arena cerca. ¿Por dónde pasás esta boya?", options: ["Por el norte", "Por el este", "Por el sur", "Por el oeste"], ans: dir, why: `Es la ${B[ty].n.toLowerCase()}: pasás ${dir.toLowerCase()}. ${B[ty].why}` };
      }
    }
    $("qtext").textContent = q.text;
    const box = $("qopts"); box.innerHTML = "";
    q.options.forEach(o => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = o;
      b.onclick = () => {
        total++; const ok = o === q.ans; if (ok) score++;
        box.querySelectorAll("button").forEach(x => { x.disabled = true; if (x.textContent === q.ans) x.classList.add("ok"); else if (x === b) x.classList.add("bad"); });
        $("qfb").innerHTML = `<b>${ok ? "¡Bien!" : "Era: " + q.ans + "."}</b> ${q.why}`;
        $("qscore").textContent = `${score} de ${total}`; $("qnext").hidden = false; state.showLight = true; $("qnext").focus({ preventScroll: true });
      };
      box.appendChild(b);
    });
  }
  document.querySelectorAll(".modes button").forEach(b => b.onclick = () => {
    document.querySelectorAll(".modes button").forEach(x => x.setAttribute("aria-selected", x === b));
    mode = b.dataset.mode; last = null; newQ();
  });
  $("qnext").onclick = newQ;
  newQ();
})();
