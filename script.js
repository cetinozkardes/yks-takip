// =====================================================
// YKS Çalışma Takip - Erdem İçin
// JavaScript - Data & Functionality
// =====================================================

// TYT Subject Data (2025 ÖSYM)
const TYT_SUBJECTS = [
    { id: 'tyt-turkce', name: 'Türkçe', icon: '📝', questions: 40, color: '#ef4444' },
    { id: 'tyt-matematik', name: 'Matematik', icon: '🔢', questions: 30, color: '#3b82f6' },
    { id: 'tyt-geometri', name: 'Geometri', icon: '📐', questions: 10, color: '#8b5cf6' },
    { id: 'tyt-fizik', name: 'Fizik', icon: '⚡', questions: 7, color: '#f59e0b' },
    { id: 'tyt-kimya', name: 'Kimya', icon: '🧪', questions: 7, color: '#10b981' },
    { id: 'tyt-biyoloji', name: 'Biyoloji', icon: '🧬', questions: 6, color: '#ec4899' },
    { id: 'tyt-tarih', name: 'Tarih', icon: '📜', questions: 5, color: '#6366f1' },
    { id: 'tyt-cografya', name: 'Coğrafya', icon: '🌍', questions: 5, color: '#14b8a6' },
    { id: 'tyt-felsefe', name: 'Felsefe', icon: '🤔', questions: 5, color: '#a855f7' },
    { id: 'tyt-din', name: 'Din Kültürü', icon: '📖', questions: 5, color: '#f97316' }
];

// AYT Subject Data (2025 ÖSYM)
const AYT_SUBJECTS = [
    { id: 'ayt-matematik', name: 'Matematik', icon: '🔢', questions: 30, color: '#3b82f6' },
    { id: 'ayt-geometri', name: 'Geometri', icon: '📐', questions: 10, color: '#8b5cf6' },
    { id: 'ayt-fizik', name: 'Fizik', icon: '⚡', questions: 14, color: '#f59e0b' },
    { id: 'ayt-kimya', name: 'Kimya', icon: '🧪', questions: 13, color: '#10b981' },
    { id: 'ayt-biyoloji', name: 'Biyoloji', icon: '🧬', questions: 13, color: '#ec4899' },
    { id: 'ayt-edebiyat', name: 'Edebiyat', icon: '📚', questions: 24, color: '#ef4444' },
    { id: 'ayt-tarih1', name: 'Tarih-1', icon: '📜', questions: 10, color: '#6366f1' },
    { id: 'ayt-cografya1', name: 'Coğrafya-1', icon: '🌍', questions: 6, color: '#14b8a6' },
    { id: 'ayt-tarih2', name: 'Tarih-2', icon: '🏛️', questions: 11, color: '#7c3aed' },
    { id: 'ayt-cografya2', name: 'Coğrafya-2', icon: '🗺️', questions: 11, color: '#0d9488' },
    { id: 'ayt-felsefe', name: 'Felsefe Grubu', icon: '🤔', questions: 12, color: '#a855f7' },
    { id: 'ayt-din', name: 'Din Kültürü', icon: '📖', questions: 6, color: '#f97316' }
];

// State Management
let studyData = {
    tyt: {},
    ayt: {},
    dailyRecords: [],
    streak: 0,
    lastStudyDate: null,
    studyTime: {
        total: 0,
        daily: {}
    },
    pomodoroSessions: 0,
    goals: {
        daily: 100,
        weekly: 500
    },
    notes: [],
    reminder: {
        enabled: false,
        time: '18:00'
    }
};

