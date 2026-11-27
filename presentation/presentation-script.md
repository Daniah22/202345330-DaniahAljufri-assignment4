# Assignment 4 Presentation Script

## Introduction — 1 Minute

Hello, my name is Daniah Aljufri, and I am an Integrated Design student at King Fahd University of Petroleum and Minerals.

This project is my final personal portfolio web application. It brings together my previous portfolio work and extends it with interactive features, responsive design, project media, and a more polished visual identity.

The portfolio presents four projects:

- Still There
- One More Patient
- Decorator Crab
- Out of the Picture

My goal was to create a website that presents my work clearly while also reflecting my interest in visual storytelling, 3D design, animation, game design, and creative making.

## Website Demonstration — 3 to 4 Minutes

First, I will show the hero section and the visual identity of the website.

The navigation allows users to move between the About, Work, and Contact sections.

The website includes a light and dark mode button. The selected theme is saved using localStorage, so the preference remains when the user returns to the website.

The website also includes a visitor greeting and a visit-duration counter.

In the About section, I introduce myself as an Integrated Design student and explain the areas I work with, including 3D modeling, animation, filmmaking, game design, and crafts.

In the Work section, the user can filter the projects by category, including 3D, Game, and Product.

The projects can also be sorted by newest, oldest, or alphabetical order.

The first project is Still There. Its button opens the animation video through Google Drive.

The second project is One More Patient. Its button opens the gameplay video through Google Drive.

The third project is Decorator Crab. Its button opens the visual project details and process poster.

The fourth project is Out of the Picture. It presents a 3D gallery concept about a neglected home, with the palm tree acting as a symbol of memory, belonging, and the foundation of home.

The website also includes creative interactions. When the mouse moves, small four-point stars appear. The project images have hover movement, and the fourth project uses a scroll reveal animation.

The GitHub section loads public repositories from my GitHub profile using the GitHub API.

If the API is loading, the website displays a loading message. If the request fails, the website displays a helpful error message instead of breaking.

The Contact section includes a validated form. The user must enter a valid name, email address, and message before receiving a success message.

## Technical Deep Dive — 1 to 2 Minutes

The application was created using HTML, CSS, and JavaScript.

The HTML file contains the structure of the page, project cards, contact form, modal, and navigation.

The CSS file controls the visual design, responsive layout, dark mode, animations, hover effects, and mobile behavior.

The JavaScript file manages the interactive features.

The main technical features include:

- LocalStorage for theme and visitor information.
- JavaScript filtering and sorting.
- Project modal interactions.
- Google Drive video previews.
- Contact form validation.
- GitHub API integration.
- Error handling.
- Intersection Observer for scroll reveal animations.
- Creative cursor effects.

One of the main challenges was connecting the project cards to different types of content. Some projects use videos, while others use posters or project boards. I handled this by using project-specific data in JavaScript and displaying the correct media for each project.

Another challenge was handling external content. Google Drive videos and GitHub API requests may not always work. To prevent the website from breaking, I added fallback messages and poster images.

## Resolved Challenges

The main challenges that were resolved include:

- Correcting broken image paths.
- Supporting different project media types.
- Adding project filtering and sorting.
- Preserving the selected theme.
- Validating the contact form.
- Handling GitHub API errors.
- Making the website responsive.
- Adding keyboard-friendly modal behavior.
- Creating a clear project structure.

## Unresolved Issues

The contact form is currently front-end only. It validates the information but does not send a real email because there is no backend service connected.

The GitHub API also depends on an internet connection and GitHub availability.

The Google Drive videos depend on the correct sharing permission.

## Future Improvements

In the future, I would like to:

- Connect the contact form to a real backend.
- Add a downloadable CV.
- Add more detailed project case studies.
- Add project search.
- Add analytics.
- Add more project videos.
- Add a mobile navigation menu.
- Add a content management system.
- Improve the deployment workflow.

## AI Integration

ChatGPT was used during the assignment for planning, code suggestions, debugging, documentation, accessibility improvements, and presentation planning.

I reviewed and modified the suggestions to match my own projects and design decisions.

The AI usage is documented in:

`docs/ai-usage-report.md`

The complete AI conversations and intermediate artifacts will be submitted separately in the required AI Evidence ZIP.

## Lessons Learned

This assignment helped me understand how separate front-end technologies work together to create a complete web application.

I learned how to manage state in JavaScript, store data in localStorage, use APIs, validate forms, handle errors, improve accessibility, and prepare a static website for deployment.

I also learned that testing is important because image names, external links, and file paths can affect whether the application works correctly.

## Conclusion — 1 Minute

The final result is a responsive and interactive portfolio website that presents my work in a professional and creative way.

It combines my original projects with new JavaScript interactions, responsive design, external media, API integration, and accessibility improvements.

This project helped me develop both my technical skills and my ability to present creative work through a digital experience.

Thank you.
