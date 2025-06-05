# IDG1293 Individual Portfolio Exam

## Description
My portfolio exam in IDG1293 Advanced CSS, Spring 2025 at NTNU Gjøvik.
Candidate number: 10020

## Reflections on compulsory assignments

### Oblig 1
I made a few changes to the design on this assignment, for instance changing the background-image in the hero and adding some "depth" to buttons by using :hover to trigger a change in background color to light gray. 
Most of my improvements can be found in my code. I divided the code more efficiently into different folders, and used @forward and @use to import all my files into one main.css, which is by far more practical than linking several CSS/SCSS documents in my HTML, like I originally did.
By improving this assignment I have learnt about more efficient use of SCSS and how to import files into one main CSS, making the code more structured. I didn't improve much of the BEM aspect, so that remains the same - I used block for the main sections such as the hero, features and reviews, elements for part of the block such as hero__text and features__item, and I did not use modifiers in this project (as described in my About page).
A clear advantage I can think of when it comes to BEM implementation is good, organized structure of code and one can easily nest elements under the block by i.e. .hero and using &__item, &__text etc. It follows the principle of DRY (Don't Repeat Yourself) and I would think it is more sustainable to write code this way.

### Oblig 2
This is the assignment I put most of my effort in improving for my portfolio. I misunderstood the original assignment, and on my second try I have implemented the poster design like I was supposed to. I reused some of my animations from the original, and I added a couple more, having a good mix of about 50/50 HTML SVG/SMIL animations and CSS keyframes. I have also improved my SCSS code, using more variables and clamp() for typography.
I had some struggles with this assigment and I'm not too happy with the design when toggling the fullscreen button to the larger width. The clamp() function didn't work the way I wanted it to, the text is too small on the larger poster. If I had to do this over I would fix it so it would look better on a larger poster, and maybe implement some more elements to make my poster look more identical to "Webben og planeten vår". 

### Oblig 3
On this assigment I was on group 7 with Adrian Malvik and Marte Kaland, and we made a scrollytelling about UNs SDG *Goal 14: Life Under Water*. 
My main contributions in the original assignment were animating scene4, using both CSS keyframes and JS GSAP animations and some more JS for clicking away the trash on the beach which triggers sparkles and text to pop up (events)  I also made the scroll to top button, and the sparkle.svg using Illustrator, and I was also mainly responsible for the ending (section .final_words). Here I used more JS for the fade-in effect using IntersectionObserver.
In my individual version I made a few changes, like adding more trash on the underwater scene (I could have added a whole lot more to make it more realistic), added a color animation on parts of the h1, a fade-in on the story text using IntersectionObserver. These changes were made based on the feedback we got after presenting our project to the class. I also sent the HTML code through a validator, and the code had a lot of validation errors that I have fixed. The page is accessable, and uses good contrasts like i.e. the orange scroll to top arrow against a blue background. Using lazy loading makes the page more sustainable, and the images used are compressed into smaller file sizes.