// Motivational Quotes
const MOTIVATION_QUOTES = [
    "Başarı, hazırlık fırsat ile buluştuğunda olur.",
    "Her gün atılan küçük adımlar, büyük sonuçlar doğurur.",
    "Hedefin ne kadar uzak olursa olsun, yolculuk tek bir adımla başlar.",
    "Bugünün fedakarlığı, yarının zaferidir.",
    "Disiplin, motivasyonun bittiği yerde devreye girer.",
    "Zorluklarla karşılaşmak seni güçlendirir.",
    "Sen başarabilirsin, çünkü çalışıyorsun!",
    "Hayaller gerçek olur, vazgeçme!",
    "Her soru seni hedefe bir adım daha yaklaştırır.",
    "Başarı bir günde gelmez, ama her gün çalışmak gelir.",
    "Çalışmak yetenekten önemlidir.",
    "Bugün yorulabilirsin, ama yarın gurur duyacaksın.",
    "Keşke demeyelim, iyi ki dedirtelim!",
    "Hedeflerine ulaşmak için tek rakibin dünkü kendinsin.",
    "Başarının sırrı istikrardır."
];

// Pomodoro State
let pomodoroState = {
    isRunning: false,
    isBreak: false,
    timeLeft: 25 * 60,
    workDuration: 25,
    breakDuration: 5,
    interval: null
};

// DOM Elements
const tytSubjectsContainer = document.getElementById('tyt-subjects');
const aytSubjectsContainer = document.getElementById('ayt-subjects');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');
const examTypeSelect = document.getElementById('exam-type');
const subjectSelect = document.getElementById('subject-select');
const questionCountInput = document.getElementById('question-count');
const addQuestionBtn = document.getElementById('add-question-btn');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    loadData();
    renderTYTSubjects();
    renderAYTSubjects();
    updateStats();
    updateCountdown();
    updateSubjectOptions();
    setupEventListeners();
    checkStreak();
    renderAnalytics();
    initPomodoro();
});

// Load Data from LocalStorage
function loadData() {
    const saved = localStorage.getItem('yks-study-data-erdem');
    if (saved) {
        const parsed = JSON.parse(saved);
        studyData = { ...studyData, ...parsed };
    }
}

// Save Data to LocalStorage
function saveData() {
    localStorage.setItem('yks-study-data-erdem', JSON.stringify(studyData));
}

// Render TYT Subjects
function renderTYTSubjects() {
    tytSubjectsContainer.innerHTML = TYT_SUBJECTS.map(subject => createSubjectCard(subject, 'tyt')).join('');
    addSubjectEventListeners('tyt');
}

// Render AYT Subjects
function renderAYTSubjects() {
    aytSubjectsContainer.innerHTML = AYT_SUBJECTS.map(subject => createSubjectCard(subject, 'ayt')).join('');
    addSubjectEventListeners('ayt');
}

// Create Subject Card HTML
function createSubjectCard(subject, type) {
    const solved = studyData[type][subject.id] || 0;
    const percentage = Math.min((solved / (subject.questions * 10)) * 100, 100);

    return `
        <div class="subject-card" data-subject-id="${subject.id}" data-type="${type}">
            <div class="subject-header">
                <div class="subject-name">
                    <span class="subject-icon" style="background: linear-gradient(135deg, ${subject.color} 0%, ${adjustColor(subject.color, 30)} 100%)">
                        ${subject.icon}
                    </span>
                    <div>
                        <div class="subject-title">${subject.name}</div>
                        <div class="subject-questions">Sınavda: ${subject.questions} soru</div>
                    </div>
                </div>
                <div class="subject-solved">
                    <div class="solved-count">${solved}</div>
                    <div class="solved-label">çözüldü</div>
                </div>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${percentage}%"></div>
            </div>
            <div class="subject-actions">
                <input type="number" class="subject-input" placeholder="Soru sayısı" min="1" data-subject="${subject.id}">
                <button class="btn-add" data-subject="${subject.id}" data-type="${type}">➕</button>
            </div>
        </div>
    `;
}

// Adjust color brightness
function adjustColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 +
        (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255)
    ).toString(16).slice(1);
}

// Add Event Listeners to Subject Cards
function addSubjectEventListeners(type) {
    const container = type === 'tyt' ? tytSubjectsContainer : aytSubjectsContainer;

    container.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', () => {
            const subjectId = btn.dataset.subject;
            const input = container.querySelector(`input[data-subject="${subjectId}"]`);
            const count = parseInt(input.value);

            if (count && count > 0) {
                addQuestions(type, subjectId, count);
                input.value = '';
            } else {
                showToast('Lütfen geçerli bir sayı girin!', 'warning');
            }
        });
    });

    container.querySelectorAll('.subject-input').forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const btn = container.querySelector(`button[data-subject="${input.dataset.subject}"]`);
                btn.click();
            }
        });
    });
}

