const projects = {
  ota: {
    kind: "Analog IC Design",
    title: "Two-stage folded-cascode OTA",
    role: "Topology selection, transistor sizing, and Cadence simulation",
    stage: "Team project with G. Jack Son · Nominal Spectre simulation",
    overview: "Co-designed a 0.18 µm CMOS OTA for a gain-of-minus-one capacitive feedback amplifier driving 1 pF. With the common-mode buffer connected, simulated settling took 37.8 ns for an upward input step and 32.3 ns for a downward input step.",
    facts: [
      ["OPEN-LOOP DC GAIN", "90.6 dB"], ["LOOP UNITY-GAIN FREQUENCY", "33.19 MHz"],
      ["PHASE MARGIN", "77.3°"], ["BUFFERED OUTPUT NOISE", "259 µV RMS"],
      ["SUPPLY", "1.8 V"], ["CLOSED-LOOP POWER", "0.565 mW including buffer"]
    ],
    points: [
      "Compared a conventional two-stage Miller OTA, a version with pull-up assist, and a folded-cascode design under the same initial search budget.",
      "Used a PMOS-input folded cascode for first-stage gain, a common-source second stage for swing, and Miller compensation with a nulling resistor.",
      "Sized the common-mode follower and its output capacitor to limit input kickback during closed-loop steps."
    ],
    images: [
      { src: "assets/ota-schematic.png", alt: "Transistor-level schematic of the two-stage folded-cascode OTA", caption: "Labeled OTA schematic with device sizes, branch currents, and DC node voltages." },
      { src: "assets/ota-loop-gain.png", alt: "Simulated loop gain and phase versus frequency", caption: "Nominal loop response with a 33.19 MHz crossover and 77.3° phase margin." },
      { src: "assets/ota-settling-up.png", alt: "Simulated OTA response to an upward input step with the common-mode buffer", caption: "Buffered transient for an upward input step. The closed-loop output falls and settles in 37.8 ns under the project criterion." },
      { src: "assets/ota-settling-down.png", alt: "Simulated OTA response to a downward input step with the common-mode buffer", caption: "Buffered transient for a downward input step. The closed-loop output rises and settles in 32.3 ns under the project criterion." }
    ],
    report: { href: "assets/ota-presentation.pdf", label: "Presentation (PDF)" },
    note: "Results are schematic-level nominal simulations. Layout, process/voltage/temperature corners, and mismatch remain outside the validation scope."
  },
  "monte-carlo": {
    kind: "Digital VLSI / Physical Design",
    title: "Hardware-accelerated Monte Carlo",
    role: "RTL integration, controller design, verification, and physical timing closure",
    stage: "Team project · Routed FreePDK45 implementation and nominal timing analysis",
    overview: "Co-designed a fixed-point accelerator that prices European call options. At the 200 MHz timing target, the routed four-lane design completed a 1,000-trial workload in 263 cycles, equivalent to 760.5 million trials per second.",
    facts: [
      ["IMPLEMENTATIONS", "1, 2, and 4 lanes"], ["TIMING TARGET", "200 MHz (5 ns)"],
      ["FOUR-LANE SIGNAL-CELL AREA", "110,789 µm²"], ["FOUR-LANE ENERGY", "45.0 pJ/trial estimated"],
      ["FUNCTIONAL REFERENCE", "Bit-accurate Python model"], ["TIMING CONDITION", "Nominal, 1.1 V / 27 °C"]
    ],
    points: [
      "Integrated the random-number generator, Gaussian lookup, pricing datapath, and accumulator behind a configuration bus and controller.",
      "Scaled the pipeline with independent lane states, a registered reduction tree, and masking for a partial final batch.",
      "Verified RTL, mapped netlists, and routed netlists against the Python model. Used independent timing analysis to isolate setup and hold issues and contributed to closure across all three lane counts."
    ],
    images: [
      { src: "assets/monte-carlo-layout.png", alt: "Routed four-lane Monte Carlo accelerator layout with hold ECO locations", caption: "Four-lane routed implementation from the extraction and hold-closure study." },
      { src: "assets/monte-carlo-scaling.png", alt: "Area, throughput, power, and energy comparison for one, two, and four lanes", caption: "Matched 1,000-trial runs at 5 ns. Throughput is calculated from cycle counts. Power and energy are activity-based estimates." },
      { src: "assets/monte-carlo-waveform.png", alt: "Routed-netlist waveform showing zero and nonzero option payoffs", caption: "Pricing datapath outputs from a two-lane routed-netlist replay." }
    ],
    report: { href: "assets/monte-carlo-report.pdf", label: "Team technical report (PDF)" },
    note: "Team project with Chuanqi Chen, Eric Goode, and Shentong Zhong. Performance is based on simulation and nominal extracted timing. Silicon measurements and full signoff are outside the scope of the project."
  },
  "rf-receiver": {
    kind: "INTEGRATED CIRCUIT DESIGN / RFIC",
    title: "Wideband RF receiver front end",
    role: "RF circuit co-design and receiver-level optimization",
    stage: "Team project · ADS circuit simulation",
    overview: "Co-designed a 2.4–5 GHz direct-conversion receiver front end in 130 nm CMOS, treating gain, noise, matching, linearity, and power as one loaded-system design problem.",
    facts: [
      ["BANDWIDTH", "2.4–5 GHz"], ["PROCESS", "130 nm CMOS"], ["CONVERSION GAIN", "27.1 dB"],
      ["NOISE FIGURE", "2.4 dB"], ["IIP3", "−19.68 dBm"], ["POWER", "54 mW"]
    ],
    points: [
      "Co-designed a cascode resistive-feedback LNA, common-source/common-gate active balun, differential driver, and tail-less double-balanced Gilbert mixers.",
      "Developed a Pareto-aware Combined-and-Balance cost function to keep competing and temporarily unreachable receiver targets useful during optimization.",
      "Used genetic global exploration followed by gradient refinement and perturbed restarts to search a highly coupled design space.",
      "Closed the final receiver-level IIP3 miss by exposing mixer variables through the system hierarchy and optimizing them under the true loaded cascade."
    ],
    images: [
      { src: "SYSTEM.png", alt: "ADS schematic of the integrated direct-conversion RF receiver", caption: "Integrated receiver-level ADS testbench used to evaluate the loaded cascade." },
      { src: "starting_lna_1.png", alt: "ADS transistor-level schematic of the receiver low-noise amplifier", caption: "Transistor-level ADS schematic used to develop and optimize the receiver’s cascode resistive-feedback LNA." },
      { src: "MIXER.png", alt: "ADS transistor-level schematic of the receiver mixer", caption: "Transistor-level tail-less double-balanced Gilbert mixer used in the differential direct-conversion branches." },
      { src: "CGvsFreq_graph.png", alt: "Conversion gain plotted versus RF frequency", caption: "Differential conversion gain across RF frequency; the saved sweep shows 28.6 dB at 2.4 GHz and 27.3 dB at 5 GHz." },
      { src: "MATHCING_graph.png", alt: "Receiver input return loss plotted versus frequency", caption: "Receiver input-matching sweep, with the saved result remaining below approximately −12.5 dB from 1 to 6 GHz." },
      { src: "IIP3.png", alt: "ADS two-tone harmonic-balance testbench for IIP3", caption: "Two-tone harmonic-balance testbench used for receiver-level IIP3 evaluation." }
    ],
    note: "Co-designed academic RFIC project. Reported performance is based on circuit simulation in Keysight ADS."
  },
  "posture-sensor": {
    kind: "EMBEDDED HARDWARE / PCB DESIGN",
    title: "Wearable posture sensor node",
    role: "Sensor-node schematic, component selection, and PCB layout",
    stage: "Custom PCB design · Separate functional system prototype",
    overview: "Designed the custom sensor-node hardware for a distributed wearable posture-detection system, from component selection and interfaces through a four-layer PCB and design-for-manufacture review.",
    facts: [
      ["ARCHITECTURE", "Distributed body-area network"], ["PCB", "4-layer custom board"], ["TARGET MCU", "nRF54L15 SoM"],
      ["SENSOR", "BNO055 9-axis IMU"], ["SYSTEM RATE", "≥25 Hz target"], ["ROLE", "Sensor-node hardware"]
    ],
    points: [
      "Designed the complete sensor-node schematic and four-layer PCB around the Nordic nRF54L15 SoM and Bosch BNO055 IMU.",
      "Owned component selection, power and digital interfaces, test access, schematic capture, and physical layout for the custom node.",
      "Supported a hierarchical network architecture in which leaf sensors report to a primary controller for synchronization and one phone-facing BLE stream.",
      "Reviewed the design for assembly and coordinated electrical interfaces with embedded, power, and mechanical teammates."
    ],
    images: [
      { src: "PosturePCB_Render(missing_ICs).png", alt: "Three-dimensional render of the posture sensor PCB", caption: "CAD render of the target sensor node. Several IC packages are absent from the available 3D models." },
      { src: "NRFSchemPossture.png", alt: "nRF54L15 module and debug-interface schematic for the posture sensor node", caption: "Controller sheet connecting the nRF54L15 module to the IMU, SWD debug header, status LED, reset, interrupt, and rail decoupling." },
      { src: "SensorsSchemPosture.png", alt: "BNO055 inertial-sensor schematic for the posture sensor node", caption: "BNO055 interface with I2C pull-ups, address and boot configuration, reset control, interrupt output, and local decoupling." },
      { src: "PosturePCB.png", alt: "PCB layout view of the posture sensor node", caption: "Board-layout view showing the sensor-node routing, module footprint, test points, headers, and mechanical outline." }
    ],
    note: "The custom nRF-based board was designed as the target hardware. The functional system prototype used ESP32/BNO055 nodes after nRF SoM shipping delays."
  },
  "neural-spikes": {
    kind: "Mixed-Signal Research",
    title: "Neural spike feature extraction",
    role: "System design, mixed-signal PCB development, embedded integration, and bench verification",
    stage: "Evaluation PCB in assembly · Standalone MCU bench test completed",
    overview: "Developing a four-channel neural interface that divides spike detection and feature extraction between analog circuitry and firmware. A separate nRF52832 bench run sustained about 100 ksample/s aggregate for 65 seconds with zero reported buffer or event drops under a synthetic processing workload.",
    facts: [
      ["PROCESSING SPLIT", "1 analog path / 3 digital paths"], ["EVALUATION PCB", "2 layers, 100 × 80 mm"],
      ["ACQUISITION", "5 ADC inputs at ~20 ksample/s each"], ["MCU", "nRF52832 Feather"],
      ["ANALOG FEATURES", "Spike peak and first/second derivative extrema"], ["PCB CHECKS", "0 recorded ERC or DRC violations"]
    ],
    points: [
      "Drove the analog/MCU partition, evaluation-board requirements, and readout interface, using AI-assisted CAD and firmware development.",
      "Developed the evaluation platform with four analog front ends, one analog adaptive-threshold and feature-capture path, and a removable MCU for digital processing.",
      "Bench-tested DMA acquisition and firmware processing on the standalone Feather. The test injected synthetic signals after ADC capture."
    ],
    images: [
      { src: "assets/neural-eval-board.png", alt: "KiCad render of the four-channel neural spike evaluation PCB", caption: "KiCad render of the routed evaluation PCB. Lab assembly is in progress." },
      { src: "assets/neural-feature-capture.png", alt: "LTspice waveforms showing threshold crossing and five analog features", caption: "Nominal LTspice simulation of threshold-triggered feature capture with idealized control and readout." }
    ],
    note: "The acquisition benchmark used a standalone MCU and a synthetic workload. Integrated PCB characterization and live sorting validation are pending."
  },
  "kerr-broadening": {
    kind: "Nonlinear Photonics",
    title: "Kerr spectral broadening",
    role: "Numerical modeling, solver verification, and comparison with published results",
    stage: "Course project · Numerical replication study",
    overview: "Modeled a Gaussian pulse in a 5 mm AlGaAs-on-insulator waveguide with a split-step Fourier solver. The baseline reached a 30.17 nm spectral span at −20 dB, compared with about 26.45 nm from the digitized published simulation.",
    facts: [
      ["WAVEGUIDE CORE", "400 × 600 nm AlGaAs"], ["INPUT PEAK POWER", "5 W"],
      ["BASELINE PULSE WIDTH", "2 ps intensity FWHM"], ["ALTERNATIVE WIDTH CONVENTION", "17.93 nm span at −20 dB"]
    ],
    points: [
      "Solved the scalar nonlinear Schrödinger equation with second-order dispersion, Kerr nonlinearity, and propagation loss.",
      "Checked the solver against analytic reference cases and grid refinement. Measured convergence order was 2.07.",
      "Compared against the 600 nm waveguide trace in Ma et al., Fig. 2(d), using the reported coefficients and two interpretations of the stated input pulse width."
    ],
    images: [
      { src: "assets/kerr-evolution.png", alt: "Simulated pulse and spectrum evolution through the waveguide", caption: "Simulated evolution along the waveguide shows strong spectral broadening with relatively little temporal reshaping." },
      { src: "assets/kerr-validation.png", alt: "Numerical validation of the split-step solver", caption: "Numerical checks include propagation-step convergence and comparison with analytic solutions." }
    ],
    note: "Both pulse-width conventions reproduce the broadening trend. The spectral spans and lobe structure differ from the published trace."
  },
  "sot-switching": {
    kind: "SEMICONDUCTOR DEVICES / MICROMAGNETICS",
    title: "Zero-field SOT switching model",
    role: "Model construction, parameter sweeps, and comparison with experiment",
    stage: "Course project · MuMax3 simulation",
    overview: "Built a reduced MuMax3 model to investigate the qualitative mechanism behind zero-field, current-driven switching in a laterally asymmetric perpendicularly magnetized structure.",
    facts: [
      ["MODEL", "384 × 96 × 1 nm"], ["MESH", "96 × 24 × 1"], ["CURRENT SWEEP", "−12 to +12 mA"],
      ["Kᵤ, MID", "3.60 / 3.65 × 10⁵ J/m³"], ["STEP HOLD", "12 / 15 ns"], ["θSH", "0.60"]
    ],
    points: [
      "Represented lateral asymmetry with a twelve-region anisotropy gradient and added a reduced-anisotropy edge defect to encourage nucleation.",
      "Mapped spin-orbit torque through MuMax’s Slonczewski formalism and added a phenomenological current-dependent out-of-plane field term.",
      "Ran a four-case sweep across anisotropy and current-step hold time on a GPU compute node.",
      "Compared the result with Yu et al.’s experimental Hall loop and documented partial reversal, sloped branches, scale mismatch, and the larger effective field coefficient required by the reduced model."
    ],
    images: [
      { src: "MuMax_results.png", alt: "Four-case MuMax current sweep of smoothed average out-of-plane magnetization", caption: "Refined MuMax current sweep results for four parameter combinations, sweeping Kᵤ,mid and current-step hold time while keeping θSH = 0.60 fixed. The plotted quantity is a Hall-resistance proxy derived from the simulated average out-of-plane magnetization." },
      { src: "MoreMumax.png", alt: "Derived thresholded hysteresis-style loop from the smoothed simulated average out-of-plane magnetization", caption: "Derived hysteresis-style loop obtained by thresholding the smoothed simulated average m_z. This figure is included for visual comparison to the experimental Hall loop and is not a direct quantitative Hall-resistance prediction." }
    ],
    note: "The model reproduces qualitative near-threshold switching behavior, not the fully saturated bistable Hall loop or a direct quantitative Hall-resistance prediction."
  },
  "chebyshev-match": {
    kind: "MICROWAVE DESIGN / PHYSICAL IMPLEMENTATION",
    title: "Chebyshev microstrip match",
    role: "Transformer co-design, microstrip layout, and EM analysis",
    stage: "Team project · ADS Momentum simulation",
    overview: "Co-designed a compact two-section Chebyshev transformer matching a 50 Ω source to a 200 Ω load at 2 GHz, carrying the design from synthesis into a constrained microstrip layout and Momentum EM simulation.",
    facts: [
      ["CENTER FREQUENCY", "2 GHz"], ["IMPEDANCE MATCH", "50 Ω → 200 Ω"], ["TOPOLOGY", "N = 2 Chebyshev"],
      ["SUBSTRATE", "Rogers RT/duroid 5880"], ["FOOTPRINT", "≈23 × 23 mm"], ["FINAL EM MINIMUM", "≈−25 dB near 1.8 GHz"]
    ],
    points: [
      "Evaluated binomial and higher-order Chebyshev alternatives; rejected the N = 3 design when its high-impedance line violated the 0.5 mm fabrication-width limit.",
      "Synthesized the two quarter-wave sections and included the load’s 0.4 mm grounding via in the circuit-level model.",
      "Meandered the approximately 56 mm electrical length into the required 28 × 28 mm bounding box using curved transitions and controlled spacing.",
      "Used Momentum EM results to expose frequency shift and bandwidth reduction from bends, steps, pad loading, and via parasitics, then retuned the physical geometry."
    ],
    images: [
      { src: "Layout_Proj2_Cheby.png", alt: "Momentum layout of the meandered Chebyshev transformer", caption: "Final meandered physical layout used for Momentum electromagnetic simulation." },
      { src: "ADS_Proj2_Cheby.png", alt: "ADS circuit model of the two-section Chebyshev transformer", caption: "ADS microstrip model of the two-section transformer, including curved transitions, substrate definition, 200 Ω load, and grounding via." },
      { src: "SchSim_Proj2.png", alt: "Circuit-level simulated input reflection of the Chebyshev transformer", caption: "Circuit-level ADS S11 response used as the pre-EM reference for the synthesized microstrip network." },
      { src: "MomentumSim_Proj2.png", alt: "Momentum electromagnetic input-reflection response of the Chebyshev transformer", caption: "Momentum EM S11 response after physical implementation, showing the minimum shifted to roughly 1.8 GHz and the response reshaped by layout parasitics." }
    ],
    note: "Co-designed course project. Reported performance is simulation-based; no fabricated measurement is claimed."
  }
};

