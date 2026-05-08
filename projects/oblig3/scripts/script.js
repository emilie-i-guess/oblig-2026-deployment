gsap.registerPlugin(ScrollTrigger); //tell GSAP we want to use scrollTrigger plugin

/* SCENE2 (not timeline related) */
gsap.from(".scene1__text", { //target, animate from -> to its original position
  y: "-100vh",  //start above viewport
  duration: 3,  //adjusts duration
  ease: "power2.out",  //fast -> slow smooth stop
});

/* SCENE 3 */
//Borrowed this code from ChatGPT
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('animateTransform').forEach(anim => anim.remove());
}

// Code for duplicating a lot of SVG trash
document.addEventListener("DOMContentLoaded", () => {
  const zones = document.querySelectorAll('.trash-canvas');
  const templates = ['#__crushed_can', '#__plastic_wrap', '#__plastic_bucket', '#__plastic_fragments', '#__bottle_alt', '#__plasticbag_alt', 
    '#__litter_yellow', '#__litter_dark', '#__cup_alt'
  ];

  // Generates trash — more in each deeper zone
  zones.forEach(zone => {
    const depthEl = zone.closest('[id^="scene3__depth"]');
    const depthNum = depthEl ? parseInt(depthEl.id.replace('scene3__depth', ''), 10) : 1;
    const count = 150 * depthNum; // depth1→150, depth2→300, depth3→450

    // All trash-canvas SVGs share viewBox="0 0 3365.59 1596.6"
    const W = 3366, H = 1597, margin = 150;

    for (let i = 0; i < count; i++) {
      const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
      use.setAttributeNS("http://www.w3.org/1999/xlink", "href", templates[Math.floor(Math.random() * templates.length)]);

      const x = margin + Math.random() * (W - 2 * margin);
      const y = margin + Math.random() * (H - 2 * margin);
      const scale = 0.4 + Math.random() * 0.8;
      const rotation = Math.random() * 360;

      // Rotate around the item's own anchor, not a distant point
      use.setAttribute("transform", `translate(${x}, ${y}) rotate(${rotation}) scale(${scale})`);
      use.style.opacity = 0.2 + Math.random() * 0.6;
      zone.appendChild(use);
    }
  });

  // GSAP animations to animate all 'use' elements in an infinite loop
  gsap.to(".trash-canvas use", {
    x: "+=30",
    y: "+=20",
    rotation: "+=15",
    duration: "random(3, 5)",
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: {
      amount: 2,
      from: "random"
    }
  });

  // Intersection Observer for visibility
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.1 });

  zones.forEach(zone => observer.observe(zone));
});


/* SCENE4 (not timeline related) */
// Animating the brows of our characters scene4
const brows = [
  document.querySelector("#_4-guy-brows"),
  document.querySelector("#_4-gal-brows")
];

// GSAP animation running once when hovered over
const browsAnim = gsap.to(brows, {
  y: -5,
  duration: 0.5,
  yoyo: true,
  repeat: 1,
  ease: "sine.inOut",
  paused: true
});

const guy = document.querySelector("#_4-guy"); 
guy.addEventListener('mouseenter', () => {
  browsAnim.restart(); 
});

const gal = document.querySelector("#_4-gal"); 
gal.addEventListener('mouseenter', () => {
  browsAnim.restart(); 
});

// Making the rubbish disappear when clicked
document.querySelectorAll("#_4-bottle-wave-2, #_4-cup-wave, #_4-plastic-bag, #_4-bottle-wave-1").forEach(item => {
  item.addEventListener('click', function() {
    item.style.transition = 'opacity 0.5s ease-out';  // Gradient
    item.style.opacity = 0;  // Starts the fade effect
    setTimeout(() => item.style.display = 'none', 500);  // Removes elements after fade effect
  });
});

