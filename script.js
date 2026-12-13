const ARTICLES_KEY = "haba_gura_articles_v3";
const ANNOUNCEMENTS_KEY = "haba_gura_announcements_v1";
const USERS_KEY = "haba_gura_users_v1";
const SESSION_KEY = "haba_gura_session_v2";

// Isi dengan Client ID dari Google Cloud Console bila ingin popup akun Google asli.
// Jika dibiarkan kosong, tombol Google akan membuka prompt input email/nama Google untuk pengujian lokal.
const GOOGLE_CLIENT_ID = "";

// Opsional: isi email utama yang otomatis berstatus approved + admin saat mendaftar via Google.
const AUTO_APPROVE_ADMIN_EMAILS = [];

const defaultUsers = [
    {
        id: 1,
        name: "Administrator Haba Gura",
        email: "redaksi@habagura.my.id",
        password: "",
        role: "admin",
        provider: "google",
        status: "approved"
    }
];

const defaultAnnouncements = [
    {
        id: 1,
        title: "Penerimaan Kontributor & Koresponden Daerah HABA GURA",
        type: "Penting",
        period: "Berlaku Desember 2026",
        date: "9 Desember 2026",
        author: "Redaksi Haba Gura",
        summary: "Redaksi membuka pendaftaran kontributor liputan daerah dengan proses verifikasi akun oleh admin.",
        body: "HABA GURA mengundang penulis, jurnalis warga, dan pengamat daerah untuk mengajukan akun kontributor melalui menu Daftar Akun.\n\nSetiap akun yang mendaftar akan melalui peninjauan dan persetujuan admin sebelum memperoleh akses publikasi di Studio Redaksi."
    },
    {
        id: 2,
        title: "Pembaruan Rubrik & Standar Penulisan Berita Akhir Tahun",
        type: "Informasi",
        period: "Mulai 9 Desember 2026",
        date: "8 Desember 2026",
        author: "Meja Redaksi",
        summary: "Penyesuaian format naskah multi-paragraf dan penetapan berita utama untuk seluruh rubrik.",
        body: "Seluruh artikel yang diterbitkan pada rubrik Daerah, Nasional, Ekonomi, Olahraga, dan Teknologi diharapkan memuat informasi yang terverifikasi, judul yang ringkas, serta foto pendukung beresolusi baik.\n\nPengumuman resmi redaksi dapat dipantau sewaktu-waktu pada menu Pengumuman."
    },
    {
        id: 3,
        title: "Rapat Evaluasi Liputan & Dokumentasi Akhir Tahun",
        type: "Agenda",
        period: "15 Desember 2026 • 09.00 WIB",
        date: "7 Desember 2026",
        author: "Sekretariat Redaksi",
        summary: "Agenda koordinasi tim redaksi terkait rekap liputan daerah dan rencana publikasi periode berikutnya.",
        body: "Tim redaksi dan kontributor yang telah disetujui dijadwalkan mengikuti sesi evaluasi mingguan untuk menyelaraskan agenda liputan serta kualitas penyajian berita.\n\nSilakan hubungi meja redaksi apabila terdapat agenda liputan khusus di wilayah masing-masing."
    }
];

