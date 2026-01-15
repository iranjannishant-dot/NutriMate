// ===============================
// Navigation CTA
// ===============================
function startPlan() {
  window.location.href = "profile.html";
}

// ===============================
// Save profile data
// ===============================
function saveProfile() {
  const name = document.getElementById("name")?.value;
  const age = document.getElementById("age")?.value;
  const goal = document.getElementById("goal")?.value;

  if (!name || !age || !goal) return;

  localStorage.setItem(
    "nutriProfile",
    JSON.stringify({ name, age, goal })
  );

  alert("Profile saved successfully!");
}

// ===============================
// Load profile safely
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const data = JSON.parse(localStorage.getItem("nutriProfile"));
  if (!data) return;

  document.getElementById("name") && (name.value = data.name);
  document.getElementById("age") && (age.value = data.age);
  document.getElementById("goal") && (goal.value = data.goal);
});

// ===============================
// Scroll Reveal Animation
// ===============================
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const visiblePoint = 120;

  reveals.forEach((el, index) => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - visiblePoint) {
      setTimeout(() => el.classList.add("active"), index * 180);
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ===============================
// Hero Fade on Scroll
// ===============================
const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {
  if (!hero) return;
  let opacity = 1 - window.scrollY / 400;
  hero.style.opacity = Math.max(0.4, opacity);
});

// ===============================
// PROFILE UI ENHANCEMENT
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const page = document.querySelector(".page");
  if (!page) return;

  const status = document.createElement("div");
  status.className = "profile-status";
  status.textContent = "Complete your profile";
  page.appendChild(status);

  const data = JSON.parse(localStorage.getItem("nutriProfile"));
  if (!data) return;

  status.textContent = `Goal: ${data.goal}`;
  page.classList.add("profile-saved");

  const colors = {
    "Weight Loss": "rgba(231,76,60,.15)",
    "Muscle Gain": "rgba(52,152,219,.15)",
    "Healthy Lifestyle": "rgba(46,204,113,.15)"
  };

  status.style.background = colors[data.goal] || "#eee";
});

// ===============================
// GOAL BASED DIET RENDER
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("dietGrid");
  const badge = document.getElementById("goalBadge");
  if (!grid || !badge) return;

  const goal =
    JSON.parse(localStorage.getItem("nutriProfile"))?.goal ||
    "Healthy Lifestyle";

  badge.textContent = goal;

  const diets = {
    "Weight Loss": [
      ["Breakfast", "Oats, fruits, green tea"],
      ["Lunch", "Brown rice, dal, vegetables"],
      ["Snacks", "Fruits, nuts"],
      ["Dinner", "Soup, salad, grilled protein"]
    ],
    "Muscle Gain": [
      ["Breakfast", "Eggs, oats, peanut butter"],
      ["Lunch", "Rice, chicken/paneer, veggies"],
      ["Snacks", "Protein shake, banana"],
      ["Dinner", "Roti, dal, curd"]
    ],
    "Healthy Lifestyle": [
      ["Breakfast", "Fruits, toast, milk"],
      ["Lunch", "Balanced thali"],
      ["Snacks", "Nuts, yogurt"],
      ["Dinner", "Light meal & salad"]
    ]
  };

  grid.innerHTML = "";
  diets[goal].forEach(([title, items]) => {
    const card = document.createElement("div");
    card.className = "diet-card reveal";
    card.innerHTML = `<h3>${title}</h3><p>${items}</p>`;
    grid.appendChild(card);
  });
});

// ===============================
// DAILY MOTIVATION
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("motivationText");
  if (!el) return;

  const quotes = [
    "Consistency beats motivation 🔥",
    "Small steps lead to big changes 💪",
    "Fuel your body, respect yourself 🥗",
    "Progress > perfection ⚡",
    "One healthy choice at a time 💚",
    "Your future self will thank you 🙌"
  ];

  el.textContent = quotes[Math.floor(Math.random() * quotes.length)];
});

// ===============================
// PROGRESS STORAGE
// ===============================
function getHistory() {
  return JSON.parse(localStorage.getItem("nutriHistory")) || [];
}

function saveToHistory(data) {
  const history = getHistory();
  history.push({
    date: new Date().toLocaleDateString(),
    ...data
  });

  if (history.length > 7) history.shift();
  localStorage.setItem("nutriHistory", JSON.stringify(history));
}

// ===============================
// SAVE TODAY'S PROGRESS
// ===============================
function saveProgress() {
  const calories = +logCalories.value || 0;
  const water = +logWater.value || 0;
  const steps = +logSteps.value || 0;

  const today = { calories, water, steps };

  localStorage.setItem("nutriProgress", JSON.stringify(today));
  saveToHistory(today);

  logStatus.textContent = "Progress saved successfully ✅";
  loadProgress();
  drawGraph();
}

