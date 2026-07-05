document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("cta-btn").addEventListener("click", function () {
  document.getElementById("about").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();
  var btn = this.querySelector("button");
  var original = btn.textContent;
  btn.textContent = "已发送！";
  btn.style.background = "#4ade80";
  btn.style.color = "#fff";
  setTimeout(function () {
    btn.textContent = original;
    btn.style.background = "";
    btn.style.color = "";
  }, 2000);
  this.reset();
});
