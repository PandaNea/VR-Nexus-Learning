/* =========================
   3D EQUIPMENT HOTSPOTS
   ========================= */
const hotspotData = {
  strap: {
    title: "Head Strap",
    desc: "Balances the weight of the headset on the head, ensuring it is comfortable to wear and does not easily fall off during movement."
  },
  camera: {
    title: "Tracking Cameras",
    desc: "External sensor cameras that detect the movement of hands, controllers, and the surrounding environment for tracking and passthrough."
  },
  visor: {
    title: "Display / Visor",
    desc: "Front optical display that places a high-resolution screen and lenses (including pancake lenses on the Meta Quest 3)."
  },
  controller: {
    title: "VR Controller",
    desc: "Touch Plus controller with Trigger (menu selection), Grip (object grasping), Thumbstick (movement), and Meta button."
  },
  charger: {
    title: "Charger / USB-C Port",
    desc: "USB-C charging port for charging the headset battery or connecting data/PC Link."
  },
  power: {
    title: "Power Button",
    desc: "Button to turn the VR headset on, off, or put it to sleep (sleep/wake)."
  },
  distance: {
    title: "Lens Distance / IPD Wheel",
    desc: "Interpupillary distance (IPD) adjustment dial, which ensures that the display and text appear sharp and helps reduce eye strain."
  },
  volume: {
    title: "Volume Button",
    desc: "Button to control the volume of the spatial audio built into the headset."
  }
};

const hsSelect = document.getElementById("hsSelect");

function updateHotspotUI(key) {
  const info = hotspotData[key];
  if (!info) return;

  document.querySelectorAll(".hotspot-3d").forEach((el) => {
    el.classList.toggle("active", el.dataset.hs === key);
  });

  const titleEl = document.getElementById("hsTitle");
  const descEl = document.getElementById("hsDesc");
  if (titleEl && descEl) {
    titleEl.textContent = info.title;
    descEl.textContent = info.desc;
  }

  if (hsSelect) {
    hsSelect.value = key;
  }
}

document.querySelectorAll(".hotspot-3d").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.hs;
    updateHotspotUI(key);
  });
});

if (hsSelect) {
  hsSelect.addEventListener("change", () => {
    updateHotspotUI(hsSelect.value);
  });
}

/* =========================
   TUTORIAL (5 STEPS)
   ========================= */
const tutorialSteps = [
  {
    title: "Step 1: Clear Your Play Space",
    desc: "Ensure the surrounding area is open (at least 2m x 2m). Remove sharp objects, cables, or fragile items."
  },
  {
    title: "Step 2: Fit & Adjust Meta Quest 3",
    desc: "Tighten the head strap until it feels comfortable and balanced. Roll the IPD wheel on the bottom-left edge of the headset until the display and text look sharp."
  },
  {
    title: "Step 3: Set Your Boundary & Passthrough",
    desc: "Draw your play area following the on-screen prompts to avoid bumping into walls. Double-tap the side of the headset to switch on full-color Passthrough of your surroundings."
  },
  {
    title: "Step 4: Learn the Touch Plus Controller",
    desc: "Use the Trigger to select menus, the side Grip button to grab objects, and the Thumbstick to move. Press and hold the Meta button (right) whenever you need to recenter your view."
  },
  {
    title: "Step 5: Start Exploring & Comfort Tips",
    desc: "Choose teleport movement when starting out to help avoid dizziness. Take a 10-15 minute break every 30 minutes of your VR session to keep your eyes comfortable."
  }
];

let currentStep = 0;

function renderTutorial() {
  const stepTitle = document.getElementById("step-title");
  if (!stepTitle) return;

  const total = tutorialSteps.length;
  const pct = Math.round(((currentStep + 1) / total) * 100);

  document.getElementById("step-label").textContent = `Step ${currentStep + 1} of ${total}`;
  document.getElementById("step-percent").textContent = `${pct}%`;
  document.getElementById("tutorial-progress").style.width = `${pct}%`;
  stepTitle.textContent = tutorialSteps[currentStep].title;
  document.getElementById("step-desc").textContent = tutorialSteps[currentStep].desc;

  const dots = document.getElementById("step-dots");
  dots.innerHTML = "";
  tutorialSteps.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "step-dot" + (idx === currentStep ? " active" : "");
    dot.textContent = `Step ${idx + 1}`;
    dot.onclick = () => {
      currentStep = idx;
      renderTutorial();
    };
    dots.appendChild(dot);
  });

  document.getElementById("prev-step").disabled = currentStep === 0;
  const nextBtn = document.getElementById("next-step");
  if (currentStep === total - 1) {
    nextBtn.textContent = "Take the Quiz →";
    nextBtn.onclick = () => {
      window.location.href = "quiz.html";
    };
  } else {
    nextBtn.textContent = "Next Step →";
    nextBtn.onclick = () => changeStep(1);
  }
}

function changeStep(delta) {
  const next = currentStep + delta;
  if (next >= 0 && next < tutorialSteps.length) {
    currentStep = next;
    renderTutorial();
  }
}

