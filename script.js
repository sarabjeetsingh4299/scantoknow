const PRODUCTS_DB = [
    {
        id: "8901063370050",
        name: "Britannia Good Day",
        brand: "Britannia",
        weight: "34.5g",
        score: 16,
        grade: "E",
        gradeColor: "danger",
        img: "WhatsApp Unknown 2026-04-06 at 1.00.00 AM/WhatsApp Image 2026-04-04 at 5.18.11 PM (1).jpeg",
        ingredients: "Wheat Flour, Sugar, Edible Vegetable Oil, Butter, Raising Agents, Milk Solids, Iodised Salt.",
        metrics: [
            { name: "Processing Level", desc: "Ultra-processed Food", val: "High", colorCls: "grade-e", icon: "🍱", progress: 85 },
            { name: "Saturated Fat", desc: "Too Fatty", val: "10.9g", colorCls: "grade-e", icon: "🥓", progress: 90 },
            { name: "Sugar", desc: "High Sugar", val: "20.4g", colorCls: "grade-e", icon: "🍭", progress: 80 },
            { name: "Protein", desc: "Low Protein", val: "2.1g", colorCls: "grade-d", icon: "💪", progress: 20 }
        ],
        alternatives: [
            { name: "Nutri Millets", grade: "A", score: "85/100", img: "https://via.placeholder.com/150x150?text=Oats+Cookie", status: "Excellent", statusColor: "success" },
            { name: "Jeera Cookies", grade: "B", score: "70/100", img: "https://via.placeholder.com/150x150?text=Jeera+Bits", status: "Good", statusColor: "info" }
        ]
    },
    {
        id: "soft_drink_sample",
        name: "Cola Soft Drink",
        brand: "Sample Brand",
        weight: "250ml",
        score: 25,
        grade: "D",
        gradeColor: "warning",
        img: "https://via.placeholder.com/150?text=Soft+Drink",
        ingredients: "Carbonated Water, Sugar, Caramel Color, Phosphoric Acid, Natural Flavors, Caffeine.",
        metrics: [
            { name: "Sugar", desc: "Very High Sugar", val: "27g", colorCls: "grade-e", icon: "🍭", progress: 95 },
            { name: "Additives", desc: "High Additives", val: "Many", colorCls: "grade-d", icon: "🧪", progress: 70 },
            { name: "Nutrients", desc: "No Nutrients", val: "None", colorCls: "grade-e", icon: "🚫", progress: 0 }
        ],
        alternatives: [
            { name: "Coconut Water", grade: "A", score: "96/100", img: "https://via.placeholder.com/150?text=Coconut", status: "Excellent", statusColor: "success" }
        ]
    }
];

const ONBOARDING_DATA = [
    { title: "Welcome to <span>FactsScan</span>", text: "Ensure the safety of your food by simply scanning the barcode.", img: "WhatsApp Unknown 2026-04-06 at 1.00.00 AM/WhatsApp Image 2026-04-04 at 5.18.11 PM (1).jpeg" },
    { title: "Find the <span>Facts</span>", text: "Explore the food grade, score, and nutritional facts of your product.", img: "WhatsApp Unknown 2026-04-06 at 1.00.00 AM/WhatsApp Image 2026-04-04 at 5.18.12 PM.jpeg" },
    { title: "Smart <span>Recommendations</span>", text: "Let us help you find better food options in the same category.", img: "WhatsApp Unknown 2026-04-06 at 1.00.00 AM/WhatsApp Image 2026-04-04 at 5.18.11 PM.jpeg" }
];

const ALLERGIES = [
    { name: "Milk", icon: "🥛" }, { name: "Eggs", icon: "🥚" }, { name: "Fish", icon: "🐟" },
    { name: "Peanuts", icon: "🥜" }, { name: "Wheat", icon: "🌾" }, { name: "Soy", icon: "🫘" }
];

let currentStep = 0;
let userMobile = "";
let userName = "";
let selectedAllergies = [];
let html5QrCode = null;

// --- Navigation ---
function showScreen(to) {
    document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
    const toScreen = document.getElementById(to);
    toScreen.style.display = (to === 'dashboard' || to === 'allergy-screen') ? 'block' : 'flex';
    toScreen.classList.add('fade-in');
}