// Showing sparkles when rubbish is clicked away
function showSparkle(trashId, sparkleId) {
  const trash = document.getElementById(trashId);
  const sparkle = document.getElementById(sparkleId);

  if (!trash || !sparkle) return;

  // Finding middle of trash group in SVG coordinates
  const bbox = trash.getBBox();
  const centerX = bbox.x + bbox.width / 2;
  const centerY = bbox.y + bbox.height / 2;

  // Width and height of sparkles from SVG attributes
  const sparkleWidth = +sparkle.getAttribute("width");
  const sparkleHeight = +sparkle.getAttribute("height");

  // Center the sparkles over trash
  sparkle.setAttribute("x", centerX - sparkleWidth / 2);
  sparkle.setAttribute("y", centerY - sparkleHeight / 2);
  sparkle.setAttribute("visibility", "visible");

  // Hide again after 800ms
  setTimeout(() => {
    sparkle.setAttribute("visibility", "hidden");
  }, 800);
}


// Popup message after all rubbish is removed
const trashCounter = document.getElementById('trash-counter');
const trashItems = document.querySelectorAll('.rubbish');
const totalTrash = trashItems.length;
let trashRemoved = 0;

trashItems.forEach(item => {
  item.addEventListener('click', () => {
    // Remove rubbish
    item.style.transition = 'opacity 0.5s ease';
    item.style.opacity = 0;
    setTimeout(() => {
      item.style.display = 'none';
      trashRemoved++;
      trashCounter.textContent = `${trashRemoved} / ${totalTrash} pieces removed`;

      // Check that everything is removed
      if (trashRemoved === totalTrash) {
        trashCounter.classList.add('complete');
        document.getElementById('congrats');
        congrats.style.display = 'block';
        congrats.classList.add('spin');
      }
    }, 500);
  });
});

/* Borrowed instructions on .scene4__text to dissappear from ChatGPT */
let textRemoved = false;

document.querySelectorAll(".rubbish").forEach(item => {
  item.addEventListener('click', () => {
    if (!textRemoved) {
      document.querySelector('.scene4__text').style.display = 'none';
      textRemoved = true;
    }
  });
});

/* Timeline scene 1-2 */
let tl = gsap.timeline({ //create timeline (tl)
  scrollTrigger: {  //connect timeline to scroll
    trigger: ".stage", //the element starting the chain reaction of animations
    start: "top top", //start when it hits top of viewport
    end: "+=8000", //set scroll distance (adjust for slower or faster animations)
    pin: true, //pin the stage
    scrub: true, //scrolling back reverses animations (when scrub is used "duration" becomes scroll based, not time based)
  }
});

tl.to(".scene1__text", { //add animation to the timeline (tl), start from the current value of element (to), targets element being animated
  scale: 0, //shrink the text to nothing
  duration: 0.5, //define scroll distance of animation
  ease: "back.in(2)", //predefined easing type (how an animation accelerates or decelerates) from the GSAP library, number indicates how much it zooms
}, 0); //tells GSAP to start animation at the time 0 in the timeline (immediately)


tl.to(["#scene1__guy", "#scene1__gal"], { //elements being animated
  y: "120%", //move down 120% of its own height
  x: "60%", //move right 60% of its own width
  duration: 1, //define scroll distance of animation
}, 1.2); //time in timeline to start animation

tl.to([
  "#scene1__water", 
  "#scene1__sand", 
  "#scene1__wave1", 
  "#scene1__wave2", 
  "#scene1__wave3", 
  "#scene1__wave4", 
  "#scene1__wave5", 
  "#scene1__stone", 
  "#scene1__tree", 
  "#scene1__bush"], { //elements being targeted
    opacity: 1, //fade in the targeted elements making them visible
    duration: 1, //scroll duration
}, 1.2); //start time of the animation in the timeline

tl.to("#scene1__sand", { 
  y: "44%", //move down 44% of its own height, making it look like a wave
  duration: 0.8,
  repeat: 1, //repeats the animation
  yoyo: true, //in combination with repeat, makes the animation reverse direction when it repeats, going back to its original position
  ease: "power1.inOut", //https://gsap.com/docs/v3/Eases
}, 2.3);

tl.to("#scene1__shadow", {
  opacity: 0,
  duration: 0.4,
  ease: "power1.out", //https://gsap.com/docs/v3/Eases
}, 2.6);

tl.to("#scene1__bottle", {
  x: 600,
  y: -1000,
  scale: 0, //shrink to simulate distance
  opacity: 0, //fade as bottle drifts further
  duration: 2,
  ease: "power1.out", //https://gsap.com/docs/v3/Eases
}, 3.2);

