# Assignment 4 Presentation Script

## Introduction

[Show Slide 1]

Hello everyone.

My name is Daniah Aljufri, and this is my final personal portfolio web application for Assignment 4.

I created this website to present my creative work in an organized and interactive way. My interests include 3D modeling, animation, game design, product design, crafts, and visual storytelling.

The website was built using HTML, CSS, and JavaScript, and it was deployed using GitHub Pages.

## Project Overview

[Show Slide 2]

The website includes four projects:

Still There, which is a 3D animation project.

One More Patient, which is a psychological horror game.

Decorator Crab, which is a product design and 3D modeling project.

Out of the Picture, which is a gallery and environment concept.

The main features include project overlays, filtering, sorting, dark mode, full-screen project boards, video links, a contact form, and a GitHub repositories section.

## Website Demonstration

[Open the live website]

This is the home page of my portfolio.

The navigation links take the visitor to the About, Work, and Contact sections. These links use HTML anchor elements connected to section IDs.

[Click the Dark mode button]

This button changes the website between light mode and dark mode.

JavaScript adds or removes the dark theme class, while localStorage saves the visitor’s theme preference.

[Open the About section]

This is the About section. It introduces me as an Integrated Design student and shows my main skills.

[Scroll to the Work section]

This is the selected work section.

Each project card contains an image, category, title, description, and a View Project button.

[Open the Filter menu]

The filter allows visitors to show projects by category, such as 3D, Game, or Product.

JavaScript reads the category of each project and displays only the matching cards.

[Open the Sort menu]

The sorting menu can organize the projects by newest, oldest, or alphabetical order.

The selected filter also changes colour to show the active choice.

## Project Overlays

[Open Still There]

This is Still There. It is a 3D animation about a sock that falls under a wardrobe and discovers a small world made from lost objects.

[Click View Project]

When I click View Project, JavaScript opens an overlay with the project board, title, description, and project information.

[Click the project board]

The board can be clicked to open it in a larger full-screen view. CSS controls the size and position of the image, and JavaScript adds the full-screen class.

[Click Watch Animation]

This button opens the animation video in a new tab.

The video is hosted on Google Drive. I connected it to the website using a Google Drive preview link.

[Close the overlay and open One More Patient]

This is One More Patient, a psychological horror game about a medical student inside an abandoned hospital.

It uses the same overlay structure, but it has a different project board and gameplay video.

[Click Watch Gameplay]

This button opens the gameplay recording in a new tab.

[Open Decorator Crab]

This is Decorator Crab, a marine-inspired jewellery organiser combining product design, 3D modeling, and crafts.

Its board already includes the process, sketches, modeling, and final product, so the board is shown as the main documentation.

[Open Out of the Picture]

This is Out of the Picture, a gallery concept about a neglected home.

The project board shows the concept, elements, sketches, timeline, and final render.

## Contact and GitHub Features

[Open the Contact section]

This is the Contact section.

The form checks that the name, email, and message fields are completed. JavaScript is used to validate the form before submission.

[Open the GitHub section]

This section loads my public GitHub repositories.

I used the JavaScript fetch function to request data from the GitHub API. The website also shows loading and error messages if the request does not work.

## Technical Implementation

[Show Slide 4]

HTML was used to create the structure of the website and the project cards.

CSS was used for the layout, colours, responsive design, themes, buttons, animations, and overlays.

JavaScript controls the project overlays, filtering, sorting, dark mode, form validation, full-screen images, visitor state, and GitHub API.

The website also uses media queries so that the layout works on smaller screens and mobile devices.

[Show a short code screenshot]

Each project card has information such as its category, year, title, image path, and project ID.

JavaScript uses this information to open the correct project details when the visitor clicks View Project.

## Challenges and AI Use

[Show Slide 5]

One challenge was connecting the correct images and videos to each project.

Another challenge was making the project boards fully visible inside the overlay. I solved this by using object-fit contain and a full-screen image viewer.

I used ChatGPT as an AI assistant for coding support, debugging, documentation, layout ideas, and GitHub guidance.

I reviewed, modified, and tested the suggestions myself. I also changed the project content and links to match my own work.

## Future Improvements