const ONBOARDING_DATA = [
    {
        title: "Welcome to <span>FactsScan</span>",
        text: "Ensure the safety of your food by simply scanning the barcode.",
        img: "WhatsApp Unknown 2026-04-06 at 1.00.00 AM/WhatsApp Image 2026-04-04 at 5.18.11 PM (1).jpeg"
    },
    {
        title: "Find the <span>Facts</span>",
        text: "Explore the food grade, score, and nutritional facts of your product.",
        img: "WhatsApp Unknown 2026-04-06 at 1.00.00 AM/WhatsApp Image 2026-04-04 at 5.18.12 PM.jpeg"
    },
    {
        title: "Smart <span>Recommendations</span>",
        text: "Let us help you find better food options in the same category.",
        img: "WhatsApp Unknown 2026-04-06 at 1.00.00 AM/WhatsApp Image 2026-04-04 at 5.18.11 PM.jpeg"
    }
];

const ALLERGIES = [
    { name: "Milk", icon: "🥛" },
    { name: "Eggs", icon: "🥚" },
    { name: "Fish", icon: "🐟" },
    { name: "Peanuts", icon: "🥜" },
    { name: "Wheat", icon: "🌾" },
    { name: "Soy", icon: "🫘" }
];

let currentStep = 0;
let userMobile = "";
let userName = "";
let selectedAllergies = [];

function updateOnboarding() {
    const step = ONBOARDING_DATA[currentStep];
    const screen = document.getElementById('onboarding-screen');
    const heroImg = screen.querySelector('.hero-img');
    const title = screen.querySelector('.onboarding-title');
    const text = screen.querySelector('.onboarding-text');
    const dots = document.querySelectorAll('.dot');
    const nextBtn = document.getElementById('next-btn');
    const backBtn = document.getElementById('back-btn');

    heroImg.src = step.img;
    title.innerHTML = step.title;
    text.innerText = step.text;

    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentStep);
    });

    backBtn.style.display = currentStep === 0 ? 'none' : 'flex';
}

function nextStep() {
    if (currentStep < ONBOARDING_DATA.length - 1) {
        currentStep++;
        updateOnboarding();
    } else {
        showScreen('onboarding-screen', 'login-screen');
    }
}

function prevStep() {
    if (currentStep > 0) {
        currentStep--;
        updateOnboarding();
    }
}

function showScreen(from, to) {
    document.getElementById(from).style.display = 'none';
    const toScreen = document.getElementById(to);
    toScreen.style.display = 'flex';
    toScreen.classList.add('fade-in');
}

function handleLogin() {
    userMobile = document.getElementById('mobile-input').value;
    if (userMobile.length >= 10) {
        showScreen('login-screen', 'name-screen');
    }
}

function handleName() {
    userName = document.getElementById('username-input').value;
    if (userName.length > 0) {
        localStorage.setItem('factsScan_username', userName);
        showScreen('name-screen', 'allergy-screen');
        renderAllergies();
    }
}

function renderAllergies() {
    const grid = document.getElementById('allergy-grid');
    grid.innerHTML = ALLERGIES.map(a => `
        <div class="allergy-item" onclick="toggleAllergy(this, '${a.name}')">
            <div style="font-size: 24px;">${a.icon}</div>
            <div class="allergy-label">${a.name}</div>
        </div>
    `).join('');
}

function toggleAllergy(el, name) {
    el.classList.toggle('selected');
    if (selectedAllergies.includes(name)) {
        selectedAllergies = selectedAllergies.filter(a => a !== name);
    } else {
        selectedAllergies.push(name);
    }
}

function handleAllergies() {
    document.getElementById('allergy-screen').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    renderDashboard();
}

function renderDashboard() {
    const metricsHtml = [
        { name: "Processing Level", desc: "Ultra-processed Food", val: "High", colorCls: "grade-e", icon: "🍱", progress: 85 },
        { name: "Saturated Fat", desc: "Too Fatty", val: "10.9g", colorCls: "grade-e", icon: "🥓", progress: 90 },
        { name: "Sugar", desc: "Medium Sugar", val: "20.4g", colorCls: "grade-c", icon: "🍭", progress: 50 },
        { name: "Protein", desc: "High Protein", val: "6.8g", colorCls: "grade-a", icon: "💪", progress: 75 }
    ].map(m => `
        <div class="metric-item fade-in">
            <div class="metric-icon">${m.icon}</div>
            <div class="metric-info">
                <div class="metric-name">${m.name}</div>
                <div class="metric-desc">${m.desc}</div>
            </div>
            <div class="metric-value">
                <span class="val-text">${m.val}</span>
                <div class="progress-container">
                    <div class="progress-bar ${m.colorCls}" style="width: ${m.progress}%"></div>
                </div>
            </div>
        </div>
    `).join('');

    document.getElementById('analysis-list').innerHTML = metricsHtml;
}

document.addEventListener('DOMContentLoaded', () => {
    const savedName = localStorage.getItem('factsScan_username');
    if (savedName) {
        userName = savedName;
        // Optionally skip to dashboard or allergy if already logged in
    }
    updateOnboarding();
});
