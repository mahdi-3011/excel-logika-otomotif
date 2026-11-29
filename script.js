// Bank Soal Khusus Fungsi Logika Excel (Konteks Otomotif)
const gameQuestions = {
    1: [
        {
            scenario: "Tentukan status ganti oli di sel C2. Jika Kilometer (B2) >= 5000, tampilkan \"Ganti Oli\", jika tidak tampilkan \"Aman\".",
            hint: "Gunakan fungsi IF tunggal. Perhatikan tanda kutip ganda untuk teks.",
            tableHTML: `
                <tr><th></th><th>A</th><th>B</th><th>C</th></tr>
                <tr><th>1</th><td><b>Plat Nomor</b></td><td><b>Kilometer (km)</b></td><td><b>Status Oli</b></td></tr>
                <tr><th>2</th><td>DD 1234 AB</td><td>6200</td><td class="target-cell">? (C2)</td></tr>
                <tr><th>3</th><td>DD 5678 CD</td><td>3400</td><td>Aman</td></tr>
            `,
            correctAnswers: [
                '=IF(B2>=5000,"Ganti Oli","Aman")'
            ],
            explanation: "Rumus <b>=IF(B2>=5000, \"Ganti Oli\", \"Aman\")</b> memeriksa apakah nilai di B2 lebih besar atau sama dengan 5000. Karena 6200 >= 5000, hasilnya \"Ganti Oli\"."
        },
        {
            scenario: "Uji Emisi Gas Buang: Jika kadar CO (B2) <= 1.5, status di C2 adalah \"Lulus\", jika tidak \"Gagal\".",
            hint: "Gunakan operator kurang dari atau sama dengan (<=).",
            tableHTML: `
                <tr><th></th><th>A</th><th>B</th><th>C</th></tr>
                <tr><th>1</th><td><b>Kendaraan</b></td><td><b>Kadar CO (%)</b></td><td><b>Hasil Uji</b></td></tr>
                <tr><th>2</th><td>Avanza 1.3</td><td>1.2</td><td class="target-cell">? (C2)</td></tr>
                <tr><th>3</th><td>Brio 1.2</td><td>2.1</td><td>Gagal</td></tr>
            `,
            correctAnswers: [
                '=IF(B2<=1.5,"Lulus","Gagal")'
            ],
            explanation: "Rumus <b>=IF(B2<=1.5, \"Lulus\", \"Gagal\")</b> mengevaluasi standar emisi. Nilai 1.2 memenuhi syarat <= 1.5 sehingga dinyatakan \"Lulus\"."
        }
    ],
    2: [
        {
            scenario: "Cek syarat Servis Gratis di sel D2 menggunakan fungsi AND. Syarat: Usia Mobil (B2) <= 3 tahun DAN Kilometer (C2) <= 50000.",
            hint: "Cukup tulis fungsi =AND(...) yang menghasilkan TRUE atau FALSE.",
            tableHTML: `
                <tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr>
                <tr><th>1</th><td><b>Unit</b></td><td><b>Usia (Thn)</b></td><td><b>Kilometer</b></td><td><b>Gratis Servis?</b></td></tr>
                <tr><th>2</th><td>Xpander</td><td>2</td><td>35000</td><td class="target-cell">? (D2)</td></tr>
                <tr><th>3</th><td>Innova</td><td>4</td><td>40000</td><td>FALSE</td></tr>
            `,
            correctAnswers: [
                '=AND(B2<=3,C2<=50000)',
                '=AND(C2<=50000,B2<=3)'
            ],
            explanation: "Fungsi <b>=AND(B2<=3, C2<=50000)</b> mengembalikan <b>TRUE</b> hanya jika kedua syarat terpenuhi secara bersamaan."
        },
        {
            scenario: "Deteksi Peringatan Mesin (Warning) di sel D2 menggunakan fungsi OR. Peringatan aktif (TRUE) jika Suhu Mesin (B2) > 95 ATAU Tekanan Oli (C2) < 20.",
            hint: "Gunakan fungsi =OR(...) untuk mengecek salah satu kondisi bahaya.",
            tableHTML: `
                <tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr>
                <tr><th>1</th><td><b>Sensor Unit</b></td><td><b>Suhu (°C)</b></td><td><b>Tekanan Oli (PSI)</b></td><td><b>Warning?</b></td></tr>
                <tr><th>2</th><td>Mesin #1</td><td>102</td><td>35</td><td class="target-cell">? (D2)</td></tr>
                <tr><th>3</th><td>Mesin #2</td><td>85</td><td>40</td><td>FALSE</td></tr>
            `,
            correctAnswers: [
                '=OR(B2>95,C2<20)',
                '=OR(C2<20,B2>95)'
            ],
            explanation: "Fungsi <b>=OR(B2>95, C2<20)</b> menghasilkan <b>TRUE</b> karena salah satu kondisi bahaya (Suhu 102 > 95) terpenuhi."
        }
    ],
    3: [
        {
            scenario: "Tentukan Kelayakan Jalan di sel D2. Jika Ketebalan Ban (B2) >= 2 DAN Rem (C2) = \"Baik\", tampilkan \"Layak\", jika tidak \"Perbaiki\".",
            hint: "Gabungkan fungsi IF dan AND: =IF(AND(...), \"Layak\", \"Perbaiki\")",
            tableHTML: `
                <tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr>
                <tr><th>1</th><td><b>Kendaraan</b></td><td><b>Ban (mm)</b></td><td><b>Kondisi Rem</b></td><td><b>Kelayakan</b></td></tr>
                <tr><th>2</th><td>Truk Box A</td><td>3.5</td><td>Baik</td><td class="target-cell">? (D2)</td></tr>
                <tr><th>3</th><td>Truk Box B</td><td>1.5</td><td>Baik</td><td>Perbaiki</td></tr>
            `,
            correctAnswers: [
                '=IF(AND(B2>=2,C2="Baik"),"Layak","Perbaiki")',
                '=IF(AND(C2="Baik",B2>=2),"Layak","Perbaiki")'
            ],
            explanation: "Kombinasi <b>=IF(AND(B2>=2, C2=\"Baik\"), \"Layak\", \"Perbaiki\")</b> memastikan kedua komponen keselamatan memenuhi standar sebelum dinyatakan \"Layak\"."
        },
        {
            scenario: "Promo Bengkel di sel D2: Jika Pelanggan adalah \"Member\" (B2) ATAU Total Biaya (C2) >= 1000000, tampilkan \"Diskon\", jika tidak \"Normal\".",
            hint: "Gabungkan fungsi IF dan OR.",
            tableHTML: `
                <tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr>
                <tr><th>1</th><td><b>Pelanggan</b></td><td><b>Status</b></td><td><b>Total Biaya</b></td><td><b>Promo</b></td></tr>
                <tr><th>2</th><td>Andi</td><td>Umum</td><td>1250000</td><td class="target-cell">? (D2)</td></tr>
                <tr><th>3</th><td>Budi</td><td>Umum</td><td>450000</td><td>Normal</td></tr>
            `,
            correctAnswers: [
                '=IF(OR(B2="Member",C2>=1000000),"Diskon","Normal")',
                '=IF(OR(C2>=1000000,B2="Member"),"Diskon","Normal")'
            ],
            explanation: "Kombinasi <b>=IF(OR(B2=\"Member\", C2>=1000000), \"Diskon\", \"Normal\")</b> memberikan diskon jika minimal satu syarat terpenuhi."
        }
    ],
    4: [
        {
            scenario: "Klasifikasi Tegangan Aki di sel C2 (IF Bertingkat): Jika B2 >= 12.6 tampilkan \"Baik\", jika B2 >= 12.0 tampilkan \"Isi Ulang\", selain itu \"Ganti\".",
            hint: "Gunakan IF di dalam IF: =IF(B2>=12.6, \"Baik\", IF(B2>=12, \"Isi Ulang\", \"Ganti\"))",
            tableHTML: `
                <tr><th></th><th>A</th><th>B</th><th>C</th></tr>
                <tr><th>1</th><td><b>Unit Aki</b></td><td><b>Tegangan (Volt)</b></td><td><b>Tindakan</b></td></tr>
                <tr><th>2</th><td>Aki #1</td><td>12.2</td><td class="target-cell">? (C2)</td></tr>
                <tr><th>3</th><td>Aki #2</td><td>11.4</td><td>Ganti</td></tr>
            `,
            correctAnswers: [
                '=IF(B2>=12.6,"Baik",IF(B2>=12.0,"Isi Ulang","Ganti"))',
                '=IF(B2>=12.6,"Baik",IF(B2>=12,"Isi Ulang","Ganti"))'
            ],
            explanation: "IF bertingkat mengecek kondisi secara berurutan. Karena 12.2 tidak >= 12.6, Excel lanjut mengecek kondisi kedua (>= 12.0) dan menghasilkan \"Isi Ulang\"."
        },
        {
            scenario: "Hitung Konsumsi BBM (B2/C2) di sel D2. Gunakan IFERROR agar jika pembagian error (karena BBM = 0), tampilkan \"Data Kosong\".",
            hint: "Format: =IFERROR(rumus_pembagian, \"Data Kosong\")",
            tableHTML: `
                <tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr>
                <tr><th>1</th><td><b>Uji Jalan</b></td><td><b>Jarak (km)</b></td><td><b>BBM (Liter)</b></td><td><b>Rasio (km/L)</b></td></tr>
                <tr><th>2</th><td>Mobil Listrik</td><td>120</td><td>0</td><td class="target-cell">? (D2)</td></tr>
                <tr><th>3</th><td>Mobil Bensin</td><td>150</td><td>10</td><td>15</td></tr>
            `,
            correctAnswers: [
                '=IFERROR(B2/C2,"Data Kosong")'
            ],
            explanation: "Rumus <b>=IFERROR(B2/C2, \"Data Kosong\")</b> menangkap error <code>#DIV/0!</code> akibat pembagian dengan nol dan menggantinya dengan teks yang rapi."
        }
    ]
};

