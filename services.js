function revealOnScroll() {
    var allSections = document.querySelectorAll(".services, .grid_position, .grid, .travel_1, .footer");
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