// Artwork and summaries live here. Unaltered figures live in the case studies.
const highlights = [
  {
    slug: "ota", kind: "Analog IC", title: "Folded-cascode OTA",
    summary: "A two-stage CMOS amplifier with 90.6 dB open-loop gain and 77.3° phase margin in nominal simulation."
  },
  {
    slug: "neural-spikes", kind: "Mixed-signal research", title: "Neural spike feature extraction",
    summary: "A four-channel evaluation board designed to compare analog and digital methods for extracting features from neural spikes."
  },
  {
    slug: "rf-receiver", kind: "RFIC", cover: "MIXER.png", title: "Wideband RF receiver",
    summary: "An LNA, active balun and mixer chain designed together for 2.4 to 5 GHz in 130 nm CMOS."
  },
  {
    slug: "monte-carlo", kind: "Digital VLSI", title: "Monte Carlo accelerator",
    summary: "A four-lane option-pricing accelerator. In simulation, 1,000 trials took 263 cycles at a 200 MHz timing target."
  },
  {
    slug: "posture-sensor", kind: "Embedded hardware", title: "Wearable posture sensor",
    summary: "A four-layer PCB that pairs a Nordic wireless module with a nine-axis motion sensor."
  }
];
const studies = [
  {slug: "kerr-broadening", kind: "Nonlinear photonics"},
  {slug: "chebyshev-match", kind: "Microwave design"},
  {slug: "sot-switching", kind: "Micromagnetics"}
];
const index = [...highlights, ...studies];
const number = i => String(i + 1).padStart(2, "0");
const icon = '<svg aria-hidden="true"><use href="#out"/></svg>';
const collection = document.querySelector(".collection");
collection.innerHTML = highlights.map(({slug, kind, title, summary, cover}, i) => `
  <a href="#project/${slug}" data-project="${slug}" class="item" aria-labelledby="title-${slug}">
    <div class="plate" aria-hidden="true">
      <img src="${cover || projects[slug].images[0].src}" alt="" ${i >= 2 ? 'loading="lazy"' : ""}>
    </div>
    <span class="type"><b>${number(i)}</b> ${kind}</span>
    <h3 id="title-${slug}">${title}</h3>
    <p>${summary}</p>
    ${icon}
  </a>`).join("");
