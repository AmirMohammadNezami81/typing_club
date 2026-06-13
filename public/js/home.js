import { $, $a } from "./selector.js";
import { keyboard } from "./keyboard-config.js";
import { typeText } from "./typeText.js";
import { starsHTML } from "./functions.js";

const messages = JSON.parse(localStorage.getItem("messages")) || {
  dailyGoalCompleted: false
};

const userLessons = JSON.parse(localStorage.getItem("userLessons")) || {
  "eazy": {},
  "normal": {},
  "hard": {}
};

const activeLesson = JSON.parse(localStorage.getItem("activeLesson")) || {
  level: "eazy",
  index: 0
};

localStorage.setItem("activeLesson", JSON.stringify(activeLesson));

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

const userData = JSON.parse(localStorage.getItem("userData")) || {
  username: "AmirMohammad",
  bio: "Hard work always pays off!",
  profilePic: "../public/images/profile_pic_16.jpg"
};

let dailyGoalPercent = dailyGoal.timer === dailyGoal.totalTime ? 0 : Math.round(100 - (dailyGoal.timer * 100 / dailyGoal.totalTime));

// load theme

if (settings.darkMode) {
  activeDarkMode();
} else {
  activeLightMode();
}

// header menu popup setting

if (settings.showheaderMenuPopup) {
  $("header-menu-popup").classList.add("header-menu-popup-visible");

  if ($("header-menu-icon").classList.contains("header-menu-icon-rotate")) {
    $("header-menu-icon").classList.remove("header-menu-icon-rotate");
    if (document.documentElement.getAttribute("data-theme") === "light") {
      $("header-menu-icon").src = "../public/images/xbox_menu_50px.png";
    } else {
      $("header-menu-icon").src = "../public/images/xbox_menu_50px_dm.png";
    }
  } else {
    $("header-menu-icon").classList.add("header-menu-icon-rotate");
    if (document.documentElement.getAttribute("data-theme") === "light") {
      $("header-menu-icon").src = "../public/images/top_menu_50px.png";
    } else {
      $("header-menu-icon").src = "../public/images/top_menu_50px_dm.png";
    }
  }
}

// diagram

const today = new Date();
let lastDate = new Date(JSON.parse(localStorage.getItem("lastDate"))) || undefined;

if (!lastDate) {
  lastDate = today;
  localStorage.setItem("lastDate", JSON.stringify(lastDate));
}

let todayStats = JSON.parse(localStorage.getItem("todayStats")) || [];
const weaklyStats = JSON.parse(localStorage.getItem("weaklyStats")) || [];

if (weaklyStats.length === 0) {
  for (let i = 0; i <= 6; i++) {
    if (i === 0) {
      weaklyStats.push({
        day: today.getDate(),
        month: today.toLocaleString("default", { month: "short" }),
        speed: 0,
        accuracy: 0
      });
    } else {
      const monthDaysCount = {
        31: [
          "Jan", "Feb", "Apr", "Jun", "Aug", "Sep", "Nov"
        ],
        30: [
          "May", "Jul", "Oct", "Dec"
        ],
        28: [
          "Mar"
        ]
      };
      const date = new Date();

      let day;
      let changedMonth;

      if (today.getDate() - i <= 0) {
        date.setMonth(date.getMonth() - 1);
        changedMonth = date.toLocaleString("default", { month: "short" });

        Object.values(monthDaysCount[31]).forEach((month) => {
          if (today.toLocaleString("default", { month: "short" }) === month) {
            day = 31; 
          }
        });
        Object.values(monthDaysCount[30]).forEach((month) => {
          if (today.toLocaleString("default", { month: "short" }) === month) {
            day = 30;
          }
        });
        Object.values(monthDaysCount[28]).forEach((month) => {
          if (today.toLocaleString("default", { month: "short" }) === month) {
            day = 28;
          }
        });

        if (today.getDate() - i === -1) {
          day = day - 1;
        } else if (today.getDate() - i === -2) {
          day = day - 2;
        } else if (today.getDate() - i === -3) {
          day = day - 3;
        } else if (today.getDate() - i === -4) {
          day = day - 4;
        } else if (today.getDate() - i === -5) {
          day = day - 5;
        } 
      }

      weaklyStats.push({
        day: day ? day : today.getDate() - i,
        month: changedMonth ? changedMonth : today.toLocaleString("default", { month: "short" }),
        speed: 0,
        accuracy: 0
      });
    }
  }

  localStorage.setItem("weaklyStats", JSON.stringify(weaklyStats));
} else {
  for (let i = 0; i <= 6; i++) {
    if (i === 0) {
      weaklyStats[i].day = today.getDate();
      weaklyStats[i].month = today.toLocaleString("default", { month: "short" });
    } else {
      const monthDaysCount = {
        31: [
          "Jan", "Feb", "Apr", "Jun", "Aug", "Sep", "Nov"
        ],
        30: [
          "May", "Jul", "Oct", "Dec"
        ],
        28: [
          "Mar"
        ]
      };
      const date = new Date();

      let day;
      let changedMonth;

      if (today.getDate() - i <= 0) {
        date.setMonth(date.getMonth() - 1);
        changedMonth = date.toLocaleString("default", { month: "short" });

        Object.values(monthDaysCount[31]).forEach((month) => {
          if (today.toLocaleString("default", { month: "short" }) === month) {
            day = 31; 
          }
        });
        Object.values(monthDaysCount[30]).forEach((month) => {
          if (today.toLocaleString("default", { month: "short" }) === month) {
            day = 30;
          }
        });
        Object.values(monthDaysCount[28]).forEach((month) => {
          if (today.toLocaleString("default", { month: "short" }) === month) {
            day = 28;
          }
        });

        if (today.getDate() - i === -1) {
          day = day - 1;
        } else if (today.getDate() - i === -2) {
          day = day - 2;
        } else if (today.getDate() - i === -3) {
          day = day - 3;
        } else if (today.getDate() - i === -4) {
          day = day - 4;
        } else if (today.getDate() - i === -5) {
          day = day - 5;
        } 
      }

      weaklyStats[i].day = day ? day : today.getDate() - i;
      weaklyStats[i].month = changedMonth ? changedMonth : today.toLocaleString("default", { month: "short" });
    }
  }

  localStorage.setItem("weaklyStats", JSON.stringify(weaklyStats));
}

