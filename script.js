const locomotiveScroll = new LocomotiveScroll({
      el: document.querySelector("#main"),
      smooth: true,
    });
    function circlemousefowller(){
      window.addEventListener("mousemove",function(dets){
    document.querySelector("#minicircle").style.transform= `translate(${dets.clientX}px ,${dets.clientY}px)`;})
    }
  circlemousefowller()

  function firstPageAnim() {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: "-10",
    opacity: 0,
    duration: 1.5,
    ease: Expo.easeInOut,
  })
    .to(".boundingelem", {
      y: 0,
      ease: Expo.easeInOut,
      duration: 2,
      delay: -1,
      stagger: 0.3,
    })

    .from(".landingpagefooter",{
       y: "-10",
    opacity: 0,
    duration: 1.5,
    ease: Expo.easeInOut,
    delay:-1
    

    })
    
}
 firstPageAnim()

 
document.querySelectorAll(".elem").forEach((elem) => {
  const img = elem.querySelector("img");

  let mouseX = 0;
  let mouseY = 0;
  let x = 0;
  let y = 0;

  elem.addEventListener("mousemove", (e) => {
    const rect = elem.getBoundingClientRect();

    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;

    img.style.opacity = "1";
  });

  elem.addEventListener("mouseleave", () => {
    img.style.opacity = "0";
  });

  function animate() {
    // Smooth easing
    x += (mouseX - x) * 0.1;
    y += (mouseY - y) * 0.1;

    img.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(animate);
  }

  animate();
});