const defaultArticles = [
    {
        id: 1,
        title: "Pembangunan Infrastruktur Digital di Daerah Mendorong Pertumbuhan UMKM Lokal",
        category: "Daerah",
        author: "Redaksi Haba Gura",
        date: "9 Desember 2026",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
        isHeadline: true,
        popular: true,
        content: "Perluasan jaringan internet berkecepatan tinggi di berbagai wilayah kini mulai dirasakan manfaatnya oleh pelaku Usaha Mikro, Kecil, dan Menengah (UMKM). Banyak pedagang lokal kini memasarkan produk kerajinan dan kuliner secara daring ke pasar nasional.\n\nPemerintah daerah bersama komunitas digital terus mengadakan pelatihan pemasaran digital agar pelaku usaha mampu bersaing di era ekonomi modern."
    },
    {
        id: 2,
        title: "Ekonomi Nasional Tumbuh Stabil di Akhir Tahun Ditopang Konsumsi Domestik",
        category: "Ekonomi",
        author: "Siti Rahmah",
        date: "9 Desember 2026",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80",
        isHeadline: false,
        popular: true,
        content: "Pertumbuhan ekonomi nasional menunjukkan tren positif menjelang penutupan tahun. Sektor perdagangan, pariwisata, dan industri pengolahan menjadi penyumbang utama peningkatan aktivitas ekonomi masyarakat.\n\nPara pengamat ekonomi menilai menjaga daya beli masyarakat serta stabilitas harga bahan pokok menjadi kunci utama keberlanjutan tren positif ini."
    },
    {
        id: 3,
        title: "Inovasi Kecerdasan Buatan Mulai Diterapkan di Sektor Pendidikan Menengah",
        category: "Teknologi",
        author: "Rizki Pratama",
        date: "8 Desember 2026",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
        isHeadline: false,
        popular: true,
        content: "Sejumlah sekolah mulai mengintegrasikan perangkat pembelajaran berbasis teknologi cerdas untuk membantu siswa memahami materi sains dan bahasa secara lebih interaktif.\n\nMeski demikian, para pendidik menekankan bahwa teknologi berperan sebagai alat bantu, sementara pembentukan karakter dan nalar kritis tetap menjadi prioritas utama."
    },
    {
        id: 4,
        title: "Turnamen Sepak Bola Antar Klub Daerah Siap Digelar Akhir Pekan Ini",
        category: "Olahraga",
        author: "Fajar Maulana",
        date: "8 Desember 2026",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
        isHeadline: false,
        popular: false,
        content: "Antusiasme pencinta sepak bola meningkat menjelang pembukaan turnamen antar klub daerah yang akan diikuti oleh 16 tim terbaik. Panitia memastikan kesiapan stadion dan keamanan penonton telah rampung.\n\nAjang ini diharapkan dapat melahirkan bibit-bibit pemain muda berbakat yang siap berlaga di tingkat nasional."
    },
    {
        id: 5,
        title: "Program Ketahanan Pangan Nasional Fokus pada Modernisasi Alat Pertanian",
        category: "Nasional",
        author: "Redaksi Haba Gura",
        date: "7 Desember 2026",
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80",
        isHeadline: false,
        popular: true,
        content: "Kementerian terkait menyalurkan bantuan alat dan mesin pertanian modern kepada kelompok tani di berbagai sentra produksi padi. Langkah ini bertujuan meningkatkan efisiensi panen dan mengurangi susut hasil.\n\nPara petani menyambut baik program tersebut karena mampu memangkas biaya operasional secara signifikan."
    }
];

function loadUsers() {
    try {
        const raw = localStorage.getItem(USERS_KEY);
        if (!raw) {
            localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
            return [...defaultUsers];
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...defaultUsers];
    } catch {
        return [...defaultUsers];
    }
}

function saveUsers() {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function loadArticles() {
    try {
        const raw = localStorage.getItem(ARTICLES_KEY);
        if (!raw) return [...defaultArticles];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...defaultArticles];
    } catch {
        return [...defaultArticles];
    }
}

function saveArticles() {
    localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles));
}

function loadAnnouncements() {
    try {
        const raw = localStorage.getItem(ANNOUNCEMENTS_KEY);
        if (!raw) {
            localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(defaultAnnouncements));
            return [...defaultAnnouncements];
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [...defaultAnnouncements];
    } catch {
        return [...defaultAnnouncements];
    }
}

function saveAnnouncements() {
    localStorage.setItem(ANNOUNCEMENTS_KEY, JSON.stringify(announcements));
}

let users = loadUsers();
let articles = loadArticles();
let announcements = loadAnnouncements();
let currentView = "Semua";
let currentAnnouncementType = "Semua";
let pendingGoogleMode = "login";

// Sesi Login
function getSession() {
    try {
        return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
        return null;
    }
}

function getCurrentUser() {
    const session = getSession();
    if (!session || !session.email) return null;
    const found = users.find(u => u.email.toLowerCase() === session.email.toLowerCase());
    if (!found || found.status !== "approved") return null;
    return found;
}

function isAdmin() {
    const user = getCurrentUser();
    return Boolean(user && user.role === "admin");
}

function updateAuthUI() {
    const authControls = document.getElementById("auth-controls");
    const adminPanel = document.getElementById("admin-panel");
    const sidebarHint = document.getElementById("sidebar-auth-hint");
    const loggedUserName = document.getElementById("logged-user-name");
    const loggedUserEmail = document.getElementById("logged-user-email");
    const roleBadge = document.getElementById("role-badge");
    const approvalSection = document.getElementById("approval-section");
    const resetBtn = document.getElementById("btn-reset-news");

    const user = getCurrentUser();

    if (user) {
        authControls.innerHTML = `
            <a href="#admin-panel" class="btn-write">+ Tulis Berita</a>
            <button type="button" class="btn-logout" onclick="logoutUser()">Logout</button>
        `;
        adminPanel.classList.remove("hidden");
        if (loggedUserName) loggedUserName.textContent = user.name;
        if (loggedUserEmail) loggedUserEmail.textContent = user.email;
        if (roleBadge) roleBadge.textContent = user.role === "admin" ? "ADMINISTRATOR REDAKSI" : "JURNALIS TERVERIFIKASI";

        if (user.role === "admin") {
            approvalSection.classList.remove("hidden");
            if (resetBtn) resetBtn.classList.remove("hidden");
            renderPendingUsers();
        } else {
            approvalSection.classList.add("hidden");
            if (resetBtn) resetBtn.classList.add("hidden");
        }

        if (sidebarHint) {
            sidebarHint.innerHTML = `Masuk sebagai <strong>${escapeHtml(user.name)}</strong> (${escapeHtml(user.email)}).`;
        }
    } else {
        authControls.innerHTML = `
            <button type="button" class="btn-login-open" onclick="openLoginModal('login')">Login / Daftar</button>
        `;
        adminPanel.classList.add("hidden");
        approvalSection.classList.add("hidden");

        const pendingCount = users.filter(u => u.status === "pending").length;
        if (sidebarHint) {
            sidebarHint.innerHTML = `<a href="javascript:void(0)" onclick="openLoginModal('login')" style="color:var(--accent);font-weight:600;">Masuk dengan email atau Google</a> atau <a href="javascript:void(0)" onclick="openLoginModal('register')" style="color:var(--primary);font-weight:600;">daftar akun</a> (${pendingCount} menunggu persetujuan admin).`;
        }
    }
}

