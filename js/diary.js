// Vintage Typewriter Daily Diary (LocalStorage)

const DIARY_STORAGE_KEY = 'sysn_diary_entries';

document.addEventListener('DOMContentLoaded', () => {
    const dateEl = document.getElementById('diaryAutoDate');
    const titleInput = document.getElementById('diaryTitle');
    const bodyInput = document.getElementById('diaryBody');
    const saveBtn = document.getElementById('saveDiaryBtn');
    const cancelBtn = document.getElementById('cancelDiaryEditBtn');
    const entriesList = document.getElementById('diaryEntriesList');
    const statusEl = document.getElementById('diaryStatusMsg');

    let editingId = null;

    function updateTodayHeader() {
        dateEl.textContent = new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    function resetEditor() {
        editingId = null;
        titleInput.value = '';
        bodyInput.value = '';
        saveBtn.textContent = 'Save Diary Entry';
        cancelBtn.style.display = 'none';
        updateTodayHeader();
    }

    function renderEntries() {
        const entries = getStoredData(DIARY_STORAGE_KEY, []);
        if (entries.length === 0) {
            entriesList.innerHTML = `<div class="typewriter-sheet" style="text-align: center; color: #6e624d;">
                Your diary is waiting for its first page. Write a title and your thoughts above.
            </div>`;
            return;
        }

        entriesList.innerHTML = entries
            .map(
                entry => `
            <article class="typewriter-sheet" style="margin-bottom: 1.25rem;">
                <div style="display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 0.5rem; border-bottom: 1px dashed #c8b89a; padding-bottom: 0.5rem; margin-bottom: 0.75rem;">
                    <h3 style="margin: 0; font-size: 1.2rem; color: #2b2418;">${escapeHtml(entry.title)}</h3>
                    <small style="color: #6e624d;">${escapeHtml(entry.dateDisplay)}</small>
                </div>
                <p style="white-space: pre-wrap; margin: 0 0 1rem 0; color: #2b2418; line-height: 1.75;">${escapeHtml(entry.body)}</p>
                <div style="display: flex; gap: 0.5rem;">
                    <button type="button" class="btn-sysn-outline btn-edit-diary" data-id="${escapeHtml(entry.id)}">Edit</button>
                    <button type="button" class="btn-sysn-outline btn-delete-diary" data-id="${escapeHtml(entry.id)}" style="border-color: #a93226; color: #a93226;">Delete</button>
                </div>
            </article>
        `
            )
            .join('');

        document.querySelectorAll('.btn-edit-diary').forEach(btn => {
            btn.addEventListener('click', () => {
                const entries = getStoredData(DIARY_STORAGE_KEY, []);
                const item = entries.find(e => e.id === btn.dataset.id);
                if (!item) return;
                editingId = item.id;
                titleInput.value = item.title;
                bodyInput.value = item.body;
                dateEl.textContent = `Editing: ${item.dateDisplay}`;
                saveBtn.textContent = 'Update Entry';
                cancelBtn.style.display = 'inline-flex';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        document.querySelectorAll('.btn-delete-diary').forEach(btn => {
            btn.addEventListener('click', () => {
                if (!confirm('Delete this diary entry?')) return;
                const entries = getStoredData(DIARY_STORAGE_KEY, []).filter(e => e.id !== btn.dataset.id);
                saveStoredData(DIARY_STORAGE_KEY, entries);
                if (editingId === btn.dataset.id) resetEditor();
                renderEntries();
            });
        });
    }

    saveBtn.addEventListener('click', () => {
        const title = titleInput.value.trim();
        const body = bodyInput.value.trim();
        if (!title || !body) {
            alert('Please enter both a title and your thoughts.');
            return;
        }

        const entries = getStoredData(DIARY_STORAGE_KEY, []);
        if (editingId) {
            const idx = entries.findIndex(e => e.id === editingId);
            if (idx !== -1) {
                entries[idx].title = title;
                entries[idx].body = body;
            }
        } else {
            const now = new Date();
            entries.unshift({
                id: 'diary_' + Date.now(),
                title,
                body,
                dateDisplay: now.toLocaleString('en-IN', {
                    weekday: 'short',
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })
            });
        }

        saveStoredData(DIARY_STORAGE_KEY, entries);
        resetEditor();
        renderEntries();
        statusEl.textContent = 'Entry saved to your diary.';
        setTimeout(() => (statusEl.textContent = ''), 2500);
    });

    cancelBtn.addEventListener('click', resetEditor);

    updateTodayHeader();
    renderEntries();
});
