// Community Discussions: Questions, Experiences & Respectful Comments (LocalStorage)

const COMMUNITY_STORAGE_KEY = 'sysn_community_posts';

const STARTER_POSTS = [
    {
        id: 'post_seed_1',
        author: 'Aarav',
        topic: 'Question',
        title: 'How do you stay calm before college exams?',
        body: 'Sometimes I study well, but the night before the exam I feel very anxious. What small routines help you stay grounded?',
        dateDisplay: 'Starter Discussion',
        comments: [
            {
                author: 'Sneha',
                text: 'Doing 5 minutes of box breathing in Calm Corner and sleeping on time helped me a lot!',
                dateDisplay: 'Starter Reply'
            }
        ]
    },
    {
        id: 'post_seed_2',
        author: 'Riya',
        topic: 'Experience',
        title: 'Taking a 1-hour break from social media every evening',
        body: 'I started keeping my phone away from 8 PM to 9 PM and writing in my diary instead. My sleep feels much better already.',
        dateDisplay: 'Starter Discussion',
        comments: []
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const authorInput = document.getElementById('postAuthor');
    const topicSelect = document.getElementById('postTopic');
    const titleInput = document.getElementById('postTitle');
    const bodyInput = document.getElementById('postBody');
    const publishBtn = document.getElementById('publishPostBtn');
    const postsList = document.getElementById('communityPostsList');
    const filterBtns = document.querySelectorAll('.community-filter-btn');

    let activeTopic = 'All';

    function loadPosts() {
        const stored = getStoredData(COMMUNITY_STORAGE_KEY, null);
        if (!stored) {
            saveStoredData(COMMUNITY_STORAGE_KEY, STARTER_POSTS);
            return STARTER_POSTS;
        }
        return stored;
    }

    function renderPosts() {
        const posts = loadPosts();
        const filtered = activeTopic === 'All' ? posts : posts.filter(p => p.topic === activeTopic);

        if (filtered.length === 0) {
            postsList.innerHTML = `<div class="sysn-card" style="text-align: center; color: var(--sysn-muted);">
                No posts in this category yet. Start a helpful discussion above!
            </div>`;
            return;
        }

        postsList.innerHTML = filtered
            .map(post => {
                const commentsHtml = (post.comments || [])
                    .map(
                        c => `
                    <div style="background: #f8f8f9; border-left: 3px solid var(--sysn-cyan); padding: 0.6rem 0.85rem; border-radius: 6px; margin-bottom: 0.5rem;">
                        <div style="font-size: 0.82rem; color: var(--sysn-dark); font-weight: 600;">
                            ${escapeHtml(c.author)} <span style="font-weight: 400; color: var(--sysn-muted);">&bull; ${escapeHtml(c.dateDisplay)}</span>
                        </div>
                        <div style="font-size: 0.92rem; color: var(--sysn-text); margin-top: 0.2rem;">${escapeHtml(c.text)}</div>
                    </div>`
                    )
                    .join('');

                return `
                <article class="sysn-card" style="margin-bottom: 1.25rem;">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.5rem;">
                        <span class="article-badge">${escapeHtml(post.topic)}</span>
                        <small style="color: var(--sysn-muted);">Posted by <strong>${escapeHtml(post.author)}</strong> &bull; ${escapeHtml(post.dateDisplay)}</small>
                    </div>
                    <h3 style="font-size: 1.2rem; color: var(--sysn-dark); margin-bottom: 0.4rem;">${escapeHtml(post.title)}</h3>
                    <p style="color: var(--sysn-text); line-height: 1.6; margin-bottom: 1rem;">${escapeHtml(post.body)}</p>

                    <div style="border-top: 1px solid var(--sysn-border); padding-top: 0.9rem;">
                        <h4 style="font-size: 0.95rem; color: var(--sysn-dark); margin-bottom: 0.6rem;">
                            Comments (${(post.comments || []).length})
                        </h4>
                        ${commentsHtml || '<p style="font-size: 0.88rem; color: var(--sysn-muted);">Be the first to leave a supportive reply.</p>'}
                        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.75rem;">
                            <input type="text" class="form-control form-control-sm comment-author-input" data-id="${escapeHtml(post.id)}" placeholder="Your name" style="max-width: 150px;">
                            <input type="text" class="form-control form-control-sm comment-text-input" data-id="${escapeHtml(post.id)}" placeholder="Write a kind, helpful comment..." style="flex: 1 1 220px;">
                            <button type="button" class="btn-sysn btn-add-comment" data-id="${escapeHtml(post.id)}">Reply</button>
                        </div>
                    </div>
                </article>`;
            })
            .join('');

        document.querySelectorAll('.btn-add-comment').forEach(btn => {
            btn.addEventListener('click', () => {
                const postId = btn.dataset.id;
                const authorEl = document.querySelector(`.comment-author-input[data-id="${postId}"]`);
                const textEl = document.querySelector(`.comment-text-input[data-id="${postId}"]`);
                const author = (authorEl.value || '').trim() || 'Community Member';
                const text = (textEl.value || '').trim();
                if (!text) {
                    alert('Please write a comment before replying.');
                    return;
                }

                const posts = loadPosts();
                const post = posts.find(p => p.id === postId);
                if (!post) return;
                post.comments = post.comments || [];
                post.comments.push({
                    author,
                    text,
                    dateDisplay: new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
                });
                saveStoredData(COMMUNITY_STORAGE_KEY, posts);
                renderPosts();
            });
        });
    }

    publishBtn.addEventListener('click', () => {
        const author = authorInput.value.trim() || 'Anonymous Youth';
        const topic = topicSelect.value;
        const title = titleInput.value.trim();
        const body = bodyInput.value.trim();

        if (!title || !body) {
            alert('Please enter both a title and your question or experience.');
            return;
        }

        const posts = loadPosts();
        posts.unshift({
            id: 'post_' + Date.now(),
            author,
            topic,
            title,
            body,
            dateDisplay: new Date().toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            }),
            comments: []
        });

        saveStoredData(COMMUNITY_STORAGE_KEY, posts);
        titleInput.value = '';
        bodyInput.value = '';
        renderPosts();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeTopic = btn.dataset.topic;
            renderPosts();
        });
    });

    renderPosts();
});
