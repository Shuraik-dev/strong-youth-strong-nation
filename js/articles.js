// Articles Data, Category Filtering, Search, and Full Article Reader

const ARTICLES_DATA = [
    {
        id: 'importance-of-mental-health',
        title: 'Importance of Mental Health',
        category: 'Mental Wellness',
        readTime: '4 min read',
        image: './assets/card_img1.png',
        summary: 'Health is important for development of the country. WHO defines health as a state of physical, mental, social and spiritual well-being.',
        content: [
            'Health is important for the development of the country. The World Health Organization (WHO) defines health as "a state of physical, mental, social and spiritual well-being and not merely the absence of disease or infirmity."',
            'Good mental health helps young people cope with daily academic pressure, career uncertainty, and personal challenges. When a person is mentally healthy, they can work productively, build healthy relationships, and contribute meaningfully to their community.',
            'Just as we care for physical fitness through exercise and nutrition, mental wellness requires daily attention: enough sleep, open conversations with trusted friends or counselors, taking breaks from stress, and seeking professional help when needed.',
            'Remember: asking for support is a sign of strength, not weakness. Taking care of your mind today builds a stronger future for both you and the nation.'
        ]
    },
    {
        id: 'depression',
        title: 'Understanding Depression',
        category: 'Mental Wellness',
        readTime: '5 min read',
        image: './assets/card_img3.png',
        summary: 'Depression is a mood disorder that causes persistent feelings of sadness, emptiness, and loss of joy, beyond normal mood fluctuations.',
        content: [
            'Depression is a mood disorder that causes persistent feelings of sadness, emptiness, and loss of joy. It is different from the temporary mood fluctuations that people regularly experience as a part of life.',
            'Common signs can include low energy, difficulty concentrating on studies or work, changes in sleep or appetite, and withdrawing from friends or hobbies you once enjoyed.',
            'If these feelings last for more than two weeks, talking to a qualified doctor, psychiatrist, or counselor can make a huge difference. Early guidance, healthy routines, and supportive conversations help recovery.',
            'You do not have to carry heavy feelings alone. Use our Daily Mood Check-in to notice patterns and reach out to our doctors or trusted people in your life.'
        ]
    },
    {
        id: 'youth-backbone-of-nation',
        title: 'Youth Is the Backbone of the Nation',
        category: 'Personal Growth',
        readTime: '4 min read',
        image: './assets/card_2-removebg-preview.png',
        summary: 'Youth play a vital role in renewing, refreshing, and maintaining society through leadership, innovation, and skills.',
        content: [
            'Youth is the backbone of any nation. Young people play an essential role in the development of society—bringing energy, fresh ideas, and courage to solve modern problems.',
            'The role of youth is to renew, refresh, and maintain: from leadership and community service to technological innovation and practical skills.',
            'Building a strong nation starts with building strong habits—curiosity, discipline, empathy, and continuous learning. Even small daily actions, like helping a peer or working on a meaningful project, create lasting impact.'
        ]
    },
    {
        id: 'choosing-a-career-without-panic',
        title: 'Choosing a Career Path Without Panic',
        category: 'Career',
        readTime: '5 min read',
        image: './assets/card_img2.png',
        summary: 'How students and young adults can explore career options calmly by focusing on skills, curiosity, and small experiments.',
        content: [
            'Many young people feel pressured to have their entire 10-year career figured out by age twenty. In reality, most fulfilling careers are built step by step through exploration.',
            'Start by listing three things: skills you enjoy practicing, problems you care about solving, and people whose work inspires you. Try short projects, internships, or open-source collaborations to test your interests in the real world.',
            'Talking to a career counselor or mentor can also help clear confusion. Focus on your next steady step rather than comparing your timeline with anyone else.'
        ]
    },
    {
        id: 'healthy-boundaries-in-relationships',
        title: 'Building Healthy Relationships & Boundaries',
        category: 'Relationships',
        readTime: '4 min read',
        image: './assets/card_img1.png',
        summary: 'Respect, clear communication, and personal boundaries are the foundation of healthy friendships and family relationships.',
        content: [
            'Healthy relationships—whether with family, friends, or peers—are built on mutual respect, trust, and honest communication.',
            'Setting a boundary simply means expressing what makes you comfortable or uncomfortable in a calm, respectful way. Saying "I need some quiet time to study tonight" is healthy and honest.',
            'Listen actively to others as well. When both people feel heard and respected, misunderstandings turn into stronger connections.'
        ]
    },
    {
        id: 'breaking-free-from-digital-addiction',
        title: 'Breaking Free from Digital Addiction',
        category: 'Digital Addiction',
        readTime: '5 min read',
        image: './assets/card_img3.png',
        summary: 'Practical ways to reduce endless scrolling, protect your sleep, and reclaim focus from your phone.',
        content: [
            'Smartphones and social media keep us connected, but endless short-video scrolling can quietly drain attention, increase anxiety, and disturb sleep.',
            'Try simple, realistic steps: keep your phone away from your bed at night, turn off non-essential notifications, and replace 20 minutes of scrolling with a walk, reading, or Digital Coloring.',
            'Notice how you feel before and after using social media. Reclaiming your attention gives you back time for your goals, hobbies, and real-life friendships.'
        ]
    },
    {
        id: 'daily-habits-for-personal-growth',
        title: 'Small Daily Habits for Personal Growth',
        category: 'Personal Growth',
        readTime: '4 min read',
        image: './assets/card_2-removebg-preview.png',
        summary: 'Why 15 minutes of consistent daily reflection, learning, and movement beats occasional big bursts of motivation.',
        content: [
            'Motivation comes and goes, but small daily habits stay with you. Reading five pages, writing three lines in a diary, or practicing deep breathing for five minutes builds real momentum.',
            'Instead of trying to change everything overnight, pick one habit for the next two weeks. Track it gently, celebrate small wins, and be kind to yourself if you miss a day.'
        ]
    }
];

