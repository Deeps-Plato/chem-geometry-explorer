const BASE_VECTORS = {
  linear: [
    [1, 0, 0],
    [-1, 0, 0]
  ],
  trigonalPlanar: [
    [1, 0, 0],
    [-0.5, 0.866, 0],
    [-0.5, -0.866, 0]
  ],
  tetrahedral: [
    [1, 1, 1],
    [-1, -1, 1],
    [-1, 1, -1],
    [1, -1, -1]
  ],
  trigonalBipyramidal: [
    [0, 0, 1],
    [0, 0, -1],
    [1, 0, 0],
    [-0.5, 0.866, 0],
    [-0.5, -0.866, 0]
  ],
  octahedral: [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1]
  ]
};

const GEOMETRIES = [
  {
    id: "AX2",
    molecularGeometry: "Linear",
    electronGeometry: "Linear",
    bondAngles: "180°",
    stericNumber: 2,
    lonePairs: 0,
    description: "Two electron domains push to opposite sides.",
    examples: ["CO2", "BeCl2"],
    vectors: BASE_VECTORS.linear,
    atomIndices: [0, 1],
    lonePairIndices: []
  },
  {
    id: "AX3",
    molecularGeometry: "Trigonal Planar",
    electronGeometry: "Trigonal Planar",
    bondAngles: "120°",
    stericNumber: 3,
    lonePairs: 0,
    description: "Three domains spread evenly in one plane.",
    examples: ["BF3", "SO3"],
    vectors: BASE_VECTORS.trigonalPlanar,
    atomIndices: [0, 1, 2],
    lonePairIndices: []
  },
  {
    id: "AX2E",
    molecularGeometry: "Bent",
    electronGeometry: "Trigonal Planar",
    bondAngles: "< 120°",
    stericNumber: 3,
    lonePairs: 1,
    description: "One lone pair pushes bonded atoms closer together.",
    examples: ["SO2", "O3"],
    vectors: BASE_VECTORS.trigonalPlanar,
    atomIndices: [0, 2],
    lonePairIndices: [1]
  },
  {
    id: "AX4",
    molecularGeometry: "Tetrahedral",
    electronGeometry: "Tetrahedral",
    bondAngles: "109.5°",
    stericNumber: 4,
    lonePairs: 0,
    description: "Four domains point to corners of a tetrahedron.",
    examples: ["CH4", "CCl4"],
    vectors: BASE_VECTORS.tetrahedral,
    atomIndices: [0, 1, 2, 3],
    lonePairIndices: []
  },
  {
    id: "AX3E",
    molecularGeometry: "Trigonal Pyramidal",
    electronGeometry: "Tetrahedral",
    bondAngles: "~107°",
    stericNumber: 4,
    lonePairs: 1,
    description: "A lone pair on a tetrahedral arrangement makes a pyramid.",
    examples: ["NH3", "PCl3"],
    vectors: BASE_VECTORS.tetrahedral,
    atomIndices: [1, 2, 3],
    lonePairIndices: [0]
  },
  {
    id: "AX2E2",
    molecularGeometry: "Bent",
    electronGeometry: "Tetrahedral",
    bondAngles: "~104.5°",
    stericNumber: 4,
    lonePairs: 2,
    description: "Two lone pairs compress the bond angle strongly.",
    examples: ["H2O", "OF2"],
    vectors: BASE_VECTORS.tetrahedral,
    atomIndices: [2, 3],
    lonePairIndices: [0, 1]
  },
  {
    id: "AX5",
    molecularGeometry: "Trigonal Bipyramidal",
    electronGeometry: "Trigonal Bipyramidal",
    bondAngles: "90°, 120°, 180°",
    stericNumber: 5,
    lonePairs: 0,
    description: "Three equatorial and two axial positions minimize repulsion.",
    examples: ["PCl5", "PF5"],
    vectors: BASE_VECTORS.trigonalBipyramidal,
    atomIndices: [0, 1, 2, 3, 4],
    lonePairIndices: []
  },
  {
    id: "AX4E",
    molecularGeometry: "Seesaw",
    electronGeometry: "Trigonal Bipyramidal",
    bondAngles: "< 90°, < 120°",
    stericNumber: 5,
    lonePairs: 1,
    description: "The lone pair prefers an equatorial spot, creating a seesaw.",
    examples: ["SF4", "SeF4"],
    vectors: BASE_VECTORS.trigonalBipyramidal,
    atomIndices: [0, 1, 3, 4],
    lonePairIndices: [2]
  },
  {
    id: "AX3E2",
    molecularGeometry: "T-Shaped",
    electronGeometry: "Trigonal Bipyramidal",
    bondAngles: "~90°, 180°",
    stericNumber: 5,
    lonePairs: 2,
    description: "Two equatorial lone pairs leave a clear T arrangement.",
    examples: ["ClF3", "BrF3"],
    vectors: BASE_VECTORS.trigonalBipyramidal,
    atomIndices: [0, 1, 4],
    lonePairIndices: [2, 3]
  },
  {
    id: "AX2E3",
    molecularGeometry: "Linear",
    electronGeometry: "Trigonal Bipyramidal",
    bondAngles: "180°",
    stericNumber: 5,
    lonePairs: 3,
    description: "Three equatorial lone pairs leave opposite axial bonds.",
    examples: ["XeF2", "I3-"],
    vectors: BASE_VECTORS.trigonalBipyramidal,
    atomIndices: [0, 1],
    lonePairIndices: [2, 3, 4]
  },
  {
    id: "AX6",
    molecularGeometry: "Octahedral",
    electronGeometry: "Octahedral",
    bondAngles: "90°, 180°",
    stericNumber: 6,
    lonePairs: 0,
    description: "Six domains point to all axes in 3D space.",
    examples: ["SF6", "PF6-"],
    vectors: BASE_VECTORS.octahedral,
    atomIndices: [0, 1, 2, 3, 4, 5],
    lonePairIndices: []
  },
  {
    id: "AX5E",
    molecularGeometry: "Square Pyramidal",
    electronGeometry: "Octahedral",
    bondAngles: "~90°, 180°",
    stericNumber: 6,
    lonePairs: 1,
    description: "One lone pair removes one axis point from an octahedron.",
    examples: ["BrF5", "IF5"],
    vectors: BASE_VECTORS.octahedral,
    atomIndices: [0, 1, 2, 3, 4],
    lonePairIndices: [5]
  },
  {
    id: "AX4E2",
    molecularGeometry: "Square Planar",
    electronGeometry: "Octahedral",
    bondAngles: "90°, 180°",
    stericNumber: 6,
    lonePairs: 2,
    description: "Two opposite lone pairs leave a flat square of atoms.",
    examples: ["XeF4", "ICl4-"],
    vectors: BASE_VECTORS.octahedral,
    atomIndices: [0, 1, 2, 3],
    lonePairIndices: [4, 5]
  }
];