// State Aplikasi
let currentUser = "";
let currentScore = 0;
let currentLevel = 1;
let questionIndex = 0;
let timer;
let timeLeft = 40;
let streak = 0;

const STORAGE_KEY = "excelLogicOtomotifLeaderboard";

// Navigasi
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// Login & Profil
function login() {
    const inputName = document.getElementById('username').value.trim();
    if (!inputName) {
        alert("Silakan masukkan Nama atau NIM terlebih dahulu!");
        return;
    }
    currentUser = inputName;
    document.getElementById('display-name').innerText = currentUser;
    loadProfileStats();
    showScreen('menu-screen');
}

function logout() {
    currentUser = "";
    document.getElementById('username').value = "";
    showScreen('login-screen');
}

function loadProfileStats() {
    const players = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    const maxScore = players[currentUser]?.score || 0;
    document.getElementById('highest-score').innerText = maxScore;

    let badge = "Logic Apprentice";
    if (maxScore >= 300) badge = "IF-Statement Mechanic";
    if (maxScore >= 600) badge = "Diagnostic Analyst";
    if (maxScore >= 1000) badge = "Automotive Logic Master";
    document.getElementById('player-badge').innerText = badge;
}

// Gameplay
function startGame(level) {
    currentLevel = level;
    questionIndex = 0;
    currentScore = 0;
    streak = 0;

    document.getElementById('current-score').innerText = currentScore;
    document.getElementById('level-indicator').innerText = "Level " + level;
    document.getElementById('question-total').innerText = gameQuestions[level].length;

    showScreen('game-screen');
    loadQuestion();
}