// Render Daftar Akun Menunggu Persetujuan Admin
function renderPendingUsers() {
    const list = document.getElementById("approval-list");
    if (!list) return;

    const pendingUsers = users.filter(u => u.status === "pending");
    if (pendingUsers.length === 0) {
        list.innerHTML = `<p class="meta">Tidak ada pendaftaran akun yang menunggu persetujuan saat ini.</p>`;
        return;
    }

    list.innerHTML = pendingUsers.map(u => {
        const roleLabel = u.role === "admin" ? "Admin Utama" : "Redaksi / Penulis";
        const providerLabel = u.provider === "google" ? "Google" : "Email";
        return `
            <div class="approval-item">
                <div class="approval-info">
                    <strong>${escapeHtml(u.name)}</strong>
                    <span>${escapeHtml(u.email)} &bull; Peran: ${escapeHtml(roleLabel)} &bull; Via: ${escapeHtml(providerLabel)} &bull; Status: Menunggu Persetujuan</span>
                </div>
                <div class="approval-actions">
                    <button type="button" class="btn-approve" onclick="approveUser(${u.id})">Setujui</button>
                    <button type="button" class="btn-reject" onclick="rejectUser(${u.id})">Tolak</button>
                </div>
            </div>
        `;
    }).join("");
}

function approveUser(userId) {
    if (!isAdmin()) return;
    users = users.map(u => u.id === userId ? { ...u, status: "approved" } : u);
    saveUsers();
    updateAuthUI();
    showFeedback("Akun telah disetujui dan kini dapat masuk ke Studio Redaksi.", "success");
}

function rejectUser(userId) {
    if (!isAdmin()) return;
    users = users.map(u => u.id === userId ? { ...u, status: "rejected" } : u);
    saveUsers();
    updateAuthUI();
    showFeedback("Pendaftaran akun telah ditolak.", "error");
}

// Autentikasi / Pendaftaran via Google
function decodeJwtPayload(token) {
    try {
        const base64Url = token.split(".")[1];
        const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split("")
                .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
                .join("")
        );
        return JSON.parse(jsonPayload);
    } catch {
        return null;
    }
}

function handleGoogleCredentialResponse(response) {
    const payload = decodeJwtPayload(response.credential);
    if (!payload || !payload.email) {
        showAuthMessage("Gagal membaca data akun Google.", "error");
        return;
    }
    processGoogleAccount(payload.email, payload.name || payload.email.split("@")[0], pendingGoogleMode);
}

