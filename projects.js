const drawings = [
  `<g fill="none" stroke="#858c92" stroke-width="1" opacity=".34">${Array.from({ length: 19 }, (_, i) => '<path d="M' + i * 24 + " 0v260M0 " + i * 24 + 'h440"/>').join("")}</g><g stroke="#fa7935" fill="none" stroke-width="2.5"><path d="M0 80h38V42h32v38h67V42h32v38h33V42h64v38h32V42h33v38h34V42h32v38h43"/><path d="M0 212h50v-30h60v30h32v-30h32v30h86v-30h32v30h32v-30h60v30h56" opacity=".5"/></g><text x="220" y="142" fill="white" text-anchor="middle" font-family="monospace" font-size="28">CMD,0.75,-12.5<tspan fill="#fa7935">_</tspan></text>`,
  `<g fill="none" stroke="#d8fae1" stroke-width="1.5" opacity=".8"><rect x="24" y="17" width="392" height="228"/><path d="M220 17v228M24 65h65v132H24M416 65h-65v132h65M24 102h23v58H24M416 102h-23v58h23"/><circle cx="220" cy="131" r="38"/></g><path d="M110 63 178 129 119 199 291 177 319 74Z" fill="#baef9677" stroke="white" stroke-dasharray="6 5" stroke-width="2"/>${[
    [110, 63],
    [178, 129],
    [119, 199],
    [291, 177],
    [319, 74],
    [85, 128],
    [217, 85],
    [249, 165],
    [359, 128],
    [192, 213],
  ]
    .map(
      ([x, y], i) =>
        `<circle cx="${x}" cy="${y}" r="8" fill="${i < 5 ? "#fff" : "#ff8b42"}" stroke="#193e30" stroke-width="2"/>`,
    )
    .join("")}`,
  `<g transform="translate(220 131) rotate(-18)">${[0, 90, 180, 270].map((a) => `<g transform="rotate(${a})" stroke="#6863a7" fill="none" stroke-width="2">${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 14 - 56} -60v-30l${(i - 4) * 9} -30v-36"/><rect x="${i * 14 - 60}" y="-84" width="8" height="22" fill="#fff"/>`).join("")}</g>`).join("")}<rect x="-70" y="-70" width="140" height="140" rx="7" fill="#292838"/><rect x="-61" y="-61" width="122" height="122" rx="4" fill="#393949" stroke="#77768a"/><circle cx="-49" cy="-49" r="4" fill="#ccc"/><text fill="white" text-anchor="middle" y="5" font-family="monospace" font-size="26">ALU</text><text fill="#dad9fb" text-anchor="middle" y="28" font-family="monospace" font-size="14">4 BIT</text></g>`,
  `<text x="220" y="168" text-anchor="middle" font-size="128" font-family="monospace" fill="#ff8047">59</text><path fill="none" stroke="#ff8047" stroke-width="3" d="M40 210h60v-25h62v25h62v-25h62v25h62v-25h52"/>`,
  `<g fill="#ffffff88" stroke="#357283" stroke-width="2"><path d="M189 34h62v21h-62zM193 55v30c0 24-34 28-34 58v74q0 10 10 10h102q10 0 10-10v-74c0-30-34-34-34-58V55z"/><path d="M202 55v30c0 29-34 33-34 58v74h104v-74c0-25-34-29-34-58V55zM144 34h152M144 227h152M311 34v193M303 34h16M303 227h16M220 10v240" stroke-dasharray="5 4" fill="none"/></g>`,
];
const projects = [
  [
    "Robotics",
    "Ackermann Lab",
    "C++ · Arduino · CMake",
    "#22272c",
    "A physical Ackermann platform with independently demonstrated drive motor and PWM steering control.",
    "I wrote C++ code to constrain and serialize vehicle commands, then developed an Arduino motor-control sketch that communicates with the four-channel encoder motor driver over I²C. The sketch uses reusable register writes, startup checks and bounded stop-command retries.",
    "On December 21, the vehicle moved forward and stopped after approximately one second. On December 23, I demonstrated independent steering actuation using serial commands and an external UBEC, measured at 6.07–6.08 V with no load. Steering calibration, wiring/current validation, combined driving and steering, Raspberry Pi integration, and obstacle detection remain pending.",
    "ackermann-lab-",
  ],
  [
    "Software",
    "FootballVision",
    "C++ · Computer vision",
    "#267353",
    "A desktop tool for studying player movement and team shape.",
    "I wanted to see how much space a team leaves between players as a play develops. I built tools to track players, highlight zones and draw shapes over match footage.",
    "The repository includes video demos and a screenshot of the desktop interface. The pitch illustration here shows the idea.",
    "footballvision",
  ],
  [
    "Hardware",
    "4-bit ALU",
    "VHDL · Quartus Prime · ModelSim",
    "#d8d6f6",
    "Arithmetic and logic operations for a Cyclone V FPGA.",
    "I designed an arithmetic logic unit with two four-bit operands and a three-bit operation selector. Changing the selector lets the same interface handle different operations.",
    "I used Quartus Prime for the design and ModelSim to examine the result and flags in simulation.",
    "Alu_impl",
  ],
  [
    "Hardware",
    "Modulo-60 counter",
    "Digital logic · BCD",
    "#302822",
    "A two-digit digital counter that rolls over after 59.",
    "I used binary-coded decimal to represent the tens and ones separately. The ones digit cycles through 0–9 while the tens digit only needs 0–5.",
    "The key boundary is 59. On the next count, both digits need to return to zero together.",
    "modulo60-bcd-counter",
  ],
  [
    "CAD",
    "Bottle and brick studies",
    "Autodesk Fusion · CAD",
    "#dbeff2",
    "Two introductory models exploring dimensions and wall thickness.",
    "I modeled a studded brick and a glass bottle while learning Fusion. For the bottle, I calibrated a reference image against a known dimension and used Shell to hollow the body through the mouth.",
    "The brick gave me practice extruding profiles and rounding edges with fillets. The bottle diagram is illustrative.",
    "",
  ],
];
const $ = (s) => document.querySelector(s),
  modal = $("dialog");
