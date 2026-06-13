import { $, $a } from "./selector.js";
import { keyboard } from "./keyboard-config.js";
import { typeText } from "./typeText.js";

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
const todayStats = JSON.parse(localStorage.getItem("todayStats")) || [];

// load theme

if (settings.darkMode) {
  activeDarkMode();
} else {
  activeLightMode();
}

function activeDarkMode() {
  document.documentElement.setAttribute("data-theme", "dark");
}

function activeLightMode() {
  document.documentElement.setAttribute("data-theme", "light");
}

if (settings.showKeyboard === false) {
  $("keyboard").classList.add("none-transition");
  
  setTimeout(() => {
    $("keyboard").classList.remove("none-transition");
  }, 1000);

  $("keyboard").classList.add("hide-keyboard");
  $("keyboard-toggle").src = "../public/images/keyboard_50px.png";
}

if (settings.showStats === false) {
  $("stats-toggle").src = "../public/images/statistics_50px.png";
  $("accuracy-ctn").classList.add("hide-stats");
  $("speed-ctn").classList.add("hide-stats");
}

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

$("site-title").addEventListener("click", () => {
  window.location.href = "home.html"
});

const urlParams = new URLSearchParams(window.location.search);

let lessonBoxLevel = urlParams.get("lessonLevel");
let lessonBoxIndex = Number(urlParams.get("lessonIndex"));
let lessonNumber = urlParams.get("lessonNumber");

let text = "";

if (lessonBoxLevel === "eazy") {
  text = typeText[lessonBoxLevel][lessonBoxIndex];
} else if (lessonBoxLevel === "normal") {
  text = typeText[lessonBoxLevel][lessonBoxIndex];
} else if (lessonBoxLevel === "hard") {
  text = typeText[lessonBoxLevel][lessonBoxIndex];
}

let screenRow1 = "";
let screenRow2 = "";
let screenRow3 = "";

let endOfRow1 = 0;
let endOfRow2 = 0;
let endOfRow3 = 0;

showTextInScreen(0);

let indicator = 0;

$("screen").focus();
$("letter").classList.add("screen-focus");

$("screen").addEventListener("click", (event) => {
  event.stopPropagation();

  $a("letter").forEach((letter) => {
    if (Number(letter.dataset.index) === indicator) {
      letter.classList.add("screen-focus");
    }
  });
});

document.body.addEventListener("click", () => {
  $a("letter").forEach((letter) => {
    if (letter.classList.contains("screen-focus")) {
      letter.classList.remove("screen-focus");
      $("stats").style.background = "var(--bw-light-gray)";
    }
  });

  clearInterval(timeIntervalID);
  timeIntervalID = undefined;
  clearInterval(timerIntervalID);
  timerIntervalID = undefined;
});

let index = 0;
let capitalLetter = false;

const funcKeys = [
  "Tab",
  "CapsLock",
  "Control",
  "Meta",
  "Alt",
  "Enter",
  "Backspace"
];

let shift = {
  r: false,
  l: false
};

let previousKey;
let keyActiveTimeoutID;
let wrongKeyTimeoutID;
let timeIntervalID;

let userTime = 0;
let time = userTime;

calculateTime();

$("level").textContent = lessonBoxLevel.toUpperCase();
$("lesson").textContent = lessonNumber;

let stats = {
  characters: 0,
  correctCharacters: 0,
  accuracy: 1,
  speed: 0,
  time
};

let timer = 0;
let timerIntervalID;
let updateStatsIntervalID;
let checkTypeEnded;
let dailyGoalIntervalID;

