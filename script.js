const startBtn = document.getElementById("startBtn");
const welcome = document.getElementById("welcome");
const agePage = document.getElementById("agePage");
const adultBtn = document.getElementById("adultBtn");
const parentBtn = document.getElementById("parentBtn");
const message = document.getElementById("message");

const detailsPage = document.getElementById("detailsPage");
const userForm = document.getElementById("userForm");
const otherGoal = document.getElementById("otherGoal");
const goalQuestions = document.getElementById("goalQuestions");
const resultPage = document.getElementById("resultPage");

const goalCheckboxes = document.querySelectorAll(
  'input[name="goal"]'
);

let supervisionRequired = false;

// 5 questions for every goal
const questions = {
  "Sports / Athletics": [
    "Which sport do you practise?",
    "How many days per week do you practise?",
    "How long have you been practising?",
    "Do you participate in competitions?",
    "What skill do you want to improve most?"
  ],

  "Content Creation": [
    "Which platform do you create content for?",
    "What type of content do you create?",
    "How often do you upload content?",
    "Do you edit your videos yourself?",
    "What is your biggest content creation goal?"
  ],

  "Business / Entrepreneurship": [
    "What type of business interests you?",
    "Have you thought of a business idea?",
    "What problem would your business solve?",
    "Are you interested in learning business skills?",
    "What is your main business goal?"
  ],

  "Technology / Programming": [
    "Which technology interests you?",
    "Have you ever created a project?",
    "Which programming language do you know?",
    "How often do you practise coding?",
    "What would you like to build?"
  ],

  "Education / Academics": [
    "Which subject interests you most?",
    "What is your main academic goal?",
    "How often do you revise?",
    "Which subject do you find challenging?",
    "How do you prepare for exams?"
  ],

  "Arts / Creativity": [
    "Which art form interests you?",
    "How often do you practise?",
    "Have you created any projects?",
    "What inspires your creativity?",
    "Which skill do you want to improve?"
  ],

  "Entertainment": [
    "Which entertainment field interests you?",
    "What inspires you in this field?",
    "Have you practised this skill?",
    "What would you like to learn next?",
    "What is your main goal in this field?"
  ],

  "Government Services": [
    "Which government service interests you?",
    "What motivates you towards this goal?",
    "Have you researched its requirements?",
    "Which subjects do you need to focus on?",
    "What is your preparation plan?"
  ],

  "Other": [
    "Describe your goal.",
    "Why is this goal important to you?",
    "How often do you work towards it?",
    "What skills do you need?",
    "What is your next step?"
  ]
};

// Common questions
const commonQuestions = [
  "How much time do you dedicate to your goals daily?",
  "What motivates you to achieve your goals?",
  "What do you consider your biggest strength?",
  "What is your biggest challenge?",
  "Are you willing to learn new skills?"
];

// Create common questions section
const commonSection = document.createElement("div");
commonSection.id = "commonQuestions";
commonSection.innerHTML = "<h3>About Your Mindset</h3>";

commonQuestions.forEach((question, index) => {
  const label = document.createElement("label");
  label.textContent = question;

  const input = document.createElement("input");
  input.type = "text";
  input.required = true;
  input.dataset.common = index;
  input.placeholder = "Write your answer";

  commonSection.appendChild(label);
  commonSection.appendChild(input);
});

userForm.insertBefore(
  commonSection,
  userForm.querySelector('button[type="submit"]')
);

// Start
startBtn.addEventListener("click", function() {
  welcome.classList.add("hidden");
  agePage.classList.remove("hidden");
});

// Age selection
adultBtn.addEventListener("click", function() {
  supervisionRequired = false;
  showDetails();
});

parentBtn.addEventListener("click", function() {
  supervisionRequired = true;
  message.textContent =
    "Please continue with your parent or guardian's supervision.";
  showDetails();
});

function showDetails() {
  agePage.classList.add("hidden");
  detailsPage.classList.remove("hidden");
}

