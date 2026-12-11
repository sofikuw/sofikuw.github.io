/* sofikuw — a floating question mark and the time in Dhaka.
 * No frameworks, no trackers, no build step.
 */
(function () {
  "use strict";

  /* ------------------------------------------------------------- clock */

  var clock = document.getElementById("clock");
  var fmt = null;

  try {
    fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Dhaka",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
  } catch (e) {
    fmt = null;
  }

  function tick() {
    if (clock && fmt) clock.textContent = fmt.format(new Date());
  }

  if (clock && fmt) {
    tick();
    window.setInterval(function () {
      if (!document.hidden) tick();
    }, 15000);
    document.addEventListener("visibilitychange", tick);
  }

  /* ------------------------------------------------------------ glitch */

  var mark = document.getElementById("mark");
  var corrupt = document.getElementById("corrupt");
  if (!mark || !corrupt) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var CHARS = ["?", "#", "%", "0", "1", "/", "\\", "[", "]", "{", "}", ":", "::", "??"];
  var timer = 0;

  function random(min, max) {
    return min + Math.random() * (max - min);
  }

  function makeDebris() {
    corrupt.replaceChildren();

    var count = 2 + Math.floor(Math.random() * 3);
    for (var i = 0; i < count; i++) {
      var bit = document.createElement("span");
      bit.textContent = CHARS[Math.floor(Math.random() * CHARS.length)];
      if (Math.random() < 0.45) bit.className = "is-sand";

      var x = random(16, 84);
      var y = random(18, 82);
      var angle = random(-9, 9);

      bit.style.left = x.toFixed(1) + "%";
      bit.style.top = y.toFixed(1) + "%";
      bit.style.transform = "translate(-50%, -50%) rotate(" + angle.toFixed(1) + "deg)";
      bit.style.animationDelay = (-random(0, 0.18)).toFixed(2) + "s";

      corrupt.appendChild(bit);
    }
  }

  function schedule(delay) {
    window.clearTimeout(timer);
    if (reduce.matches || document.hidden) return;

    timer = window.setTimeout(burst, delay || random(6800, 11200));
  }

  function burst() {
    if (reduce.matches || document.hidden) return;

    makeDebris();
    mark.classList.add("is-glitching");

    window.setTimeout(function () {
      mark.classList.remove("is-glitching");
      corrupt.replaceChildren();
      schedule();
    }, random(430, 650));
  }

  schedule(random(1600, 2800));

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      window.clearTimeout(timer);
    } else {
      schedule(random(900, 1800));
    }
  });

  var onChange = function () {
    if (reduce.matches) {
      window.clearTimeout(timer);
      mark.classList.remove("is-glitching");
      corrupt.replaceChildren();
    } else {
      schedule(random(1200, 2200));
    }
  };

  if (reduce.addEventListener) {
    reduce.addEventListener("change", onChange);
  } else if (reduce.addListener) {
    reduce.addListener(onChange);
  }
})();