if (today.getDate() > lastDate.getDate()) {
  todayStats = [];
  localStorage.setItem("todayStats", JSON.stringify(todayStats));

  for (let i = 6; i > 0; i--) {
    weaklyStats[i].speed = weaklyStats[i - 1].speed;
    weaklyStats[i].accuracy = weaklyStats[i - 1].accuracy;
  }

  weaklyStats[0] = {
    day: today.getDate(),
    month: today.toLocaleString("default", { month: "short" }),
    speed: 0,
    accuracy: 0  
  }

  lastDate = today;
  localStorage.setItem("lastDate", JSON.stringify(lastDate));

  dailyGoal.timer = 15 * 60;
  dailyGoal.totalTime = 15 * 60;
  dailyGoalPercent = 0;
  $("daily-goal-timer").value = 15;

  $("daily-goal-bar-filled").style.height = "0";
  $("daily-goal-filled").style.width = "0";
  
  localStorage.setItem("dailyGoal", JSON.stringify(dailyGoal));
  
  messages.dailyGoalCompleted = false;
  localStorage.setItem("messages", JSON.stringify(messages));

  $("daily-goal-pinned").classList.add("none");
  if (!settings.darkMode) {
    $("pin-daily-goal").src = "../public/images/pin_50px.png";
  } else {
    $("pin-daily-goal").src = "../public/images/pin_50px_dm.png";
  }
  settings.pinnedDailyGoal = false;
  localStorage.setItem("settings", JSON.stringify(settings));
}

showWeaklyStats();

showLoginForm();
showRegisterForm();

document.body.classList.add("cooldown");

let width = 0;

const loadingIntervalID = setInterval(() => {
  width += 3;
  if (width >= 100) {
    clearInterval(loadingIntervalID);
    setTimeout(() => {
      document.body.classList.remove("cooldown");
      $("loading-site").classList.add("loading-site-invisible");
    }, 700);
  }
  $("loading-progress-bar").style.width = `${ width }%`;
}, 50);

$("login-btn").addEventListener("click", () => {
  $("header-menu-popup").style.display = "none";
  $("header-menu-icon").style.display = "none";
  $("daily-goal-pinned").classList.add("none");

  if (!$("login-form").classList.contains("login-form-visible")) {
    window.scrollTo(0, 0);

    $("wrapper-form").classList.add("visible");
    $("login-form").classList.add("login-form-visible");
    $("wrapper-form").classList.add("login-form-visible");
    document.body.classList.add("no-scroll");

    $("login-form").innerHTML = `
      <div class="form-top-bar">
        <img class="close-form" src="../public/images/close_208px.png">
      </div>
      <div class="show-form-ctn">
        <div class="show-login-form show-form-selected">LOGIN</div>
        <div class="show-register-form">REGISTER</div>
      </div>
      <div class="form-ipt-ctn">
        <p>Username</p>
        <input class="form-ipt" type="text">
      </div>
      <div class="form-ipt-ctn">
        <p>Password</p>
        <input class="form-ipt" type="password">
      </div>
      <div class="form-options-ctn">
        <label class="checkbox-ctn">
          <input type="checkbox">
          <span class="custom-checkbox"></span>
          Remember me
        </label>
        <a class="forget-password" href="#">Forget password?</a>
      </div>
      <div class="form-submit-ctn">
        <button>LOGIN</button>
      </div>
    `;

    showLoginForm();
    showRegisterForm();
    closeForm();
  }
});

$("site-title").addEventListener("click", () => {
  window.location.href = "home.html"
});

$("header-menu-icon").addEventListener("click", () => {
  if ($("header-menu-icon").classList.contains("header-menu-icon-rotate")) {
    $("header-menu-icon").classList.remove("header-menu-icon-rotate");
    if (document.documentElement.getAttribute("data-theme") === "light") {
      $("header-menu-icon").src = "../public/images/xbox_menu_50px.png";
    } else {
      $("header-menu-icon").src = "../public/images/xbox_menu_50px_dm.png";
    }
  } else {
    $("header-menu-icon").classList.add("header-menu-icon-rotate");
    if (document.documentElement.getAttribute("data-theme") === "light") {
      $("header-menu-icon").src = "../public/images/top_menu_50px.png";
    } else {
      $("header-menu-icon").src = "../public/images/top_menu_50px_dm.png";
    }
  }

  if ($("header-menu-popup").classList.contains("header-menu-popup-visible")) {
    $("header-menu-popup").classList.remove("header-menu-popup-visible");
    settings.showheaderMenuPopup = false;
    localStorage.setItem("settings", JSON.stringify(settings));
  } else {
    $("header-menu-popup").classList.add("header-menu-popup-visible");
    settings.showheaderMenuPopup = true;
    localStorage.setItem("settings", JSON.stringify(settings));
  }
});

headerMenuIconEvents("profile-button", "profile-image", "../public/images/male_user", 50);
headerMenuIconEvents("lessons-button", "lessons-image", "../public/images/flashcards", 50);
headerMenuIconEvents("typendless-button", "typendless-image", "../public/images/type", 50);
headerMenuIconEvents("typendless-button", "typendless-image", "../public/images/type", 50);
headerMenuIconEvents("logout-ctn", "logout-pic", "../public/images/logout", 40);
headerMenuIconEvents("edit-bio-ctn", "edit-bio-icon", "../public/images/edit", 40);

$("lessons-button").addEventListener("click", () => {
  window.scrollTo({
    top: 660,
    left: 0,
    behavior: "smooth"
  });
});

