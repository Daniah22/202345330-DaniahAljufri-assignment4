const projects = {
  "still-there": {
    title: "Still There",
    type: "3D animation · Rigging · Simulation",
    image: "assets/images/PROJECT1POSTER.jpg",
    description:
      "A 3D animation project about a sock that falls under a wardrobe and discovers a tiny world made from lost objects.",
    action: "Watch animation ↗",
    media:
      "https://drive.google.com/file/d/141JjTFT_afgucggyBv8oJeOX9gKGxBpx/preview"
  },

  "one-more-patient": {
    title: "One More Patient",
    type: "Game design · Environment · Narrative",
    image: "assets/images/PROJECT2POSTER.png",
    description:
      "A psychological horror game about a medical student who breaks down and begins performing procedures inside an abandoned hospital.",
    action: "Watch gameplay ↗",
    media:
      "https://drive.google.com/file/d/1KaW46VAl-xt3brUbHg2pryFDOLL1Srtg/preview"
  },

  "decorator-crab": {
    title: "Decorator Crab",
    type: "Product design · 3D modeling · Crafts",
    image: "assets/images/PROJECT3POSTER.png",
    description:
      "A marine-inspired jewellery organiser based on the decorator crab, combining 3D modeling, craft, and hands-on making.",
    action: null,
    media: null
  },

  "out-of-the-picture": {
    title: "Out of the Picture",
    type: "3D visualization · Environment · Storytelling",
    image: "assets/images/PROJECT4POSTER.png",
    description:
      "A gallery concept about a neglected home, where the palm tree becomes a symbol of memory, belonging, and the foundation of home.",
    action: null,
    media: null
  }
};

const $ = (selector) => document.querySelector(selector);

const themeButton = $("#themeButton");
const projectGrid = $("#projectGrid");
const projectCount = $("#projectCount");
const modal = $("#projectModal");
const modalMedia = $("#modalMedia");
const modalLink = $("#modalLink");

/* -----------------------------
   Theme State
----------------------------- */

function setTheme(darkMode) {
  document.body.classList.toggle("dark-mode", darkMode);

  themeButton.innerHTML = darkMode
    ? "☾ <span>Light mode</span>"
    : "☼ <span>Dark mode</span>";

  themeButton.setAttribute(
    "aria-pressed",
    String(darkMode)
  );

  localStorage.setItem(
    "theme",
    darkMode ? "dark" : "light"
  );
}

setTheme(localStorage.getItem("theme") === "dark");

themeButton.addEventListener("click", () => {
  const isDarkMode =
    document.body.classList.contains("dark-mode");

  setTheme(!isDarkMode);
});

/* -----------------------------
   Visitor State
----------------------------- */

const storedName = localStorage.getItem("visitorName");

if (storedName) {
  $("#visitorGreeting").textContent =
    `Welcome back, ${storedName}.`;
}

/* -----------------------------
   Visit Timer
----------------------------- */

const startedAt = Date.now();

setInterval(() => {
  const seconds = Math.floor(
    (Date.now() - startedAt) / 1000
  );

  $("#visitTimer").textContent = `${seconds}s`;
}, 1000);

/* -----------------------------
   Project Filter and Sort
----------------------------- */

function renderProjects() {
  const selectedFilter =
    $("#projectFilter").value;

  const selectedSort =
    $("#projectSort").value;

  const cards = [...projectGrid.children];

  const visibleCards = cards.filter((card) => {
    return (
      selectedFilter === "all" ||
      card.dataset.category === selectedFilter
    );
  });

  visibleCards.sort((firstCard, secondCard) => {
    if (selectedSort === "az") {
      return firstCard.dataset.title.localeCompare(
        secondCard.dataset.title
      );
    }

    if (selectedSort === "newest") {
      return (
        Number(secondCard.dataset.year) -
        Number(firstCard.dataset.year)
      );
    }

    return (
      Number(firstCard.dataset.year) -
      Number(secondCard.dataset.year)
    );
  });

  cards.forEach((card) => {
    card.hidden = !visibleCards.includes(card);
  });

  visibleCards.forEach((card) => {
    projectGrid.appendChild(card);
  });

  projectCount.textContent =
    `${visibleCards.length} project` +
    `${visibleCards.length === 1 ? "" : "s"} shown`;
}

$("#projectFilter").addEventListener(
  "change",
  renderProjects
);

$("#projectSort").addEventListener(
  "change",
  renderProjects
);

renderProjects();

/* -----------------------------
   Always Show Project Poster
----------------------------- */

function showProjectMedia(project) {
  modalMedia.replaceChildren();

  const poster = document.createElement("img");

  poster.src = project.image;
  poster.alt = `${project.title} project poster`;

  modalMedia.appendChild(poster);

  if (project.media) {
    $("#mediaStatus").textContent =
      "The project poster is shown here. Use the button to watch the video.";
  } else {
    $("#mediaStatus").textContent =
      "Project board and visual documentation.";
  }
}