$("screen").addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    restartType(userTime);

    $("restart-js").classList.add("restart-rotate");
  
    setTimeout(() => {
      $("restart-js").classList.remove("restart-rotate");
    }, 900);
  } else if (index === text.length) {
    // typeEnd();
    // clearInterval(checkTypeEnded);
    // checkTypeEnded = undefined;

    // endOfLesson();
  } else if (funcKeys.find((key) => { return key === event.key})) {
    if (event.key === "Alt") {
      event.preventDefault();

      $a("letter").forEach((letter) => {
        if (letter.classList.contains("screen-focus")) {
          letter.classList.remove("screen-focus");
          $("stats").style.background = "var(--bw-light-gray)";
        }
      });

      clearInterval(timeIntervalID);
      timeIntervalID = undefined;
      clearInterval(timerIntervalID);
      timerIntervalID = undefined;
      clearInterval(dailyGoalIntervalID);
      dailyGoalIntervalID = undefined;

      $("screen").focus();

      $a("letter").forEach((letter) => {
        if (Number(letter.dataset.index) === indicator) {
          letter.classList.add("screen-focus");
        }
      });
    }

    if (event.key === "Tab") {
      event.preventDefault();
    }
  } else {
    if (!timerIntervalID) {
      timerIntervalID = setInterval(() => {
        timer++;
      }, 1000);

      $("stats").style.background = "var(--time-on)";

      updateStatsIntervalID = setInterval(() => {
        calculateStats();

        $("speed").textContent = `${ stats.speed } WPM`;
        $("accuracy").textContent = `${ stats.accuracy }%`;
      }, 1000);
    }

    if (!dailyGoalIntervalID) {
      dailyGoalIntervalID = setInterval(() => {
        if (dailyGoal.timer < 1) {
          clearInterval(dailyGoalIntervalID);
          dailyGoalIntervalID = undefined;
        } else {
          dailyGoal.timer--;

          let dailyGoalPercent = dailyGoal.timer === dailyGoal.totalTime ? 0 : Math.round(100 - (dailyGoal.timer * 100 / dailyGoal.totalTime));

          if (dailyGoalPercent === 0) {
            $("daily-goal-bar-filled").style.height = "0";
          } else if (dailyGoal.timer === 0) {
            $("daily-goal-bar-filled").style.height = "100%";
          } else {
            $("daily-goal-bar-filled").style.height = `${ dailyGoalPercent }%`;
          }
        }
        
        localStorage.setItem("dailyGoal", JSON.stringify(dailyGoal));
      }, 1000);
    }

    if (event.code === "Space" || event.keyCode === 32 ) {
      event.preventDefault();
    }

    if (!timeIntervalID) {
      timeIntervalID = setInterval(() => {
        time++;
        
        calculateTime();
      }, 1000);
    }

    if (!checkTypeEnded) {
      checkTypeEnded = setInterval(() => {
        if (index === text.length) {
          typeEnd();
          clearInterval(checkTypeEnded);
          checkTypeEnded = undefined;
          clearInterval(dailyGoalIntervalID);
          dailyGoalIntervalID = undefined;

          endOfLesson();
        }
      }, 150);
    }

    if (keyActiveTimeoutID) {
      $(previousKey).classList.remove("key-active");
      clearInterval(keyActiveTimeoutID);
      keyActiveTimeoutID = undefined;
    }

    if (wrongKeyTimeoutID) {
      $(previousKey).classList.remove("wrong-key");
      clearInterval(wrongKeyTimeoutID);
      wrongKeyTimeoutID = undefined;
    }

    let letter = text.slice(index, index + 1);

    if (event.key === "Shift") {
      event.preventDefault();

      if (event.code === "ShiftRight") {
        $("r-shift").classList.add("key-active");
        capitalLetter = true;
        shift.r = true;
      } 
      
      if (event.code === "ShiftLeft") {
        $("l-shift").classList.add("key-active");
        capitalLetter = true;
        shift.l = true;
      }
      
    } else {
      let userLetter = event.key; 

      if (capitalLetter && !keyboard.find((letter) => {userLetter === letter})) {
        userLetter = userLetter.toUpperCase();
      }

      if (letter === userLetter) {
        if (index === endOfRow3 - 1) {
          if (index !==  text.length - 1) {
            showTextInScreen(endOfRow3);
  
            $("letter").classList.add("screen-focus");
          }
        }

        stats.characters++;
        stats.correctCharacters++;

        indicator += 1;

        $a("letter").forEach((letter) => {
          if (Number(letter.dataset.index) === index) {
            letter.classList.remove("screen-focus");
          }

          if (Number(letter.dataset.index) === indicator) {
            letter.classList.add("screen-focus");
          }
        });

        $a("letter").forEach((letter) => {
          if (index === Number(letter.dataset.index)) {
            letter.classList.add("correct-letter");

            let symbolKey = keyboard.find((symbolKey) => symbolKey.key === userLetter);

            if (symbolKey) {
              $(symbolKey.class).classList.add("key-active");
              previousKey = symbolKey.class;
            } else {
              $(userLetter.toLowerCase()).classList.add("key-active");
              previousKey = userLetter.toLowerCase();
            }
          }
          
          if (letter.classList.contains("incorrect-letter")) {
            letter.classList.remove("incorrect-letter");
            letter.classList.add("fixed-letter");
          }
        });

        index++;

        letter = text.slice(index, index + 1);

      } else {
        stats.correctCharacters--;

        $a("letter").forEach((letter) => {
          if (Number(letter.dataset.index) === index) {
            if (letter.classList.contains("screen-focus")) {
              letter.classList.remove("screen-focus");
            }

            letter.classList.add("incorrect-letter");

            let symbolKey = keyboard.find((symbolKey) => { return symbolKey.key === userLetter });

            if (symbolKey) {
              $(symbolKey.class).classList.add("wrong-key");
              previousKey = symbolKey.class;
            } else {
              $(userLetter.toLowerCase()).classList.add("wrong-key");
              previousKey = userLetter.toLowerCase();
            }

            wrongKeyTimeoutID = setTimeout(() => {
              $(previousKey).classList.remove("wrong-key");
            }, 300);
          }
        });

        if (capitalLetter && shift.r === true) {
          $("r-shift").classList.add("wrong-key");
          
          setTimeout(() => {
            $("r-shift").classList.remove("wrong-key");
          }, 300);
        } else if (capitalLetter && shift.l === true) {
          $("l-shift").classList.add("wrong-key");
          
          setTimeout(() => {
            $("l-shift").classList.remove("wrong-key");
          }, 300);
        }
      }
    }

    if (previousKey) {
      keyActiveTimeoutID = setTimeout(() => {
        $(previousKey).classList.remove("key-active");
      }, 300);
    }
  }
});