document.querySelector(".index").innerHTML = studies.map(({slug, kind}) => `
  <a href="#project/${slug}" data-project="${slug}">
    <span class="type">${kind}</span><h3>${projects[slug].title}</h3>${icon}
  </a>`).join("");

const plates = document.querySelector("#plates");
plates.addEventListener("click", () => {
  const stacked = plates.getAttribute("aria-pressed") !== "true";
  plates.setAttribute("aria-pressed", stacked);
  plates.querySelector(".change span").textContent = stacked ? "Separate" : "Stack";
});

const desk = document.querySelector(".desk");
const display = document.querySelector(".scope");
const rows = [...collection.querySelectorAll(".item")];
const notes = {
  "neural-spikes": "Evaluation PCB · KiCad render",
  ota: "Transistor schematic · Detail",
  "monte-carlo": "Routed layout · FreePDK45",
  "rf-receiver": "Gilbert mixer · Detail",
  "posture-sensor": "Sensor node · CAD render"
};
const compact = matchMedia("(max-width: 780px), (hover: none)");
function showPrint(visible) {
  desk.classList.toggle("inspecting", !visible);
  display.inert = visible;
  display.setAttribute("aria-hidden", visible);
  if (visible) rows.forEach(row => row.classList.remove("shown"));
}
function inspect(i) {
  if (compact.matches) return;
  const {slug, title, summary} = highlights[i];
  display.href = "#project/" + slug;
  display.dataset.project = slug;
  display.setAttribute("aria-label", "Read project: " + title);
  display.querySelector("img").src = rows[i].querySelector("img").src;
  display.querySelector(".readout").textContent = number(i) + " / " + notes[slug];
  display.querySelector("p").textContent = summary;
  rows.forEach((row, n) => row.classList.toggle("shown", n === i));
  showPrint(false);
}
rows.forEach((row, i) => {
  row.addEventListener("pointerenter", event => {
    if (event.pointerType === "mouse") inspect(i);
  });
  row.addEventListener("focus", () => inspect(i));
});
function returnToPrint() {
  showPrint(true);
  plates.focus({preventScroll:true});
}
desk.querySelector(".restore").addEventListener("click", returnToPrint);
compact.addEventListener("change", () => showPrint(true));
desk.addEventListener("pointerleave", () => {
  if (!desk.querySelector(":focus-visible")) showPrint(true);
});
desk.addEventListener("focusout", event => {
  // Hiding the focused stack on pointer entry also emits focusout.
  if (!event.relatedTarget && desk.matches(":hover")) return;
  if (!desk.contains(event.relatedTarget)) showPrint(true);
});
desk.addEventListener("keydown", event => {
  if (event.key === "Escape" && desk.classList.contains("inspecting")) returnToPrint();
});