// Add Questions to Subject
function addQuestions(type, subjectId, count) {
    if (!studyData[type][subjectId]) {
        studyData[type][subjectId] = 0;
    }
    studyData[type][subjectId] += count;

    // Add to daily record
    const today = new Date().toISOString().split('T')[0];
    let todayRecord = studyData.dailyRecords.find(r => r.date === today);

    if (!todayRecord) {
        todayRecord = { date: today, tyt: 0, ayt: 0, subjects: {} };
        studyData.dailyRecords.push(todayRecord);
    }

    todayRecord[type] += count;
    if (!todayRecord.subjects[subjectId]) {
        todayRecord.subjects[subjectId] = 0;
    }
    todayRecord.subjects[subjectId] += count;

    // Update streak
    studyData.lastStudyDate = today;
    checkStreak();

    saveData();

    // Update UI
    if (type === 'tyt') {
        renderTYTSubjects();
    } else {
        renderAYTSubjects();
    }
    updateStats();
    renderAnalytics();

    const subject = (type === 'tyt' ? TYT_SUBJECTS : AYT_SUBJECTS).find(s => s.id === subjectId);
    showToast(`${count} soru ${subject.name} dersine eklendi!`, 'success');
}

// Check and Update Streak
function checkStreak() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!studyData.lastStudyDate) {
        studyData.streak = 0;
        return;
    }

    const lastDate = new Date(studyData.lastStudyDate);
    lastDate.setHours(0, 0, 0, 0);

    const diffTime = today - lastDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
        // Same day, keep streak
    } else if (diffDays === 1) {
        // Consecutive day
        studyData.streak++;
    } else {
        // Streak broken
        studyData.streak = 0;
    }

    saveData();
}

// Update Stats
function updateStats() {
    // Total questions
    let totalTYT = Object.values(studyData.tyt).reduce((sum, val) => sum + val, 0);
    let totalAYT = Object.values(studyData.ayt).reduce((sum, val) => sum + val, 0);
    document.getElementById('total-questions').textContent = totalTYT + totalAYT;

    // Today's questions
    const today = new Date().toISOString().split('T')[0];
    const todayRecord = studyData.dailyRecords.find(r => r.date === today);
    const todayTotal = todayRecord ? todayRecord.tyt + todayRecord.ayt : 0;
    document.getElementById('today-questions').textContent = todayTotal;

    // Streak
    document.getElementById('streak-days').textContent = studyData.streak;

    // Daily average
    const totalDays = studyData.dailyRecords.length || 1;
    const allQuestions = studyData.dailyRecords.reduce((sum, r) => sum + r.tyt + r.ayt, 0);
    const average = Math.round(allQuestions / totalDays);
    document.getElementById('daily-average').textContent = average;
}

// Update Countdown to YKS
function updateCountdown() {
    // YKS 2025: 21-22 Haziran 2025
    const yksDate = new Date('2025-06-21T09:00:00');
    const now = new Date();
    const diff = yksDate - now;

    if (diff <= 0) {
        document.getElementById('countdown-text').textContent = 'YKS başladı! Başarılar! 🍀';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    document.getElementById('countdown-text').textContent = `YKS'ye ${days} gün ${hours} saat kaldı!`;
}

// Setup Event Listeners
function setupEventListeners() {
    // Tab Navigation
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;

            tabButtons.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(`${tabId}-panel`).classList.add('active');

            // Render analytics when switching to analytics tab
            if (tabId === 'analytics') {
                renderAnalytics();
            }
        });
    });

    // Quick Add - Exam Type Change
    examTypeSelect.addEventListener('change', updateSubjectOptions);

    // Quick Add - Submit
    addQuestionBtn.addEventListener('click', () => {
        const type = examTypeSelect.value;
        const subjectId = subjectSelect.value;
        const count = parseInt(questionCountInput.value);

        if (!subjectId) {
            showToast('Lütfen bir ders seçin!', 'warning');
            return;
        }

        if (!count || count < 1) {
            showToast('Lütfen geçerli bir soru sayısı girin!', 'warning');
            return;
        }

        addQuestions(type, subjectId, count);
        questionCountInput.value = '';
    });

    // Quick Add - Enter Key
    questionCountInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addQuestionBtn.click();
        }
    });

    // Chart toggle buttons
    document.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderPerformanceChart(btn.dataset.period);
        });
    });
}