tl.to(".scene1", {
  opacity: 0,
  y: "10%",
  duration: 2,
  ease: "power2.out",
}, 5);

tl.to(".scene2", {
  opacity: 1,
  duration: 2,
  ease: "power2.out"
}, 6.2);

tl.to(".scene2__text", { //add animation to the timeline (tl), start from the current value of element (to), targets element being animated
  scale: 0, //shrink the text to nothing
  duration: 1, //define scroll distance of animation
  ease: "back.in(2)" //predefined easing type (how an animation accelerates or decelerates) from the GSAP library, number indicates how much it zooms
}, 7.5); //tells GSAP to start animation at the time 0 in the timeline (immediately)

tl.to("#scene2__people", {
  x: -5,
  y: -4,
  scale: 0,
  transformOrigin: "left center",
  duration: 1.5,
}, 8.5);

tl.from(".scene2__facts", {
  scale: 0,
}, 9.5);

tl.to({}, { //no target, just a pause when combined with "duration: 2"
  duration: 1, //add a pause so text stops a bit before scrolling further
}, 10);

/* Timeline scene 3 depth 1-2 */
let tl2 = gsap.timeline({
  scrollTrigger: {  
    trigger: "#scene3__depth1",
    start: "top top", 
    end: "+=2000", 
    pin: true,
    scrub: true,
  }
});

tl2.to("#depth__bubble", {
  y: "-100vh",    // move up far out of screen
  duration: 2,    // speed
  ease: "power1.inOut", // fast → slow → fast
}, 0);            // start immediately at time 0

/* Timeline scene 3 depth 3 */
let tl3 = gsap.timeline({
  scrollTrigger: {  
    trigger: "#scene3__depth3",
    start: "top top", 
    end: "+=8000", 
    pin: true,
    scrub: true,
  }
});

tl3.from("#depth3__rock1", {
  x: "-100%",
  duration: 1,
}, 0);

tl3.from("#depth3__rock2", {
  x: "100%",
  duration: 1,
}, 0);

tl3.from("#depth3__sand", {
  y: "100%",
  duration: 2,
}, 0.5);

tl3.from("#depth3__trash", {
  opacity: 0,
  duration: 2,
}, 1.5);

tl3.from("#depth3__algae1", {
  y: "110%",
  duration: 1,
}, 1);

tl3.from("#depth3__algae2", {
  y: "110%",
  duration: 1,
}, 1.5);

tl3.from("#depth3__turtle", {
  x: "-100%",
  y: "-100%",
  duration: 4,
  ease: "power4.out",
}, 2);

tl3.from("#depth3__fish", {
  x: "100%",
  duration: 4,
  ease: "power4.out",
}, 2.5);

tl3.from(".scene3__facts2", {
  scale: 0,
  duration: 4,
}, 3.5);

tl3.to("#depth3__turtle", {
  x: "100%",
  y: "-100%",
  duration: 4,
}, 8.5);

tl3.to("#depth3__fish", {
  x: "-100%",
  y: "-50%",
  duration: 4,
}, 9.8);

tl3.to("#scene3__depth3", {
  scale: 18, // zoom in 2x
  transformOrigin: "center bottom",
  duration: 3,
  ease: "power2.in", // smooth zoom
}, 12.4);

tl3.to("#scene3__depth3", {
 opacity: 0,
 duration: 1,
}, 15);

/* SCENE4 */
/* Timeline scene 4 */
let tl4 = gsap.timeline({
   scrollTrigger: {  
     trigger: ".scene4",
     start: "top top", 
     end: "+=1000", 
     pin: true,
     scrub: true,
   }
 });

// The final words
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    //} else {
    //  entry.target.classList.remove("show");
    }
  });
}, {
  threshold: 0.3
});

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Show arrow when user has scrolled
window.addEventListener('scroll', () => {
  const scrollBtn = document.getElementById('scrollToTop');
  if (window.scrollY > 300) {
    scrollBtn.style.display = 'block';
  } else {
    scrollBtn.style.display = 'none';
  }
});

// Scroll to top when you click on the arrow
document.getElementById('scrollToTop').addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});