function processGoogleAccount(rawEmail, rawName, mode = "login") {
    clearAuthMessage();
    const email = String(rawEmail || "").trim().toLowerCase();
    const name = String(rawName || "").trim() || email.split("@")[0];

    if (!email || !email.includes("@")) {
        showAuthMessage("Masukkan alamat email Google yang valid.", "error");
        return;
    }

    const roleSelectEl = document.getElementById("reg-role");
    const requestedRole = roleSelectEl && roleSelectEl.value === "admin" ? "admin" : "editor";
    const existing = users.find(u => u.email.toLowerCase() === email);

    if (existing) {
        if (existing.status === "pending") {
            showAuthMessage("Akun Google Anda sudah terdaftar dan masih menunggu persetujuan admin.", "error");
            return;
        }
        if (existing.status === "rejected") {
            showAuthMessage("Pendaftaran akun Google ini telah ditolak oleh admin.", "error");
            return;
        }
        localStorage.setItem(SESSION_KEY, JSON.stringify({ email: existing.email, provider: "google" }));
        closeLoginModal();
        refreshAllViews();
        const panel = document.getElementById("admin-panel");
        if (panel) panel.scrollIntoView({ behavior: "smooth" });
        return;
    }

    const isAutoApprovedAdmin = AUTO_APPROVE_ADMIN_EMAILS.map(e => e.toLowerCase()).includes(email);
    const nextId = users.length > 0 ? Math.max(...users.map(u => Number(u.id) || 0)) + 1 : 1;

    const newUser = {
        id: nextId,
        name,
        email,
        password: "",
        role: isAutoApprovedAdmin ? "admin" : requestedRole,
        provider: "google",
        status: isAutoApprovedAdmin ? "approved" : "pending"
    };

    users.push(newUser);
    saveUsers();
    updateAuthUI();

    if (newUser.status === "approved") {
        localStorage.setItem(SESSION_KEY, JSON.stringify({ email: newUser.email, provider: "google" }));
        closeLoginModal();
        refreshAllViews();
        const panel = document.getElementById("admin-panel");
        if (panel) panel.scrollIntoView({ behavior: "smooth" });
    } else {
        const roleText = newUser.role === "admin" ? "Admin Utama" : "Redaksi / Penulis";
        showAuthMessage(
            `Pendaftaran ${roleText} via Google (${email}) terkirim! Menunggu persetujuan admin sebelum dapat masuk.`,
            "success"
        );
    }
}

function authWithGoogle(mode = "login") {
    pendingGoogleMode = mode;
    clearAuthMessage();

    if (GOOGLE_CLIENT_ID && window.google && window.google.accounts && window.google.accounts.id) {
        window.google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleGoogleCredentialResponse
        });
        window.google.accounts.id.prompt();
        return;
    }

    const emailInput = prompt("Masukkan alamat email akun Google Anda:");
    if (!emailInput) return;
    const defaultName = emailInput.split("@")[0];
    const nameInput = prompt("Masukkan nama lengkap sesuai akun Google:", defaultName) || defaultName;
    processGoogleAccount(emailInput, nameInput, mode);
}

// Modal Login & Daftar
function openLoginModal(tab = "login") {
    clearAuthMessage();
    switchAuthTab(tab);
    document.getElementById("login-modal").style.display = "block";
}

function closeLoginModal() {
    document.getElementById("login-modal").style.display = "none";
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const tabLoginBtn = document.getElementById("tab-login-btn");
    const tabRegisterBtn = document.getElementById("tab-register-btn");

    clearAuthMessage();
    if (tab === "register") {
        loginForm.classList.add("hidden");
        registerForm.classList.remove("hidden");
        tabLoginBtn.classList.remove("active");
        tabRegisterBtn.classList.add("active");
    } else {
        registerForm.classList.add("hidden");
        loginForm.classList.remove("hidden");
        tabRegisterBtn.classList.remove("active");
        tabLoginBtn.classList.add("active");
    }
}

function showAuthMessage(msg, type) {
    const box = document.getElementById("auth-message");
    if (!box) return;
    box.textContent = msg;
    box.className = `feedback-msg ${type}`;
}

function clearAuthMessage() {
    const box = document.getElementById("auth-message");
    if (!box) return;
    box.textContent = "";
    box.className = "feedback-msg";
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        clearAuthMessage();

        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const password = document.getElementById("login-password").value;

        const account = users.find(u => u.email.toLowerCase() === email);

        if (!account || !account.password || account.password !== password) {
            showAuthMessage("Email atau kata sandi tidak valid.", "error");
            return;
        }

        if (account.status === "pending") {
            showAuthMessage("Akun Anda masih menunggu persetujuan admin sebelum dapat digunakan.", "error");
            return;
        }

        if (account.status === "rejected") {
            showAuthMessage("Pendaftaran akun dengan email ini telah ditolak oleh admin.", "error");
            return;
        }

        localStorage.setItem(SESSION_KEY, JSON.stringify({ email: account.email, provider: "email" }));
        loginForm.reset();
        closeLoginModal();
        refreshAllViews();

        const panel = document.getElementById("admin-panel");
        if (panel) panel.scrollIntoView({ behavior: "smooth" });
    });
}

const registerForm = document.getElementById("register-form");
if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();
        clearAuthMessage();

        const name = document.getElementById("reg-name").value.trim();
        const email = document.getElementById("reg-email").value.trim().toLowerCase();
        const roleSelect = document.getElementById("reg-role");
        const role = roleSelect && roleSelect.value === "admin" ? "admin" : "editor";
        const password = document.getElementById("reg-password").value;

        if (!name || !email || password.length < 6) {
            showAuthMessage("Lengkapi nama, email valid, dan kata sandi minimal 6 karakter.", "error");
            return;
        }

        const exists = users.some(u => u.email.toLowerCase() === email);
        if (exists) {
            showAuthMessage("Email sudah terdaftar. Silakan masuk atau gunakan email lain.", "error");
            return;
        }

        const nextId = users.length > 0 ? Math.max(...users.map(u => Number(u.id) || 0)) + 1 : 1;
        users.push({
            id: nextId,
            name,
            email,
            password,
            role,
            provider: "email",
            status: "pending"
        });
        saveUsers();
        registerForm.reset();
        updateAuthUI();
        showAuthMessage("Pendaftaran terkirim! Akun Anda menunggu persetujuan admin sebelum bisa login.", "success");
    });
}