// Update Subject Options in Quick Add
function updateSubjectOptions() {
    const type = examTypeSelect.value;
    const subjects = type === 'tyt' ? TYT_SUBJECTS : AYT_SUBJECTS;

    subjectSelect.innerHTML = '<option value="">Ders Seçin</option>' +
        subjects.map(s => `<option value="${s.id}">${s.icon} ${s.name}</option>`).join('');
}

// Show Toast Notification
function showToast(message, type = 'success') {
    const icons = {
        success: '✅',
        warning: '⚠️',
        error: '❌',
        info: 'ℹ️'
    };

    document.querySelector('.toast-icon').textContent = icons[type];
    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// =====================================================
// ANALYTICS FUNCTIONS
// =====================================================

function renderAnalytics() {
    renderEstimatedRank();
    renderPerformanceChart('week');
    renderSubjectAnalysis();
    renderStudyTime();
}

// Estimated Ranking Calculation
function renderEstimatedRank() {
    const totalTYT = Object.values(studyData.tyt).reduce((sum, val) => sum + val, 0);
    const totalAYT = Object.values(studyData.ayt).reduce((sum, val) => sum + val, 0);
    const total = totalTYT + totalAYT;

    const rankElement = document.getElementById('estimated-rank');
    const categoryElement = document.getElementById('rank-category');

    if (total === 0) {
        rankElement.textContent = '---';
        categoryElement.textContent = 'Soru çözmeye başlayın!';
        return;
    }

    // Rough estimation based on question count
    // More questions = better preparation = better rank
    let estimatedRank;
    let category;

    if (total >= 50000) {
        estimatedRank = '1.000 - 5.000';
        category = '🏆 İlk 5.000 - Mükemmel!';
    } else if (total >= 30000) {
        estimatedRank = '5.000 - 20.000';
        category = '🥇 İlk 20.000 - Çok İyi!';
    } else if (total >= 15000) {
        estimatedRank = '20.000 - 50.000';
        category = '🥈 İlk 50.000 - İyi!';
    } else if (total >= 8000) {
        estimatedRank = '50.000 - 100.000';
        category = '🥉 İlk 100.000 - Güzel!';
    } else if (total >= 3000) {
        estimatedRank = '100.000 - 200.000';
        category = '📈 Gelişmeye Devam!';
    } else if (total >= 1000) {
        estimatedRank = '200.000 - 500.000';
        category = '💪 Daha Çok Çalış!';
    } else {
        estimatedRank = '500.000+';
        category = '🚀 Başlangıç - Devam Et!';
    }

    rankElement.textContent = estimatedRank;
    categoryElement.textContent = category;
}

// Performance Chart
function renderPerformanceChart(period = 'week') {
    const chartContainer = document.getElementById('performance-chart');
    const days = period === 'week' ? 7 : 30;

    const records = [];
    const today = new Date();

    for (let i = days - 1; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        const record = studyData.dailyRecords.find(r => r.date === dateStr);

        records.push({
            date: date,
            total: record ? record.tyt + record.ayt : 0
        });
    }

    const maxValue = Math.max(...records.map(r => r.total), 1);

    chartContainer.innerHTML = records.map(record => {
        const height = (record.total / maxValue) * 150;
        const dayName = period === 'week'
            ? record.date.toLocaleDateString('tr-TR', { weekday: 'short' })
            : record.date.getDate();

        return `
            <div class="chart-bar">
                <div class="bar-value">${record.total}</div>
                <div class="bar-fill" style="height: ${Math.max(height, 4)}px"></div>
                <div class="bar-label">${dayName}</div>
            </div>
        `;
    }).join('');
}

// Subject Analysis
function renderSubjectAnalysis() {
    const allSubjects = [...TYT_SUBJECTS, ...AYT_SUBJECTS];
    const subjectCounts = [];

    allSubjects.forEach(subject => {
        const type = subject.id.startsWith('tyt') ? 'tyt' : 'ayt';
        const count = studyData[type][subject.id] || 0;
        if (count > 0) {
            subjectCounts.push({ ...subject, count });
        }
    });

    subjectCounts.sort((a, b) => b.count - a.count);

    const strongSubjects = subjectCounts.slice(0, 3);
    const weakSubjects = subjectCounts.length > 3 ? subjectCounts.slice(-3).reverse() : [];

    // Find subjects with 0 questions
    const zeroSubjects = allSubjects.filter(s => {
        const type = s.id.startsWith('tyt') ? 'tyt' : 'ayt';
        return !studyData[type][s.id] || studyData[type][s.id] === 0;
    }).slice(0, 3);

    const strongContainer = document.getElementById('strong-subjects');
    const weakContainer = document.getElementById('weak-subjects');

    if (strongSubjects.length === 0) {
        strongContainer.innerHTML = '<div class="no-data">Henüz veri yok</div>';
    } else {
        strongContainer.innerHTML = strongSubjects.map(s => `
            <div class="analysis-item">
                <div class="analysis-item-name">
                    <span class="analysis-item-icon">${s.icon}</span>
                    <span>${s.name}</span>
                </div>
                <span class="analysis-item-count">${s.count} soru</span>
            </div>
        `).join('');
    }

    const weakToShow = weakSubjects.length > 0 ? weakSubjects : zeroSubjects;
    if (weakToShow.length === 0) {
        weakContainer.innerHTML = '<div class="no-data">Henüz veri yok</div>';
    } else {
        weakContainer.innerHTML = weakToShow.map(s => `
            <div class="analysis-item">
                <div class="analysis-item-name">
                    <span class="analysis-item-icon">${s.icon}</span>
                    <span>${s.name}</span>
                </div>
                <span class="analysis-item-count">${s.count || 0} soru</span>
            </div>
        `).join('');
    }
}

// Study Time
function renderStudyTime() {
    const today = new Date().toISOString().split('T')[0];
    const todayMinutes = studyData.studyTime?.daily?.[today] || 0;

    // Calculate week total
    let weekMinutes = 0;
    const now = new Date();
    for (let i = 0; i < 7; i++) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        weekMinutes += studyData.studyTime?.daily?.[dateStr] || 0;
    }

    const totalMinutes = studyData.studyTime?.total || 0;

    document.getElementById('today-study-time').textContent = formatTime(todayMinutes);
    document.getElementById('week-study-time').textContent = formatTime(weekMinutes);
    document.getElementById('total-study-time').textContent = formatTime(totalMinutes);
}

