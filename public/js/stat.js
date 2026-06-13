import { $, $a } from "./selector.js";
import { typeText } from "./typeText.js";
import { starsHTML } from "./functions.js";

document.body.focus();

const userLessons = JSON.parse(localStorage.getItem("userLessons"));
const activeLesson = JSON.parse(localStorage.getItem("activeLesson"));
const settings = JSON.parse(localStorage.getItem("settings")) || {
  showStats: true,
  showKeyboard: true,
  pinnedDailyGoal: false,
  typendlessTime: 120,
  darkMode: false,
  showheaderMenuPopup: false
};

const dailyGoal = JSON.parse(localStorage.getItem("dailyGoal")) || {
  timer: 15 * 60,
  totalTime: 15 * 60
};
const messages = JSON.parse(localStorage.getItem("messages"));

if (settings.pinnedDailyGoal) {
  $("daily-goal-pinned").classList.remove("none");

  let dailyGoalPercent = dailyGoal.timer === dailyGoal.totalTime ? 0 : Math.round(100 - (dailyGoal.timer * 100 / dailyGoal.totalTime));

  if (dailyGoalPercent === 0) {
    $("daily-goal-bar-filled").style.height = "0";
  } else if (dailyGoal.timer === 0) {
    $("daily-goal-bar-filled").style.height = "100%";
  } else {
    $("daily-goal-bar-filled").style.height = `${ dailyGoalPercent }%`;
  }
}

// load theme

if (settings.darkMode) {
  activeDarkMode();
} else {
  activeLightMode();
}

function activeDarkMode() {
  document.documentElement.setAttribute("data-theme", "dark");

  $("restart-lesson").src = "../public/images/restart_gray_75px_dm.png";
  $("next-lesson").src = "../public/images/Next page_gray_75px_dm.png";
}

function activeLightMode() {
  document.documentElement.setAttribute("data-theme", "light");

  $("restart-lesson").src = "../public/images/restart_gray_75px.png";
  $("next-lesson").src = "../public/images/Next page_gray_75px.png";
}

$("site-title").addEventListener("click", () => {
  window.location.href = "home.html"
});

const urlParams = new URLSearchParams(window.location.search);

let lessonBoxLevel = urlParams.get("lessonLevel");
let lessonBoxIndex = Number(urlParams.get("lessonIndex"));
const speed = Number(urlParams.get("speed"));
const accuracy = Number(urlParams.get("accuracy"));
const lessonNumber = urlParams.get("lessonNumber");

let clickCooldown = true;

setTimeout(() => {
  clickCooldown = false;
  $("next-lesson").src = "../public/images/Next page_75px.png";
  $("next-lesson").classList.remove("diactive");

  $("restart-lesson").src = "../public/images/restart_75px.png";
  $("restart-lesson").classList.remove("diactive");
}, 2000);

if (lessonNumber.length === 2) {
  $("lesson-number").classList.add("lesson-number-2-digit");
} else if (lessonNumber.length === 3) {
  $("lesson-number").classList.add("lesson-number-3-digit");
}

$("lesson-number").textContent = lessonNumber;

$("speed").textContent = `${ speed } WPM`;
$("accuracy").textContent = `${ accuracy }%`;

let stars;

let speedScore = 0;
let accuracyScore = 0;

if (accuracy >= 95) accuracyScore = 5;
else if (accuracy >= 80) accuracyScore = 4;
else if (accuracy >= 70) accuracyScore = 3;
else if (accuracy >= 60) accuracyScore = 2;
else if (accuracy >= 50) accuracyScore = 1;
else accuracyScore = 0;

if (speed >= 70) speedScore = 5;
else if (speed >= 60) speedScore = 4;
else if (speed >= 50) speedScore = 3;
else if (speed >= 40) speedScore = 2;
else if (speed >= 30) speedScore = 1;
else speedScore = 0;

const weightedScore = speedScore * 0.4 + accuracyScore * 0.6;

if (weightedScore >= 4.2) stars = 5;
else if (weightedScore >= 3.5) stars = 4;
else if (weightedScore >= 2.8) stars = 3;
else if (weightedScore >= 1.6) stars = 2;
else if (weightedScore >= 1.0) stars = 1;
else stars = 0;

if (stars === 0) {
  setTimeout(() => {
    $("next-lesson").classList.add("Diactive");
    
    if (!settings.darkMode) {
      $("next-lesson").src = "../public/images/Next page_gray_75px.png";
    } else {
      $("next-lesson").src = "../public/images/Next page_gray_75px_dm.png";
    }
  }, 2000);
}

