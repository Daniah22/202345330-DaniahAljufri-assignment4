# Daniah Aljufri — Assignment 4

A polished personal portfolio web application built from my original Assignment 2 projects and extended through Assignments 3 and 4.

## Project Overview

This portfolio presents my work as an Integrated Design student and artist. It combines 3D animation, game design, product design, environment design, and visual storytelling in one responsive web application.

The website focuses on presenting projects through:

- Strong visual design
- Interactive project cards
- Project filtering and sorting
- Project-specific media
- Light and dark themes
- Responsive layouts
- Accessible interactions
- Creative animations and visual effects

## Projects

### Still There

A 3D animation project about a sock that falls under a wardrobe and discovers a tiny world made from lost objects.

### One More Patient

A psychological horror game about a medical student who breaks down and begins performing procedures inside an abandoned hospital.

### Decorator Crab

A marine-inspired jewellery organiser based on the decorator crab, combining 3D modeling, craft, and hands-on making.

### Out of the Picture

A 3D gallery concept about a neglected home, where the palm tree becomes a symbol of memory, belonging, and the foundation of home.

## Main Features

- Responsive layout for desktop, tablet, and mobile
- Light and dark mode
- Theme preference saved using `localStorage`
- Visitor name remembered between visits
- Visit-duration counter
- Project filtering by category
- Project sorting by year and title
- Project details modal
- Still There animation video
- One More Patient gameplay video
- Decorator Crab visual process poster
- Out of the Picture project board
- Creative four-point star cursor effect
- Small stars appearing while moving the mouse
- Animated stars on project images
- Project image hover movement
- Scroll reveal animation
- Contact form validation
- Helpful success and error messages
- GitHub API integration
- GitHub API loading and error handling
- Lazy-loaded project images
- Keyboard-friendly project modal
- Escape key modal closing
- Background-click modal closing
- Accessibility skip link
- Descriptive image alternative text

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Google Drive preview links
- GitHub REST API
- LocalStorage
- Intersection Observer API
- GitHub Pages

## Folder Structure

The repository is organized as follows:

- `README.md`
- `index.html`
- `css/styles.css`
- `js/script.js`
- `assets/images/`
- `docs/ai-usage-report.md`
- `docs/technical-documentation.md`
- `presentation/`
- `.gitignore`

The image folder contains:

- `PROJECT1COVER.png`
- `PROJECT1POSTER.jpg`
- `PROJECT2COVER.png`
- `PROJECT2POSTER.png`
- `PROJECT3COVER.png`
- `PROJECT3POSTER.png`
- `PROJECT4COVER.png`
- `PROJECT4POSTER.png`

## How to Run Locally

Open the project folder in Visual Studio Code.

Open the terminal inside the repository and run:

`python3 -m http.server 8000`

Then open this address in Safari or another browser:

`http://127.0.0.1:8000`

A local server is recommended because the website uses JavaScript, images, Google Drive media, and the GitHub API.

## Google Drive Videos

The Still There animation and One More Patient gameplay videos are displayed through Google Drive preview links.

The Google Drive files must have this sharing setting:

`Anyone with the link → Viewer`

If a video is unavailable, the project poster is shown instead so the website does not break.

## Contact Form

The contact form checks:

- Name length
- Email format
- Message length

The form shows an error message when the information is incomplete.

After a valid submission:

- A success message is displayed.
- The visitor name is saved locally.
- The greeting is updated.
- The form is cleared.

This is currently a front-end form and does not send emails to a real server.

## GitHub API

The website loads public repositories from the GitHub profile:

`https://api.github.com/users/Daniah22/repos`

The GitHub section includes:

- A loading state
- Repository cards
- Repository names
- Repository descriptions
- Links to the repositories
- An error message if the API request fails

If GitHub is unavailable, the rest of the portfolio remains functional.

## Creative Design Features

The website includes creative details that support my identity as a designer:

