// Digital Coloring: Flower & Mandala SVG Templates, Palette, Eraser, Reset & PNG Download

const PALETTE_COLORS = [
    '#00bbf0', '#0583c3', '#190e67', '#7fd4f4', '#b8e8fc',
    '#ff6b6b', '#ffa06b', '#ffd166', '#6bcb77', '#4d96ff',
    '#9b5de5', '#f15bb5', '#f4a261', '#2a9d8f', '#e9c46a'
];

function buildLotusSvg() {
    let petals = '';
    for (let i = 0; i < 8; i++) {
        const angle = i * 45;
        petals += `<ellipse cx="250" cy="145" rx="34" ry="85" transform="rotate(${angle} 250 250)" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />`;
    }
    let innerPetals = '';
    for (let i = 0; i < 8; i++) {
        const angle = i * 45 + 22.5;
        innerPetals += `<ellipse cx="250" cy="175" rx="22" ry="55" transform="rotate(${angle} 250 250)" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />`;
    }
    return `
        <rect x="0" y="0" width="500" height="500" fill="#ffffff" class="colorable" />
        <circle cx="250" cy="250" r="215" fill="#ffffff" stroke="#150a62" stroke-width="3" class="colorable" />
        ${petals}
        ${innerPetals}
        <circle cx="250" cy="250" r="46" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />
        <circle cx="250" cy="250" r="22" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />
    `;
}

function buildMandalaSvg() {
    let outerDots = '';
    let midPetals = '';
    let innerDiamonds = '';
    for (let i = 0; i < 12; i++) {
        const a = i * 30;
        outerDots += `<circle cx="250" cy="52" r="20" transform="rotate(${a} 250 250)" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />`;
        midPetals += `<path d="M250,90 C282,125 282,175 250,205 C218,175 218,125 250,90 Z" transform="rotate(${a} 250 250)" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />`;
        innerDiamonds += `<polygon points="250,150 268,185 250,215 232,185" transform="rotate(${a + 15} 250 250)" fill="#ffffff" stroke="#150a62" stroke-width="2" class="colorable" />`;
    }
    return `
        <rect x="0" y="0" width="500" height="500" fill="#ffffff" class="colorable" />
        <circle cx="250" cy="250" r="230" fill="#ffffff" stroke="#150a62" stroke-width="3" class="colorable" />
        <circle cx="250" cy="250" r="185" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />
        ${outerDots}
        ${midPetals}
        <circle cx="250" cy="250" r="115" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />
        ${innerDiamonds}
        <circle cx="250" cy="250" r="52" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />
        <circle cx="250" cy="250" r="24" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />
    `;
}

function buildSunburstFlowerSvg() {
    let rays = '';
    let leaves = '';
    for (let i = 0; i < 16; i++) {
        const a = i * 22.5;
        rays += `<polygon points="250,45 266,115 234,115" transform="rotate(${a} 250 250)" fill="#ffffff" stroke="#150a62" stroke-width="2" class="colorable" />`;
    }
    for (let i = 0; i < 8; i++) {
        const a = i * 45;
        leaves += `<path d="M250,120 Q295,175 250,230 Q205,175 250,120 Z" transform="rotate(${a} 250 250)" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />`;
    }
    return `
        <rect x="0" y="0" width="500" height="500" fill="#ffffff" class="colorable" />
        <circle cx="250" cy="250" r="222" fill="#ffffff" stroke="#150a62" stroke-width="3" class="colorable" />
        ${rays}
        <circle cx="250" cy="250" r="145" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />
        ${leaves}
        <circle cx="250" cy="250" r="45" fill="#ffffff" stroke="#150a62" stroke-width="2.5" class="colorable" />
    `;
}

const TEMPLATES = {
    lotus: buildLotusSvg,
    mandala: buildMandalaSvg,
    sunburst: buildSunburstFlowerSvg
};

document.addEventListener('DOMContentLoaded', () => {
    const svg = document.getElementById('coloringSvg');
    const paletteEl = document.getElementById('colorPalette');
    const customColorInput = document.getElementById('customColorPicker');
    const eraserBtn = document.getElementById('eraserBtn');
    const resetBtn = document.getElementById('resetCanvasBtn');
    const downloadBtn = document.getElementById('downloadArtBtn');
    const templateBtns = document.querySelectorAll('.template-btn');

    let activeColor = PALETTE_COLORS[0];
    let isEraser = false;

    function renderPalette() {
        paletteEl.innerHTML = PALETTE_COLORS.map(
            (color, idx) => `
            <button type="button" class="swatch-btn ${idx === 0 ? 'active' : ''}" data-color="${color}" style="background-color: ${color};" aria-label="Color ${color}"></button>
        `
        ).join('');

        paletteEl.querySelectorAll('.swatch-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                isEraser = false;
                activeColor = btn.dataset.color;
                eraserBtn.classList.remove('active');
                paletteEl.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }

    function loadTemplate(name) {
        const builder = TEMPLATES[name] || TEMPLATES.lotus;
        svg.innerHTML = builder();
        svg.querySelectorAll('.colorable').forEach(el => {
            el.style.cursor = 'pointer';
            el.addEventListener('click', () => {
                el.setAttribute('fill', isEraser ? '#ffffff' : activeColor);
            });
        });
    }

    customColorInput.addEventListener('input', e => {
        isEraser = false;
        activeColor = e.target.value;
        eraserBtn.classList.remove('active');
        paletteEl.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
    });

    eraserBtn.addEventListener('click', () => {
        isEraser = !isEraser;
        eraserBtn.classList.toggle('active', isEraser);
    });

    resetBtn.addEventListener('click', () => {
        svg.querySelectorAll('.colorable').forEach(el => el.setAttribute('fill', '#ffffff'));
    });

    templateBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            templateBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadTemplate(btn.dataset.template);
        });
    });

    downloadBtn.addEventListener('click', () => {
        const serializer = new XMLSerializer();
        const svgStr = serializer.serializeToString(svg);
        const svgBlob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(svgBlob);

        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = 1000;
            canvas.height = 1000;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            URL.revokeObjectURL(url);

            const link = document.createElement('a');
            link.download = 'strong-youth-artwork.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        };
        img.src = url;
    });

    renderPalette();
    loadTemplate('lotus');
});