function updateOnboarding() {
    const step = ONBOARDING_DATA[currentStep];
    const screen = document.getElementById('onboarding-screen');
    screen.querySelector('.hero-img').src = step.img;
    screen.querySelector('.onboarding-title').innerHTML = step.title;
    screen.querySelector('.onboarding-text').innerText = step.text;
    document.querySelectorAll('.dot').forEach((dot, i) => dot.classList.toggle('active', i === currentStep));
    document.getElementById('back-btn').style.display = currentStep === 0 ? 'none' : 'flex';
}

function nextStep() { (currentStep < 2) ? (currentStep++, updateOnboarding()) : showScreen('login-screen'); }
function prevStep() { if (currentStep > 0) { currentStep--; updateOnboarding(); } }

function handleLogin() { 
    userMobile = document.getElementById('mobile-input').value;
    if (userMobile.length >= 10) showScreen('name-screen'); 
}

function handleName() {
    userName = document.getElementById('username-input').value;
    if (userName.length > 0) {
        localStorage.setItem('factsScan_username', userName);
        showScreen('allergy-screen');
        renderAllergies();
    }
}

function renderAllergies() {
    document.getElementById('allergy-grid').innerHTML = ALLERGIES.map(a => `
        <div class="allergy-item" onclick="toggleAllergy(this, '${a.name}')">
            <div style="font-size: 24px;">${a.icon}</div>
            <div class="allergy-label">${a.name}</div>
        </div>
    `).join('');
}

function toggleAllergy(el, name) {
    el.classList.toggle('selected');
    selectedAllergies.includes(name) ? selectedAllergies = selectedAllergies.filter(a => a !== name) : selectedAllergies.push(name);
}

function handleAllergies() {
    showScreen('dashboard');
    renderProduct(PRODUCTS_DB[0]); // Default product
}

// --- Dashboard Logic ---
function renderProduct(product) {
    document.getElementById('product-name').innerText = product.name;
    document.getElementById('product-brand').innerText = `${product.brand}, ${product.weight}`;
    document.getElementById('product-score').innerText = `${product.score}/100`;
    document.getElementById('product-status').innerText = product.score > 50 ? 'Good' : 'Poor';
    document.getElementById('product-grade-text').innerText = product.grade;
    document.getElementById('product-img-display').src = product.img;
    document.getElementById('ingredients-text').innerText = product.ingredients;

    const gradeBadge = document.querySelector('.grade-badge');
    gradeBadge.className = `grade-badge grade-${product.grade.toLowerCase()}`;

    document.getElementById('analysis-list').innerHTML = product.metrics.map(m => `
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

    document.getElementById('alternatives-list').innerHTML = product.alternatives.map(a => `
        <div class="col-6">
            <div class="p-3 bg-white border rounded-4 shadow-sm h-100 position-relative">
                <span class="position-absolute top-0 end-0 mt-2 me-2 badge rounded-pill bg-success">${a.grade}</span>
                <img src="${a.img}" class="img-fluid mb-2 rounded-2">
                <div class="fw-bold small text-truncate">${a.name}</div>
                <div class="text-${a.statusColor} small fw-bold">${a.status}</div>
            </div>
        </div>
    `).join('');
}

// --- Scanning Functionality ---
function startScanner() {
    document.getElementById('scanner-modal').style.display = 'block';
    html5QrCode = new Html5Qrcode("reader");
    html5QrCode.start(
        { facingMode: "environment" }, 
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
            stopScanner();
            const product = PRODUCTS_DB.find(p => p.id === decodedText);
            if (product) renderProduct(product);
            else alert("Product not found in database. Decoded: " + decodedText);
        },
        (errorMessage) => { /* Ignore minor scan errors */ }
    ).catch(err => {
        alert("Camera error: " + err);
        stopScanner();
    });
}

function stopScanner() {
    if (html5QrCode) {
        html5QrCode.stop().then(() => {
            document.getElementById('scanner-modal').style.display = 'none';
        }).catch(err => console.error(err));
    } else {
        document.getElementById('scanner-modal').style.display = 'none';
    }
}

function toggleIngredients() {
    const el = document.getElementById('ingredients-content');
    el.classList.toggle('d-none');
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    updateOnboarding();
    // Pre-load dashboard if username exists
    // if(localStorage.getItem('factsScan_username')) { showScreen('dashboard'); renderProduct(PRODUCTS_DB[0]); }
});
