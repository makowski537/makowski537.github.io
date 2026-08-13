const projects = {
  rf: {
    number: "01",
    kind: "INTEGRATED CIRCUIT DESIGN / RFIC",
    title: "Optimization-driven<br><i>RF receiver.</i>",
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
  wearable: {
    number: "02",
    kind: "EMBEDDED HARDWARE / PCB DESIGN",
    title: "Wearable posture<br><i>sensor node.</i>",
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
      { src: "NRFSchemPossture.png", alt: "nRF54L15 module and debug-interface schematic for the posture sensor node", caption: "Controller sheet connecting the nRF54L15 module to the IMU, SWD debug header, status LED, reset, interrupt, and rail decoupling." },
      { src: "SensorsSchemPosture.png", alt: "BNO055 inertial-sensor schematic for the posture sensor node", caption: "BNO055 interface with I2C pull-ups, address and boot configuration, reset control, interrupt output, and local decoupling." },
      { src: "PosturePCB.png", alt: "PCB layout view of the posture sensor node", caption: "Board-layout view showing the sensor-node routing, module footprint, test points, headers, and mechanical outline." },
      { src: "PosturePCB_Render(missing_ICs).png", alt: "Three-dimensional render of the posture sensor PCB", caption: "Three-dimensional PCB render. Several IC package models are absent from this CAD view, so their footprints appear unpopulated." }
    ],
    note: "The custom nRF-based board was designed as the target hardware. The functional system prototype used ESP32/BNO055 nodes after nRF SoM shipping delays."
  },
  neural: {
    number: "03",
    kind: "ANALOG / MIXED-SIGNAL RESEARCH",
    title: "Spike-sorting<br><i>analog front end.</i>",
    overview: "Researched hardware-efficient real-time spike sorting and translated the selected detection and feature-extraction path into circuit-level analog front-end studies.",
    facts: [
      ["APPLICATION", "Neural spike sorting"], ["DETECTION", "Nonlinear energy operator"], ["FEATURE METHOD", "Peak-FSDE"],
      ["CIRCUIT BLOCKS", "Filter / derivative / peaks"], ["TOOLS", "LTspice / Cadence Virtuoso"], ["STAGE", "Circuit-level research prototype"]
    ],
    points: [
      "Compared wavelet, PCA, and geometric feature-extraction approaches and selected FSDE for its compact derivative-extrema representation.",
      "Retained nonlinear-energy detection as the front-end spike detector and investigated clustering approaches for the downstream architecture.",
      "Designed and simulated bandpass, differentiator, peak-detector, and comparator-oriented circuit blocks supporting amplitude and peak-FSDE features.",
      "Mapped the intended analog signal chain from bandpass filtering through differentiation and positive/negative peak capture to comparator-based thresholding."
    ],
    images: [
      { src: "image(2).png", alt: "LTspice bandpass-filter circuit", caption: "LTspice circuit study for the bandpass-filter stage preceding spike-feature extraction." },
      { src: "image(1).png", alt: "LTspice maximum peak-detector circuit", caption: "Maximum peak-detector circuit used to explore positive extrema for FSDE-style features." },
      { src: "image.png", alt: "LTspice minimum peak-detector circuit", caption: "Minimum peak-detector circuit used to explore negative extrema." },
      { src: "image(3).png", alt: "LTspice differentiator circuit", caption: "One candidate practical differentiator topology evaluated during the circuit study." }
    ],
    note: "This project is presented as research and circuit-level simulation. No end-to-end classification accuracy or integrated-system metric is claimed."
  },
  mumax: {
    number: "04",
    kind: "SEMICONDUCTOR DEVICES / MICROMAGNETICS",
    title: "Zero-field SOT<br><i>switching model.</i>",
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
  cheby: {
    number: "05",
    kind: "MICROWAVE DESIGN / PHYSICAL IMPLEMENTATION",
    title: "Chebyshev<br><i>microstrip match.</i>",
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
      { src: "ADS_Proj2_Cheby.png", alt: "ADS circuit model of the two-section Chebyshev transformer", caption: "ADS microstrip model of the two-section transformer, including curved transitions, substrate definition, 200 Ω load, and grounding via." },
      { src: "SchSim_Proj2.png", alt: "Circuit-level simulated input reflection of the Chebyshev transformer", caption: "Circuit-level ADS S11 response used as the pre-EM reference for the synthesized microstrip network." },
      { src: "Layout_Proj2_Cheby.png", alt: "Momentum layout of the meandered Chebyshev transformer", caption: "Final meandered physical layout used for Momentum electromagnetic simulation." },
      { src: "MomentumSim_Proj2.png", alt: "Momentum electromagnetic input-reflection response of the Chebyshev transformer", caption: "Momentum EM S11 response after physical implementation, showing the minimum shifted to roughly 1.8 GHz and the response reshaped by layout parasitics." }
    ],
    note: "Co-designed course project. Reported performance is simulation-based; no fabricated measurement is claimed."
  }
};

