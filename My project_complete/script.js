// ------------------ Mouse Follower ------------------
function circleMouseFollower() {
  const circle = document.querySelector("#minicircle");

  window.addEventListener("mousemove", function (e) {
    circle.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
}
circleMouseFollower();

// ------------------ Locomotive Scroll ------------------
const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true
});

// ------------------ GSAP Intro Animations ------------------
gsap.from("#nav", {
  y: -50,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});

gsap.from("#heading h1, #heading h5", {
  y: 100,
  opacity: 0,
  duration: 1.2,
  stagger: 0.2,
  ease: "power4.out"
});

gsap.from("#chhotihedings h5", {
  opacity: 0,
  y: 20,
  duration: 1,
  stagger: 0.2
});

gsap.from("#herofooter", {
  opacity: 0,
  y: 20,
  duration: 1,
  delay: 0.5
});

// ------------------ Project Hover Image Effect ------------------
document.querySelectorAll(".elem").forEach((elem) => {
  const img = elem.querySelector("img");

  elem.addEventListener("mouseenter", () => {
    gsap.to(img, {
      opacity: 1,
      scale: 1,
      duration: 0.3
    });
  });

  elem.addEventListener("mouseleave", () => {
    gsap.to(img, {
      opacity: 0,
      scale: 0.8,
      duration: 0.3
    });
  });

  elem.addEventListener("mousemove", (e) => {
    img.style.left = e.clientX + "px";
    img.style.top = e.clientY - 150 + "px";
  });
});