// ===============================
// LOAD PROGRESS
// ===============================
function loadProgress() {
  const data = JSON.parse(localStorage.getItem("nutriProgress"));
  if (!data) return;

  calories.textContent = data.calories;
  water.textContent = data.water;
  steps.textContent = data.steps;

  const score = Math.min(
    100,
    Math.round(
      (data.calories / 500) * 30 +
      (data.water / 3) * 30 +
      (data.steps / 8000) * 40
    )
  );

  healthScore.textContent = score + "%";
  insightText.textContent =
    score > 70
      ? "Excellent consistency 🔥"
      : "Keep pushing, progress is happening 💪";
}

document.addEventListener("DOMContentLoaded", loadProgress);
// ===== CIRCULAR PROGRESS UPDATE =====
const circle = document.getElementById("progressCircle");
const circleScore = document.getElementById("circleScore");

if (circle && circleScore) {
  const radius = 75;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference - (score / 100) * circumference;

  circle.style.strokeDashoffset = offset;
  circleScore.textContent = score + "%";
}

// ===============================
// LINE GRAPH (STEPS HISTORY)
// ===============================
function drawGraph() {
  const canvas = document.getElementById("progressChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const history = getHistory();
  if (history.length < 2) return;

  const padding = 40;
  const max = Math.max(...history.map(h => h.steps), 1000);

  ctx.beginPath();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#2ecc71";

  history.forEach((h, i) => {
    const x =
      padding +
      (i * (canvas.width - padding * 2)) / (history.length - 1);
    const y =
      canvas.height -
      padding -
      (h.steps / max) * (canvas.height - padding * 2);

    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });

  ctx.stroke();
}

document.addEventListener("DOMContentLoaded", drawGraph);
const bindSlider = (id, output, unit = "") => {
  const input = document.getElementById(id);
  const label = document.getElementById(output);
  if (!input || !label) return;

  const update = () => (label.textContent = input.value + unit);
  input.addEventListener("input", update);
  update();
};

document.addEventListener("DOMContentLoaded", () => {
  bindSlider("logCalories", "caloriesValue", " kcal");
  bindSlider("logWater", "waterValue", " L");
  bindSlider("logSteps", "stepsValue");
});
// ===============================
// PROFILE INTERACTIVITY
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("name");
  const goalInput = document.getElementById("goal");
  const avatar = document.getElementById("avatarText");
  const status = document.getElementById("profileStatus");

  const data = JSON.parse(localStorage.getItem("nutriProfile"));
  if (!data) return;

  if (avatar && data.name) {
    avatar.textContent = data.name.charAt(0).toUpperCase();
  }

  if (status && data.goal) {
    status.textContent = `Goal set: ${data.goal} 🎯`;

    if (data.goal === "Weight Loss")
      status.style.background = "rgba(231, 76, 60, 0.15)";
    if (data.goal === "Muscle Gain")
      status.style.background = "rgba(52, 152, 219, 0.15)";
    if (data.goal === "Healthy Lifestyle")
      status.style.background = "rgba(46, 204, 113, 0.15)";
  }
});
// ===============================
// FORCE REMOVE HEADER USER BADGE
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".brand-header");
  if (!header) return;

  // Remove any avatar/user circle inside header
  header.querySelectorAll("*").forEach(el => {
    const style = window.getComputedStyle(el);

    const isCircle =
      style.borderRadius === "50%" ||
      el.className.toLowerCase().includes("avatar") ||
      el.className.toLowerCase().includes("user");

    if (isCircle && !el.classList.contains("brand")) {
      el.remove();
    }
  });
});
// ================= PROFILE INTERACTIVITY =================
document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("name");
  const ageInput = document.getElementById("age");
  const goalSelect = document.getElementById("goal");
  const avatar = document.getElementById("avatarText");
  const progress = document.getElementById("profileProgress");
  const status = document.getElementById("profileStatus");
  const profileName = document.getElementById("profileName");

  const goalCards = document.querySelectorAll(".goal-card");

  function updateUI() {
    let filled = 0;

    if (nameInput.value) filled++;
    if (ageInput.value) filled++;
    if (goalSelect.value) filled++;

    const percent = (filled / 3) * 100;
    progress.style.width = percent + "%";

    if (nameInput.value) {
      avatar.textContent = nameInput.value.charAt(0).toUpperCase();
      profileName.textContent = nameInput.value;
    }

    if (filled === 3) {
      status.textContent = "Profile complete! You're all set 💪";
    }
  }

  nameInput.addEventListener("input", updateUI);
  ageInput.addEventListener("input", updateUI);

  goalCards.forEach(card => {
    card.addEventListener("click", () => {
      goalCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      goalSelect.value = card.dataset.goal;
      updateUI();
    });
  });

  updateUI();
});
// ================= SMART GOAL TIPS =================
document.addEventListener("DOMContentLoaded", () => {
  const tipBox = document.getElementById("smartTip");
  const goalSelect = document.getElementById("goal");

  if (!tipBox || !goalSelect) return;

  const tips = {
    "Weight Loss":
      "🔥 Focus on calorie deficit, hydration, and daily steps. Consistency matters more than intensity.",
    "Muscle Gain":
      "💪 Prioritize protein intake, strength training, and proper recovery sleep.",
    "Healthy Lifestyle":
      "🌱 Balance meals, move daily, manage stress, and build habits you can sustain."
  };

  function updateTip() {
    const goal = goalSelect.value;
    if (tips[goal]) {
      tipBox.textContent = tips[goal];
    }
  }

  goalSelect.addEventListener("change", updateTip);
  updateTip();
});
/* ===============================
   FACTS INTERACTIVITY
   =============================== */