$("profile-button").addEventListener("click", () => {
  window.scrollTo({
    top: 1180,
    left: 0,
    behavior: "smooth"
  });
});

$("typendless-button").addEventListener("click", () => {
  window.scrollTo({
    top: 1545,
    left: 0,
    behavior: "smooth"
  });
});

const welcomeSentence = "Don't fear mistakes. Fear not learning from them. Now take a deep breath and type your next sentence better than the last.";

let monitor = "";
let index = 0;
let previousKey;

export let messageIntervalID;

setTimeout(() => {
  messageIntervalID = setInterval(() => {
    if (previousKey) {
      $(previousKey).classList.remove("key-active");
    }
  
    if (index <= welcomeSentence.length - 1) {
      monitor = welcomeSentence.slice(0, index + 1);
      $("welcome-monitor").innerHTML = monitor;
  
      let key = welcomeSentence.slice(index, index + 1);
      let symbolKey = keyboard.find(oneKey => oneKey.key === key);
  
      if (symbolKey) {
        $(symbolKey.class).classList.add("key-active");
        previousKey = symbolKey.class;
      } else {
        $(key.toLowerCase()).classList.add("key-active");
        previousKey = key.toLowerCase();
      }
    } else {
      clearInterval(messageIntervalID);
    }
  
    index++;
  }, 150);
}, 2700);

// screen

export function fullScreenTypendless(messageIntervalID) {
  $("welcome-keyboard").innerHTML = "";

  clearInterval(messageIntervalID);
  $("welcome-monitor").innerHTML = welcomeSentence;

  $("middle-menu").style.display = "none";
  $("right-menu").style.top = "10px";
  $("left-menu").style.top = "10px";
  $("type-ctn").style.paddingTop = "50px";
  $("type-ctn").style.boxShadow = "none";
  $("type-ctn").style.backgroundColor = "var(--main-ultra-lighter-green)";
  $("stats").style.top = "252px";
  $("login-btn").style.display = "none";
  $("header-menu-icon").style.display = "none";
  $("typendless-back-btn").style.display = "block";
  $("header-menu-popup").style.display = "none";
  
  window.scrollTo({ top: 1545 });
  document.body.classList.add("no-scroll");
}

$("screen").addEventListener("click", (event) => {
  event.stopPropagation();

  fullScreenTypendless(messageIntervalID);
});

$("typendless-back-btn").addEventListener("click", () => {
  $("middle-menu").style.display = "flex";
  $("right-menu").style.top = "45px";
  $("left-menu").style.top = "45px";
  $("type-ctn").style.paddingTop = "85px";
  $("type-ctn").style.boxShadow = "0 0 5px var(--shadow-light-gray)";
  $("type-ctn").style.backgroundColor = "var(--bw-white)";
  $("stats").style.top = "288px";
  $("login-btn").style.display = "block";
  $("header-menu-icon").style.display = "block";
  $("typendless-back-btn").style.display = "none";
  $("header-menu-popup").style.display = "flex";
  
  document.body.classList.remove("no-scroll");

  $("welcome-keyboard").innerHTML = `
    <div class="rows">
      <div class="backtick key">\`</div>
      <div class="one key">1</div>
      <div class="two key">2</div>
      <div class="three key">3</div>
      <div class="four key">4</div>
      <div class="five key">5</div>
      <div class="six key">6</div>
      <div class="seven key">7</div>
      <div class="eight key">8</div>
      <div class="nine key">9</div>
      <div class="zero key">0</div>
      <div class="minus key">-</div>
      <div class="equal key">=</div>
      <div class="backspace key backspace right-key center-key">Backspace</div>
    </div>
    <div class="rows">
      <div class="tab key tab center-key">Tab</div>
      <div class="q key key-row-2">Q</div>
      <div class="w key key-row-2">W</div>
      <div class="e key key-row-2">E</div>
      <div class="r key key-row-2">R</div>
      <div class="t key key-row-2">T</div>
      <div class="y key key-row-2">Y</div>
      <div class="u key key-row-2">U</div>
      <div class="i key key-row-2">I</div>
      <div class="o key key-row-2">O</div>
      <div class="p key key-row-2">P</div>
      <div class="open-square-bracket key key-row-2">[</div>
      <div class="close-square-bracket key key-row-2">]</div>
      <div class="back-slash key">\</div>
    </div>
    <div class="rows">
      <div class="capslock key capslock center-key">CapsLk</div>
      <div class="a key">A</div>
      <div class="s key">S</div>
      <div class="d key">D</div>
      <div class="f key">F</div>
      <div class="g key">G</div>
      <div class="h key">H</div>
      <div class="j key">J</div>
      <div class="k key">K</div>
      <div class="l key">L</div>
      <div class="semicolon key">;</div>
      <div class="single-qoutation key">'</div>
      <div class="enter key right-key center-key">Enter</div>
    </div>
    <div class="rows">
      <div class="l-shift key center-key">Shift</div>
      <div class="z key">Z</div>
      <div class="x key">X</div>
      <div class="c key">C</div>
      <div class="v key">V</div>
      <div class="b key">B</div>
      <div class="n key">N</div>
      <div class="m key">M</div>
      <div class="comma key">,</div>
      <div class="dot key">.</div>
      <div class="forward-slash key">/</div>
      <div class="up-arrow key arrow-key-ctn">
        <img class="arrow-key" src="../public/images/arrow_500px${ !settings.darkMode ? "" : "_dm" }.png">
      </div>
      <div class="r-shift key right-key center-key">Shift</div>
    </div>
    <div class="rows">
      <div class="l-ctrl key center-key">Ctrl</div>
      <div class="fn key center-key">Fn</div>
      <div class="windows key windows-key-ctn">
        <img class="windows-key" src="../public/images/windows8_208px${ !settings.darkMode ? "" : "_dm" }.png">
      </div>
      <div class="l-alt key center-key">Alt</div>
      <div class="space key space center-key">Space</div>
      <div class="r-alt key center-key">Alt</div>
      <div class="left-arrow key arrow-key-ctn">
        <img class="arrow-key" src="../public/images/arrow_500px${ !settings.darkMode ? "" : "_dm" }.png">
      </div>
      <div class="down-arrow key arrow-key-ctn">
        <img class="arrow-key" src="../public/images/arrow_500px${ !settings.darkMode ? "" : "_dm" }.png">
      </div>
      <div class="right-arrow key arrow-key-ctn">
        <img class="arrow-key" src="../public/images/arrow_500px${ !settings.darkMode ? "" : "_dm" }.png">
      </div>
      <div class="r-ctrl key center-key right-key">Ctrl</div>
    </div>
  `;
});

