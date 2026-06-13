import { $, $a } from "./selector.js";
import { keyboard } from "./keyboard-config.js";
import { typeText, typendlessText } from "./typeText.js";
import { settings, dailyGoal, messages, showWeaklyStats, fullScreenTypendless, messageIntervalID } from "./home.js";

const todayStats = JSON.parse(localStorage.getItem("todayStats")) || [];

let text = "My typing practice site helps students learn every letter from A to Z. The site has many exercises, drills, and tests. A user can type sentences, paragraphs, or custom texts. The quick brown fox jumps over the lazy dog on the homepage. That famous sentence contains all twenty six letters. The site also teaches commas and periods. Punctuation matters for clear writing. Please visit my site every day for fifteen minutes of typing practice. Write about the site features. The main page shows your typing speed in words per minute. The speedometer updates after every sentence. A green light means good accuracy. A yellow light means some mistakes. A red light means too many errors. You can adjust the difficulty level easily. The site has twenty long texts just like this one. Each text takes fifteen minutes to type at fifty words per minute. You can start, stop, and continue later. The site saves your progress automatically. A progress bar shows how much remains. A timer counts down from fifteen minutes to zero. Capitalize the site name properly. My Typing Practice Site is the full name. The subpages have names like Speed Test, Accuracy Drill, and Text Library. Do not capitalize common words like homepage, button, or menu. Commas separate the different sections of the site. Periods end every instruction on the site. Click the start button. Type the text shown. Watch your speed. Check your errors. Fix mistakes quickly. Finish all twenty texts. See your improvement. That is the whole process. Simple and effective. The quick brown fox jumps over the lazy dog on every page. That fox is the site mascot. That dog is also a mascot. Together they represent speed and relaxation. The fox teaches you to type fast. The dog teaches you to type calmly. Both skills are important for success. Write about the site layout. At the top, you see a large text box. Below the text box, you see your typing area. On the right side, a statistics panel shows speed, accuracy, and time remaining. On the left side, a menu links to different exercises. The bottom has a help button and contact link. Each part of the layout has a purpose. The text box shows the source text in black. Your typing area shows your input in blue. Mistakes appear in red with an underline. Correct letters turn green. The statistics panel motivates you with numbers. The menu helps you navigate quickly. Use commas to describe the site layout. The top, middle, and bottom sections are clearly labeled. The left menu, right panel, and center typing area work together. You can click the start button, pause the timer, or reset the text at any time. Commas make these instructions easy to follow. The lazy dog on the site has a name. His name is Dozy. Dozy the dog sleeps near the bottom corner of every page. A small animation shows Dozy breathing slowly. When you type perfectly, Dozy smiles. When you make mistakes, Dozy frowns. When you finish a text, Dozy gives a thumbs up. Write about the site statistics. Your speed is measured in words per minute. A word is five characters including spaces. Your accuracy is measured as a percentage. Ninety five percent or higher is excellent. Ninety percent is good. Eighty five percent needs improvement. Below eighty percent means restart the exercise. Each statistic updates in real time. After every word, the speed changes slightly. After every sentence, the accuracy recalculates. The timer counts down second by second. The progress bar fills pixel by pixel. Everything happens instantly without refreshing the page. Capitalize the statistic names on the dashboard. Gross Words Per Minute, Net Words Per Minute, Accuracy Percentage, Time Remaining, Errors Count, and Progress Percent. Do not capitalize the numbers themselves. Commas separate multiple statistics in the display. Commas join related ideas about the site. If you finish all twenty texts, you earn a certificate. When your accuracy stays above ninety five percent, you unlock hard mode. Because the site saves your progress, you can practice anywhere anytime. These are complex sentences with commas. The quick fox on the site has a name too. His name is Zip. Zip the fox runs across the top of every page. When you type fast, Zip runs faster. When you type slowly, Zip walks. When you make no mistakes, Zip does a backflip. When you make many mistakes, Zip sits down and looks sad. Zip and Dozy make learning fun. Write about the site settings. You can change the font size from small to large. You can change the theme from light to dark. You can enable or disable sound effects. You can turn the timer sound on or off. You can reset all your progress if you want to start over. Use these settings carefully. Each setting affects your experience. A larger font helps people with poor vision. A dark theme reduces eye strain at night. Sound effects provide feedback for errors. The timer sound alerts you when fifteen minutes end. Resetting progress erases all your past work forever. Remember every letter from A to Z on my site. The site exercises include sentences with Q, X, Z, J, and V. Quartz, xylophone, zebra, jigsaw, and vortex appear often. The quick brown fox jumps over the lazy dog covers most letters but misses no letter actually it covers all. Yes that sentence has every letter including X? Wait no it does not. The quick brown fox jumps over the lazy dog has no X. My site uses pack my box with five dozen liquor jugs instead. That sentence has X in box. Good. End of text eleven. You are more than halfway done. Close your eyes for ten seconds. Breathe in slowly. Breathe out slowly. Then begin text twelve. Zip the fox is running. Dozy the dog is sleeping. My typing site is waiting for you. You are doing excellent work today. Keep typing.";

let textsHTML = "";

typendlessText.forEach((text, index) => {
  let textSliced = text.slice(0, 110);

  for (let i = textSliced.length - 1; i > 0; i--) {
    if (textSliced[i] === " ") {
      textSliced = textSliced.slice(0, i);
      break;
    }
  }

  textsHTML += `
    <div class="choose-text-box" data-index="${ index }">
      ${ textSliced }
    </div>
  `;
});