function logoutUser() {
    localStorage.removeItem(SESSION_KEY);
    refreshAllViews();
}

// Tanggal Otomatis
const dateElement = document.getElementById("current-date");
if (dateElement) {
    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    dateElement.textContent = new Date().toLocaleDateString("id-ID", options);
}

// Pergantian Tampilan (Rubrik Berita vs Menu Pengumuman)
function switchView(viewName, btnElement) {
    currentView = viewName;

    document.querySelectorAll(".nav-links button").forEach(btn => btn.classList.remove("active"));
    if (btnElement) btnElement.classList.add("active");

    const newsView = document.getElementById("news-view");
    const announcementsView = document.getElementById("announcements-view");
    const headingEl = document.getElementById("news-section-heading");

    if (viewName === "Pengumuman") {
        newsView.classList.add("hidden");
        announcementsView.classList.remove("hidden");
        renderAnnouncements();
    } else {
        announcementsView.classList.add("hidden");
        newsView.classList.remove("hidden");
        if (headingEl) {
            headingEl.textContent = viewName === "Semua" ? "Berita Terbaru" : `Rubrik ${viewName}`;
        }
        renderHeadline();
        if (viewName === "Semua") {
            renderNews(articles);
        } else {
            renderNews(articles.filter(item => item.category === viewName));
        }
    }
}

