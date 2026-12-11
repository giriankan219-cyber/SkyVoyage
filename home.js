
const text = "Welcome Dear!";
let i = 0;
let isDeleting = false;
const el = document.querySelector(".welcome");

function loop() {
  if (!isDeleting) {
    el.innerHTML = text.substring(0, i + 1);
    i++;
    if (i === text.length) {
      isDeleting = true;
      setTimeout(loop, 2000);
      return;
    }
  } else {
    el.innerHTML = text.substring(0, i - 1);
    i--;
    if (i === 0) {
      isDeleting = false;
    }
  }
  setTimeout(loop, isDeleting ? 100 : 150);
}
loop();
function revealOnScroll() {
  var allSections = document.querySelectorAll(".hero, .stats-bar, .discover, .destinations, .ad, .footer");
  for (var i = 0; i < allSections.length; i++) {
    var windowHeight = window.innerHeight;
    var elementTop = allSections[i].getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      allSections[i].classList.add("active");
    }
  }
}
window.addEventListener("scroll", revealOnScroll);
revealOnScroll();