// load lessons

if (settings.pinnedDailyGoal) {
  $("daily-goal-pinned").classList.remove("none");
  if (!settings.darkMode) {
    $("pin-daily-goal").src = "../public/images/pinned_50px.png";
  } else {
    $("pin-daily-goal").src = "../public/images/pinned_50px_dm.png";
  }
}

if (Object.keys(userLessons.eazy).length === 0) {
  for (let i = 0; i < Object.keys(typeText.eazy).length; i++) {
    userLessons.eazy[i] = { stars: 0, speed: 0, accuracy: 0};
  }
  
  for (let i = 0; i < Object.keys(typeText.normal).length; i++) {
    userLessons.normal[i] = { stars: 0, speed: 0, accuracy: 0};
  }
  
  for (let i = 0; i < Object.keys(typeText.normal).length; i++) {
    userLessons.hard[i] = { stars: 0, speed: 0, accuracy: 0};
  }
  
  localStorage.setItem("userLessons", JSON.stringify(userLessons));
}

let textHTML = "";

if (activeLesson.level === "eazy") {
  textHTML = loadLessons("eazy");
} else if (activeLesson.level === "normal") {
  textHTML = loadLessons("normal");
} else if (activeLesson.level === "hard") {
  textHTML = loadLessons("hard");
}

$("lesson-section").innerHTML = textHTML;
textHTML = "";

lockLessons(false);
clickLessonBox();

const urlParams = new URLSearchParams(window.location.search);

let isLessons = urlParams.get("lessons");

setTimeout(() => {
  const url = new URL(window.location.href);
  url.searchParams.delete("lessons");
  window.history.pushState({}, '', url);
}, 3000);

if (isLessons) {
  window.scrollTo({ top: 660, behavior: "smooth" });
}

$a("lesson-part-js").forEach((lessonPart) => {
  lessonPart.addEventListener("click", () => {
    if (!lessonPart.classList.contains("selected-lesson")) {
      $("selected-lesson").classList.remove("selected-lesson");
      lessonPart.classList.add("selected-lesson");
    }

    if (lessonPart.textContent === "EAZY") {
      textHTML = loadLessons("eazy");
    } else if (lessonPart.textContent === "NORMAL") {
      textHTML = loadLessons("normal");
    } else if (lessonPart.textContent === "HARD") {
      textHTML = loadLessons("hard");
    }

    $("lesson-section").innerHTML = textHTML;
    textHTML = "";

    lockLessons();
    clickLessonBox();
  });
});

$("logout-ctn").addEventListener("click", () => {
  $("header-menu-popup").style.display = "none";
  $("header-menu-icon").style.display = "none";
  $("daily-goal-pinned").classList.add("none");

  window.scrollTo(0, 0);

  $("wrapper-form").classList.add("visible");
  $("login-form").classList.add("login-form-visible");
  $("wrapper-form").classList.add("login-form-visible");
  document.body.classList.add("no-scroll");

  $("login-form").innerHTML = `
    <div class="form-top-bar">
      <img class="close-form" src="../public/images/close_208px.png">
    </div>
    <div class="show-form-ctn">
      <div class="show-login-form show-form-selected">LOGIN</div>
      <div class="show-register-form">REGISTER</div>
    </div>
    <div class="form-ipt-ctn">
      <p>Username</p>
      <input class="form-ipt" type="text">
    </div>
    <div class="form-ipt-ctn">
      <p>Password</p>
      <input class="form-ipt" type="password">
    </div>
    <div class="form-options-ctn">
      <label class="checkbox-ctn">
        <input type="checkbox">
        <span class="custom-checkbox"></span>
        Remember me
      </label>
      <a class="forget-password" href="#">Forget password?</a>
    </div>
    <div class="form-submit-ctn">
      <button>LOGIN</button>
    </div>
  `;

  showLoginForm();
  showRegisterForm();
  closeForm();
});

// popup message

$("close-popup").addEventListener("click", () => {
  $("popup-message-ctn").classList.remove("popup-message-ctn-visible");
});

// profile

$("profile-pic").src = userData.profilePic;

$("username").textContent = userData.username;
$("edit-username-input").value = userData.username;
$("bio").textContent = userData.bio;
$("edit-bio-input").value = userData.bio;

$("profile-pic-ctn").addEventListener("click", () => {
  $("profile-list").style.display = "block";
});

let profilePicTemp;

$a("profile-list-pic").forEach((profilePic) => {
  profilePic.addEventListener("click", () => {
    profilePicTemp = profilePic.src;
    $("profile-pic").src = profilePicTemp;
  });
});