/* =========================
   QUIZ (10 QUESTIONS)
   ========================= */
const quizData = [
  {
    question: "What is the main function of the lenses inside a VR headset?",
    options: [
      "Recording video of your surroundings",
      "Focusing light from the display so the image looks sharp",
      "Charging the controller batteries"
    ],
    answer: 1
  },
  {
    question: "How do you turn on full-color Passthrough on the Meta Quest 3 to see your real room?",
    options: [
      "Double-tap the side of the headset",
      "Hold down the Grip button for 5 seconds",
      "Roll the IPD wheel under the headset"
    ],
    answer: 0
  },
  {
    question: "Which button on the Touch Plus controller is mainly used to pick up and hold virtual objects?",
    options: [
      "Menu button",
      "Grip button (on the side)",
      "B/Y button"
    ],
    answer: 1
  },
  {
    question: "What should you adjust underneath the Meta Quest 3 if the display or text looks blurry?",
    options: [
      "The speaker volume button",
      "The IPD lens spacing wheel",
      "The USB-C charging port"
    ],
    answer: 1
  },
  {
    question: "What is the minimum recommended play space size before starting your first VR session?",
    options: [
      "At least 2m x 2m",
      "At least 5m x 5m",
      "A single chair with no floor clearance"
    ],
    answer: 0
  },
  {
    question: "Which movement option is recommended for beginners to help avoid dizziness?",
    options: [
      "Smooth joystick sprinting",
      "Teleport movement",
      "Continuous camera spinning"
    ],
    answer: 1
  },
  {
    question: "How long of a break is recommended every 30 minutes during a VR session?",
    options: [
      "1-2 minutes",
      "10-15 minutes",
      "45-60 minutes"
    ],
    answer: 1
  },
  {
    question: "How do you recenter your view on the Meta Quest 3?",
    options: [
      "Press and hold the Meta button on the right controller",
      "Tap the Trigger button three times",
      "Unplug the USB-C cable"
    ],
    answer: 0
  },
  {
    question: "What should you do if you wear glasses and need extra room inside the headset?",
    options: [
      "Remove the lenses completely",
      "Adjust the facial interface depth / strap fit",
      "Lower the speaker volume"
    ],
    answer: 1
  },
  {
    question: "Which hardware features are part of the Meta Quest 3?",
    options: [
      "Pancake lenses and Snapdragon XR2 Gen 2 processor",
      "CRT glass tubes and wired-only display",
      "Single-color infrared passthrough only"
    ],
    answer: 0
  }
];

let qIndex = 0;
let score = 0;
let answered = false;

function loadQuestion() {
  const container = document.getElementById("quiz-container");
  if (!container) return;

  if (qIndex >= quizData.length) {
    container.innerHTML = `
      <div style="text-align:center; padding:1.5rem 0;">
        <h3 style="font-size:2rem; margin-bottom:0.6rem;">${score} / ${quizData.length}</h3>
        <p class="muted" style="margin-bottom:1.5rem;">Quiz Complete! Great job testing your VR knowledge.</p>
        <button class="btn-primary" onclick="restartQuiz()">Restart Quiz ↻</button>
      </div>
    `;
    return;
  }

  answered = false;
  const q = quizData[qIndex];
  const pct = Math.round(((qIndex + 1) / quizData.length) * 100);

  document.getElementById("quiz-progress-text").textContent = `QUESTION ${qIndex + 1} OF ${quizData.length}`;
  document.getElementById("quiz-score-text").textContent = `Score: ${score}`;
  document.getElementById("quiz-progress-bar").style.width = `${pct}%`;
  document.getElementById("quiz-question").textContent = q.question;
  document.getElementById("quiz-feedback").textContent = "";
  document.getElementById("next-question-btn").style.display = "none";

  const optionsEl = document.getElementById("quiz-options");
  optionsEl.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i, btn);
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selectedIdx, btnEl) {
  if (answered) return;
  answered = true;

  const correctIdx = quizData[qIndex].answer;
  const allBtns = document.querySelectorAll(".option-btn");
  const feedback = document.getElementById("quiz-feedback");
  allBtns.forEach((b) => (b.disabled = true));

  if (selectedIdx === correctIdx) {
    score++;
    btnEl.classList.add("correct");
    feedback.textContent = "✓ Correct!";
    feedback.style.color = "#22c55e";
  } else {
    btnEl.classList.add("wrong");
    allBtns[correctIdx].classList.add("correct");
    feedback.textContent = `✗ Incorrect. Correct answer: "${quizData[qIndex].options[correctIdx]}"`;
    feedback.style.color = "#ef4444";
  }

  document.getElementById("quiz-score-text").textContent = `Score: ${score}`;
  const nextBtn = document.getElementById("next-question-btn");
  nextBtn.style.display = "inline-flex";
  nextBtn.textContent = qIndex === quizData.length - 1 ? "See Results →" : "Next Question →";
}

function nextQuestion() {
  qIndex++;
  loadQuestion();
}

function restartQuiz() {
  qIndex = 0;
  score = 0;
  window.location.reload();
}

renderTutorial();
loadQuestion();