// Simple client-side password gate (for demo only)
(function () {
  const RIGHT_PASSWORD = "Akij@2025"; // TODO: change this
  const form = document.getElementById("accessForm");
  const pw = document.getElementById("password");
  const error = document.getElementById("error");
  const toggle = document.getElementById("togglePw");

  if (!form) return;

  toggle.addEventListener("click", () => {
    const visible = pw.getAttribute("type") === "text";
    pw.setAttribute("type", visible ? "password" : "text");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (pw.value === RIGHT_PASSWORD) {
      // Optional: add a tiny success animation
      document.body.classList.add("ok");
      window.location.href = "dashboard.html";
    } else {
      error.hidden = false;
      form.classList.remove("shake");
      // trigger reflow for animation restart
      void form.offsetWidth;
      form.classList.add("shake");
      pw.focus();
    }
  });
})();