$("profile-list-save-btn").addEventListener("click", () => {
  if (!profilePicTemp) {
    $("profile-list").style.display = "none";
  } else {
    if (profilePicTemp === userData.profilePic) {
      $("profile-list").style.display = "none";
    } else {
      $("profile-pic").src = profilePicTemp;
      userData.profilePic = profilePicTemp;
      localStorage.setItem("userData", JSON.stringify(userData));
      
      profilePicTemp = undefined;
      $("profile-list").style.display = "none";
    
      $("message").textContent = "Profile saved successfully!";
      $("popup-message-ctn").classList.add("popup-message-success");
      $("popup-message-ctn").classList.remove("popup-message-failed");
      $("popup-message-ctn").classList.add("popup-message-ctn-visible");
    
      if (!usernamePopupTimeoutID) {
        usernamePopupTimeoutID = setTimeout(() => {
          $("popup-message-ctn").classList.remove("popup-message-ctn-visible");
          usernamePopupTimeoutID = undefined;
        }, 3000);
      }
    }
  }
});

$("profile-list-cancel-btn").addEventListener("click", () => {
  $("profile-pic").src = userData.profilePic;

  profilePicTemp = undefined;
  $("profile-list").style.display = "none";
});

let username = "";
let bio = "";

$("edit-bio-icon").addEventListener("click", () => {
  username = $("username").textContent;
  bio = $("bio").textContent;

  $("username").classList.add("none");
  $("edit-username-input").classList.remove("none");
  $("bio").classList.add("none");
  $("edit-bio-input").classList.remove("none");
});

let usernamePopupTimeoutID;

$("edit-bio-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();

    editUserInfo();
  }
});

$("edit-username-input").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();

    editUserInfo();
  }
});

let avgSpeedLessons = 0;
let lessonsPassed = 0;
let avgAccuracyLessons = 0;
let totalStarsEarned = 0;

Object.values(userLessons.eazy).forEach((lesson) => {
  if (lesson.stars !== 0) {
    lessonsPassed++;
  }

  totalStarsEarned += lesson.stars;
  avgSpeedLessons += lesson.speed;
  avgAccuracyLessons += lesson.accuracy;
});

avgSpeedLessons = Math.round(avgSpeedLessons / lessonsPassed);
avgAccuracyLessons = Math.round(avgAccuracyLessons / lessonsPassed);

$("avg-speed").textContent = `${ isNaN(avgSpeedLessons) ? 0 : avgSpeedLessons } WPM`;
$("avg-accuracy").textContent = `${ isNaN(avgAccuracyLessons) ? 0 : (avgAccuracyLessons > 100 ? 100 : avgAccuracyLessons) }%`;

const totalStars = (Object.keys(userLessons.eazy).length +
  Object.keys(userLessons.normal).length +
  Object.keys(userLessons.hard).length) * 5;

const starsEarnedPercent = Math.round((totalStarsEarned / totalStars) * 100);

if (lessonsPassed !== 0 && starsEarnedPercent === 0) {
  $("stars-bar-filled").style.width = "1%";
} else {
  $("stars-bar-filled").style.width = `${ starsEarnedPercent }%`;
}

$("stars-earned").textContent = totalStarsEarned;
$("total-stars").textContent = totalStars;

// daily goal

$("daily-goal-timer").value = dailyGoal.totalTime / 60 || 15;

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

if (messages.dailyGoalCompleted) {
  $("daily-goal-pinned").classList.add("none");
  if (!settings.darkMode) {
    $("pin-daily-goal").src = "../public/images/pin_50px.png";
  } else {
    $("pin-daily-goal").src = "../public/images/pin_50px_dm.png";
  }
  settings.pinnedDailyGoal = false;
  localStorage.setItem("settings", JSON.stringify(settings));
}

if (dailyGoal.timer === 0 && !messages.dailyGoalCompleted) {
  messages.dailyGoalCompleted = true;
  localStorage.setItem("messages", JSON.stringify(messages));

  setTimeout(() => {
    $("popup-message-ctn").classList.add("popup-message-ctn-visible");

    $("daily-goal-pinned").classList.add("none");
    if (settings.darkMode) {
      $("pin-daily-goal").src = "../public/images/pin_50px.png";
    } else {
      $("pin-daily-goal").src = "../public/images/pin_50px_dm.png";
    }
    settings.pinnedDailyGoal = false;
    localStorage.setItem("settings", JSON.stringify(settings));
  }, 1000);

  setTimeout(() => {
    $("popup-message-ctn").classList.remove("popup-message-ctn-visible");
  }, 6000);
}

$("daily-goal-timer").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    if (Number($("daily-goal-timer").value) <= 0) {
      dailyGoal.timer = 1 * 60;
      dailyGoal.totalTime = 1 * 60;
      dailyGoalPercent = 0;
      $("daily-goal-timer").value = 1;

      $("daily-goal-bar-filled").style.height = "0";
      $("daily-goal-filled").style.width = "0";
    } else if (Number($("daily-goal-timer").value) > 25) {
      dailyGoal.timer = 25 * 60;
      dailyGoal.totalTime = 25 * 60;
      dailyGoalPercent = 0;
      $("daily-goal-timer").value = 25;
      
      $("daily-goal-bar-filled").style.height = "0";
      $("daily-goal-filled").style.width = "0";
    } else {
      dailyGoal.timer = Number($("daily-goal-timer").value) * 60;
      dailyGoal.totalTime = Number($("daily-goal-timer").value) * 60;
      dailyGoalPercent = 0;
      
      $("daily-goal-bar-filled").style.height = "0";
      $("daily-goal-filled").style.width = "0";
    }
    
    localStorage.setItem("dailyGoal", JSON.stringify(dailyGoal));
    
    messages.dailyGoalCompleted = false;
    localStorage.setItem("messages", JSON.stringify(messages));

    $("daily-goal-timer").style.backgroundColor = "var(--main-light-green)";
      
    setTimeout(() => {
      $("daily-goal-timer").style.backgroundColor = "var(--bw-white)";
    }, 250);
  }
});