$("choose-text").innerHTML = textsHTML;

$("choose-text").addEventListener("click", (event) => {
  event.stopPropagation();
});

$a("choose-text-box").forEach((textBox) => {
  textBox.addEventListener("click", (event) => {
    event.stopPropagation();

    const textIndex = textBox.dataset.index;
    text = typendlessText[textIndex];

    $("choose-text").classList.remove("choose-text-visible");
    $("text-toggle").src = "../public/images/text_color_50px.png";
    $("stats").style.display = "flex";

    showTextInScreen(0);
    $("screen").focus();
    $("letter").classList.add("screen-focus");

    fullScreenTypendless(messageIntervalID);
  });
});

$("text-toggle").addEventListener("click", () => {
  if (!$("choose-text").classList.contains("choose-text-visible")) {
    $("choose-text").classList.add("choose-text-visible");
    if (!settings.darkMode) {
      $("text-toggle").src = "../public/images/text_color_gray_50px.png";
    } else {
      $("text-toggle").src = "../public/images/text_color_gray_50px_dm.png";
    }
    $("stats").style.display = "none";
  } else {
    $("choose-text").classList.remove("choose-text-visible");
    $("text-toggle").src = "../public/images/text_color_50px.png";
    $("stats").style.display = "flex";
  }
});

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

let screenRow1 = "";
let screenRow2 = "";
let screenRow3 = "";

let endOfRow1 = 0;
let endOfRow2 = 0;
let endOfRow3 = 0;

showTextInScreen(0);

let indicator = 0;
let userTime = settings.typendlessTime || 120;

$("time-input-js").value = userTime;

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

let time = userTime;

calculateTime();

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

    fullScreenTypendless(messageIntervalID);
  } else if (time === 0 || index === text.length) {
    // user can't type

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

    if (!dailyGoalIntervalID && !messages.dailyGoalCompleted) {
      dailyGoalIntervalID = setInterval(() => {
        if (dailyGoal.timer === 0) {
          messages.dailyGoalCompleted = true;
          localStorage.setItem("messages", JSON.stringify(messages));
        
          setTimeout(() => {
            $("popup-message-ctn").classList.add("popup-message-ctn-visible");
        
            $("daily-goal-pinned").classList.add("none");
            $("pin-daily-goal").src = "../public/images/pin_50px.png";
            settings.pinnedDailyGoal = false;
            localStorage.setItem("settings", JSON.stringify(settings));
          }, 1000);
        
          setTimeout(() => {
            $("popup-message-ctn").classList.remove("popup-message-ctn-visible");
          }, 6000);

          clearInterval(dailyGoalIntervalID);
          dailyGoalIntervalID = undefined;
        } else {
          dailyGoal.timer--;
          localStorage.setItem("dailyGoal", JSON.stringify(dailyGoal));

          let dailyGoalPercent = dailyGoal.timer === dailyGoal.totalTime ? 0 : Math.round(100 - (dailyGoal.timer * 100 / dailyGoal.totalTime));

          if (dailyGoalPercent === 0) {
            $("daily-goal-bar-filled").style.height = "0";
            $("daily-goal-filled").style.width = "0";
          } else if (dailyGoal.timer === 0) {
            $("daily-goal-bar-filled").style.height = "100%";
            $("daily-goal-filled").style.width = "100%";
          } else {
            $("daily-goal-bar-filled").style.height = `${ dailyGoalPercent }%`;
            $("daily-goal-filled").style.width = `${ dailyGoalPercent }%`;
          }
        }
      }, 1000);
    }

    if (event.code === "Space" || event.keyCode === 32 ) {
      event.preventDefault();
    }

    if (!timeIntervalID && time !== 0) {
      timeIntervalID = setInterval(() => {
        if (time === 1) {
          clearInterval(timeIntervalID);
          clearInterval(updateStatsIntervalID);
          clearInterval(timerIntervalID);

          calculateStats();
          
          $("speed").textContent = `${ stats.speed } WPM`;
          $("accuracy").textContent = `${ stats.accuracy }%`;
        }
    
        time--;
        
        calculateTime();
      }, 1000);
    }

    if (!checkTypeEnded) {
      checkTypeEnded = setInterval(() => {
        if (time === 0 || index === text.length) {
          typeEnd();
          clearInterval(checkTypeEnded);
          checkTypeEnded = undefined;
          clearInterval(dailyGoalIntervalID);
          dailyGoalIntervalID = undefined;
        }
      }, 100);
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
          showTextInScreen(endOfRow3);

          $("letter").classList.add("screen-focus");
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

  fullScreenTypendless(messageIntervalID);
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

$("time-input-js").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    userTime = $("time-input-js").value;

    if (userTime > 1500) userTime = 1500;
    $("time-input-js").value = userTime;

    settings.typendlessTime = $("time-input-js").value;
    localStorage.setItem("settings", JSON.stringify(settings));

    restartType(userTime);

    $("time-input-js").classList.add("time-change-success");
    
    setTimeout(() => {
      $("time-input-js").classList.remove("time-change-success");
    }, 300);

    fullScreenTypendless(messageIntervalID);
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

  showWeaklyStats();
  // const index = Object.keys(todayStats).length;
  // todayStats[index] = {
  //   speed: stats.speed,
  //   accuracy: stats.accuracy
  // };
  
  // localStorage.setItem("todayStats", JSON.stringify(todayStats));

  $("stats").style.background = "var(--bw-light-gray)";
}

function restartType(userTime) {
  time = userTime;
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