# Project 2: Animated Interactive Poster

**Location in Portfolio:** `projects/project2/`

**What Goes Where:**
- **Implementation files** (HTML, CSS, JavaScript) → `projects/project2/`
- **Project description & reflection** → `pages/project2.html` (in your portfolio hub)

**❗ Important Note:** The implementation of your poster must be placed inside the existing poster container `<div id="poster-container" class="poster">` that you can find in `projects/oblig2/index.html`.

---

# 1. Introduction

In this assignment, you will apply concepts from Lectures 6 and 7 to demonstrate the following learning outcomes: 

* Prove knowledge and understanding of SVGs, SVG animations, CSS drawing, and CSS animations.
* Implement a poster design using HTML and CSS, preserving aspect ratio and ensuring responsiveness.
* Use SVGs and CSS drawing to animate parts of the poster for enhanced visual appeal.
* Encourage creativity and innovation in web design.
* Practice SASS.
* Understand and apply concepts of Modular Scales and Fluid Typography to create visually harmonious and adaptable text designs.

# 2. Context

In this project you will be presented with a brief description of the problem you have to solve. Bear in mind all the topics covered in the lectures when you design and implement your assignment. 

It is imperative to deliver the assignment within the set deadline (never after).

# 3. Task

>**Scenario**
>Digital sustainability is becoming increasingly important in today's world. NTNU has created a series of posters promoting digital sustainability, available in PDF format [here](https://www.ntnu.no/design/digital-barekraft/illustrasjoner). These posters are visually appealing for children and contain various elements that can be animated to create engaging web experiences.

For this task, you are presented with two options. **Option 1** is the default and preferred choice, designed to guide you through a structured and well-defined implementation process. **Option 2** is an alternative for those who have a **unique and ambitious idea of similar complexity** to Option 1. This allows you the flexibility to explore/design a concept/poster you feel passionate about while maintaining the same level of challenge.

## 3.1 Option 1: Structured Implementation

