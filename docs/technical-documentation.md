# Technical Documentation

## Application Overview

This project is a static personal portfolio web application created using HTML, CSS, and JavaScript.

The application presents four personal projects and includes interactive features such as project filtering, sorting, theme switching, project media, contact validation, and GitHub API integration.

## File Structure

### `index.html`

The HTML file contains:

- Website navigation
- Hero section
- About section
- Skills section
- Project cards
- Project filtering and sorting controls
- GitHub projects section
- Contact form
- Project details modal
- Footer

### `css/styles.css`

The CSS file contains:

- Main color variables
- Typography
- Responsive layouts
- Light and dark themes
- Project card styling
- Modal styling
- Contact form styling
- Mobile breakpoints
- Hover effects
- Cursor star animation
- Scroll reveal animation
- Accessibility focus styles

### `js/script.js`

The JavaScript file manages:

- Theme switching
- Theme persistence with `localStorage`
- Visitor name persistence
- Visit-duration counter
- Project filtering
- Project sorting
- Project modal
- Google Drive project videos
- Contact form validation
- GitHub API requests
- GitHub API error handling
- Cursor star trail
- Scroll reveal animations

## Project Data

The projects are stored in a JavaScript object.

Each project contains:

- Project title
- Project type
- Poster image
- Description
- Action button label
- Optional video or media link

The four projects are:

1. Still There
2. One More Patient
3. Decorator Crab
4. Out of the Picture

## Theme State

The website supports light and dark modes.

When the user changes the theme, the selected value is stored in the browser using `localStorage`.

When the page loads, the saved theme is checked and applied automatically.

This allows the website to remember the visitor's preference between visits.

## Visitor State

The contact form saves the visitor's name after a valid submission.

The name is stored locally in the browser.

When the visitor opens the website again, a personalised greeting is displayed.

## Visit Timer

The visit timer starts when the page loads.

JavaScript calculates the number of seconds since the beginning of the visit and updates the displayed value every second.

This adds a small interactive element to the portfolio experience.

## Project Filtering and Sorting

The project section includes two controls.

### Filtering

The user can filter projects by:

- All projects
- 3D
- Game
- Product

### Sorting

The user can sort projects by:

- Newest first
- Oldest first
- A–Z

The filtering and sorting happen in JavaScript without reloading the page.

## Project Modal

Each project has a project-specific action button.

When the user clicks a button, a modal opens and displays:

- Project title
- Project type
- Project description
- Poster or project board
- Video preview when available
- Project-specific action text

The modal can be closed by:

- Clicking the close button
- Pressing the Escape key
- Clicking outside the modal content

## Google Drive Media

The Still There animation and One More Patient gameplay videos use Google Drive preview URLs.

The Google Drive files must be shared with:

`Anyone with the link → Viewer`

If a video is not available, the project poster is displayed instead. This prevents the modal from breaking.

## Contact Form Validation

The form validates:

- Name must contain at least two characters.
- Email must follow a valid email format.
- Message must contain at least ten characters.

If the information is invalid, an error message is displayed.

If the information is valid:

- A success message is shown.
- The visitor's name is saved.
- The form is cleared.

The form is currently front-end only and does not send data to a real backend server.

## GitHub API Integration

The website requests public repositories from the GitHub API.

The page handles three possible states:

1. Loading state
2. Successful repository response
3. Error state

If GitHub is unavailable, the website shows a helpful error message and the rest of the portfolio continues working.

## Creative Interactions

The website includes several creative details:

- Four-point star cursor trail
- Floating star on project images
- Project image hover scaling
- Scroll reveal animation
- Theme transition
- Project-specific media actions
- Visual project board for Out of the Picture
- Responsive layout changes for smaller screens

These details support the artistic identity of the portfolio without affecting the main usability.

## Accessibility

The website includes:

- Semantic HTML sections
- Descriptive alternative text for images
- A skip-to-content link
- Labels for all form fields
- Keyboard support for the project modal
- Escape key support
- `aria-live` messages for dynamic feedback
- Clear button labels
- Responsive text and layout

## Performance

Performance improvements include:

- Lazy-loaded project images
- No unnecessary frameworks
- No external JavaScript libraries
- A small number of files
- Relative asset paths
- Efficient filtering without page reloads
- Graceful handling of unavailable external content

## Responsive Design

The website uses CSS media queries to adapt the interface.

On smaller screens:

- The hero section changes to one column.
- The project grid changes to one column.
- The GitHub cards change to one column.
- The contact section changes to one column.
- The modal changes to one column.
- Navigation spacing becomes smaller.
- Theme button text is hidden while the icon remains visible.

## Local Testing

To run the project locally:

`python3 -m http.server 8000`

Then open:

`http://127.0.0.1:8000`

The following features should be tested:

- Navigation
- Theme button
- Theme persistence
- Visitor greeting
- Visit timer
- Project filters
- Project sorting
- Project buttons
- Project videos
- Project modal
- Contact form
- GitHub projects
- Mobile layout
- Image loading

## Deployment

The website can be deployed through GitHub Pages.

Recommended settings:

- Branch: `main`
- Folder: `/ root`

The website uses relative paths, so it can work from the GitHub Pages repository URL.

## Future Improvements

Possible future improvements include