$("pin-daily-goal").addEventListener("click", () => {
  console.log(settings);
  if ($("daily-goal-pinned").classList.contains("none")) {
    $("daily-goal-pinned").classList.remove("none");
    if (!settings.darkMode) {
      $("pin-daily-goal").src = "../public/images/pinned_50px.png";
    } else {
      $("pin-daily-goal").src = "../public/images/pinned_50px_dm.png";
    }
    settings.pinnedDailyGoal = true;
  } else {
    $("daily-goal-pinned").classList.add("none");
    if (!settings.darkMode) {
      $("pin-daily-goal").src = "../public/images/pin_50px.png";
    } else {
      $("pin-daily-goal").src = "../public/images/pin_50px_dm.png";
    }
    settings.pinnedDailyGoal = false;
  }

  localStorage.setItem("settings", JSON.stringify(settings));
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 1575) {
    const fixedBottom = window.scrollY - 1570;
    $("daily-goal-pinned").style.bottom = `${ fixedBottom }px`;
  } else {
    $("daily-goal-pinned").style.bottom = "5px";
  }
});

// dark mode

function activeDarkMode() {
  $("dark-mode-btn").src = "../public/images/sun_240px.png";
  document.documentElement.setAttribute("data-theme", "dark");
  settings.darkMode = true;
  localStorage.setItem("settings", JSON.stringify(settings));

  // icons
  $("login-btn").src = "../public/images/login_50px_dm.png";
  $("header-menu-icon").src = "../public/images/xbox_menu_50px_dm.png";
  $("logout-pic").src = "../public/images/logout_40px_dm.png";
  $("edit-icon").src = "../public/images/edit_40px_dm.png";
  $("edit-bio-icon").src = "../public/images/edit_40px_dm.png";
  if (!settings.pinnedDailyGoal) {
    $("pin-daily-goal").src = "../public/images/pin_50px_dm.png";
  } else {
    $("pin-daily-goal").src = "../public/images/pinned_50px_dm.png";
  }
  $("telegram-icon").src = "../public/images/telegram_app_40px_dm.png";
  $("gmail-icon").src = "../public/images/Gmail logo_40px_dm.png";
  $("whatsapp-icon").src = "../public/images/whatsapp_40px_dm.png";
  $("facebook-icon").src = "../public/images/facebook_40px_dm.png";
  $("lessons-image").src = "../public/images/flashcards_50px_dm.png";
  $("profile-image").src = "../public/images/male_user_50px_dm.png";
  $("typendless-image").src = "../public/images/type_50px_dm.png";
  $a("windows-key").forEach((windowsKey) => {
    windowsKey.src = "../public/images/windows8_208px_dm.png";
  });
  $a("arrow-key").forEach((arrowKey) => {
    arrowKey.src = "../public/images/arrow_500px_dm.png";
  });
}

function activeLightMode() {
  $("dark-mode-btn").src = "../public/images/clouds_500px.png";
  document.documentElement.setAttribute("data-theme", "light");
  settings.darkMode = false;
  localStorage.setItem("settings", JSON.stringify(settings));

  $("login-btn").src = "../public/images/login_50px.png";
  $("header-menu-icon").src = "../public/images/xbox_menu_50px.png";
  $("logout-pic").src = "../public/images/logout_40px.png";
  $("edit-icon").src = "../public/images/edit_40px.png";
  $("edit-bio-icon").src = "../public/images/edit_40px.png";
  if (!settings.pinnedDailyGoal) {
    $("pin-daily-goal").src = "../public/images/pin_50px.png";
  } else {
    $("pin-daily-goal").src = "../public/images/pinned_50px.png";
  }
  $("telegram-icon").src = "../public/images/telegram_app_40px.png";
  $("gmail-icon").src = "../public/images/Gmail logo_40px.png";
  $("whatsapp-icon").src = "../public/images/whatsapp_40px.png";
  $("facebook-icon").src = "../public/images/facebook_40px.png";
  $("lessons-image").src = "../public/images/flashcards_50px.png";
  $("profile-image").src = "../public/images/male_user_50px.png";
  $("typendless-image").src = "../public/images/type_50px.png";
  $a("windows-key").forEach((windowsKey) => {
    windowsKey.src = "../public/images/windows8_208px.png";
  });
  $a("arrow-key").forEach((arrowKey) => {
    arrowKey.src = "../public/images/arrow_500px.png";
  });
}

$("dark-mode-btn").addEventListener("click", () => {
  if (document.documentElement.getAttribute("data-theme") === "dark") {
    activeLightMode();
  } else {
    activeDarkMode();
  }
});

// functions

function calculateTodayStats() {
  let avgSpeedToday = 0;
  let avgAccuracyToday = 0;

  todayStats.forEach((stat) => {
    avgSpeedToday += stat.speed;
    avgAccuracyToday += stat.accuracy;
  });

  weaklyStats[0].speed = Math.round(avgSpeedToday /  todayStats.length);

  avgAccuracyToday = Math.round(avgAccuracyToday /  todayStats.length);
  weaklyStats[0].accuracy = avgAccuracyToday > 100 ? 100 : avgAccuracyToday;

  localStorage.setItem("weaklyStats", JSON.stringify(weaklyStats));
}

export function showWeaklyStats() {
  todayStats = JSON.parse(localStorage.getItem("todayStats"));

  if (todayStats.length !== 0) {
    calculateTodayStats();
  }

  $a("avg-speed-diagram").forEach((speedDiagram) => {
    speedDiagram.textContent = weaklyStats[Number(speedDiagram.dataset.index)].speed;
  });
  $a("avg-accuracy-diagram").forEach((accuracyDiagram) => {
    accuracyDiagram.textContent = weaklyStats[Number(accuracyDiagram.dataset.index)].accuracy;
  });

  $a("diagram-wall-speed").forEach((speedWall) => {
    speedWall.style.height = `${ weaklyStats[Number(speedWall.dataset.index)].speed }%`;
  });
  $a("diagram-wall-accuracy").forEach((accuracyWall) => {
    accuracyWall.style.height = `${ weaklyStats[Number(accuracyWall.dataset.index)].accuracy }%`;
  });
  
  $a("diagram-text").forEach((diagramText) => {
    if (weaklyStats[Number(diagramText.dataset.index)].speed > 0) {
      diagramText.classList.remove("none");
    }
  });

  $a("diagram-day").forEach((diagramDay) => {
    diagramDay.textContent = `
      ${ weaklyStats[Number(diagramDay.dataset.index)].day }
      ${ weaklyStats[Number(diagramDay.dataset.index)].month }
    `;
  });
}