function loadQuestion() {
    const qData = gameQuestions[currentLevel][questionIndex];
    document.getElementById('question-number').innerText = questionIndex + 1;
    document.getElementById('question-text').innerText = qData.scenario;
    document.getElementById('question-hint').innerText = "💡 Tips: " + qData.hint;
    document.getElementById('excel-table').innerHTML = qData.tableHTML;

    const inputEl = document.getElementById('answer-input');
    inputEl.value = "";
    inputEl.focus();

    // Timer menyesuaikan level
    timeLeft = 45 - (currentLevel * 5); // Lv1: 40s, Lv2: 35s, Lv3: 30s, Lv4: 25s
    updateTimerDisplay();
    clearInterval(timer);
    timer = setInterval(countdown, 1000);
}

function countdown() {
    timeLeft--;
    updateTimerDisplay();
    if (timeLeft <= 0) {
        clearInterval(timer);
        handleAnswer(false, true);
    }
}

function updateTimerDisplay() {
    document.getElementById('timer').innerText = `00:${timeLeft < 10 ? '0' : ''}${timeLeft}`;
}

// Normalisasi rumus agar menerima koma (,) maupun titik koma (;) dan tidak sensitif spasi/huruf besar
function normalizeFormula(str) {
    return str
        .trim()
        .toUpperCase()
        .replace(/\s+/g, '')
        .replace(/;/g, ',');
}