$("screen").addEventListener("keyup", (event) => {
  event.preventDefault();

  if (event.key === "Shift" && shift.r === true) {
    $("r-shift").classList.remove("key-active");
    capitalLetter = false;
    shift.r = false;
  }
  
  if (event.key === "Shift" && shift.l === true) {
    $("l-shift").classList.remove("key-active");
    capitalLetter = false;
    shift.l = false;
  }
});

$("restart-js").addEventListener("click", (event) => {
  event.stopPropagation();

  restartType(userTime);

  $("restart-js").classList.add("restart-rotate");
  
  setTimeout(() => {
    $("restart-js").classList.remove("restart-rotate");
  }, 900);
});

$("keyboard-toggle").addEventListener("click", () => {
  if ($("keyboard").classList.contains("hide-keyboard")) {
    $("keyboard").classList.remove("hide-keyboard");
    $("keyboard-toggle").src = "../public/images/keyboard_filled_50px.png";
    settings.showKeyboard = true;
  } else {
    $("keyboard").classList.add("hide-keyboard");
    $("keyboard-toggle").src = "../public/images/keyboard_50px.png";
    settings.showKeyboard = false;
  }

  localStorage.setItem("settings", JSON.stringify(settings));
});

$("time-input-js").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    userTime = $("time-input-js").value;

    if (userTime > 1500) userTime = 1500;
    $("time-input-js").value = userTime;

    restartType(userTime);

    $("time-input-js").classList.add("time-change-success");
    
    setTimeout(() => {
      $("time-input-js").classList.remove("time-change-success");
    }, 300);
  }
});

let historyClickCooldown = false;

$("history-right").addEventListener("click", () => {
  if (historyClickCooldown) return; 

  historyClickCooldown = true;

  if (!$("history-ctn").classList.contains("hide")) {
    $a("history-box").forEach((historyBox) => {
      historyBox.classList.add("history-box-hidden");
    });

    setTimeout(() => {
      $("history-ctn").classList.add("history-ctn-collapse");
    }, 300);
  
    setTimeout(() => {
      $("history-left").classList.add("history-left-resize");
      $("history-middle").classList.add("history-middle-invisible");
    }, 600);
    
    setTimeout(() => {
      $("history-ctn").classList.add("history-ctn-resize");
    }, 900);
  
    setTimeout(() => {
      $("history-collapse-icon").classList.add("history-collapse-icon-rotate");
      $("history-ctn").classList.add("history-ctn-circle");
    }, 1200);

    $("history-ctn").classList.add("hide");
  } else {
    setTimeout(() => {
      $("history-ctn").classList.remove("history-ctn-circle");
      $("history-collapse-icon").classList.remove("history-collapse-icon-rotate");
    }, 300);
  
    setTimeout(() => {
      $("history-ctn").classList.remove("history-ctn-resize");
      $("history-left").classList.remove("history-left-resize");
    }, 600);
    
    setTimeout(() => {
      $("history-middle").classList.remove("history-middle-invisible");
    }, 900);
  
    setTimeout(() => {
      $("history-ctn").classList.remove("history-ctn-collapse");
    }, 1200);
  
    setTimeout(() => {
      $a("history-box").forEach((historyBox) => {
        historyBox.classList.remove("history-box-hidden");
      });
    }, 1500);

    $("history-ctn").classList.remove("hide");
  }

  setTimeout(() => {
    historyClickCooldown = false;
  }, 1600);
});

