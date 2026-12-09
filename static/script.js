
// 1. Create the star layer
const starLayer = document.createElement("div");
starLayer.className = "star-layer";
document.body.appendChild(starLayer);

// 2. Create twinkling stars
for (let i = 0; i < 75; i++) {
    const star = document.createElement("span");
    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 4 + "s";

    starLayer.appendChild(star);
}

// 3. Create delicate glitter particles
const glitterLayer = document.createElement("div");
glitterLayer.className = "glitter-layer";
document.body.appendChild(glitterLayer);

for (let i = 0; i < 45; i++) {
    const glitter = document.createElement("span");
    glitter.className = "glitter";

    glitter.style.left = Math.random() * 100 + "%";
    glitter.style.top = Math.random() * 100 + "%";
    glitter.style.animationDelay = Math.random() * 6 + "s";

    glitterLayer.appendChild(glitter);
}

// 4. Reveal sections while scrolling
const revealElements = document.querySelectorAll(
    ".section-label, .about, .timeline-item, .skill-card, .project-card, .personal, .contact"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => {
    observer.observe(element);
});

// 5. Scroll progress indicator
const progress = document.createElement("div");
progress.className = "scroll-progress";
document.body.appendChild(progress);

function updateProgress() {
    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    progress.style.width = percentage + "%";
}

window.addEventListener("scroll", updateProgress);
updateProgress();

// =================================
// CURIOSITY FLOWER INTERACTION
// =================================

const curiosityData = {
    frontend: {
        title: "Frontend Development",
        description:
            "The creative side of development — designing and building the interfaces people interact with.",
        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Responsive Design"
        ]
    },

    backend: {
        title: "Backend Development",
        description:
            "The logic behind applications — servers, databases, APIs and real-time communication.",
        skills: [
            "Node.js",
            "Express.js",
            "MongoDB",
            "REST APIs",
            "Socket.IO"
        ]
    },

    programming: {
        title: "Programming Languages",
        description:
            "Learning how to solve problems, understand logic and turn ideas into working programs.",
        skills: [
            "Python",
            "Java",
            "C",
            "C++"
        ]
    }
};

const curiosityButtons = document.querySelectorAll(
    ".curiosity-section .tulip-petal"
);

const curiosityPanel = document.getElementById("curiosityPanel");
const panelTitle = document.getElementById("panelTitle");
const panelDescription = document.getElementById("panelDescription");
const panelSkills = document.getElementById("panelSkills");
const curiosityClose = document.getElementById("curiosityClose");

curiosityButtons.forEach(button => {
    button.addEventListener("click", () => {

        const selectedSkill = button.dataset.skill;
        const data = curiosityData[selectedSkill];

        if (!data) return;

        panelTitle.textContent = data.title;
        panelDescription.textContent = data.description;

        panelSkills.innerHTML = "";

        data.skills.forEach(skill => {
            const item = document.createElement("span");
            item.textContent = skill;
            panelSkills.appendChild(item);
        });

        curiosityPanel.hidden = false;

        curiosityPanel.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });
});

if (curiosityClose && curiosityPanel) {
    curiosityClose.addEventListener("click", () => {
        curiosityPanel.hidden = true;
    });
}