const projectDialog = document.querySelector(".case");
const viewer = document.querySelector(".viewer");
const article = projectDialog.querySelector("article");
const back = document.querySelector(".back");
const homeTitle = document.title;
const projectHash = "#project/";
let current = -1;
let opener;
const escapeHtml = value => value.replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function figure({src, alt, caption}, i) {
  return `<figure>
    <button class="expand" type="button" data-image="${i}" aria-label="Enlarge: ${escapeHtml(alt)}">
      <img src="${src}" alt="${escapeHtml(alt)}" ${i ? 'loading="lazy"' : ""}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M12 5v14"/></svg>
    </button>
    <figcaption><span>${number(i)}</span>${escapeHtml(caption)}</figcaption>
  </figure>`;
}

function showProject(i) {
  const {slug, kind, title} = index[i];
  const project = projects[slug];
  const {overview, stage, role, report, facts, points, images, note} = project;
  document.title = (title || project.title) + " | Tyler Haverlah";
  projectDialog.querySelector(".counter").textContent = number(i) + " / " + number(index.length - 1);
  article.innerHTML = `
    <header><p class="eyebrow">${kind}</p><h1 id="project-title">${project.title}</h1></header>
    <div class="lead">
      <div class="summary">
        <p class="status">${escapeHtml(stage)}</p>
        <p>${escapeHtml(overview)}</p>
        <h2 class="overline">My role</h2>
        <p class="role">${escapeHtml(role)}</p>
        ${report ? `<a class="report" href="${report.href}" target="_blank" rel="noopener">${report.label} ${icon}</a>` : ""}
      </div>
      ${figure(images[0], 0)}
    </div>
    <dl class="specs">${facts.map(([key, value]) =>
      `<div><dt>${escapeHtml(key)}</dt><dd>${escapeHtml(value)}</dd></div>`).join("")}
    </dl>
    <section class="decisions">
      <h2>Design decisions</h2>
      <ol>${points.map(point => `<li>${escapeHtml(point)}</li>`).join("")}</ol>
    </section>
    <section class="figures">
      <h2>Figures</h2>
      <div>${images.slice(1).map((item,n) => figure(item,n+1)).join("")}</div>
    </section>
    <aside><span class="overline">Scope</span>${escapeHtml(note)}</aside>`;
  if (!projectDialog.open) projectDialog.showModal();
  projectDialog.scrollTop = 0;
  back.focus({preventScroll:true});
}

