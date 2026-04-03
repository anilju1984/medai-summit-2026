/* ============================================
   MED-AI Summit 2026 — Shared JavaScript
   ============================================ */

// Mobile nav toggle
function toggleNav() {
    document.querySelector('.topnav-links').classList.toggle('open');
}

// Tab switching
function switchTab(tabGroupId, tabId) {
    const group = document.getElementById(tabGroupId);
    if (!group) return;
    group.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    group.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
    document.getElementById(tabId).classList.add('active');
}

// Scroll fade-in observer
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));
});

// Simple form validation
function validateField(input) {
    const value = input.value.trim();
    const isRequired = input.hasAttribute('required');
    const type = input.type;
    let valid = true;

    if (isRequired && !value) valid = false;
    if (type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) valid = false;
    if (type === 'tel' && value && !/^[\d\s\+\-\(\)]{7,15}$/.test(value)) valid = false;

    input.classList.toggle('error', !valid);
    const errEl = input.parentElement.querySelector('.form-error');
    if (errEl) errEl.style.display = valid ? 'none' : 'block';
    return valid;
}

function validateForm(formEl) {
    let valid = true;
    formEl.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(input => {
        if (!validateField(input)) valid = false;
    });
    return valid;
}

// Stepper management
function updateStepper(currentStep, totalSteps) {
    for (let i = 1; i <= totalSteps; i++) {
        const stepEl = document.getElementById(`step-${i}`);
        const lineEl = document.getElementById(`step-line-${i}`);
        if (!stepEl) continue;
        stepEl.classList.remove('active', 'completed');
        if (lineEl) lineEl.classList.remove('completed');
        if (i < currentStep) {
            stepEl.classList.add('completed');
            if (lineEl) lineEl.classList.add('completed');
        } else if (i === currentStep) {
            stepEl.classList.add('active');
        }
    }
}

// Show/hide sections
function showSection(sectionId) {
    document.querySelectorAll('.form-section').forEach(s => s.classList.add('hidden'));
    document.getElementById(sectionId).classList.remove('hidden');
}

// Format currency
function formatINR(amount) {
    return '₹ ' + amount.toLocaleString('en-IN');
}
function formatUSD(amount) {
    return '$ ' + amount;
}

// Generate a pseudo-random registration ID
function generateRegId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let id = 'MEDAI-';
    for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)];
    return id;
}

// Generate QR-like pattern (visual mock)
function generateQRPattern(container, data) {
    container.innerHTML = '';
    const size = 21;
    // Use data string to seed a pattern
    let seed = 0;
    for (let i = 0; i < data.length; i++) seed += data.charCodeAt(i);
    
    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            const cell = document.createElement('div');
            cell.className = 'qr-cell';
            // Fixed finder patterns (corners)
            const isFinderArea = (row < 7 && col < 7) || (row < 7 && col >= size-7) || (row >= size-7 && col < 7);
            const isFinderBorder = isFinderArea && (row === 0 || row === 6 || col === 0 || col === 6 || 
                (row >= size-7 && (row === size-7 || row === size-1)) || 
                (col >= size-7 && (col === size-7 || col === size-1)));
            const isFinderInner = isFinderArea && row >= 2 && row <= 4 && col >= 2 && col <= 4;
            
            if (isFinderBorder || isFinderInner) {
                cell.classList.add('dark');
            } else if (isFinderArea) {
                cell.classList.add('light');
            } else {
                // Pseudo-random fill based on seed
                const val = (seed * (row * size + col + 1) * 31) % 100;
                cell.classList.add(val > 45 ? 'dark' : 'light');
            }
            container.appendChild(cell);
        }
    }
}

// Local Storage helpers for demo state
const DEMO_KEY = 'medai2026_demo';

function getDemoData() {
    try {
        return JSON.parse(localStorage.getItem(DEMO_KEY)) || {};
    } catch { return {}; }
}

function saveDemoData(data) {
    const existing = getDemoData();
    localStorage.setItem(DEMO_KEY, JSON.stringify({ ...existing, ...data }));
}

function clearDemoData() {
    localStorage.removeItem(DEMO_KEY);
}

// Toast notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed; bottom: 2rem; right: 2rem; padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#2e7d32' : type === 'error' ? '#d32f2f' : '#1565c0'};
        color: white; border-radius: 8px; font-size: 0.92rem; font-weight: 500;
        box-shadow: 0 8px 30px rgba(0,0,0,0.2); z-index: 9999; transform: translateY(20px);
        opacity: 0; transition: all 0.3s ease-out; max-width: 400px;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(() => { toast.style.opacity = '1'; toast.style.transform = 'translateY(0)'; });
    setTimeout(() => {
        toast.style.opacity = '0'; toast.style.transform = 'translateY(20px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Countdown timer
function startCountdown(targetDate, elementId) {
    const el = document.getElementById(elementId);
    if (!el) return;
    function update() {
        const now = new Date();
        const diff = new Date(targetDate) - now;
        if (diff <= 0) { el.textContent = 'Event Started!'; return; }
        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const mins = Math.floor((diff % 3600000) / 60000);
        el.textContent = `${days}d ${hours}h ${mins}m`;
    }
    update();
    setInterval(update, 60000);
}