function formatTime(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}s ${mins}dk`;
}

// =====================================================
// POMODORO FUNCTIONS
// =====================================================

function initPomodoro() {
    const startBtn = document.getElementById('pomo-start');
    const pauseBtn = document.getElementById('pomo-pause');
    const resetBtn = document.getElementById('pomo-reset');
    const workInput = document.getElementById('work-duration');
    const breakInput = document.getElementById('break-duration');

    // Load saved pomodoro sessions
    document.getElementById('pomo-sessions').textContent = studyData.pomodoroSessions || 0;
    document.getElementById('pomo-total-time').textContent = `${(studyData.pomodoroSessions || 0) * 25} dk`;

    startBtn.addEventListener('click', startPomodoro);
    pauseBtn.addEventListener('click', pausePomodoro);
    resetBtn.addEventListener('click', resetPomodoro);

    workInput.addEventListener('change', () => {
        pomodoroState.workDuration = parseInt(workInput.value) || 25;
        if (!pomodoroState.isRunning && !pomodoroState.isBreak) {
            pomodoroState.timeLeft = pomodoroState.workDuration * 60;
            updateTimerDisplay();
        }
    });

    breakInput.addEventListener('change', () => {
        pomodoroState.breakDuration = parseInt(breakInput.value) || 5;
    });

    updateTimerDisplay();
}

function startPomodoro() {
    pomodoroState.isRunning = true;
    document.getElementById('pomo-start').style.display = 'none';
    document.getElementById('pomo-pause').style.display = 'flex';

    pomodoroState.interval = setInterval(() => {
        pomodoroState.timeLeft--;
        updateTimerDisplay();
        updateTimerProgress();

        if (pomodoroState.timeLeft <= 0) {
            clearInterval(pomodoroState.interval);
            handlePomodoroComplete();
        }
    }, 1000);
}

function pausePomodoro() {
    pomodoroState.isRunning = false;
    clearInterval(pomodoroState.interval);
    document.getElementById('pomo-start').style.display = 'flex';
    document.getElementById('pomo-pause').style.display = 'none';
}

function resetPomodoro() {
    pausePomodoro();
    pomodoroState.isBreak = false;
    pomodoroState.timeLeft = pomodoroState.workDuration * 60;
    updateTimerDisplay();
    updateTimerProgress();
    document.getElementById('timer-label').textContent = 'Çalışma';
}

function handlePomodoroComplete() {
    if (!pomodoroState.isBreak) {
        // Work session complete
        studyData.pomodoroSessions = (studyData.pomodoroSessions || 0) + 1;

        // Add study time
        const today = new Date().toISOString().split('T')[0];
        if (!studyData.studyTime) studyData.studyTime = { total: 0, daily: {} };
        if (!studyData.studyTime.daily) studyData.studyTime.daily = {};

        studyData.studyTime.total = (studyData.studyTime.total || 0) + pomodoroState.workDuration;
        studyData.studyTime.daily[today] = (studyData.studyTime.daily[today] || 0) + pomodoroState.workDuration;

        saveData();

        // Update UI
        document.getElementById('pomo-sessions').textContent = studyData.pomodoroSessions;
        document.getElementById('pomo-total-time').textContent = `${studyData.pomodoroSessions * pomodoroState.workDuration} dk`;
        renderStudyTime();

        showToast('🍅 Pomodoro tamamlandı! Mola zamanı!', 'success');

        // Start break
        pomodoroState.isBreak = true;
        pomodoroState.timeLeft = pomodoroState.breakDuration * 60;
        document.getElementById('timer-label').textContent = 'Mola';
    } else {
        // Break complete
        showToast('⏰ Mola bitti! Çalışmaya devam!', 'info');
        pomodoroState.isBreak = false;
        pomodoroState.timeLeft = pomodoroState.workDuration * 60;
        document.getElementById('timer-label').textContent = 'Çalışma';
    }

    updateTimerDisplay();
    updateTimerProgress();

    // Auto-start if was running
    if (pomodoroState.isRunning) {
        pomodoroState.isRunning = false;
        startPomodoro();
    }
}

function updateTimerDisplay() {
    const minutes = Math.floor(pomodoroState.timeLeft / 60);
    const seconds = pomodoroState.timeLeft % 60;
    document.getElementById('timer-time').textContent =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function updateTimerProgress() {
    const totalTime = pomodoroState.isBreak
        ? pomodoroState.breakDuration * 60
        : pomodoroState.workDuration * 60;
    const progress = pomodoroState.timeLeft / totalTime;
    const circumference = 2 * Math.PI * 90; // radius = 90
    const offset = circumference * (1 - progress);

    const progressCircle = document.getElementById('timer-progress');
    if (progressCircle) {
        progressCircle.style.strokeDasharray = circumference;
        progressCircle.style.strokeDashoffset = offset;
        progressCircle.style.stroke = pomodoroState.isBreak ? '#22c55e' : '#14b8a6';
    }
}

// Update countdown every minute
setInterval(updateCountdown, 60000);

// =====================================================
// GOALS FUNCTIONS
// =====================================================

function initGoals() {
    // Load saved goals
    document.getElementById('daily-goal-input').value = studyData.goals?.daily || 100;
    document.getElementById('weekly-goal-input').value = studyData.goals?.weekly || 500;

    // Add event listeners
    document.getElementById('save-daily-goal').addEventListener('click', () => {
        const value = parseInt(document.getElementById('daily-goal-input').value) || 100;
        studyData.goals = studyData.goals || {};
        studyData.goals.daily = value;
        saveData();
        updateGoalProgress();
        showToast('Günlük hedef kaydedildi!', 'success');
    });

    document.getElementById('save-weekly-goal').addEventListener('click', () => {
        const value = parseInt(document.getElementById('weekly-goal-input').value) || 500;
        studyData.goals = studyData.goals || {};
        studyData.goals.weekly = value;
        saveData();
        updateGoalProgress();
        showToast('Haftalık hedef kaydedildi!', 'success');
    });

    updateGoalProgress();
}

function updateGoalProgress() {
    const today = new Date().toISOString().split('T')[0];
    const todayRecord = studyData.dailyRecords.find(r => r.date === today);
    const todayTotal = todayRecord ? todayRecord.tyt + todayRecord.ayt : 0;
    const dailyGoal = studyData.goals?.daily || 100;

    // Daily progress
    const dailyPercent = Math.min((todayTotal / dailyGoal) * 100, 100);
    document.getElementById('daily-goal-text').textContent = `${todayTotal} / ${dailyGoal}`;
    document.getElementById('daily-goal-fill').style.width = `${dailyPercent}%`;

    let dailyStatus = 'Henüz başlamadın';
    if (todayTotal >= dailyGoal) dailyStatus = '🎉 Hedef tamamlandı!';
    else if (dailyPercent >= 75) dailyStatus = '🔥 Neredeyse tamam!';
    else if (dailyPercent >= 50) dailyStatus = '💪 Yarısını geçtin!';
    else if (dailyPercent > 0) dailyStatus = '🚀 Devam et!';
    document.getElementById('daily-goal-status').textContent = dailyStatus;

    // Weekly progress
    let weekTotal = 0;
    const now = new Date();
    for (let i = 0; i < 7; i++) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const dateStr = d.toISOString().split('T')[0];
        const record = studyData.dailyRecords.find(r => r.date === dateStr);
        if (record) weekTotal += record.tyt + record.ayt;
    }
    const weeklyGoal = studyData.goals?.weekly || 500;
    const weeklyPercent = Math.min((weekTotal / weeklyGoal) * 100, 100);

    document.getElementById('weekly-goal-text').textContent = `${weekTotal} / ${weeklyGoal}`;
    document.getElementById('weekly-goal-fill').style.width = `${weeklyPercent}%`;

    let weeklyStatus = 'Henüz başlamadın';
    if (weekTotal >= weeklyGoal) weeklyStatus = '🏆 Haftalık hedef tamamlandı!';
    else if (weeklyPercent >= 75) weeklyStatus = '🔥 Harika gidiyorsun!';
    else if (weeklyPercent >= 50) weeklyStatus = '💪 Yarısını geçtin!';
    else if (weeklyPercent > 0) weeklyStatus = '🚀 Devam et!';
    document.getElementById('weekly-goal-status').textContent = weeklyStatus;

    // Mini goal widget
    document.getElementById('goal-progress-mini').textContent = `${todayTotal}/${dailyGoal}`;
    document.getElementById('goal-mini-fill').style.width = `${dailyPercent}%`;
}

// =====================================================
// NOTES FUNCTIONS
// =====================================================

function initNotes() {
    document.getElementById('add-note-btn').addEventListener('click', addNote);
    renderNotes();
}

function addNote() {
    const title = document.getElementById('note-title').value.trim();
    const category = document.getElementById('note-category').value;
    const content = document.getElementById('note-content').value.trim();

    if (!title || !content) {
        showToast('Başlık ve içerik gerekli!', 'warning');
        return;
    }

    const note = {
        id: Date.now(),
        title,
        category,
        content,
        date: new Date().toISOString()
    };

    if (!studyData.notes) studyData.notes = [];
    studyData.notes.unshift(note);
    saveData();

    // Clear form
    document.getElementById('note-title').value = '';
    document.getElementById('note-content').value = '';

    renderNotes();
    showToast('Not eklendi!', 'success');
}

function deleteNote(id) {
    studyData.notes = studyData.notes.filter(n => n.id !== id);
    saveData();
    renderNotes();
    showToast('Not silindi!', 'info');
}

function renderNotes() {
    const container = document.getElementById('notes-list');
    const notes = studyData.notes || [];

    if (notes.length === 0) {
        container.innerHTML = `
            <div class="no-notes">
                <div class="no-notes-icon">📝</div>
                <p>Henüz not eklenmemiş.</p>
                <p>Önemli notlarını ve formülleri buraya kaydet!</p>
            </div>
        `;
        return;
    }

    const categoryIcons = {
        'genel': '📌',
        'formul': '📐',
        'matematik': '🔢',
        'fizik': '⚡',
        'kimya': '🧪',
        'biyoloji': '🧬',
        'turkce': '📝',
        'tarih': '📜'
    };

    container.innerHTML = notes.map(note => {
        const date = new Date(note.date);
        const dateStr = date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
        const icon = categoryIcons[note.category] || '📌';

        return `
            <div class="note-item" data-id="${note.id}">
                <div class="note-item-header">
                    <div class="note-item-title">
                        <h4>${icon} ${note.title}</h4>
                        <span class="note-category-badge">${note.category}</span>
                    </div>
                    <div class="note-item-actions">
                        <button class="note-action-btn delete" onclick="deleteNote(${note.id})">🗑️</button>
                    </div>
                </div>
                <div class="note-item-content">${note.content}</div>
                <div class="note-item-date">${dateStr}</div>
            </div>
        `;
    }).join('');
}

// =====================================================
// MOTIVATION FUNCTIONS
// =====================================================

function showMotivationQuote() {
    const quote = MOTIVATION_QUOTES[Math.floor(Math.random() * MOTIVATION_QUOTES.length)];
    const element = document.getElementById('motivation-text');
    if (element) {
        element.textContent = `"${quote}"`;
    }
}

// =====================================================
// REMINDER FUNCTIONS
// =====================================================

function initReminders() {
    const checkbox = document.getElementById('reminder-enabled');
    const timeInput = document.getElementById('reminder-time');
    const saveBtn = document.getElementById('save-reminder');

    // Load saved settings
    checkbox.checked = studyData.reminder?.enabled || false;
    timeInput.value = studyData.reminder?.time || '18:00';

    saveBtn.addEventListener('click', async () => {
        studyData.reminder = {
            enabled: checkbox.checked,
            time: timeInput.value
        };
        saveData();

        if (checkbox.checked && 'Notification' in window) {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                showToast('Hatırlatıcı aktif!', 'success');
                scheduleReminder();
            } else {
                showToast('Bildirim izni gerekli!', 'warning');
            }
        } else {
            showToast('Hatırlatıcı kaydedildi!', 'success');
        }
    });

    // Schedule if already enabled
    if (studyData.reminder?.enabled) {
        scheduleReminder();
    }
}

function scheduleReminder() {
    // Check every minute if it's reminder time
    setInterval(() => {
        if (!studyData.reminder?.enabled) return;

        const now = new Date();
        const [hours, minutes] = studyData.reminder.time.split(':');

        if (now.getHours() === parseInt(hours) && now.getMinutes() === parseInt(minutes)) {
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('📚 YKS Çalışma Zamanı!', {
                    body: 'Bugün kaç soru çözdün? Hadi çalışmaya devam!',
                    icon: 'icon-192.png'
                });
            }
        }
    }, 60000);
}

// =====================================================
// PWA SERVICE WORKER
// =====================================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker error:', err));
    });
}

// Initialize new features on DOM load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        showMotivationQuote();
        initGoals();
        initNotes();
        initReminders();
    }, 100);
});