function openAnnouncementsTabFromSidebar() {
    const navButtons = Array.from(document.querySelectorAll(".nav-links button"));
    const annBtn = navButtons.find(btn => btn.textContent.trim() === "Pengumuman");
    switchView("Pengumuman", annBtn || null);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Render Headline
function renderHeadline() {
    const headlineContainer = document.getElementById("headline-container");
    if (!headlineContainer || articles.length === 0) return;

    const headline = articles.find(item => item.isHeadline) || articles[0];
    const excerpt = headline.content.split(/\n/)[0].slice(0, 155) + "...";
    const canManage = Boolean(getCurrentUser());

    const editHeadlineBtn = canManage
        ? `<button type="button" class="btn-edit-card" onclick="event.stopPropagation(); openEditModal(${headline.id})">Edit Berita Utama</button>`
        : "";

    headlineContainer.innerHTML = `
        <img src="${headline.image}" alt="${escapeHtml(headline.title)}">
        <div class="headline-info">
            <div class="headline-top-row">
                <span class="tag">UTAMA &bull; ${escapeHtml(headline.category)}</span>
                ${editHeadlineBtn}
            </div>
            <h2>${escapeHtml(headline.title)}</h2>
            <p class="headline-excerpt">${escapeHtml(excerpt)}</p>
            <p class="meta">Oleh ${escapeHtml(headline.author)} &bull; ${escapeHtml(headline.date)}</p>
        </div>
    `;
    headlineContainer.onclick = () => openModal(headline.id);
}

// Render Grid Berita
function renderNews(data) {
    const grid = document.getElementById("news-grid");
    if (!grid) return;

    grid.innerHTML = "";

    if (data.length === 0) {
        grid.innerHTML = "<p>Tidak ada berita yang ditemukan pada rubrik ini.</p>";
        return;
    }

    const canManage = Boolean(getCurrentUser());

    data.forEach(news => {
        const card = document.createElement("article");
        card.className = "news-card";
        card.onclick = () => openModal(news.id);

        const adminActionsHtml = canManage
            ? `<div class="card-admin-actions">
                <button type="button" class="btn-edit-card" onclick="event.stopPropagation(); openEditModal(${news.id})">Edit</button>
                ${articles.length > 1 ? `<button type="button" class="btn-delete-card" onclick="event.stopPropagation(); deleteArticle(${news.id})">Hapus</button>` : ""}
               </div>`
            : "";

        card.innerHTML = `
            <img src="${news.image}" alt="${escapeHtml(news.title)}">
            <div class="news-card-body">
                <div>
                    <span class="tag">${escapeHtml(news.category)}</span>
                    <h3>${escapeHtml(news.title)}</h3>
                </div>
                <div class="card-footer-meta">
                    <span class="meta">${escapeHtml(news.date)}</span>
                    ${adminActionsHtml}
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Render Pengumuman (Halaman Utama Pengumuman & Sidebar)
function filterAnnouncements(type, btnElement) {
    currentAnnouncementType = type;
    document.querySelectorAll(".ann-filter-btn").forEach(btn => btn.classList.remove("active"));
    if (btnElement) btnElement.classList.add("active");
    renderAnnouncements();
}

function renderAnnouncements() {
    const listEl = document.getElementById("announcements-list");
    if (!listEl) return;

    const filtered = currentAnnouncementType === "Semua"
        ? announcements
        : announcements.filter(item => item.type === currentAnnouncementType);

    if (filtered.length === 0) {
        listEl.innerHTML = `<div class="announcement-card"><p class="meta">Belum ada pengumuman untuk kategori ini.</p></div>`;
        return;
    }

    const canManage = Boolean(getCurrentUser());

    listEl.innerHTML = filtered.map(ann => {
        const lowerType = String(ann.type || "Informasi").toLowerCase();
        const deleteBtn = canManage
            ? `<button type="button" class="btn-delete-card" onclick="event.stopPropagation(); deleteAnnouncement(${ann.id})">Hapus</button>`
            : "";

        return `
            <article class="announcement-card priority-${escapeHtml(lowerType)}" onclick="openAnnouncementModal(${ann.id})">
                <div class="ann-card-top">
                    <span class="ann-type-pill ${escapeHtml(lowerType)}">${escapeHtml(ann.type)}</span>
                    <span class="ann-period-badge">${escapeHtml(ann.period || ann.date)}</span>
                </div>
                <h3>${escapeHtml(ann.title)}</h3>
                <p class="ann-summary">${escapeHtml(ann.summary)}</p>
                <div class="ann-card-footer">
                    <span>Oleh ${escapeHtml(ann.author)} &bull; ${escapeHtml(ann.date)}</span>
                    <div class="card-admin-actions">
                        <span style="color:var(--primary);font-weight:600;">Baca Selengkapnya &rarr;</span>
                        ${deleteBtn}
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function renderSidebarAnnouncements() {
    const box = document.getElementById("sidebar-announcements");
    if (!box) return;

    const latest = announcements.slice(0, 3);
    if (latest.length === 0) {
        box.innerHTML = `<p class="meta">Belum ada pengumuman terbaru.</p>`;
        return;
    }

    box.innerHTML = latest.map(ann => {
        const lowerType = String(ann.type || "Informasi").toLowerCase();
        return `
            <div class="sidebar-ann-item" onclick="openAnnouncementModal(${ann.id})">
                <span class="ann-type-pill ${escapeHtml(lowerType)}">${escapeHtml(ann.type)}</span>
                <strong>${escapeHtml(ann.title)}</strong>
            </div>
        `;
    }).join("");
}

function openAnnouncementModal(id) {
    const ann = announcements.find(item => item.id === id);
    if (!ann) return;

    document.getElementById("modal-category").textContent = `Pengumuman • ${ann.type}`;
    document.getElementById("modal-title").textContent = ann.title;
    document.getElementById("modal-meta").textContent = `${ann.period ? ann.period + " | " : ""}Oleh ${ann.author} | ${ann.date}`;

    const imgEl = document.getElementById("modal-img");
    imgEl.style.display = "none";

    const paragraphs = ann.body
        .split(/\n\s*\n/)
        .filter(p => p.trim().length > 0)
        .map(p => `<p>${escapeHtml(p.trim()).replace(/\n/g, "<br>")}</p>`)
        .join("");

    document.getElementById("modal-body").innerHTML = paragraphs;
    document.getElementById("news-modal").style.display = "block";
}

function deleteAnnouncement(id) {
    if (!getCurrentUser()) return;
    announcements = announcements.filter(item => item.id !== id);
    saveAnnouncements();
    renderAnnouncements();
    renderSidebarAnnouncements();
}

const addAnnouncementForm = document.getElementById("add-announcement-form");
if (addAnnouncementForm) {
    addAnnouncementForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const currentUser = getCurrentUser();
        const annFeedback = document.getElementById("ann-feedback");
        if (!currentUser) {
            openLoginModal("login");
            return;
        }

        const title = document.getElementById("ann-title").value.trim();
        const type = document.getElementById("ann-type").value;
        const period = document.getElementById("ann-period").value.trim();
        const summary = document.getElementById("ann-summary").value.trim();
        const body = document.getElementById("ann-body").value.trim();

        if (!title || !type || !summary || !body) {
            annFeedback.textContent = "Lengkapi judul, jenis, ringkasan, dan isi pengumuman.";
            annFeedback.className = "feedback-msg error";
            return;
        }

        const nextId = announcements.length > 0 ? Math.max(...announcements.map(a => Number(a.id) || 0)) + 1 : 1;
        const todayStr = new Date().toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        announcements.unshift({
            id: nextId,
            title,
            type,
            period,
            date: todayStr,
            author: currentUser.name,
            summary,
            body
        });

        saveAnnouncements();
        addAnnouncementForm.reset();
        renderAnnouncements();
        renderSidebarAnnouncements();

        annFeedback.textContent = "Pengumuman resmi berhasil dipublikasikan.";
        annFeedback.className = "feedback-msg success";
    });
}

// Render Sidebar Populer
function renderPopular() {
    const list = document.getElementById("popular-list");
    if (!list) return;

    const popularNews = articles.filter(item => item.popular);
    list.innerHTML = "";

    if (popularNews.length === 0) {
        list.innerHTML = "<li>Belum ada berita terpopuler.</li>";
        return;
    }

    popularNews.forEach(news => {
        const li = document.createElement("li");
        li.textContent = news.title;
        li.onclick = () => openModal(news.id);
        list.appendChild(li);
    });
}

// Pencarian Berita
function searchNews() {
    const keyword = document.getElementById("search-input").value.trim().toLowerCase();

    if (currentView === "Pengumuman") {
        const navButtons = Array.from(document.querySelectorAll(".nav-links button"));
        const allBtn = navButtons.find(btn => btn.textContent.trim().includes("Semua Rubrik"));
        switchView("Semua", allBtn || null);
    }

    if (!keyword) {
        if (currentView === "Semua") renderNews(articles);
        else renderNews(articles.filter(item => item.category === currentView));
        return;
    }

    const filtered = articles.filter(item =>
        item.title.toLowerCase().includes(keyword) ||
        item.content.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword)
    );
    renderNews(filtered);
}

// Menu Edit Berita
function openEditModal(id) {
    if (!getCurrentUser()) {
        openLoginModal("login");
        return;
    }

    const news = articles.find(item => item.id === id);
    if (!news) return;

    const editFeedback = document.getElementById("edit-feedback");
    if (editFeedback) {
        editFeedback.textContent = "";
        editFeedback.className = "feedback-msg";
    }

    document.getElementById("edit-id").value = news.id;
    document.getElementById("edit-title").value = news.title;
    document.getElementById("edit-category").value = news.category;
    document.getElementById("edit-author").value = news.author;
    document.getElementById("edit-image-url").value = news.image;
    document.getElementById("edit-image-file").value = "";
    document.getElementById("edit-content").value = news.content;
    document.getElementById("edit-popular").checked = Boolean(news.popular);
    document.getElementById("edit-headline").checked = Boolean(news.isHeadline);

    document.getElementById("edit-modal").style.display = "block";
}

function closeEditModal() {
    document.getElementById("edit-modal").style.display = "none";
}

const editNewsForm = document.getElementById("edit-news-form");
if (editNewsForm) {
    editNewsForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        if (!getCurrentUser()) {
            closeEditModal();
            openLoginModal("login");
            return;
        }

        const id = Number(document.getElementById("edit-id").value);
        const title = document.getElementById("edit-title").value.trim();
        const category = document.getElementById("edit-category").value;
        const author = document.getElementById("edit-author").value.trim() || "Redaksi Haba Gura";
        const imageUrl = document.getElementById("edit-image-url").value.trim();
        const imageFileInput = document.getElementById("edit-image-file");
        const content = document.getElementById("edit-content").value.trim();
        const popular = document.getElementById("edit-popular").checked;
        const makeHeadline = document.getElementById("edit-headline").checked;
        const editFeedback = document.getElementById("edit-feedback");

        const targetIndex = articles.findIndex(item => item.id === id);
        if (targetIndex === -1) return;

        if (!title || !category || !content) {
            editFeedback.textContent = "Judul, rubrik, dan naskah berita wajib diisi.";
            editFeedback.className = "feedback-msg error";
            return;
        }

        let finalImage = articles[targetIndex].image;
        if (imageFileInput.files && imageFileInput.files[0]) {
            try {
                finalImage = await readFileAsDataUrl(imageFileInput.files[0]);
            } catch {
                editFeedback.textContent = "File gambar gagal dibaca. Gunakan URL atau pilih gambar lain.";
                editFeedback.className = "feedback-msg error";
                return;
            }
        } else if (imageUrl) {
            finalImage = imageUrl;
        }

        if (makeHeadline) {
            articles.forEach(item => {
                item.isHeadline = false;
            });
        }

        articles[targetIndex] = {
            ...articles[targetIndex],
            title,
            category,
            author,
            image: finalImage,
            isHeadline: makeHeadline,
            popular,
            content
        };

        saveArticles();
        refreshAllViews();
        closeEditModal();
        showFeedback(`Berita "${title}" berhasil diperbarui.`, "success");
    });
}