if (userLessons[lessonBoxLevel][lessonBoxIndex].stars < stars) {
  userLessons[lessonBoxLevel][lessonBoxIndex].stars = stars;
}

localStorage.setItem("userLessons", JSON.stringify(userLessons));

if (activeLesson.index === 0) {
  lessonBoxIndex = -1;

  if (activeLesson.level === "normal") {
    lessonBoxLevel = "normal";
  } else if (activeLesson.level === "hard") {
    lessonBoxLevel = "hard";
  }
}

let clickDiactive = false;

if (activeLesson.level === "hard" && activeLesson.index === Object.keys(typeText.hard).length) {
  if (lessonBoxLevel === "hard" && lessonBoxIndex === Object.keys(typeText.hard).length - 1) {
    clickDiactive = true;
    
    setTimeout(() => {
      $("next-lesson").src = "../public/images/Next page_gray_75px.png";
      $("next-lesson").classList.add("diactive");
    }, 2000);
  }
}

document.body.addEventListener("keydown", (event) => {
  if (clickCooldown) return;

  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();

    restartLesson();
  } else if (event.key === "Enter") {
    if (stars > 0) {
      nextLesson(); 
    }
  }
});

let starHTML = "";

if (stars === 0 ) {
  starHTML = starsHTML(0);
} else if (stars === 1) {
  starHTML = starsHTML(1);
} else if (stars === 2) {
  starHTML = starsHTML(2);
} else if (stars === 3) {
  starHTML = starsHTML(3);
} else if (stars === 4) {
  starHTML = starsHTML(4);
} else if (stars === 5) {
  starHTML = starsHTML(5);
}

$("stars-container").innerHTML = starHTML;

$("home").addEventListener("click", (event) => {
  window.location.href = `home.html`;
});

$("lessons").addEventListener("click", () => {
  window.location.href = `home.html?lessons=${ true }`;
});

$("restart-lesson").addEventListener("click", () => {
  restartLesson();
});

$("next-lesson").addEventListener("click", () => {
  if (stars > 0) {
    nextLesson(); 
  }
});

if (dailyGoal.timer === 0 && !messages.dailyGoalCompleted) {
  messages.dailyGoalCompleted = true;
  localStorage.setItem("messages", JSON.stringify(messages));

  setTimeout(() => {
    $("popup-message-ctn").classList.add("popup-message-ctn-visible");

    $("daily-goal-pinned").classList.add("none");
    settings.pinnedDailyGoal = false;
    localStorage.setItem("settings", JSON.stringify(settings));
  }, 1000);

  setTimeout(() => {
    $("popup-message-ctn").classList.remove("popup-message-ctn-visible");
  }, 6000);
}

function nextLesson() {
  if (clickDiactive) return;

  if (
    activeLesson.index !== 0 &&
    !((activeLesson.level === "hard" && activeLesson.index === Object.keys(typeText.hard).length)) &&
    !(((lessonBoxLevel === "eazy") && activeLesson.level === "normal")) &&
    !(((lessonBoxLevel === "eazy" || lessonBoxLevel === "normal") && activeLesson.level === "hard")) &&
    !((lessonBoxLevel === activeLesson.level) && lessonBoxIndex < activeLesson.index)
  ) {
    activeLesson.index++;
  }

  const typeTextLength = Object.keys(typeText[lessonBoxLevel]).length;

  if (lessonBoxIndex >= typeTextLength - 1 && lessonBoxLevel === "eazy") {
    lessonBoxLevel = "normal";
    lessonBoxIndex = -1;
  } else if (lessonBoxIndex >= typeTextLength - 1 && lessonBoxLevel === "normal") {
    lessonBoxLevel = "hard";
    lessonBoxIndex = -1;
  }

  localStorage.setItem("activeLesson", JSON.stringify(activeLesson));

  window.location.href = `
    type.html?lessonLevel=${ lessonBoxLevel }&lessonIndex=${ lessonBoxIndex + 1 }&lessonNumber=${ Number(lessonNumber) + 1 }
  `;
}

function restartLesson() {
  if (lessonBoxIndex === -1 && lessonBoxLevel === "normal") {
    lessonBoxLevel = "eazy"
    lessonBoxIndex = Object.keys(typeText.eazy).length - 1;
  } else if (lessonBoxIndex === -1 && lessonBoxLevel === "hard") {
    lessonBoxLevel = "normal"
    lessonBoxIndex = Object.keys(typeText.eazy).length - 1;
  }

  window.location.href = `
    type.html?lessonLevel=${ lessonBoxLevel }&lessonIndex=${ lessonBoxIndex }&lessonNumber=${ lessonNumber }
  `;
}