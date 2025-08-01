console.log('Hello world');

var tl = gsap.timeline()

tl.to('#main',{
    y:'100vh',
    
    
    scale:0.8,
})
tl.to('#main',{

    y:"0vh",
    duration:2,
    delay:0.6,
})

tl.to('#main',{
    duration:2,
    rotate:360,
    scale:1,
    
})

document.addEventListener("DOMContentLoaded", () => {
  const cursor = document.getElementById("cursor");

  window.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.2,
      ease: "power2.out"
    });
  });
});

const hoverTargets = document.querySelectorAll("a, button, img");

hoverTargets.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    gsap.to(cursor, { scale: 2, duration: 0.3 });
  });
  el.addEventListener("mouseleave", () => {
    gsap.to(cursor, { scale: 1, duration: 0.3 });
  });
});




