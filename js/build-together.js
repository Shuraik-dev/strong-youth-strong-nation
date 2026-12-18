// Build Together: Share Project Ideas, Find Collaborators & Discuss Open-Source Projects

const BUILD_STORAGE_KEY = 'sysn_build_projects';

const STARTER_PROJECTS = [
    {
        id: 'proj_seed_1',
        title: 'Open Study Notes & Exam Prep Hub',
        type: 'Open-Source Project',
        creator: 'Kabir',
        skillsNeeded: 'HTML, CSS, JavaScript, Content Writers',
        description: 'A free, lightweight website where college students can organize chapter-wise study notes and practice quizzes.',
        repoUrl: '',
        interestedCount: 3,
        discussions: [
            {
                author: 'Meera',
                text: 'I can help write clean CSS and organize the science notes section!'
            }
        ]
    },
    {
        id: 'proj_seed_2',
        title: 'Campus Mental Wellness Buddy App',
        type: 'Project Idea',
        creator: 'Ananya',
        skillsNeeded: 'UI Design, Vanilla JS, Community Organizers',
        description: 'Looking for 2-3 student collaborators to design a simple habit & study-break reminder tool for hostel students.',
        repoUrl: '',
        interestedCount: 2,
        discussions: []
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const titleInput = document.getElementById('projTitle');
    const typeSelect = document.getElementById('projType');
    const creatorInput = document.getElementById('projCreator');
    const skillsInput = document.getElementById('projSkills');
    const repoInput = document.getElementById('projRepo');
    const descInput = document.getElementById('projDesc');
    const submitBtn = document.getElementById('submitProjectBtn');
    const projectsList = document.getElementById('projectsList');
    const searchInput = document.getElementById('projectSearch');
    const filterBtns = document.querySelectorAll('.build-filter-btn');

    let activeType = 'All';

    function loadProjects() {
        const stored = getStoredData(BUILD_STORAGE_KEY, null);
        if (!stored) {
            saveStoredData(BUILD_STORAGE_KEY, STARTER_PROJECTS);
            return STARTER_PROJECTS;
        }
        return stored;
    }

    function renderProjects() {
        const projects = loadProjects();
        const query = (searchInput.value || '').trim().toLowerCase();

        const filtered = projects.filter(p => {
            const matchType = activeType === 'All' || p.type === activeType;
            const matchQuery =
                !query ||
                p.title.toLowerCase().includes(query) ||
                p.skillsNeeded.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query);
            return matchType && matchQuery;
        });

        if (filtered.length === 0) {
            projectsList.innerHTML = `<div class="sysn-card" style="text-align: center; color: var(--sysn-muted);">
                No matching projects found. Share your own idea above!
            </div>`;
            return;
        }

        projectsList.innerHTML = filtered
            .map(proj => {
                const discussionsHtml = (proj.discussions || [])
                    .map(
                        d => `
                    <div style="background: #f8f8f9; border-left: 3px solid var(--sysn-blue); padding: 0.55rem 0.85rem; border-radius: 6px; margin-bottom: 0.45rem; font-size: 0.9rem;">
                        <strong>${escapeHtml(d.author)}:</strong> ${escapeHtml(d.text)}
                    </div>`
                    )
                    .join('');

                return `
                <article class="sysn-card" style="margin-bottom: 1.25rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.5rem;">
                        <span class="article-badge">${escapeHtml(proj.type)}</span>
                        <small style="color: var(--sysn-muted);">Shared by <strong>${escapeHtml(proj.creator)}</strong></small>
                    </div>
                    <h3 style="font-size: 1.22rem; color: var(--sysn-dark); margin-bottom: 0.4rem;">${escapeHtml(proj.title)}</h3>
                    <p style="color: var(--sysn-text); margin-bottom: 0.65rem; line-height: 1.55;">${escapeHtml(proj.description)}</p>
                    <div style="font-size: 0.9rem; color: var(--sysn-blue); margin-bottom: 0.85rem;">
                        <strong>Looking for:</strong> ${escapeHtml(proj.skillsNeeded)}
                    </div>

                    <div style="display: flex; gap: 0.65rem; flex-wrap: wrap; align-items: center; margin-bottom: 1rem;">
                        <button type="button" class="btn-sysn-cyan btn-join-proj" data-id="${escapeHtml(proj.id)}">
                            I'm Interested (${proj.interestedCount || 0})
                        </button>
                        ${
                            proj.repoUrl
                                ? `<a href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-sysn-outline">View Project Link</a>`
                                : ''
                        }
                    </div>

                    <div style="border-top: 1px solid var(--sysn-border); padding-top: 0.85rem;">
                        <h4 style="font-size: 0.95rem; color: var(--sysn-dark); margin-bottom: 0.5rem;">
                            Project Discussion (${(proj.discussions || []).length})
                        </h4>
                        ${discussionsHtml || '<p style="font-size: 0.85rem; color: var(--sysn-muted);">No comments yet. Ask about the project or offer to collaborate!</p>'}
                        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.65rem;">
                            <input type="text" class="form-control form-control-sm proj-comment-author" data-id="${escapeHtml(proj.id)}" placeholder="Your name" style="max-width: 150px;">
                            <input type="text" class="form-control form-control-sm proj-comment-text" data-id="${escapeHtml(proj.id)}" placeholder="Share feedback or how you'd like to help..." style="flex: 1 1 220px;">
                            <button type="button" class="btn-sysn btn-proj-comment" data-id="${escapeHtml(proj.id)}">Discuss</button>
                        </div>
                    </div>
                </article>`;
            })
            .join('');

        document.querySelectorAll('.btn-join-proj').forEach(btn => {
            btn.addEventListener('click', () => {
                const projects = loadProjects();
                const proj = projects.find(p => p.id === btn.dataset.id);
                if (!proj) return;
                proj.interestedCount = (proj.interestedCount || 0) + 1;
                saveStoredData(BUILD_STORAGE_KEY, projects);
                renderProjects();
            });
        });

        document.querySelectorAll('.btn-proj-comment').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const authorEl = document.querySelector(`.proj-comment-author[data-id="${id}"]`);
                const textEl = document.querySelector(`.proj-comment-text[data-id="${id}"]`);
                const author = (authorEl.value || '').trim() || 'Collaborator';
                const text = (textEl.value || '').trim();
                if (!text) {
                    alert('Please enter a message to post.');
                    return;
                }
                const projects = loadProjects();
                const proj = projects.find(p => p.id === id);
                if (!proj) return;
                proj.discussions = proj.discussions || [];
                proj.discussions.push({ author, text });
                saveStoredData(BUILD_STORAGE_KEY, projects);
                renderProjects();
            });
        });
    }

    submitBtn.addEventListener('click', () => {
        const title = titleInput.value.trim();
        const type = typeSelect.value;
        const creator = creatorInput.value.trim() || 'Youth Builder';
        const skillsNeeded = skillsInput.value.trim() || 'Open to all learners';
        const repoUrl = repoInput.value.trim();
        const description = descInput.value.trim();

        if (!title || !description) {
            alert('Please enter a project title and description.');
            return;
        }

        const projects = loadProjects();
        projects.unshift({
            id: 'proj_' + Date.now(),
            title,
            type,
            creator,
            skillsNeeded,
            repoUrl,
            description,
            interestedCount: 1,
            discussions: []
        });

        saveStoredData(BUILD_STORAGE_KEY, projects);
        titleInput.value = '';
        skillsInput.value = '';
        repoInput.value = '';
        descInput.value = '';
        renderProjects();
    });

    searchInput.addEventListener('input', renderProjects);

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeType = btn.dataset.type;
            renderProjects();
        });
    });

    renderProjects();
});