const facts = [
  "Eating slowly helps reduce calorie intake naturally.",
  "Strength training improves insulin sensitivity.",
  "Drinking water before meals helps fat loss.",
  "Lack of sleep increases hunger hormones.",
  "Walking after meals improves blood sugar control.",
  "Protein helps preserve muscle during weight loss."
];

function loadRandomFact() {
  const box = document.getElementById("randomFact");
  if (!box) return;
  const random = facts[Math.floor(Math.random() * facts.length)];
  box.textContent = "💡 Did you know? " + random;
}

loadRandomFact();

/* Filter */
function filterFacts(type) {
  const cards = document.querySelectorAll(".fact-card");
  const buttons = document.querySelectorAll(".fact-filters button");

  buttons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  cards.forEach(card => {
    card.style.display =
      type === "all" || card.classList.contains(type)
        ? "block"
        : "none";
  });
}
/* ===============================
   FACT QUIZ LOGIC
   =============================== */

const quizQuestions = [
  {
    q: "Which nutrient helps build muscle?",
    options: ["Fat", "Protein", "Sugar", "Salt"],
    answer: 1
  },
  {
    q: "Recommended daily water intake?",
    options: ["1 liter", "2–3 liters", "5 liters", "None"],
    answer: 1
  },
  {
    q: "Which burns most calories?",
    options: ["Yoga", "Walking", "Running", "Stretching"],
    answer: 2
  },
  {
    q: "Poor sleep causes?",
    options: ["Fat loss", "Better focus", "Cravings", "Muscle gain"],
    answer: 2
  },
  {
    q: "Fiber helps with?",
    options: ["Digestion", "Sugar spike", "Dehydration", "Fat gain"],
    answer: 0
  }
];

let qIndex = 0;
let score = 0;

function startQuiz() {
  qIndex = 0;
  score = 0;
  document.getElementById("quizResult").style.display = "none";
  document.querySelector(".quiz-card").style.display = "block";
  loadQuestion();
}

function loadQuestion() {
  const q = quizQuestions[qIndex];
  document.getElementById("question").textContent = q.q;
  document.getElementById("currentQ").textContent = qIndex + 1;
  document.getElementById("totalQ").textContent = quizQuestions.length;
  document.getElementById("feedback").textContent = "";
  document.getElementById("nextBtn").disabled = true;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(btn, i);
    optionsDiv.appendChild(btn);
  });
}

function selectAnswer(btn, index) {
  const q = quizQuestions[qIndex];
  const buttons = document.querySelectorAll(".quiz-options button");

  buttons.forEach(b => b.disabled = true);

  if (index === q.answer) {
    btn.classList.add("correct");
    score++;
    document.getElementById("feedback").textContent = "✅ Correct!";
  } else {
    btn.classList.add("wrong");
    buttons[q.answer].classList.add("correct");
    document.getElementById("feedback").textContent = "❌ Wrong answer";
  }

  document.getElementById("nextBtn").disabled = false;
}

function nextQuestion() {
  qIndex++;
  if (qIndex < quizQuestions.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-card").style.display = "none";
    document.getElementById("quizResult").style.display = "block";
    document.getElementById("scoreText").textContent = score;
  }
}

startQuiz();
/* ===============================
   ABOUT TIMELINE INTERACTION
   =============================== */

const timelineSteps = document.querySelectorAll(".timeline-step");
const timelineText = document.getElementById("timelineText");

const timelineMessages = [
  "Start by creating your profile so NutriMate can personalize your journey.",
  "Choose health goals that match your lifestyle.",
  "Track calories, steps and hydration daily.",
  "Stay motivated with insights, quizzes and progress."
];

timelineSteps.forEach((step, index) => {
  step.addEventListener("click", () => {
    timelineSteps.forEach(s => s.classList.remove("active"));
    step.classList.add("active");
    timelineText.textContent = timelineMessages[index];
  });
});