const byId = new Map(GEOMETRIES.map((entry) => [entry.id, entry]));

const elements = {
  geometrySelect: document.getElementById("geometry-select"),
  exampleSelect: document.getElementById("example-select"),
  viewMode: document.getElementById("view-mode"),
  molecularGeometry: document.getElementById("molecular-geometry"),
  electronGeometry: document.getElementById("electron-geometry"),
  bondAngle: document.getElementById("bond-angle"),
  stericNumber: document.getElementById("steric-number"),
  shapeSummary: document.getElementById("shape-summary"),
  logicList: document.getElementById("logic-list"),
  electronSvg: document.getElementById("electron-svg"),
  molecularSvg: document.getElementById("molecular-svg"),
  quizBtn: document.getElementById("quiz-btn"),
  quizQuestion: document.getElementById("quiz-question"),
  quizOptions: document.getElementById("quiz-options"),
  quizFeedback: document.getElementById("quiz-feedback")
};

const state = {
  selectedId: GEOMETRIES[0].id,
  viewMode: "ball",
  quizAnswer: null
};

function normalize([x, y, z]) {
  const mag = Math.hypot(x, y, z) || 1;
  return [x / mag, y / mag, z / mag];
}

function project(vector, radius = 116) {
  const [x, y, z] = normalize(vector);
  return {
    x: 180 + (x - y) * radius * 0.72,
    y: 150 + (x + y) * radius * 0.36 - z * radius * 0.92,
    z
  };
}

function svgNode(tag, attrs = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
  return node;
}

function firstExampleValueForId(id) {
  const option = [...elements.exampleSelect.options].find((item) => item.value.startsWith(`${id}|`));
  return option ? option.value : "";
}