function sync() {
  const next = index.findIndex(item => location.hash === projectHash + item.slug);
  if (next === current) return;
  if (viewer.open) viewer.close();
  current = next;
  if (current >= 0) {
    showProject(current);
    return;
  }
  document.title = homeTitle;
  projectDialog.close();
  opener?.focus({preventScroll:true});
}

document.querySelectorAll("[data-project]").forEach(link => {
  link.addEventListener("click", event => {
    if (event.button || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    opener = link;
    history.pushState({fromWork:true}, "", link.hash);
    sync();
  });
});
function closeProject() {
  if (history.state?.fromWork) return history.back();
  const destination = current < highlights.length ? "#selected-work" : "#additional-work";
  history.replaceState(null, "", destination);
  opener = document.querySelector(destination + ' [data-project]');
  sync();
  document.querySelector(destination).scrollIntoView({behavior:"instant"});
}

back.addEventListener("click", closeProject);
projectDialog.addEventListener("cancel", event => {
  event.preventDefault();
  closeProject();
});
projectDialog.querySelector(".forward").addEventListener("click", () => {
  // Browsing within the reader keeps Back a single step from the project index.
  const next = index[(current+1) % index.length];
  history.replaceState(history.state, "", projectHash + next.slug);
  sync();
});
article.addEventListener("click", event => {
  const button = event.target.closest(".expand");
  if (!button) return;
  const image = projects[index[current].slug].images[button.dataset.image];
  const full = viewer.querySelector("img");
  full.src = image.src;
  full.alt = image.alt;
  viewer.querySelector("figcaption").textContent = image.caption;
  viewer.showModal();
  setZoom(1);
});

const pan = viewer.querySelector(".pan");
const zoomImage = pan.querySelector("img");
const scales = [...viewer.querySelectorAll("[data-scale]")];
function setZoom(scale, position = {x: .5, y: .5}) {
  zoomImage.dataset.scale = scale;
  scales.forEach(button => button.setAttribute("aria-pressed", Number(button.dataset.scale) === scale));
  if (!zoomImage.naturalWidth) return;
  const fit = Math.min(pan.clientWidth / zoomImage.naturalWidth, pan.clientHeight / zoomImage.naturalHeight);
  zoomImage.style.width = zoomImage.naturalWidth * fit * scale + "px";
  pan.scrollLeft = position.x * zoomImage.offsetWidth - pan.clientWidth / 2;
  pan.scrollTop = position.y * zoomImage.offsetHeight - pan.clientHeight / 2;
}
zoomImage.addEventListener("load", () => setZoom(Number(zoomImage.dataset.scale)));
window.addEventListener("resize", () => {
  if (viewer.open) setZoom(Number(zoomImage.dataset.scale));
});
scales.forEach(button => button.addEventListener("click", () => setZoom(Number(button.dataset.scale))));
zoomImage.addEventListener("click", event => {
  const box = zoomImage.getBoundingClientRect();
  const scale = Number(zoomImage.dataset.scale);
  setZoom(scale === 4 ? 1 : scale * 2, {
    x: (event.clientX - box.left) / box.width,
    y: (event.clientY - box.top) / box.height
  });
});
viewer.querySelector(".dismiss").addEventListener("click", () => viewer.close());
window.addEventListener("popstate", sync);
window.addEventListener("hashchange", sync);
sync();