/* -----------------------------
   Project Modal
----------------------------- */

function openProject(projectKey) {
  const project = projects[projectKey];

  if (!project) {
    return;
  }

  showProjectMedia(project);

  $("#modalType").textContent = project.type;
  $("#modalTitle").textContent = project.title;
  $("#modalDescription").textContent =
    project.description;

  if (project.media) {
    modalLink.textContent = project.action;
    modalLink.href = project.media;
    modalLink.target = "_blank";
    modalLink.rel = "noreferrer";
    modalLink.style.display = "inline-block";
  } else {
    modalLink.style.display = "none";
    modalLink.removeAttribute("href");
    modalLink.removeAttribute("target");
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");

  $("#modalClose").focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");

  modalMedia.replaceChildren();

  modalLink.style.display = "inline-block";
  modalLink.removeAttribute("target");
  modalLink.removeAttribute("rel");
}

document.addEventListener("click", (event) => {
  const projectButton =
    event.target.closest(".project-link");

  if (projectButton) {
    openProject(projectButton.dataset.project);
  }
});

$("#modalClose").addEventListener(
  "click",
  closeModal
);

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

/* -----------------------------
   Contact Form Validation
----------------------------- */

$("#contactForm").addEventListener(
  "submit",
  (event) => {
    event.preventDefault();

    const name = $("#name").value.trim();
    const email = $("#email").value.trim();
    const message = $("#message").value.trim();
    const feedback = $("#formMessage");

    const validEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (
      name.length < 2 ||
      !validEmail ||
      message.length < 10
    ) {
      feedback.textContent =
        "Please enter a name, valid email, and message of at least 10 characters.";

      feedback.className = "error";
      return;
    }

    localStorage.setItem("visitorName", name);

    $("#visitorGreeting").textContent =
      `Welcome, ${name}.`;

    feedback.textContent =
      `Thanks, ${name}! Your message is ready to send.`;

    feedback.className = "success";

    event.target.reset();
  }
);

/* -----------------------------
   GitHub API
----------------------------- */

async function loadGitHubProjects() {
  const target = $("#githubProjects");

  try {
    const response = await fetch(
      "https://api.github.com/users/Daniah22/repos?sort=updated&per_page=3"
    );

    if (!response.ok) {
      throw new Error("GitHub request failed");
    }

    const repositories = await response.json();

    if (repositories.length === 0) {
      target.innerHTML =
        "<p>No public repositories found yet.</p>";

      return;
    }

    target.innerHTML = repositories
      .map((repository) => {
        return `
          <article class="github-card">
            <p class="repo-language">
              ${repository.language || "Web project"}
            </p>

            <h3>
              ${repository.name}
            </h3>

            <p>
              ${
                repository.description ||
                "Personal project repository."
              }
            </p>

            <a
              href="${repository.html_url}"
              target="_blank"
              rel="noreferrer"
            >
              View repository ↗
            </a>
          </article>
        `;
      })
      .join("");
  } catch (error) {
    target.innerHTML = `
      <p class="api-error">
        GitHub projects are temporarily unavailable.
        The rest of the portfolio is still available.
      </p>
    `;
  }
}

loadGitHubProjects();

/* -----------------------------
   Creative Star Cursor
----------------------------- */

let lastStarTime = 0;

document.addEventListener(
  "pointermove",
  (event) => {
    const currentTime = Date.now();

    if (currentTime - lastStarTime < 85) {
      return;
    }

    lastStarTime = currentTime;

    const star = document.createElement("span");

    star.className = "cursor-star";
    star.textContent = "✦";
    star.style.left = `${event.clientX}px`;
    star.style.top = `${event.clientY}px`;

    document.body.appendChild(star);

    setTimeout(() => {
      star.remove();
    }, 800);
  }
);

/* -----------------------------
   Scroll Reveal Animation
----------------------------- */

const revealCards =
  document.querySelectorAll(".reveal-card");

if ("IntersectionObserver" in window) {
  const revealObserver =
    new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15
      }
    );

  revealCards.forEach((card) => {
    revealObserver.observe(card);
  });
} else {
  revealCards.forEach((card) => {
    card.classList.add("is-visible");
  });
}
/* Fullscreen board viewer */
const modalImage = document.getElementById("modalImage");

if (modalImage) {
  modalImage.addEventListener("click", function () {
    this.classList.toggle("image-expanded");
    document.body.classList.toggle(
      "board-expanded",
      this.classList.contains("image-expanded")
    );
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      modalImage.classList.remove("image-expanded");
      document.body.classList.remove("board-expanded");
    }
  });
}

const modalCloseButton = document.getElementById("modalClose");

if (modalCloseButton) {
  modalCloseButton.addEventListener("click", function () {
    modalImage.classList.remove("image-expanded");
    document.body.classList.remove("board-expanded");
  });
}