function checkAnswer() {
    const userRaw = document.getElementById('answer-input').value;
    if (!userRaw.trim()) return;

    const userNormalized = normalizeFormula(userRaw);
    const qData = gameQuestions[currentLevel][questionIndex];
    const isCorrect = qData.correctAnswers.some(ans => normalizeFormula(ans) === userNormalized);

    clearInterval(timer);
    handleAnswer(isCorrect, false);
}

function handleAnswer(isCorrect, isTimeout) {
    const qData = gameQuestions[currentLevel][questionIndex];
    showScreen('result-screen');

    const titleObj = document.getElementById('result-title');
    const msgObj = document.getElementById('result-message');
    document.getElementById('explanation-text').innerHTML = qData.explanation;

    if (isCorrect) {
        let points = 100 + (timeLeft * 3); // Poin dasar + bonus kecepatan
        streak++;
        if (streak > 1) points += 50; // Bonus combo

        currentScore += points;
        document.getElementById('current-score').innerText = currentScore;

        titleObj.innerText = "Tepat Sekali! 🎉";
        titleObj.style.color = "var(--success)";
        msgObj.innerText = `Kamu mendapatkan +${points} poin (Streak: ${streak}x).`;
    } else {
        streak = 0;
        currentScore = Math.max(0, currentScore - 20);
        document.getElementById('current-score').innerText = currentScore;

        titleObj.innerText = isTimeout ? "Waktu Habis! ⏰" : "Rumus Belum Tepat ❌";
        titleObj.style.color = "var(--danger)";
        msgObj.innerText = `Jawaban yang benar: ${qData.correctAnswers[0]}`;
    }

    const nextBtn = document.getElementById('next-btn');
    if (questionIndex >= gameQuestions[currentLevel].length - 1) {
        nextBtn.style.display = "none";
    } else {
        nextBtn.style.display = "inline-block";
    }
}

function nextQuestion() {
    questionIndex++;
    showScreen('game-screen');
    loadQuestion();
}

function endGame() {
    clearInterval(timer);
    saveScore();
    showScreen('menu-screen');
    loadProfileStats();
}

// Leaderboard (LocalStorage)
function saveScore() {
    if (!currentUser || currentScore <= 0) return;

    const players = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    const existing = players[currentUser];

    if (!existing || currentScore > existing.score) {
        players[currentUser] = {
            score: currentScore,
            maxLevel: Math.max(existing?.maxLevel || 0, currentLevel)
        };
    } else if (currentLevel > existing.maxLevel) {
        players[currentUser].maxLevel = currentLevel;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(players));
}

function showLeaderboard() {
    const players = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    const sortedPlayers = Object.keys(players)
        .map(name => ({ name, score: players[name].score, maxLevel: players[name].maxLevel }))
        .sort((a, b) => b.score - a.score);

    const tbody = document.getElementById('leaderboard-body');
    tbody.innerHTML = "";

    if (sortedPlayers.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4">Belum ada skor tersimpan.</td></tr>`;
    } else {
        sortedPlayers.forEach((p, index) => {
            tbody.innerHTML += `
                <tr>
                    <td>#${index + 1}</td>
                    <td class="fw-bold">${p.name}</td>
                    <td class="text-blue fw-bold">${p.score}</td>
                    <td>Level ${p.maxLevel}</td>
                </tr>
            `;
        });
    }

    showScreen('leaderboard-screen');
}

// Submit dengan tombol Enter
document.getElementById("answer-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        checkAnswer();
    }
});