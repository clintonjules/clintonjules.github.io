const projects = [
    {
        title: "PopTerm",
        description: "A minimalpopup terminal built with Electron and React. Get quick access to your shell with tab completion, theme customization, and distraction-free command execution in a draggable interface.",
        repoLink: "https://github.com/clintonjules/PopTerm-AI",
        icon: "assets/popterm.png"
    },
    {
        title: "TaskMaestro",
        description: "A free, cross-platform orchestration engine that coordinates multiple LLMs to collaboratively complete complex tasks.",
        repoLink: "https://github.com/clintonjules/TaskMaestro",
        icon: "assets/taskmaestro.webp"
    },
    {
        title: "Google, but Reddit",
        description: "Enhance Google searches with Reddit integration: Reddit related Google results or direct Reddit searches.",
        repoLink: "https://github.com/clintonjules/google-but-reddit",
        icon: "assets/gbr.png"
    },
    {
        title: "Cockpit Voice",
        description: "A web application that transforms text or audio recordings into a prototypical pilot's voice. Inspired by this <a href='https://www.youtube.com/watch?v=4A1wbrCGNF4' target='_blank'>Family Guy clip</a>.",
        repoLink: "https://github.com/clintonjules/CockpitVoice",
        icon: "assets/cockpit_voice.png"
    },
    {
        title: "Finding Luigi",
        description: "A YOLO model pipeline to detect luigi from the videos on the Twitter account @FindLuigi.",
        repoLink: "https://github.com/clintonjules/finding-luigi",
        icon: "assets/finding_luigi.jpg"
    },
    {
        title: "CAP-PYbara",
        description: "A transfer learning model implemented in python to place detect capybaras in images and respond with \"cap\" or \"no cap\" within a webapp.",
        repoLink: "https://github.com/clintonjules/CAP-PYbara",
        icon: "assets/capy.png"
    }
];

function renderProjects() {
    const container = document.getElementById('projects');
    
    container.innerHTML = projects.map((project, index) => {
        return `
            <div class="project-card" onclick="openModal(${index})">
                <div class="project-image">
                    <img src="${project.icon}" alt="${project.title}">
                </div>
                <div class="project-info">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                </div>
            </div>
        `;
    }).join('');
}

function openModal(index) {
    const project = projects[index];
    document.getElementById('modalTitle').innerHTML = `
        ${project.title}
        <a href="${project.repoLink}" target="_blank" class="repo-link-inline">View on GitHub</a>
    `;
    document.getElementById('modalDescription').innerHTML = `<p>${project.description}</p>`;
    document.getElementById('modalImage').innerHTML = `<img src="${project.icon}" alt="${project.title}">`;
    document.getElementById('modal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modal').classList.remove('active');
    document.body.style.overflow = '';
}

const themeToggle = document.getElementById('themeToggle');

function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    html.setAttribute('data-theme', newTheme);
    themeToggle.checked = newTheme === 'dark';
    localStorage.setItem('theme', newTheme);
}

themeToggle.addEventListener('change', toggleTheme);

const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
themeToggle.checked = savedTheme === 'dark';

document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

renderProjects();