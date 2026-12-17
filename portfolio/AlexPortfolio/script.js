const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

(function () {
  const c = document.getElementById("rain");
  if (!c || reduce) {
    if (c) c.remove();
    return;
  }

  const ctx = c.getContext("2d");
  const chars =
    "01アイウエオカキクケコサシスセソタチツテトナニヌネノ{}<>/\\;:$#%".split(
      "",
    );
  let cols,
    drops,
    size = 16;
  function setup() {
    c.width = innerWidth;
    c.height = innerHeight;
    cols = Math.ceil(c.width / size);
    drops = Array.from({ length: cols }, () => Math.random() * -50);
  }
  setup();
  addEventListener("resize", setup);
  setInterval(() => {
    ctx.fillStyle = "rgba(3,6,3,.1)";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#3CFF7F";
    ctx.font = size + "px monospace";
    drops.forEach((y, i) => {
      ctx.fillText(
        chars[Math.floor(Math.random() * chars.length)],
        i * size,
        y * size,
      );
      drops[i] = y * size > c.height && Math.random() > 0.975 ? 0 : y + 1;
    });
  }, 55);
})();

function type(el, text, speed, done) {
  if (reduce) {
    el.textContent = text;
    done && done();
    return;
  }
  let i = 0;
  el.textContent = "";
  (function step() {
    if (i < text.length) {
      el.textContent += text[i++];
      setTimeout(step, speed);
    } else done && done();
  })();
}

window.addEventListener("load", () => {
  const cmd = document.getElementById("cmd");
  const out = document.querySelector(".out");
  const welcome = document.getElementById("welcome");
  const reveal = () => {
    out.classList.add("show");
    if (welcome) {
      welcome.classList.add("typing");
      type(welcome, "Welcome to My Portfolio", 90, () =>
        welcome.classList.remove("typing"),
      );
    }
  };
  type(cmd, cmd.dataset.cmd, 55, () => setTimeout(reveal, 250));
});