function show(i) {
  const [category, title, tools, color, summary, first, last, repo] =
    projects[i];
  $("#title").textContent = title;
  $("dialog .meta").textContent = tools;
  $("#details").innerHTML =
    "<p>" +
    first +
    "</p>" +
    (i === 0
      ? `<section class="prototype-demo steering-demo" aria-label="Physical steering test"><div class="meta">December 23, 2026 · Hardware test</div><h3>First independent steering test</h3><video controls playsinline preload="metadata" poster="ackermann-steering-side.jpg" aria-label="Ackermann prototype steering demonstration"><source src="ackermann-steering-test.mp4" type="video/mp4">Your browser does not support video playback.</video><p>Actual prototype footage: Arduino serial-controlled steering. The UBEC measured 6.07–6.08 V with no load; mechanical calibration and power wiring validation are ongoing.</p><div class="prototype-gallery"><a href="ackermann-steering-side.jpg" target="_blank" rel="noopener"><img src="ackermann-steering-side.jpg" alt="Side view of the assembled Ackermann prototype" loading="lazy"></a><a href="ackermann-steering-front.jpg" target="_blank" rel="noopener"><img src="ackermann-steering-front.jpg" alt="Front view of the steering linkage and wheels" loading="lazy"></a><a href="ackermann-steering-power.jpg" target="_blank" rel="noopener"><img src="ackermann-steering-power.jpg" alt="UBEC and motor driver on the electronics test bench" loading="lazy"></a></div></section><section class="prototype-demo" aria-label="Physical prototype test"><div class="meta">December 21, 2026 · Hardware test</div><h3>First independent motor-control test</h3><video controls playsinline preload="metadata" aria-label="Ackermann prototype motor-control demonstration"><source src="ackermann-motor-test.mp4" type="video/mp4">Your browser does not support video playback.</video><p>Actual prototype footage: forward movement followed by a stop.</p></section><div class="demo"><strong>Command simulator</strong><label>Speed<input type="range" min="-1" max="1" step=".01" value=".75"></label><label>Steering (°)<input type="range" min="-25" max="25" step=".5" value="-12.5"></label><code aria-live="polite"></code></div>`
      : "") +
    "<p>" +
    last +
    "</p>" +
    (repo
      ? '<a class="cta" href="https://github.com/Brighht/' +
        repo +
        '">View on GitHub</a>'
      : "");
  if (!i) {
    const inputs = [...document.querySelectorAll(".demo input")];
    const update = () =>
      ($(".demo code").textContent =
        "CMD," + inputs.map((x) => Number(x.value)).join(",") + "\\n");
    inputs.forEach((x) => (x.oninput = update));
    update();
  }
  modal.showModal();
}
$(".close").onclick = () => modal.close();
modal.addEventListener("close", () => modal.querySelectorAll("video").forEach(video => video.pause()));
modal.onclick = (e) => {
  if (e.target === modal && !modal.matches(":hover")) modal.close();
};
projects.forEach(([cat, title, tools, color, summary], i) => {
  let b = document.createElement("button");
  b.className = "card";
  b.dataset.cat = cat;
  b.innerHTML = `<div class="art" style="background:${color}"><svg aria-hidden="true" viewBox="0 0 440 262">${drawings[i]}</svg></div><div class="meta">${tools}</div><h3>${title}</h3><p>${summary}</p>`;
  b.onclick = () => show(i);
  $(".grid").append(b);
});
for (const cat of ["All", "Robotics", "Hardware", "Software", "CAD"]) {
  let b = document.createElement("button");
  b.textContent = cat;
  b.setAttribute("aria-pressed", cat === "All");
  b.onclick = () => {
    document
      .querySelectorAll(".filters button")
      .forEach((x) => x.setAttribute("aria-pressed", x === b));
    document
      .querySelectorAll(".card")
      .forEach((x) => (x.hidden = cat !== "All" && cat !== x.dataset.cat));
  };
  $(".filters").append(b);
}