const dialog = document.querySelector("#case-study");
const closeButton = document.querySelector(".close-case");
let lastTrigger = null;

const escapeHtml = value => value.replace(/[&<>'"]/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", "\"": "&quot;"
})[character]);

const populateCase = project => {
  document.querySelector("#case-index").textContent = `${project.number} / CASE STUDY`;
  document.querySelector("#case-kind").textContent = project.kind;
  document.querySelector("#case-title").innerHTML = project.title;
  document.querySelector("#case-overview").textContent = project.overview;
  document.querySelector("#case-facts").innerHTML = project.facts
    .map(([label, value]) => `<div><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`)
    .join("");
  document.querySelector("#case-points").innerHTML = project.points
    .map(point => `<li>${escapeHtml(point)}</li>`)
    .join("");
  document.querySelector("#case-gallery").innerHTML = project.images
    .map((item, index) => `
      <figure class="case-figure ${project.images.length === 1 ? "case-figure-single" : ""}">
        <button class="figure-image" type="button" aria-label="Enlarge project image ${index + 1}">
          <img src="${encodeURI(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" />
        </button>
        <figcaption><span>${String(index + 1).padStart(2, "0")}</span>${escapeHtml(item.caption)}</figcaption>
      </figure>`)
    .join("");
  document.querySelector("#case-note").textContent = project.note;
};

const openCase = card => {
  lastTrigger = card;
  populateCase(projects[card.dataset.project]);
  dialog.showModal();
  document.body.classList.add("dialog-open");
  dialog.scrollTop = 0;
};

const closeCase = () => {
  dialog.close();
  document.body.classList.remove("dialog-open");
  lastTrigger?.focus();
};

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("click", () => openCase(card));
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCase(card);
    }
  });
});

closeButton.addEventListener("click", closeCase);
dialog.addEventListener("click", event => {
  if (event.target === dialog) closeCase();
});
dialog.addEventListener("cancel", event => {
  const expandedImage = dialog.querySelector(".figure-image.is-expanded");
  if (!expandedImage) return;
  event.preventDefault();
  expandedImage.classList.remove("is-expanded");
  expandedImage.setAttribute("aria-label", "Enlarge project image");
  expandedImage.focus();
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !dialog.open) return;
  const expandedImage = dialog.querySelector(".figure-image.is-expanded");
  event.preventDefault();
  event.stopImmediatePropagation();
  if (!expandedImage) {
    closeCase();
    return;
  }
  expandedImage.classList.remove("is-expanded");
  expandedImage.setAttribute("aria-label", "Enlarge project image");
  expandedImage.focus();
}, true);
dialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  dialog.querySelectorAll(".figure-image.is-expanded").forEach(button => button.classList.remove("is-expanded"));
});

dialog.addEventListener("click", event => {
  const imageButton = event.target.closest(".figure-image");
  if (!imageButton) return;
  imageButton.classList.toggle("is-expanded");
  imageButton.setAttribute("aria-label", imageButton.classList.contains("is-expanded") ? "Return image to gallery" : "Enlarge project image");
});

const glow = document.querySelector(".cursor-glow");
if (glow && window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", event => {
    glow.style.transform = `translate(${event.clientX - 180}px, ${event.clientY - 180}px)`;
  }, { passive: true });
}
