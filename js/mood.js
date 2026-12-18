// Daily Mood Check-in (LocalStorage)

const MOOD_STORAGE_KEY = 'sysn_mood_entries';

const MOOD_META = {
    Happy: { emoji: '&#128522;', color: '#e6f9f0', text: '#0d6e4c' },
    Sad: { emoji: '&#128546;', color: '#edf2fb', text: '#2b4c7e' },
    Stressed: { emoji: '&#128555;', color: '#fff3e6', text: '#9a4d00' },
    Anxious: { emoji: '&#128560;', color: '#f3eefc', text: '#56308c' },
    Lonely: { emoji: '&#129394;', color: '#eef4f8', text: '#355c7d' },
    Motivated: { emoji: '&#128170;', color: '#e6f7fd', text: '#0583c3' }
};

document.addEventListener('DOMContentLoaded', () => {
    const moodButtons = document.querySelectorAll('.mood-option');
    const noteInput = document.getElementById('moodNote');
    const saveBtn = document.getElementById('saveMoodBtn');
    const cancelEditBtn = document.getElementById('cancelMoodEditBtn');
    const historyList = document.getElementById('moodHistoryList');
    const todayDateEl = document.getElementById('moodTodayDate');
    const formTitleEl = document.getElementById('moodFormTitle');

    let selectedMood = '';
    let editingId = null;

    if (todayDateEl) {
        todayDateEl.textContent = new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    function setSelectedMood(mood) {
        selectedMood = mood;
        moodButtons.forEach(btn => {
            btn.classList.toggle('selected', btn.dataset.mood === mood);
        });
    }

    moodButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            setSelectedMood(btn.dataset.mood);
        });
    });

    function resetForm() {
        editingId = null;
        setSelectedMood('');
        noteInput.value = '';
        saveBtn.textContent = 'Save Mood Check-in';
        formTitleEl.textContent = 'How are you feeling today?';
        cancelEditBtn.style.display = 'none';
    }

    function renderHistory() {
        const entries = getStoredData(MOOD_STORAGE_KEY, []);
        if (entries.length === 0) {
            historyList.innerHTML = `<div class="sysn-card" style="text-align: center; color: var(--sysn-muted);">
                No mood check-ins saved yet. Select your mood above to log your first entry!
            </div>`;
            return;
        }

        historyList.innerHTML = entries
            .map(entry => {
                const meta = MOOD_META[entry.mood] || { emoji: '&#128578;', color: '#f8f8f9', text: '#150a62' };
                return `
                <div class="sysn-card" style="display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem;">
                    <div style="flex: 1 1 260px;">
                        <div style="display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap; margin-bottom: 0.4rem;">
                            <span style="background: ${meta.color}; color: ${meta.text}; padding: 0.25rem 0.75rem; border-radius: 999px; font-weight: 600; font-size: 0.9rem;">
                                ${meta.emoji} ${escapeHtml(entry.mood)}
                            </span>
                            <small style="color: var(--sysn-muted);">${escapeHtml(entry.dateDisplay)}</small>
                        </div>
                        <p style="margin: 0; color: var(--sysn-text); font-size: 0.95rem;">
                            ${entry.note ? escapeHtml(entry.note) : '<em style="color: var(--sysn-muted);">No note added.</em>'}
                        </p>
                    </div>
                    <div style="display: flex; gap: 0.5rem;">
                        <button class="btn-sysn-outline btn-edit-mood" data-id="${escapeHtml(entry.id)}">Edit</button>
                        <button class="btn-sysn-outline btn-delete-mood" data-id="${escapeHtml(entry.id)}" style="border-color: #c0392b; color: #c0392b;">Delete</button>
                    </div>
                </div>`;
            })
            .join('');

        document.querySelectorAll('.btn-edit-mood').forEach(btn => {
            btn.addEventListener('click', () => {
                const entries = getStoredData(MOOD_STORAGE_KEY, []);
                const item = entries.find(e => e.id === btn.dataset.id);
                if (!item) return;
                editingId = item.id;
                setSelectedMood(item.mood);
                noteInput.value = item.note || '';
                saveBtn.textContent = 'Update Entry';
                formTitleEl.textContent = `Editing entry (${item.dateDisplay})`;
                cancelEditBtn.style.display = 'inline-flex';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        document.querySelectorAll('.btn-delete-mood').forEach(btn => {
            btn.addEventListener('click', () => {
                if (!confirm('Delete this mood entry?')) return;
                const entries = getStoredData(MOOD_STORAGE_KEY, []).filter(e => e.id !== btn.dataset.id);
                saveStoredData(MOOD_STORAGE_KEY, entries);
                if (editingId === btn.dataset.id) resetForm();
                renderHistory();
            });
        });
    }

    saveBtn.addEventListener('click', () => {
        if (!selectedMood) {
            alert('Please choose one mood option first.');
            return;
        }
        const entries = getStoredData(MOOD_STORAGE_KEY, []);
        const note = noteInput.value.trim();

        if (editingId) {
            const idx = entries.findIndex(e => e.id === editingId);
            if (idx !== -1) {
                entries[idx].mood = selectedMood;
                entries[idx].note = note;
            }
        } else {
            const now = new Date();
            entries.unshift({
                id: 'mood_' + Date.now(),
                mood: selectedMood,
                note,
                isoDate: now.toISOString(),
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

        saveStoredData(MOOD_STORAGE_KEY, entries);
        resetForm();
        renderHistory();
    });

    cancelEditBtn.addEventListener('click', resetForm);
    renderHistory();
});
