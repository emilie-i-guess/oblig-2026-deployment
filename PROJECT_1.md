# Project 1: Responsive Product/Blog Website

**Location in Portfolio:** `projects/project1/`

**What Goes Where:**
- **Implementation files** (HTML, CSS, JavaScript) → `projects/project1/`
- **Project description & reflection** → `pages/project1.html` (in your portfolio hub)

---

# 1. Introduction
In this assignment, you will apply concepts from the first five lectures to build a small **responsive website** using **CSS architecture best practices, BEM methodology, and SASS**. This task will reinforce your understanding of:  

- Lecture 1: Introduction and basic concepts (Box Model and Display Properties)  
- Lecture 2: Axioms and Layout Primitives  
- Lecture 3: CSS Variables vs SASS for Scalable Stylesheets  
- Lecture 4: Understanding Design Systems  
- Lecture 5: Architectural Patterns and BEM  

Additionally, you will incorporate **layout patterns from *Every Layout***, specifically the **"Stack"** and **"Cover"** layouts, to structure your design efficiently.  

# 2. Context

In this project you will be presented with a brief description of the problem you have to solve. Bear in mind all the topics covered in the lectures when you design and implement your assignment. 

It is imperative to deliver the assignment within the set deadline (never after).

# 3. Task

For this assignment, you will create a **small responsive website** by implementing concepts from the first five lectures. You must choose **one** of the following tasks:  

- **Option #1: Product Showcase Website** – A product-focused landing page.  
- **Option #2: Blog/News Website** – A structured article-based website.  

## 3.1 Common Requirements
Regardless of the task you choose, your implementation must adhere to the following **general requirements**:  

### Project Structure and Code Organisation
Your project must follow a structured **folder organisation** based on class slides.
- **BEM methodology** must be used for structuring reusable components.  
- **Global styles** (colours, typography, spacing) should be defined in a dedicated **SASS file** (e.g.: inside `styles/base/`).  
- Your project should follow the structure suggested in class or something similar. For example:
  - `styles/base/` – Resets, global styles, design tokens.  
  - `styles/layout/` – Grid, flexbox, general layout rules.  
  - `styles/components/` – BEM-based components (e.g., buttons, cards, navigation).  
  - `styles/utilities/` – Helper classes (e.g., spacing, alignment).  
  - `styles/pages/` – Page-specific styles (e.g., homepage, about page).  

### Responsiveness & Layout
- Your website **must be fully responsive** while **avoiding media queries whenever possible**. 
- Implement layout patterns from *Every Layout*:  
  - The [Stack layout](https://every-layout.dev/layouts/stack/) must be used for structuring vertical spacing.  
  - The [Cover layout](https://every-layout.dev/layouts/cover/) can be used for a hero section ([articlie1](https://medium.com/design-bootcamp/layout-design-hero-sections-54990274e879), [article2](https://medium.com/design-bootcamp/the-importance-of-a-well-designed-hero-section-577c957904a7)).

### Styling & CSS Best Practices
- Use **SASS variables** for design tokens (colours, fonts, spacing).  
- Ensure **code readability** by keeping styles modular and scoped appropriately.  
- Use **semantic HTML** and **accessible design principles**.  

### Reflections
It is also required to document all the decisions and reflections of this project. This will be reported in the main `Digital Portfolio (Hub Page)` found under `pages/project1.html`.

You can read more about what to include in the reflection under [Reflections and report](#Reflections-and-report) section that can be found below.

## 3.2 Task Options

### **Option #1: Product Showcase Website**  
Create a **responsive product page** that highlights a single product (e.g., a tech gadget, book, or clothing item).  

#### **Specific Requirements:**  
- **Homepage / Product Page**  
  - A **hero section** with the product name and image (use the *Cover* layout).  
  - A **features section** with a structured grid (use the *Stack* layout).  
  - A **customer reviews/testimonials section**.  
  - A **call-to-action button** (e.g., “Buy Now”).  

### **Option #2: Blog/News Website**  
Create a **responsive blog/news website** that organises articles into a structured layout.  

#### **Specific Requirements:**  
- **Homepage**  
  - A **list of recent articles** (each preview contains a title, image, date, and short description).  
  - A **sidebar** with categories or featured posts.  
  - Use the *Stack* layout to ensure proper vertical spacing.  
- **Article Page**  
  - Displays a **full article** with a structured layout.  
  - Use **BEM-based components** for structuring the article content.  

# Reflections and report

The reflections and decisions about this project will be reported in the Portfolio Hub Page. This is, your reflections will be found under `pages/project1.html`
This page (`pages/project1.html`) must contain:

- A **brief description** of your project together with a **short technical report (150-200 words)** covering:
- An explanation presenting how you applied **BEM methodology** in your project, including key **blocks, elements, and modifiers**, and the reasoning behind your component structure.  
- A discussion regarding where and why you used **Stack and Cover layouts**, with a focus on usability and maintainability.  
- A description of how you structured your **SASS files**, explaining how your folder structure helps scalability.  
- A list with your **main design decisions**, including:  
  - **Visual Hierarchy:** How typography, spacing, and colours improve readability.  
  - **Consistency:** How axioms help maintain a coherent design language.  
  - **logical properties:** Where did you apply logical properties instead of traditional directional properties and why.  
  - **Responsiveness without media queries:** How you achieved responsiveness with examples of techniques used.  
- A button/link labeled "Open Live Project" that navigates to `projects/project1/index.html`

# Submission

This project is part of the **single portfolio submission** - it is not submitted separately. Instead:

1. Your Project 1 code lives in `projects/project1/` within your portfolio repository
2. Your reflection and technical discussion appear in the portfolio hub
3. Everything is submitted as one portfolio with all three projects

For details on portfolio submission, see the main course assignment document.