- A four-point star cursor trail
- Small stars that appear while moving the mouse
- Floating stars on project images
- Project image hover scaling
- Scroll reveal animation
- Theme transition
- Project-specific media buttons
- Project board display for Out of the Picture
- Strong visual color system
- Responsive visual layout

These effects were designed to make the website feel more personal and expressive while keeping the main navigation clear.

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
- Visible interactive states

## Performance

Performance improvements include:

- Lazy-loaded project images
- No unnecessary frameworks
- No external JavaScript libraries
- Relative asset paths
- Efficient filtering without page reloads
- Graceful handling of unavailable external content
- Responsive image sizing
- Minimal project dependencies

## Testing

The following features were tested locally:

- Navigation links
- About, Work, and Contact sections
- Light and dark mode
- Theme persistence
- Visitor name persistence
- Visit timer
- Project filtering
- Project sorting
- Four project cards
- Project-specific buttons
- Google Drive video previews
- Project modal
- Escape key modal closing
- Background-click modal closing
- Contact form validation
- GitHub API loading
- GitHub API error handling
- Responsive desktop layout
- Responsive mobile layout
- Image loading
- Creative cursor effect
- Scroll reveal effect

## Deployment

The website can be deployed using GitHub Pages.

Steps:

1. Open the GitHub repository.
2. Select `Settings`.
3. Select `Pages`.
4. Under `Build and deployment`, choose `Deploy from a branch`.
5. Select the `main` branch.
6. Select the `/ root` folder.
7. Click `Save`.

The expected website URL will be:

`https://daniah22.github.io/202345330-DaniahAljufri-assignment4/`

## AI Usage

ChatGPT was used as an assistant for:

- Understanding the assignment requirements
- Planning the website structure
- Generating and explaining HTML, CSS, and JavaScript suggestions
- Debugging image paths
- Debugging GitHub workflow
- Improving accessibility
- Improving responsive behavior
- Reviewing form validation
- Reviewing API error handling
- Supporting technical documentation
- Supporting presentation planning

All AI suggestions were reviewed, modified, tested, and adapted to my own projects and design.

The detailed AI usage report is available in:

`docs/ai-usage-report.md`

Any AI assistance used for the presentation slides, presentation script, voice-over, or video editing will also be declared in the AI usage report.

## Presentation

The final presentation should be between five and seven minutes.

It should include:

- Project introduction
- Project motivation
- Live demonstration of the website
- Main interactive features
- Technical architecture
- AI integration
- Main challenges and solutions
- Unresolved issues
- Future improvements
- Lessons learned
- Final conclusion

The presentation files should be placed inside the `presentation` folder:

- `presentation/slides.pdf`
- `presentation/demo-video.mp4`

## Assignment 4 Submission Checklist

- [ ] Public GitHub repository
- [ ] Complete working web application
- [ ] Four personal projects included
- [ ] Responsive design tested
- [ ] README completed
- [ ] Technical documentation completed
- [ ] AI usage report completed
- [ ] Google Drive videos set to Viewer access
- [ ] GitHub Pages deployment completed
- [ ] `presentation/slides.pdf` added
- [ ] `presentation/demo-video.mp4` added
- [ ] AI Evidence ZIP created
- [ ] AI Evidence ZIP uploaded to Blackboard
- [ ] Repository link submitted through Blackboard
- [ ] Presentation video submitted through Blackboard if required

## AI Evidence ZIP

The separate evidence file must be named:

`202345330-DaniahAljufri-assignment4-ai-evidence.zip`

It must contain:

- `conversations/`
- `artifacts/`

The conversations folder should contain the complete and unedited AI conversations.

The artifacts folder should contain intermediate AI-generated files before the final modifications.

The AI Evidence ZIP must not be committed to this GitHub repository.

## Academic Integrity

The submitted code was reviewed, modified, and tested by the student.

AI was used as an assistant for explanation, planning, debugging, documentation, and development support. The student is responsible for understanding the submitted code and declaring all AI use according to the course requirements.