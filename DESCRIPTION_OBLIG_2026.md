# IDG1293 - 2026 Final Digital Portfolio Project

This document outlines the final assignment (oblig#1) for IDG1293 - Advanced CSS for Spring 2026. The course restructuring consolidates the three individual compulsory assignments (obligs 1-3) from 2025 into a single, cohesive **Portfolio Project** that combines individual technical work with collaborative group contributions, culminating in a GitHub-hosted project and oral presentation.

## Course Context (2025 vs 2026)

The 2025 course structure required students to complete three separate assignments that progressively built skills:
- **Oblig 1**: Responsive design with BEM and SASS
- **Oblig 2**: SVG animations and CSS drawing techniques  
- **Oblig 3**: Scroll storytelling with interactive elements (group project)
- **Portfolio Exam**: Integration of all three assignments reimplemented to include improvements and fix togehter with before/after reflections.

In 2026, these tasks are consolidated into a **single portfolio project** (oblig#1) where you will only implement one version for each of the tasks as opposed to the before and after tasks with reflections.

## Final Oblig 2026 Overview

The 2026 compuslory assignment (oblig#1) consists of **One comprehensive portfolio containing three separate projects:**

```
Oblig 2026: Integrated Portfolio (Single Submission)
├── Portfolio Hub (Navigation & Project Overview Pages)
├── Project 1: Responsive Product/Blog Website (Individual)
├── Project 2: Animated Interactive Poster (Individual)
└── Project 3: Scroll-Driven Storytelling (Group of 2)
```

This portfolio project will act as a hub that displays all three projects together. This digital portfolio will present the projects, their reflections, and any technical decision and/or explanation you need to showcase your learning outcomes. The design and development of this digital portfolio (build with HTML and CSS) is also part of the task. This is how the portfolio is used:
- In the portfolio you intruduce yourself and your work and display your 3 projects. 
- Click on each project → see project description, requirements, and reflections
- Click "Open Project" → launch independent, fully-styled project
- Each project is a separate web experience with its own design.

The project requirements, details and project structure will be found in the next sections. 

## Detailed Requirements

Your portfolio contains three projects. Each has its own complete specification document:

- **Project 1:** Responsive Product/Blog Website (Individual):
  
  >Build a fully responsive website using modern CSS architecture. Choose between a product showcase or blog website, applying BEM methodology, SASS organization, and responsive design patterns.
  >You can find the **Full Specification:** of this project under [PROJECT_1.md](PROJECT_1.md)

- **Project 2:** Animated Interactive Poster (Individual)

  >Create a responsive, animated poster using CSS, SVG, and animation libraries. Showcase advanced animation techniques, responsive design at different scales, and performance optimisation.
  >You can find the **Full Specification:** of this project under  [PROJECT_2.md](PROJECT_2.md)

- **Project 3:** Scroll-Driven Storytelling (Group of 2)

  >Your capstone project: Create a compelling scroll-driven web experience that tells a story aligned with a UN Sustainable Development Goal. Integrate everything you've learned with focus on collaboration and technical excellence.
  >You can find the **Full Specification:** of this project under [PROJECT_3.md](PROJECT_3.md)

## Project Submission Structure

All three projects are integrated into **one portfolio website** that serves as your capstone deliverable:

### Portfolio Repository Structure
```
oblig-2026-portfolio/
├── index.html (Portfolio hub - main landing page)
├── README.md
├── about.html (Overall portfolio reflections and explanations)
├── assets/ (Portfolio hub assets)
│   ├── ...  
│   └── ...
├── pages/ (Project description pages with reflections)
│   ├── project1.html (Project 1: Description, requirements, reflections, link to live version)
│   ├── project2.html (Project 2: Description, requirements, reflections, link to live version)
│   └── project3.html (Project 3: Description, requirements, reflections, link to live version)
└── projects/ (Live implemented projects - each is fully functional and independent)
    ├── project1/ (Project 1 - Responsive Website)
    │   ├── index.html
    │   ├── article.html (or product-detail.html)
    │   └── assets/
    ├── project2/ (Project 2 - Animated Poster)
    │   ├── index.html
    │   └── assets/
    └── project3/ (Project 3 - Scroll Storytelling)
        ├── index.html
        └── assets/
```

### Portfolio Contents

**Portfolio Hub** (`index.html` and pages/)
- Main landing page (`index.html`) with overview of three projects
- Project description pages (`pages/project1.html`, `pages/project2.html`, `pages/project3.html`) describing each task and including your reflections
- About page (`about.html`) with overall portfolio reflection
- Navigation to all three projects and links to launch each independent project
- "About Portfolio" section explaining design decisions and theory

**Each Project** (fully independent, in `projects/` folder)
- Launches as a standalone, fully-styled web experience with its own design and visual identity
- Has its own HTML, CSS, and JavaScript (independent from portfolio hub)
- Completely functional—visitors see only the individual project
- Shows what you actually built without portfolio framing

**Final Submission (Single Portfolio):**
- **ONE GitHub repository** containing:
  - Portfolio hub (index.html + pages/ + styles)
  - `projects/project1/` folder
  - `projects/project2/` folder
  - `projects/project3/` folder
  - All documentation and full commit history
- **ONE GitHub Pages URL** showing the portfolio
- **ONE Blackboard submission** (link + ZIP)
- **ONE oral presentation** (10-15 minutes)

## Assessment Expectations

Your portfolio will be assessed on:

**Project 1 & 2 (Individual Projects)**
- BEM implementation, SASS structure, responsiveness, layout patterns, accessibility
- Animation variety, responsiveness, aspect ratio preservation, SVG/CSS mastery
- Code quality, architecture, and best practices
- Performance and optimisation

**Project 3 (Group Project)**
- Narrative quality, technical execution, design excellence
- Collaboration visible in Git history
- Accessibility and performance
- Equal contribution from all members

**Overall Portfolio**
- Cohesion across projects
- Presentation quality
- Documentation and communication
- Responsiveness and accessibility across all components


## Submission Guidelines

This assignment must be delivered in three different places: GitHub Classroom, GitHub pages and Blackboard and presented orally..

### GitHub Classroom

To deliver the assignment in GitHub Classroom, you only need to ensure all your changes and commits are pushed to your Git repository.

- A Pull Request is created automatically when the repository is cloned. Feedback will be included there if needed. Do not remove or close that Pull Request.
- Only the changes in the "main" branch will be considered the final version. Do not close the other branches since we will review how you have collaborated using Git.
- It is imperative that you work exclusively with this Git repository to ensure that all modifications are trackable and your code is backed up regularly. Hence, you should commit your progress directly to this repository each time you make advancements.



### Blackboard Submission

1. **Compressed File**
   - Remove `.git/` folder and unnecessary files
   - ZIP file with complete project
   - Meaningful filename: `oblig-2026-[StudentName].zip`
   - Don't forget to include:
      - Link to GitHub repository
      - Link to GitHub Pages deployment
   

### GitHub Pages

- **Deployment**: Project must be live and fully functional
- **Domain**: `[username].github.io/oblig-2026/`

### Oral Presentation

- **Duration**: 10-15 minutes per student 
- **Format**: Live demonstration + walkthrough of code
- **Audience**: Classmates (optional), lecturer(s), 
- **Q&A**: 5 minutes for questions

During the presentation, you will cover the following topics:

1. **Project Overview**: SDG choice, narrative, design goals
2. **Technical Highlights**: Key technologies, design patterns, challenges solved
3. **Design Process**: Brainstorming, storyboarding, iterations
4. **Live Demo**: Navigate through all three components, show responsiveness
5. **Code Walkthrough**: Highlight 2-3 key code sections demonstrating mastery
6. **Collaboration** (if group): How the team worked together, contribution breakdown
7. **Lessons Learned**: What was challenging, what was surprising, growth areas


## Plagiarism Policy & Academic Integrity

This course takes academic integrity seriously.

You are required to build everything from the ground up. Although you may utilise snippets of code from tutorials or official documentation, you must clearly acknowledge the sources in the comments of your code. 

Plagiarism or cheating will be deemed to have taken place if the submitted code shows substantial similarities to other students' assignments or projects found online. In such cases, the matter will be reported to the NTNU appeals committee for further examination. 

If you have any doubts regarding the use of materials for your project, please reach out to the instructor for clarification.