// Hapus Berita
function deleteArticle(id) {
    if (!getCurrentUser()) return;
    articles = articles.filter(item => item.id !== id);
    saveArticles();
    refreshAllViews();
}

function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error("Gagal membaca file."));
        reader.readAsDataURL(file);
    });
}

function showFeedback(message, type) {
    const box = document.getElementById("form-feedback");
    if (!box) return;
    box.textContent = message;
    box.className = `feedback-msg ${type}`;
}

function clearFeedback() {
    const box = document.getElementById("form-feedback");
    if (!box) return;
    box.textContent = "";
    box.className = "feedback-msg";
}

// Tambah Berita Baru
const addNewsForm = document.getElementById("add-news-form");
if (addNewsForm) {
    addNewsForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        clearFeedback();

        const currentUser = getCurrentUser();
        if (!currentUser) {
            openLoginModal("login");
            return;
        }

        const title = document.getElementById("news-title").value.trim();
        const category = document.getElementById("news-category").value;
        const author = document.getElementById("news-author").value.trim() || currentUser.name;
        const imageUrl = document.getElementById("news-image-url").value.trim();
        const imageFileInput = document.getElementById("news-image-file");
        const content = document.getElementById("news-content").value.trim();
        const popular = document.getElementById("news-popular").checked;
        const makeHeadline = document.getElementById("news-headline").checked;

        if (!title || !category || !content) {
            showFeedback("Judul, rubrik, dan naskah berita wajib diisi.", "error");
            return;
        }

        let finalImage = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80";

        if (imageFileInput.files && imageFileInput.files[0]) {
            try {
                finalImage = await readFileAsDataUrl(imageFileInput.files[0]);
            } catch {
                showFeedback("File gambar gagal dibaca. Gunakan URL atau pilih gambar lain.", "error");
                return;
            }
        } else if (imageUrl) {
            finalImage = imageUrl;
        }

        if (makeHeadline) {
            articles.forEach(item => {
                item.isHeadline = false;
            });
        }

        const nextId = articles.length > 0 ? Math.max(...articles.map(a => Number(a.id) || 0)) + 1 : 1;
        const todayStr = new Date().toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        const newArticle = {
            id: nextId,
            title,
            category,
            author,
            date: todayStr,
            image: finalImage,
            isHeadline: makeHeadline,
            popular,
            content
        };

        articles.unshift(newArticle);
        saveArticles();

        const navButtons = Array.from(document.querySelectorAll(".nav-links button"));
        const allBtn = navButtons.find(btn => btn.textContent.trim().includes("Semua Rubrik"));
        switchView("Semua", allBtn || null);

        addNewsForm.reset();
        showFeedback("Artikel baru berhasil diterbitkan ke HABA GURA.", "success");
    });
}

