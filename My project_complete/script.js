// --- Mouse Follower Circle ---
function circleMouseFollower() {
  const circle = document.querySelector("#minicircle");

  window.addEventListener("mousemove", function (e) {
  
    circle.style.left = e.clientX + "px";
    circle.style.top = e.clientY + "px";
  });
}

circleMouseFollower();


const scroll = new LocomotiveScroll({
  el: document.querySelector('#main'),
  smooth: true
});



// gsap.from("#hero h1", {
//   y: 100,
//   opacity: 0,
//   duration: 1,
//   stagger: 0.2,
//   ease: "power3.out"
// });
// my js file