function headerMenuIconEvents(buttonClass, imageClass, imageURL, pixel) {
  $(buttonClass).addEventListener("mouseenter", () => {
    $(imageClass).src = `${ imageURL }_black_${ pixel }px.png`;
  });

  $(buttonClass).addEventListener("mouseleave", () => {
    if (document.documentElement.getAttribute("data-theme") === "light") {
      $(imageClass).src = `${ imageURL }_${ pixel }px.png`;
    } else {
      $(imageClass).src = `${ imageURL }_${ pixel }px_dm.png`;
    }
  });
}

function editUserInfo() {
  const usernameInput = $("edit-username-input").value;
  const bioInput = $("edit-bio-input").value;

  const invalidCharacters = [
    "!", "@", "#", "$", "%", "^",
    "&", "*", "(", ")", "-", "+",
    "=", "|", "\\", "/", "?", ".",
    ">", ",", "<", "~", "`", " "
  ];
  let validUsername = true;

  for (let i = 0; i < usernameInput.length; i++) {
    if (!validUsername) break;
    
    const character = usernameInput.slice(i, i + 1);
    invalidCharacters.forEach((invalidCharacter) => {
      const index = usernameInput.indexOf(invalidCharacter);
      if (index !== -1) {
        validUsername = false;
        return;
      }
    });
  }

  if (usernamePopupTimeoutID) {
    clearInterval(usernamePopupTimeoutID);
    usernamePopupTimeoutID = undefined;
  }

  if (validUsername) {
    $("bio").textContent = $("edit-bio-input").value;
    $("username").textContent = $("edit-username-input").value;

    userData.username = $("edit-username-input").value;
    userData.bio = $("edit-bio-input").value;
    localStorage.setItem("userData", JSON.stringify(userData));

    $("username").classList.remove("none");
    $("edit-username-input").classList.add("none");
    $("bio").classList.remove("none");
    $("edit-bio-input").classList.add("none");

    if (usernameInput !== username && bioInput !== bio) {
      $("message").textContent = "User info successfully changed!";
      $("popup-message-ctn").classList.add("popup-message-success");
      $("popup-message-ctn").classList.remove("popup-message-failed");
      $("popup-message-ctn").classList.add("popup-message-ctn-visible");
    } else if (usernameInput !== username) {
      $("message").textContent = "Username successfully changed!";
      $("popup-message-ctn").classList.add("popup-message-success");
      $("popup-message-ctn").classList.remove("popup-message-failed");
      $("popup-message-ctn").classList.add("popup-message-ctn-visible");
    } else if (bioInput !== bio) {
      $("message").textContent = "Bio successfully changed!";
      $("popup-message-ctn").classList.add("popup-message-success");
      $("popup-message-ctn").classList.remove("popup-message-failed");
      $("popup-message-ctn").classList.add("popup-message-ctn-visible");
    } 

    if (!usernamePopupTimeoutID) {
      usernamePopupTimeoutID = setTimeout(() => {
        $("popup-message-ctn").classList.remove("popup-message-ctn-visible");
        usernamePopupTimeoutID = undefined;
      }, 3000);
    }
  } else {
    $("message").textContent = "Invalid username!";
    $("popup-message-ctn").classList.remove("popup-message-success");
    $("popup-message-ctn").classList.add("popup-message-failed");
    $("popup-message-ctn").classList.add("popup-message-ctn-visible");

    if (!usernamePopupTimeoutID) {
      usernamePopupTimeoutID = setTimeout(() => {
        $("popup-message-ctn").classList.remove("popup-message-ctn-visible");
        usernamePopupTimeoutID = undefined;
      }, 3000);
    }
  }
}

function closeForm() {
  $("close-form").addEventListener("click", () => {
    $("header-menu-popup").style.display = "flex";
    $("header-menu-icon").style.display = "block";
    if (settings.pinnedDailyGoal) {
      $("daily-goal-pinned").classList.remove("none");
    }

    $("wrapper-form").classList.remove("visible");
    $("login-form").classList.remove("login-form-visible");
    $("wrapper-form").classList.remove("login-form-visible");
    document.body.classList.remove("no-scroll");
  });
}

function showLoginForm() {
  $("show-login-form").addEventListener("click", () => {
    $("login-form").innerHTML = `
        <div class="form-top-bar">
          <img class="close-form" src="../public/images/close_208px.png">
        </div>
        <div class="show-form-ctn">
          <div class="show-login-form show-form-selected">LOGIN</div>
          <div class="show-register-form">REGISTER</div>
        </div>
        <div class="form-ipt-ctn">
          <p>Username</p>
          <input class="form-ipt" type="text">
        </div>
        <div class="form-ipt-ctn">
          <p>Password</p>
          <input class="form-ipt" type="password">
        </div>
        <div class="form-options-ctn">
          <label class="checkbox-ctn">
            <input type="checkbox">
            <span class="custom-checkbox"></span>
            Remember me
          </label>
          <a class="forget-password" href="#">Forget password?</a>
        </div>
        <div class="form-submit-ctn">
          <button>LOGIN</button>
        </div>
      `;

      showRegisterForm();
      closeForm();
  });
}