function showTextInScreen(start) {
  const row1 = start + 37;
  const row2 = start + (37 * 2);
  const row3 = start + (37 * 3);

  screenRow1 = "";
  screenRow2 = "";
  screenRow3 = "";

  for (let i = row1; i >= start; i--) {
    if (text[i] === " ") {
      endOfRow1 = i + 1;
      break;
    }
  }

  for (let i = row2; i >= row1; i--) {
    if (text[i] === " ") {
      endOfRow2 = i + 1;
      break;
    }
  }

  for (let i = row3; i >= row2; i--) {
    if (text[i] === " ") {
      endOfRow3 = i + 1;
      break;
    }
  }
  
  let counter = 0;

  for (let i = text.length - 1; i >= (text.length - 37); i--) {
    if (text[i] === " ") {
      break;
    } else {
      counter++;
    }
  }

  if ((endOfRow1 + counter) === text.length) {
    endOfRow1 += counter;
  }
  if ((endOfRow2 + counter) === text.length) {
    endOfRow2 += counter;
  }
  if ((endOfRow3 + counter) === text.length) {
    endOfRow3 += counter;
  }

  for (let i = start; i <= row3; i++) {
    if (i < endOfRow1) {
      screenRow1 += `<span class="letter" data-index="${i}">${text[i]}</span>`;
    } else if (i < endOfRow2) {
      screenRow2 += `<span class="letter" data-index="${i}">${text[i]}</span>`;
    } else if (i < endOfRow3) {
      screenRow3 += `<span class="letter" data-index="${i}">${text[i]}</span>`;
    }
  }

  $("screen-row-1").innerHTML = screenRow1;
  $("screen-row-2").innerHTML = screenRow2;
  $("screen-row-3").innerHTML = screenRow3;
}

function typeEnd() {
  clearInterval(timeIntervalID);
  timeIntervalID = undefined;
  clearInterval(timerIntervalID);
  timerIntervalID = undefined;

  todayStats.push({
    speed: stats.speed,
    accuracy: stats.accuracy
  });

  localStorage.setItem("todayStats", JSON.stringify(todayStats));

  // calculateTodayStats(stats);

  // const index = Object.keys(todayStats).length;
  // todayStats[index] = {
  //   speed: stats.speed,
  //   accuracy: stats.accuracy
  // };
  
  // localStorage.setItem("todayStats", JSON.stringify(todayStats));

  $("stats").style.background = "var(--bw-light-gray)";
}

function restartType(userTime) {
  time = 0;
  timer = 0;

  indicator = 0;
  index = 0;
  capitalLetter = false;

  stats.characters = 0;
  stats.correctCharacters = 0;
  stats.accuracy = 1;
  stats.speed = 0;
  stats.time = time;

  if (time > 60) {
    $("timer-js").textContent = `${ time / 60 >= 10 ? Math.floor(time / 60) : `0${ Math.floor(time / 60) }` }:${ time % 60 >= 10 ? time % 60 : `0${ time % 60  }` }`;
  } else {
    $("timer-js").textContent = `00:${ time >= 10 ? time : `0${ time }`}`;
  }

  clearInterval(timeIntervalID);
  clearInterval(updateStatsIntervalID);
  clearInterval(timerIntervalID);
  clearInterval(dailyGoalIntervalID);

  timeIntervalID = undefined;
  updateStatsIntervalID = undefined;
  timerIntervalID = undefined;
  dailyGoalIntervalID = undefined;

  showTextInScreen(0);

  $("speed").innerHTML = `${ stats.speed } WPM`;
  $("accuracy").innerHTML = `${ stats.accuracy - 1 }%`;
  $("stats").style.background = "var(--bw-light-gray)";
  $("screen").focus();
  $("letter").classList.add("screen-focus");
}