This option provides a clear framework for completing the assignment. You will:
1. Work with the specific poster provided to all students [Webben og planeten vår](https://www.ntnu.no/documents/10401/0/web_poster1.pdf/ef46a3c3-6a8a-1c59-1f3a-d3f73713ec17?t=1695296028666).
    - Use software like Adobe Illustrator to extract elements from the poster.
    - Ensure that the extracted elements preserve the aspect ratio and are suitable for web implementation.
    - Optimise or rewrite the elements when needed.
2. Implement the poster design using HTML and CSS, ensuring responsiveness and aspect ratio preservation.
3. Animate key elements of the poster using SVGs, CSS animations, and other techniques.
4. Document your process and decisions.

## 3.2 Option 2: Creative Exploration

If you have a unique idea that aligns with the assignment's goals and complexity, you may choose this option. Your idea must:
1. Be approved by the instructor before implementation. To apply, send an email to Carlos with the subject line: **"IDG1293 Project 2 - Alternative Idea"**. Include the following in your email:
    - A mockup of your idea.
    - A detailed explanation of your concept and why it aligns with the assignment's goals.
    - A plan outlining the techniques and animations you will use, demonstrating how your idea matches the complexity and requirements of Option 1.
    - Check Blackboard to see the deadline to submit your idea. If the suggestion is not submitted before the deadline, then you will have to work with Option 1.
2. Demonstrate equivalent knowledge and skills in SVGs, CSS animations, and responsive design.
3. Include animations and interactions that showcase creativity and technical proficiency.
4. Be thoroughly documented.

Regardless of the option you choose, ensure that your work adheres to the guidelines and requirements outlined in this document and during the lectures.

## 3.3 Task Requirements (Regardless of Option)

1. **Implement poster design**:
    - Implement the poster design using HTML and CSS.
    - Ensure responsiveness and preserve the aspect ratio of the poster.

2. **Animate poster elements**:
    - Identify the primary illustrations suitable for animation, specifically selecting those that can demonstrate good knowledge in various types of animations, including CSS animations, SMIL path animations, SMIL animate, and SMIL transform. Optionally, consider including GSAP animations.
    - Ensure that animated elements are incorporated into all sections of the posters to provide a comprehensive showcase of animation techniques.
    - Utilise SVGs and CSS drawing techniques to animate parts of the poster.
    - Enhance the visual appeal of the poster by adding animations that bring elements to life.
    - Aim for smooth transitions and engaging visual effects.

3. **Interactions (Optional)**:
    - While interactions with elements are allowed, focus on creating animations that enhance the poster's visual impact even without user interactions.
    - Experiment with hover effects, click interactions, etc., if time allows and if they contribute positively to the overall design.

# 4. Folder Structure

- `index.html`: Base HTML file with a predefined structure. Students must implement their poster design inside the #poster-container element.
- `assets/`: Folder containing extracted elements from the chosen poster (if needed).
- `assets/styles/styles.scss`: SCSS file containing styles for the poster design and animations.
- `assets/styles/poster.css`: CSS file containing core poster layout styles, viewport handling, fullscreen mode, and print media queries. NOTE: You are not allowed to edit this file.
- `assets/scripts/poster.js`: JavaScript file handling poster display modes, viewport transitions, and width calculations. NOTE: You are not allowed to edit this file.

# 5. Reflections and Report

The reflections and decisions about this project will be reported in the Portfolio Hub Page. This is, your reflections will be found under `pages/project2.html`

This page must contain:

- A **brief description** of your poster project together with a **short technical report (150-200 words)** covering:
  - An explanation of your **poster concept** and why you chose it (or if using Option 1, how you interpreted it).
  - A **detailed breakdown of animations implemented**, including:
    - Which elements you animated and why.
    - Animation types used for each element (CSS animations, SMIL path animations, SMIL animate, SMIL transform, or GSAP) and rationale for each choice.
    - How animations enhance the visual storytelling and preserve aspect ratio.
  - A discussion of how you **achieved responsiveness** across devices and viewport sizes.
  - Description of your **SASS organisation** and how it supports your design.
  - **Modular Scales and Fluid Typography** implementation: where and why you applied these concepts.
  - A list of your **main design decisions**, including:
    - Visual hierarchy and how animation directs viewer attention.
    - Accessibility considerations (prefers-reduced-motion, colour contrast, etc.).
    - Performance optimisation techniques.
- A button/link labeled "Open Live Project" that navigates to `projects/project2/index.html`

# 6. Testing

Before submitting your assignment, ensure thorough testing of your poster implementation:

1. **Viewport Testing**:
   - Test the poster in different viewport configurations.
   - Verify that all elements maintain their relative positions and proportions.
   - Check that animations remain smooth during transitions.

2. **Responsive Testing**:
   - Test the poster at different viewport sizes by resizing your browser window.
   - Ensure all SVG elements scale properly without distortion.
   - Verify that text remains readable at all sizes.
   - Check that animations work correctly at different scales.

3. **Animation Testing**:
   - Verify that all animations play as intended.
   - Check that animations don't interfere with each other.
   - Test that animations restart properly.

4. **Cross-browser Testing**:
   - Test the poster in different modern browsers (Chrome, Firefox, Safari).
   - Verify that all SVG animations and CSS effects work consistently.

5. **Print Preview**:
   - Check how the poster looks in print preview mode (test A4 and A3 formats).
   - Ensure all elements are visible and properly positioned when printed.

6. **Accessibility Testing**:
   - Verify that prefers-reduced-motion is respected.
   - Check colour contrast for all text elements.
   - Ensure keyboard navigation works if interactions are included.

# 7. Submission

This project is part of the **single portfolio submission** - it is not submitted separately. Instead:

1. Your Project 2 code lives in `projects/project2/` within your portfolio repository
2. Your reflection and technical discussion appear in the portfolio hub
3. Everything is submitted as one portfolio with all three projects

For details on portfolio submission, see the main course assignment document.