function showRegisterForm() {
  $("show-register-form").addEventListener("click", () => {
    $("login-form").innerHTML = `
      <div class="form-top-bar">
        <img class="close-form" src="../public/images/close_208px.png">
      </div>
      <div class="show-form-ctn">
        <div class="show-login-form">LOGIN</div>
        <div class="show-register-form show-form-selected">REGISTER</div>
      </div>
      <div class="form-ipt-ctn">
        <p>Username</p>
        <input class="form-ipt" type="text">
      </div>
      <div class="form-ipt-ctn">
        <p>Email</p>
        <input class="form-ipt" type="email">
      </div>
      <div class="form-ipt-ctn">
        <p>Password</p>
        <input class="form-ipt" type="password">
      </div>
      <div class="form-submit-ctn">
        <button>REGISTER</button>
      </div>
    `;

    showLoginForm();
    closeForm();
  });
}

function loadLessons(level) {
  let textHTML = "";
  let lessonIndex = 0;
  let lessonNumber = 0;

  if (level === "normal") {
    lessonNumber = Object.keys(typeText.eazy).length;
  } else if (level === "hard") {
    lessonNumber = Object.keys(typeText.eazy).length + Object.keys(typeText.normal).length;
  }

  $a("lesson-part-js").forEach((lessonPart) => {
    if (lessonPart.textContent === level.toUpperCase()) {
      lessonPart.classList.add("selected-lesson");
    } else {
      lessonPart.classList.remove("selected-lesson");
    }
  });

  typeText[level].forEach((text) => {
    lessonNumber++;

    let slicedText = text.slice(0, 30);

    for (let i = slicedText.length - 1; i > 0; i--) {
      if (slicedText[i] === " ") {
        slicedText = slicedText.slice(0, i);
        break;
      }
    }
    
    let starHTML = "";

    if (userLessons[level][lessonIndex].stars === 5) {
      starHTML = starsHTML(5);
    } else if (userLessons[level][lessonIndex].stars === 4) {
      starHTML = starsHTML(4);
    } else if (userLessons[level][lessonIndex].stars === 3) {
      starHTML = starsHTML(3);
    } else if (userLessons[level][lessonIndex].stars === 2) {
      starHTML = starsHTML(2);
    } else if (userLessons[level][lessonIndex].stars === 1) {
      starHTML = starsHTML(1);
    } else {
      starHTML = starsHTML(0);
    }

    textHTML += `
      <div class="lesson-box" data-lesson-index="${ lessonIndex }" data-lesson-level="${ level }" data-lesson-number=${ lessonNumber }>
        <div class="lesson-number">${ lessonNumber }</div>
        <div class="lesson-title">${ slicedText }...</div>
        <div class="lesson-stats">
          <div class="speed-container">
            <div>SPEED</div>
            <div>${ userLessons[level][lessonIndex].speed } WPM</div>
          </div>
          <div class="accuracy-container">
            <div>ACCURACY</div>
            <div>${ userLessons[level][lessonIndex].accuracy }%</div>
          </div>
        </div>
        <div class="lesson-stars">${ starHTML }</div>
        <div class="lock-lesson">
          <img src="../public/images/lock_50px.png">
        </div>
      </div>  
    `;

    lessonIndex++;
  });

  return textHTML;
}

function lockLessons(scroll=true) {
  $a("lesson-box").forEach((lessonBox) => {
    const lessonBoxIndex = lessonBox.dataset.lessonIndex;
    const lessonBoxLevel = lessonBox.dataset.lessonLevel;
    const lockLesson = lessonBox.lastElementChild;

    if (Number(lessonBoxIndex) > activeLesson.index && lessonBoxLevel === activeLesson.level) {
      lockLesson.classList.add("lock-lesson-visible");
      lessonBox.classList.add("lesson-box-lock");
    } else if (lessonBoxLevel !== activeLesson.level) {
      if (scroll) {
        $("lesson-section").scrollTo({
          top: 0
        });
      }

      if (activeLesson.level === "eazy") {
        if (lessonBoxLevel === "normal" || lessonBoxLevel === "hard") {
          lockLesson.classList.add("lock-lesson-visible");
          lessonBox.classList.add("lesson-box-lock");
        }
      } else if (activeLesson.level === "normal") {
        if (lessonBoxLevel === "hard") {
          lockLesson.classList.add("lock-lesson-visible");
          lessonBox.classList.add("lesson-box-lock");
        }
      }
    }

    if (Number(lessonBox.dataset.lessonIndex) === activeLesson.index && lessonBox.dataset.lessonLevel === activeLesson.level) {
      if (scroll) {
        lessonBox.scrollIntoView({ behavior: "smooth" });
        window.scrollTo({ top: 660 });
      }
    }
  });  
}

function clickLessonBox() {
  $a("lesson-box").forEach((lessonBox) => {
    lessonBox.addEventListener("click", (event) => {
      const lessonBoxLevel = lessonBox.dataset.lessonLevel;
      const lessonBoxIndex = Number(lessonBox.dataset.lessonIndex);

      if (lessonBoxLevel === activeLesson.level && lessonBoxIndex <= activeLesson.index) {
        window.location.href = `
          type.html?lessonLevel=${ lessonBoxLevel }&lessonIndex=${ lessonBoxIndex }&lessonNumber=${ lessonBox.dataset.lessonNumber }
        `;
      } else if (lessonBoxLevel !== activeLesson.level) {
        if (activeLesson.level === "normal") {
          if (lessonBoxLevel === "eazy") {
            window.location.href = `
              type.html?lessonLevel=${ lessonBoxLevel }&lessonIndex=${ lessonBoxIndex }&lessonNumber=${ lessonBox.dataset.lessonNumber }
            `;
          }
        } else if (activeLesson.level === "hard") {
          if (lessonBoxLevel === "eazy" || lessonBoxLevel === "normal") {
            window.location.href = `
              type.html?lessonLevel=${ lessonBoxLevel }&lessonIndex=${ lessonBoxIndex }&lessonNumber=${ lessonBox.dataset.lessonNumber }
            `;
          }
        }
      }
    });
  });
}

$("clear-local-storage").addEventListener("click", () => {
  localStorage.clear();
  window.location.href = "home.html"
});

export { settings, dailyGoal, messages };