// Generate goal questions
function renderGoalQuestions() {
  goalQuestions.innerHTML = "";

  goalCheckboxes.forEach(function(checkbox) {
    if (!checkbox.checked) return;

    const goal = checkbox.value;
    const goalHeading = document.createElement("h3");
    goalHeading.textContent = goal;
    goalQuestions.appendChild(goalHeading);

    const goalQuestionList = questions[goal] || questions["Other"];

    goalQuestionList.forEach(function(question, index) {
      const label = document.createElement("label");
      label.textContent = question;

      const input = document.createElement("input");
      input.type = "text";
      input.required = true;
      input.placeholder = "Write your answer";
      input.dataset.goal = goal;
      input.dataset.question = index;

      goalQuestions.appendChild(label);
      goalQuestions.appendChild(input);
    });
  });
}

// Goal selection
goalCheckboxes.forEach(function(checkbox) {
  checkbox.addEventListener("change", function() {
    renderGoalQuestions();

    const otherSelected = Array.from(goalCheckboxes).some(
      item => item.value === "Other" && item.checked
    );

    otherGoal.classList.toggle("hidden", !otherSelected);
    otherGoal.required = otherSelected;
  });
});

// Form submission
userForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const selectedGoals = Array.from(goalCheckboxes)
    .filter(input => input.checked)
    .map(input => input.value);

  if (selectedGoals.length === 0) {
    alert("Please select at least one goal.");
    return;
  }

  if (selectedGoals.includes("Other") && !otherGoal.value.trim()) {
    alert("Please enter your other goal.");
    return;
  }

  const goalAnswers = {};

  goalQuestions.querySelectorAll("input").forEach(function(input) {
    if (!goalAnswers[input.dataset.goal]) {
      goalAnswers[input.dataset.goal] = [];
    }

    goalAnswers[input.dataset.goal].push(input.value.trim());
  });

  const commonAnswers = Array.from(
    commonSection.querySelectorAll("input")
  ).map(input => input.value.trim());

  const userData = {
    name: document.getElementById("userName").value.trim(),
    age: document.getElementById("userAge").value,
    screenTime: document.getElementById("screenTime").value,
    education: document.getElementById("education").value,
    goals: selectedGoals,
    goalAnswers: goalAnswers,
    commonAnswers: commonAnswers,
    otherGoal: otherGoal.value.trim(),
    studyInterest: document.getElementById("studyInterest").value,
    supervisionRequired: supervisionRequired
  };

  showResults(userData);
});

// Demo analysis - not real AI
function showResults(userData) {
  detailsPage.classList.add("hidden");
  resultPage.classList.remove("hidden");

  document.getElementById("resultGreeting").textContent =
    "Hello, " + userData.name +
    "! Here is your personalised demo analysis.";

  const totalAnswers =
    userData.commonAnswers.filter(a => a.length > 0).length +
    Object.values(userData.goalAnswers)
      .flat()
      .filter(a => a.length > 0).length;

  const totalQuestions =
    5 + (userData.goals.length * 5);

  const completion = totalAnswers / totalQuestions;

  const screenHours = {
    "Less than 2 hours": 2,
    "2–4 hours": 3,
    "4–6 hours": 5,
    "More than 6 hours": 7
  };

  const studyPoints = {
    "Yes": 85,
    "A little": 65,
    "No": 40
  };

  const screen = screenHours[userData.screenTime] || 3;
  const study = studyPoints[userData.studyInterest] || 50;

  const scores = {
    potentialScore: Math.round(50 + completion * 40),
    consistencyScore: Math.max(30, 100 - screen * 7),
    skillsScore: Math.round(40 + completion * 50),
    preparationScore: study,
    growthScore: Math.round(45 + completion * 45)
  };

  Object.keys(scores).forEach(function(id) {
    document.getElementById(id).textContent =
      scores[id] + "/100";
  });
}

// Restart
document.getElementById("restartBtn").addEventListener("click", function() {
  userForm.reset();
  otherGoal.value = "";
  otherGoal.classList.add("hidden");
  goalQuestions.innerHTML = "";
  commonSection.querySelectorAll("input").forEach(input => {
    input.value = "";
  });

  message.textContent = "";
  supervisionRequired = false;

  resultPage.classList.add("hidden");
  detailsPage.classList.add("hidden");
  welcome.classList.remove("hidden");
});