function initArticlesPage() {
    const grid = document.getElementById('articlesGrid');
    if (!grid) return;

    const searchInput = document.getElementById('articleSearch');
    const categoryBtns = document.querySelectorAll('.category-pill');
    const countEl = document.getElementById('articlesCount');
    let activeCategory = 'All';

    function render() {
        const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
        const filtered = ARTICLES_DATA.filter(art => {
            const matchesCat = activeCategory === 'All' || art.category === activeCategory;
            const matchesQuery =
                !query ||
                art.title.toLowerCase().includes(query) ||
                art.summary.toLowerCase().includes(query) ||
                art.category.toLowerCase().includes(query);
            return matchesCat && matchesQuery;
        });

        if (countEl) {
            countEl.textContent = `Showing ${filtered.length} article${filtered.length === 1 ? '' : 's'}`;
        }

        if (filtered.length === 0) {
            grid.innerHTML = `<div class="sysn-card" style="grid-column: 1 / -1; text-align: center;">
                <p style="margin: 0; color: var(--sysn-muted);">No articles matched your search. Try another keyword or category.</p>
            </div>`;
            return;
        }

        grid.innerHTML = filtered
            .map(
                art => `
            <article class="sysn-card" style="display: flex; flex-direction: column; gap: 0.65rem;">
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
                    <span class="article-badge">${escapeHtml(art.category)}</span>
                    <small style="color: var(--sysn-muted);">${escapeHtml(art.readTime)}</small>
                </div>
                <img src="${escapeHtml(art.image)}" alt="${escapeHtml(art.title)}" style="height: 110px; object-fit: contain; margin: 0.5rem auto;">
                <h3 style="font-size: 1.15rem; color: var(--sysn-dark); margin: 0;">${escapeHtml(art.title)}</h3>
                <p style="font-size: 0.9rem; color: var(--sysn-muted); flex-grow: 1; margin: 0;">${escapeHtml(art.summary)}</p>
                <div style="margin-top: 0.5rem;">
                    <a href="article.html?id=${encodeURIComponent(art.id)}" class="btn-sysn">Read Full Article</a>
                </div>
            </article>
        `
            )
            .join('');
    }

    if (searchInput) {
        searchInput.addEventListener('input', render);
    }

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCategory = btn.dataset.category;
            render();
        });
    });

    render();
}

function initArticleReaderPage() {
    const readerEl = document.getElementById('articleReader');
    if (!readerEl) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const article = ARTICLES_DATA.find(a => a.id === id) || ARTICLES_DATA[0];

    document.title = `${article.title} - Strong Youth, Strong Nation`;

    readerEl.innerHTML = `
        <div style="margin-bottom: 1.25rem;">
            <a href="articles.html" class="btn-sysn-outline">&larr; Back to All Articles</a>
        </div>
        <div class="sysn-card" style="padding: 2rem;">
            <div style="display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; margin-bottom: 1rem;">
                <span class="article-badge">${escapeHtml(article.category)}</span>
                <span style="color: var(--sysn-muted); font-size: 0.9rem;">${escapeHtml(article.readTime)}</span>
            </div>
            <h1 style="color: var(--sysn-dark); font-size: 2rem; margin-bottom: 1rem;">${escapeHtml(article.title)}</h1>
            <div style="text-align: center; margin: 1.25rem 0;">
                <img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.title)}" style="max-height: 180px; object-fit: contain;">
            </div>
            <div style="font-size: 1.05rem; line-height: 1.75; color: var(--sysn-text);">
                ${article.content.map(p => `<p style="margin-bottom: 1rem;">${escapeHtml(p)}</p>`).join('')}
            </div>
        </div>
    `;

    const relatedEl = document.getElementById('relatedArticles');
    if (relatedEl) {
        const related = ARTICLES_DATA.filter(a => a.id !== article.id).slice(0, 3);
        relatedEl.innerHTML = related
            .map(
                r => `
            <a href="article.html?id=${encodeURIComponent(r.id)}" class="hub-card">
                <span class="article-badge" style="align-self: flex-start;">${escapeHtml(r.category)}</span>
                <h4>${escapeHtml(r.title)}</h4>
                <p>${escapeHtml(r.summary)}</p>
            </a>
        `
            )
            .join('');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initArticlesPage();
    initArticleReaderPage();
});
