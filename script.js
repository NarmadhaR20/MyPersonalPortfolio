
function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("active");
  }

// Typing animation for header roles
var typed = new Typed(".text", {
  strings: ["Backend Developer", "Web Developer"],
  typeSpeed: 100,
  backSpeed: 100,
  backDelay: 1000,
  loop: true
});

// Typing animation for skills
document.addEventListener("DOMContentLoaded", function () {
  var typedSkill = new Typed(".typed-skill", {
    strings: ["Java", "HTML", "CSS", "JavaScript", "DSA", "MongoDB"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
  });
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  alert("Thank you for contacting me!");
  this.reset();
});


  document.getElementById("footer-hire-btn").addEventListener("click", function(event) {
    event.preventDefault(); // prevent scrolling to top
    alert("You Hired!");
  });




// Scroll animation: add 'visible' class when in viewport
document.addEventListener("DOMContentLoaded", () => {
  const elementsToAnimate = document.querySelectorAll(".animate-on-scroll");

  const revealOnScroll = () => {
    elementsToAnimate.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add("visible");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Trigger on load
});

// Intersection Observer for additional scroll-triggered animation
const animateElements = document.querySelectorAll('.animate-on-scroll');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1 });

animateElements.forEach(el => observer.observe(el));