function buildControls() {
  GEOMETRIES.forEach((entry) => {
    const option = document.createElement("option");
    option.value = entry.id;
    option.textContent = `${entry.id} - ${entry.molecularGeometry}`;
    elements.geometrySelect.appendChild(option);
  });

  GEOMETRIES.forEach((entry) => {
    entry.examples.forEach((example) => {
      const option = document.createElement("option");
      option.value = `${entry.id}|${example}`;
      option.textContent = `${example} (${entry.id})`;
      elements.exampleSelect.appendChild(option);
    });
  });

  elements.geometrySelect.addEventListener("change", (event) => {
    state.selectedId = event.target.value;
    elements.exampleSelect.value = firstExampleValueForId(state.selectedId);
    render();
  });

  elements.exampleSelect.addEventListener("change", (event) => {
    const [id] = event.target.value.split("|");
    if (byId.has(id)) {
      state.selectedId = id;
      elements.geometrySelect.value = id;
      render();
    }
  });

  elements.viewMode.addEventListener("change", (event) => {
    state.viewMode = event.target.value;
    render();
  });

  elements.geometrySelect.value = state.selectedId;
  elements.exampleSelect.value = firstExampleValueForId(state.selectedId);
}

function drawDiagram(svg, entry, showLonePairs) {
  svg.innerHTML = "";

  const center = { x: 180, y: 150 };
  const vectorSet = showLonePairs
    ? entry.vectors.map((vector, idx) => ({
        index: idx,
        vector,
        kind: entry.lonePairIndices.includes(idx) ? "lp" : "atom"
      }))
    : entry.atomIndices.map((idx) => ({
        index: idx,
        vector: entry.vectors[idx],
        kind: "atom"
      }));

  const positioned = vectorSet
    .map((item) => ({
      ...item,
      ...project(item.vector)
    }))
    .sort((a, b) => a.z - b.z);

  positioned.forEach((domain) => {
    const bond = svgNode("line", {
      x1: center.x,
      y1: center.y,
      x2: domain.x,
      y2: domain.y,
      stroke: domain.kind === "atom" ? "var(--bond)" : "var(--lp)",
      "stroke-width": domain.kind === "atom" ? (domain.z > 0.35 ? 4 : 2.5) : 2,
      opacity: domain.z < -0.35 ? 0.55 : 0.9,
      "stroke-linecap": "round"
    });
    if (domain.z < -0.25 || domain.kind === "lp") {
      bond.setAttribute("stroke-dasharray", domain.kind === "lp" ? "4 5" : "5 3");
    }
    svg.appendChild(bond);
  });

  positioned.forEach((domain) => {
    if (domain.kind === "atom") {
      const radius = (state.viewMode === "domain" ? 15 : 12) + Math.max(domain.z, -0.2) * 2;
      const atom = svgNode("circle", {
        cx: domain.x,
        cy: domain.y,
        r: radius,
        fill: "var(--atom)",
        stroke: "rgba(20, 58, 74, 0.85)",
        "stroke-width": 1.5
      });
      const label = svgNode("text", {
        x: domain.x,
        y: domain.y + 4,
        "text-anchor": "middle",
        "font-size": 11,
        "font-weight": 700,
        fill: "white"
      });
      label.textContent = "X";
      svg.appendChild(atom);
      svg.appendChild(label);
      return;
    }

    if (state.viewMode === "domain") {
      const cloud = svgNode("ellipse", {
        cx: domain.x,
        cy: domain.y,
        rx: 20,
        ry: 12,
        fill: "var(--lp)",
        opacity: 0.3
      });
      const dot1 = svgNode("circle", {
        cx: domain.x - 6,
        cy: domain.y - 3,
        r: 3,
        fill: "rgba(103, 58, 24, 0.9)"
      });
      const dot2 = svgNode("circle", {
        cx: domain.x + 6,
        cy: domain.y + 3,
        r: 3,
        fill: "rgba(103, 58, 24, 0.9)"
      });
      const text = svgNode("text", {
        x: domain.x,
        y: domain.y + 24,
        "text-anchor": "middle",
        "font-size": 10,
        "font-weight": 700,
        fill: "rgba(103, 58, 24, 0.95)"
      });
      text.textContent = "LP";
      svg.appendChild(cloud);
      svg.appendChild(dot1);
      svg.appendChild(dot2);
      svg.appendChild(text);
      return;
    }

    const lpCircle = svgNode("circle", {
      cx: domain.x,
      cy: domain.y,
      r: 8,
      fill: "var(--lp)",
      opacity: 0.62
    });
    const lpText = svgNode("text", {
      x: domain.x,
      y: domain.y + 3,
      "text-anchor": "middle",
      "font-size": 8,
      "font-weight": 700,
      fill: "rgba(103, 58, 24, 0.95)"
    });
    lpText.textContent = "LP";
    svg.appendChild(lpCircle);
    svg.appendChild(lpText);
  });

  const centerAtom = svgNode("circle", {
    cx: center.x,
    cy: center.y,
    r: 16,
    fill: "var(--center)",
    stroke: "rgba(255, 255, 255, 0.8)",
    "stroke-width": 2
  });
  const centerLabel = svgNode("text", {
    x: center.x,
    y: center.y + 4,
    "text-anchor": "middle",
    "font-size": 12,
    "font-weight": 700,
    fill: "white"
  });
  centerLabel.textContent = "A";
  svg.appendChild(centerAtom);
  svg.appendChild(centerLabel);

  const caption = svgNode("text", {
    x: 180,
    y: 286,
    "text-anchor": "middle",
    "font-size": 12,
    fill: "rgba(28, 46, 53, 0.78)"
  });
  caption.textContent = showLonePairs ? entry.electronGeometry : entry.molecularGeometry;
  svg.appendChild(caption);
}