function calculateStats() {
  stats.speed = timer > 0 ? Math.floor((stats.characters / 5 / (Math.floor(timer / 60 * 100) / 100))) : 0;
          
  const accuracy = Math.round((stats.correctCharacters / stats.characters * 100));
  
  if (accuracy > 0) {
    stats.accuracy = accuracy;
  } else {
    stats.accuracy = 0;  
  }
}

function calculateTime() {
  if (time > 60) {
    $("timer-js").textContent = `
      ${ time / 60 >= 10 ? Math.floor(time / 60) : `0${ Math.floor(time / 60) }` }:
      ${ time % 60 >= 10 ? time % 60 : `0${ time % 60  }` }
    `;
  } else {
    $("timer-js").textContent = `00:${ time >= 10 ? time : `0${ time }`}`;
  }
}

$("stats-toggle").addEventListener("click", () => {
  if (!$("accuracy-ctn").classList.contains("hide-stats")) {
    $("stats-toggle").src = "../public/images/statistics_50px.png";
    
    $("accuracy-ctn").classList.add("hide-stats");
    $("speed-ctn").classList.add("hide-stats");
    settings.showStats = false;
  } else {
    $("stats-toggle").src = "../public/images/statistics_filled_50px.png";

    $("accuracy-ctn").classList.remove("hide-stats");
    $("speed-ctn").classList.remove("hide-stats");
    settings.showStats = true;
  }

  localStorage.setItem("settings", JSON.stringify(settings));
});

function endOfLesson() {
  if (
    (stats.speed < 30 && stats.accuracy < 50) ||
    (stats.speed < 30 && stats.accuracy < 60) ||
    (stats.speed < 50 && stats.accuracy < 50)
  ) {
    return window.location.href = `stat.html?lessonLevel=${ lessonBoxLevel }&lessonIndex=${ lessonBoxIndex }&speed=${ stats.speed }&accuracy=${ stats.accuracy }&lessonNumber=${ lessonNumber }`;
  }

  if (
    userLessons[lessonBoxLevel][lessonBoxIndex].speed  < stats.speed ||
    userLessons[lessonBoxLevel][lessonBoxIndex].accuracy < stats.accuracy
  ) {
    userLessons[lessonBoxLevel][lessonBoxIndex].speed = stats.speed;
    userLessons[lessonBoxLevel][lessonBoxIndex].accuracy = stats.accuracy;
  }

  localStorage.setItem("userLessons", JSON.stringify(userLessons));

  if (
    activeLesson.index === lessonBoxIndex &&
    !((activeLesson.level === "hard" && activeLesson.index === Object.keys(typeText.hard).length)) &&
    !(((lessonBoxLevel === "eazy") && activeLesson.level === "normal")) &&
    !(((lessonBoxLevel === "eazy" || lessonBoxLevel === "normal") && activeLesson.level === "hard")) &&
    !((lessonBoxLevel === activeLesson.level) && lessonBoxIndex < activeLesson.index)
  ) {
    activeLesson.index++;
  }

  if (activeLesson.level === "hard" && activeLesson.index === Object.keys(typeText.hard).length) {
    if (lessonBoxIndex >= Object.keys(typeText[lessonBoxLevel]).length && lessonBoxLevel === "eazy") {
      lessonBoxLevel = "normal";
      lessonBoxIndex = 0;
    } else if (lessonBoxIndex >= Object.keys(typeText[lessonBoxLevel]).length && lessonBoxLevel === "normal") {
      lessonBoxLevel = "hard";
      lessonBoxIndex = 0;
    }
  } else {
    if (activeLesson.index >= Object.keys(typeText[activeLesson.level]).length && activeLesson.level === "eazy") {
      activeLesson.level = "normal";
      activeLesson.index = 0;
    } else if (activeLesson.index >= Object.keys(typeText[activeLesson.level]).length && activeLesson.level === "normal") {
      activeLesson.level = "hard";
      activeLesson.index = 0;
    }
  }
  
  localStorage.setItem("activeLesson", JSON.stringify(activeLesson));

  window.location.href = `stat.html?lessonLevel=${ lessonBoxLevel }&lessonIndex=${ lessonBoxIndex }&speed=${ stats.speed }&accuracy=${ stats.accuracy }&lessonNumber=${ lessonNumber }`;
}