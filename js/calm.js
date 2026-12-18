// Calm Corner: Guided Breathing, Relaxation Timer, Grounding, Journaling Prompts & Short Breaks

const CALM_PROMPTS = [
    'What is one small thing that went well for you today?',
    'Name one person or moment you feel grateful for this week.',
    'If a close friend felt stressed like you do right now, what kind words would you tell them?',
    'What is one worry you can gently set aside for the next 30 minutes?',
    'Describe a place—real or imagined—where you feel completely safe and calm.',
    'What is one strength you have used to overcome a past challenge?'
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Guided Breathing
    const breathCircle = document.getElementById('breathCircle');
    const breathPhaseText = document.getElementById('breathPhaseText');
    const breathCountText = document.getElementById('breathCountText');
    const breathStartBtn = document.getElementById('breathStartBtn');
    const breathResetBtn = document.getElementById('breathResetBtn');
    const breathModeSelect = document.getElementById('breathMode');

    let breathInterval = null;
    let breathRunning = false;
    let phaseIdx = 0;
    let secondsLeft = 4;

    function getPhases() {
        if (breathModeSelect && breathModeSelect.value === '478') {
            return [
                { label: 'Inhale Slowly', secs: 4, scale: 1.28 },
                { label: 'Hold Gently', secs: 7, scale: 1.28 },
                { label: 'Exhale Softly', secs: 8, scale: 0.92 }
            ];
        }
        return [
            { label: 'Inhale', secs: 4, scale: 1.28 },
            { label: 'Hold', secs: 4, scale: 1.28 },
            { label: 'Exhale', secs: 4, scale: 0.92 },
            { label: 'Rest', secs: 4, scale: 0.92 }
        ];
    }

    function applyPhase(phase) {
        breathPhaseText.textContent = phase.label;
        breathCountText.textContent = `${secondsLeft}s`;
        breathCircle.style.transform = `scale(${phase.scale})`;
    }

    function stopBreathing() {
        clearInterval(breathInterval);
        breathInterval = null;
        breathRunning = false;
        breathStartBtn.textContent = 'Start Breathing';
    }

    function resetBreathing() {
        stopBreathing();
        phaseIdx = 0;
        const phases = getPhases();
        secondsLeft = phases[0].secs;
        breathPhaseText.textContent = 'Ready';
        breathCountText.textContent = 'Press Start';
        breathCircle.style.transform = 'scale(1)';
    }

    breathStartBtn.addEventListener('click', () => {
        if (breathRunning) {
            stopBreathing();
            return;
        }
        breathRunning = true;
        breathStartBtn.textContent = 'Pause';
        const phases = getPhases();
        if (breathPhaseText.textContent === 'Ready') {
            phaseIdx = 0;
            secondsLeft = phases[0].secs;
        }
        applyPhase(phases[phaseIdx]);

        breathInterval = setInterval(() => {
            const currentPhases = getPhases();
            secondsLeft -= 1;
            if (secondsLeft <= 0) {
                phaseIdx = (phaseIdx + 1) % currentPhases.length;
                secondsLeft = currentPhases[phaseIdx].secs;
            }
            applyPhase(currentPhases[phaseIdx]);
        }, 1000);
    });

    breathResetBtn.addEventListener('click', resetBreathing);
    breathModeSelect.addEventListener('change', resetBreathing);

    // 2. Simple Meditation Timer
    const medDisplay = document.getElementById('meditationTimerDisplay');
    const medButtons = document.querySelectorAll('.med-duration-btn');
    const medStartBtn = document.getElementById('medStartBtn');
    const medResetBtn = document.getElementById('medResetBtn');

    let medTotalSecs = 120;
    let medRemaining = 120;
    let medInterval = null;

    function updateMedDisplay() {
        const mins = String(Math.floor(medRemaining / 60)).padStart(2, '0');
        const secs = String(medRemaining % 60).padStart(2, '0');
        medDisplay.textContent = `${mins}:${secs}`;
    }

    medButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            clearInterval(medInterval);
            medInterval = null;
            medStartBtn.textContent = 'Start Timer';
            medTotalSecs = Number(btn.dataset.seconds);
            medRemaining = medTotalSecs;
            medButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updateMedDisplay();
        });
    });

    medStartBtn.addEventListener('click', () => {
        if (medInterval) {
            clearInterval(medInterval);
            medInterval = null;
            medStartBtn.textContent = 'Resume';
            return;
        }
        medStartBtn.textContent = 'Pause';
        medInterval = setInterval(() => {
            if (medRemaining <= 0) {
                clearInterval(medInterval);
                medInterval = null;
                medStartBtn.textContent = 'Completed';
                return;
            }
            medRemaining -= 1;
            updateMedDisplay();
        }, 1000);
    });

    medResetBtn.addEventListener('click', () => {
        clearInterval(medInterval);
        medInterval = null;
        medRemaining = medTotalSecs;
        medStartBtn.textContent = 'Start Timer';
        updateMedDisplay();
    });

    // 3. Positive Journaling Prompts
    const promptText = document.getElementById('calmPromptText');
    const nextPromptBtn = document.getElementById('nextPromptBtn');
    const promptInput = document.getElementById('calmPromptReflection');
    const savePromptBtn = document.getElementById('savePromptBtn');
    const promptSavedMsg = document.getElementById('promptSavedMsg');
    let promptIdx = 0;

    function showPrompt() {
        promptText.textContent = `"${CALM_PROMPTS[promptIdx]}"`;
    }

    nextPromptBtn.addEventListener('click', () => {
        promptIdx = (promptIdx + 1) % CALM_PROMPTS.length;
        showPrompt();
        promptSavedMsg.textContent = '';
    });

    savePromptBtn.addEventListener('click', () => {
        const text = promptInput.value.trim();
        if (!text) return;
        const saved = getStoredData('sysn_calm_reflections', []);
        saved.unshift({
            prompt: CALM_PROMPTS[promptIdx],
            reflection: text,
            date: new Date().toLocaleDateString('en-IN')
        });
        saveStoredData('sysn_calm_reflections', saved);
        promptInput.value = '';
        promptSavedMsg.textContent = 'Saved gently in your browser.';
    });

    showPrompt();
    updateMedDisplay();
});
