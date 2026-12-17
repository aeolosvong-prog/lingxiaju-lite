(function () {
  "use strict";

  // 圣诞边缘装饰
  if (!document.querySelector(".xmas-garland.top")) {
    var top = document.createElement("div");
    top.className = "xmas-garland top";
    top.setAttribute("aria-hidden", "true");
    document.body.appendChild(top);

    var bottom = document.createElement("div");
    bottom.className = "xmas-garland bottom";
    bottom.setAttribute("aria-hidden", "true");
    document.body.appendChild(bottom);

    var left = document.createElement("div");
    left.className = "xmas-side left";
    left.setAttribute("aria-hidden", "true");
    document.body.appendChild(left);

    var right = document.createElement("div");
    right.className = "xmas-side right";
    right.setAttribute("aria-hidden", "true");
    document.body.appendChild(right);
  }

  // 雪花
  if (!document.querySelector(".xmas-snow")) {
    var snow = document.createElement("div");
    snow.className = "xmas-snow";
    snow.setAttribute("aria-hidden", "true");
    var count = window.innerWidth < 760 ? 16 : 30;
    for (var i = 0; i < count; i++) {
      var flake = document.createElement("span");
      flake.textContent = Math.random() > 0.45 ? "❄" : "•";
      flake.style.left = (Math.random() * 100) + "%";
      flake.style.fontSize = (8 + Math.random() * 13) + "px";
      flake.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
      flake.style.animationDuration = (8 + Math.random() * 10) + "s";
      flake.style.animationDelay = (-Math.random() * 14) + "s";
      flake.style.opacity = String(0.35 + Math.random() * 0.5);
      snow.appendChild(flake);
    }
    document.body.appendChild(snow);
  }

  // Merry Christmas 徽章
  if (!document.querySelector(".xmas-greeting")) {
    var greeting = document.createElement("div");
    greeting.className = "xmas-greeting";
    greeting.textContent = document.documentElement.lang === "en"
      ? "Merry Christmas · Happy Holidays"
      : "Merry Christmas · 圣诞快乐";
    var heroInner = document.querySelector(".hero .inner, .hero .txt");
    if (heroInner) {
      heroInner.insertBefore(greeting, heroInner.firstChild);
    } else {
      var main = document.querySelector("main") || document.querySelector(".wrap") || document.body;
      main.insertBefore(greeting, main.firstChild);
    }
  }

  // 轻柔背景音乐：浏览器禁止有声自动播放，首次点击/按键后启动
  var audio = new Audio("christmas-music.mp3");
  audio.loop = true;
  audio.volume = 0.30;
  audio.preload = "auto";

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "xmas-music";
  btn.setAttribute("aria-label", "播放或暂停圣诞音乐");
  btn.innerHTML = '<span aria-hidden="true">♪</span><span class="music-tip">圣诞音乐</span>';
  document.body.appendChild(btn);

  function render() {
    var playing = !audio.paused;
    btn.classList.toggle("playing", playing);
    btn.setAttribute("aria-pressed", playing ? "true" : "false");
    btn.innerHTML = playing
      ? '<span aria-hidden="true">♫</span><span class="music-tip">暂停圣诞音乐</span>'
      : '<span aria-hidden="true">♪</span><span class="music-tip">播放圣诞音乐</span>';
  }

  function start() {
    audio.play().then(function () {
      try { localStorage.setItem("xmasMusic", "on"); } catch (e) {}
      render();
    }).catch(function () {
      render();
    });
  }

  function stop() {
    audio.pause();
    try { localStorage.setItem("xmasMusic", "off"); } catch (e) {}
    render();
  }

  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (audio.paused) {
      start();
    } else {
      stop();
    }
  });

  audio.addEventListener("play", render);
  audio.addEventListener("pause", render);
  render();

  var saved = "on";
  try { saved = localStorage.getItem("xmasMusic") || "on"; } catch (e) {}

  if (saved !== "off") {
    var firstGesture = function (e) {
      if (e.target && e.target.closest && e.target.closest(".xmas-music")) return;
      document.removeEventListener("pointerdown", firstGesture);
      document.removeEventListener("keydown", firstGesture);
      if (audio.paused) start();
    };
    document.addEventListener("pointerdown", firstGesture, { once: true });
    document.addEventListener("keydown", firstGesture, { once: true });
  }
})();