function resetDefaultNews() {
    if (!isAdmin()) return;
    localStorage.removeItem(ARTICLES_KEY);
    localStorage.removeItem(ANNOUNCEMENTS_KEY);
    articles = [...defaultArticles];
    announcements = [...defaultAnnouncements];
    refreshAllViews();
    showFeedback("Daftar berita dan pengumuman dikembalikan ke data awal.", "success");
}

// Modal Baca Berita
function openModal(id) {
    const news = articles.find(item => item.id === id);
    if (!news) return;

    document.getElementById("modal-category").textContent = news.category;
    document.getElementById("modal-title").textContent = news.title;
    document.getElementById("modal-meta").textContent = `Oleh ${news.author} | ${news.date}`;

    const imgEl = document.getElementById("modal-img");
    imgEl.style.display = "block";
    imgEl.src = news.image;

    const paragraphs = news.content
        .split(/\n\s*\n/)
        .filter(p => p.trim().length > 0)
        .map(p => `<p>${escapeHtml(p.trim()).replace(/\n/g, "<br>")}</p>`)
        .join("");

    document.getElementById("modal-body").innerHTML = paragraphs;
    document.getElementById("news-modal").style.display = "block";
}

function closeModal() {
    document.getElementById("news-modal").style.display = "none";
}

window.onclick = function (event) {
    const newsModal = document.getElementById("news-modal");
    const loginModal = document.getElementById("login-modal");
    const editModal = document.getElementById("edit-modal");
    if (event.target === newsModal) newsModal.style.display = "none";
    if (event.target === loginModal) loginModal.style.display = "none";
    if (event.target === editModal) editModal.style.display = "none";
};

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function refreshAllViews() {
    updateAuthUI();
    renderHeadline();
    if (currentView === "Pengumuman") {
        renderAnnouncements();
    } else if (currentView === "Semua") {
        renderNews(articles);
    } else {
        renderNews(articles.filter(item => item.category === currentView));
    }
    renderPopular();
    renderSidebarAnnouncements();
}

// Inisialisasi Awal
refreshAllViews();