function renderLogic(entry) {
  const lines = [
    `${entry.id} means ${entry.atomIndices.length} bonded atom(s) and ${entry.lonePairs} lone pair(s) on the central atom.`,
    `${entry.stericNumber} total electron domains create a ${entry.electronGeometry} electron arrangement.`,
    entry.lonePairs > 0
      ? `After hiding lone pairs, the visible atom positions become ${entry.molecularGeometry}.`
      : `No lone pairs means electron geometry and molecular geometry are the same.`,
    `Typical bond angle(s): ${entry.bondAngles}.`,
    `Common examples: ${entry.examples.join(", ")}.`
  ];

  elements.logicList.innerHTML = "";
  lines.forEach((line) => {
    const li = document.createElement("li");
    li.textContent = line;
    elements.logicList.appendChild(li);
  });
}

function render() {
  const entry = byId.get(state.selectedId) || GEOMETRIES[0];

  elements.molecularGeometry.textContent = entry.molecularGeometry;
  elements.electronGeometry.textContent = entry.electronGeometry;
  elements.bondAngle.textContent = entry.bondAngles;
  elements.stericNumber.textContent = String(entry.stericNumber);
  elements.shapeSummary.textContent = `${entry.id} | ${entry.description}`;

  drawDiagram(elements.electronSvg, entry, true);
  drawDiagram(elements.molecularSvg, entry, false);
  renderLogic(entry);
}

function randomChoice(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function startQuizRound() {
  const questionEntry = randomChoice(GEOMETRIES);
  state.quizAnswer = questionEntry.molecularGeometry;

  const distractors = GEOMETRIES
    .map((item) => item.molecularGeometry)
    .filter((name) => name !== state.quizAnswer)
    .filter((name, idx, arr) => arr.indexOf(name) === idx);

  const options = [state.quizAnswer];
  while (options.length < 4 && distractors.length > 0) {
    const candidate = randomChoice(distractors);
    if (!options.includes(candidate)) {
      options.push(candidate);
    }
  }

  options.sort(() => Math.random() - 0.5);

  elements.quizQuestion.textContent = `For ${questionEntry.id}, what is the molecular geometry?`;
  elements.quizOptions.innerHTML = "";
  elements.quizFeedback.textContent = "";

  options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => {
      if (option === state.quizAnswer) {
        elements.quizFeedback.textContent = `Correct. ${questionEntry.id} is ${state.quizAnswer}.`;
      } else {
        elements.quizFeedback.textContent = `Not quite. Correct answer: ${state.quizAnswer}.`;
      }
      elements.quizBtn.textContent = "Next Question";
    });
    elements.quizOptions.appendChild(button);
  });
}

function attachQuiz() {
  elements.quizBtn.addEventListener("click", startQuizRound);
}

function init() {
  buildControls();
  attachQuiz();
  render();
}

init();
