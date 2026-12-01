const CODESTART_KEY = 'codestart_fresh_demo_v1';

const initialDemoState = {
  profile: { name: 'Rizky Pratama', email: 'rizky@example.com', focus: 'Front-End Pemula' },
  completedLessons: [1, 2, 3, 4],
  projects: [
    { id: 1, title: 'Website Profil Pribadi', level: 'Pemula', tools: 'HTML, CSS', description: 'Buat halaman profil sederhana dengan biodata, minat, dan daftar keahlian.', status: 'Belum dimulai' },
    { id: 2, title: 'Landing Page Produk', level: 'Pemula', tools: 'HTML, CSS, Bootstrap', description: 'Rancang halaman promosi produk dengan navigasi, hero, dan kartu fitur.', status: 'Belum dimulai' },
    { id: 3, title: 'To-Do List Interaktif', level: 'Menengah', tools: 'HTML, CSS, JavaScript', description: 'Buat daftar tugas yang bisa ditambah, diselesaikan, dan dihapus.', status: 'Belum dimulai' }
  ],
  tutorials: [
    { id: 1, title: 'Mengenal Struktur HTML', category: 'HTML', level: 'Pemula', duration: '10 menit', status: 'Publik' },
    { id: 2, title: 'Teks, Heading, dan Tautan', category: 'HTML', level: 'Pemula', duration: '12 menit', status: 'Publik' },
    { id: 3, title: 'Gambar dan Daftar HTML', category: 'HTML', level: 'Pemula', duration: '15 menit', status: 'Publik' },
    { id: 4, title: 'Membuat Formulir', category: 'HTML', level: 'Pemula', duration: '15 menit', status: 'Publik' },
    { id: 5, title: 'Selector dan Warna CSS', category: 'CSS', level: 'Pemula', duration: '12 menit', status: 'Publik' },
    { id: 6, title: 'Box Model CSS', category: 'CSS', level: 'Pemula', duration: '15 menit', status: 'Publik' },
    { id: 7, title: 'Layout dengan Flexbox', category: 'CSS', level: 'Pemula', duration: '18 menit', status: 'Publik' },
    { id: 8, title: 'Desain Responsif', category: 'CSS', level: 'Pemula', duration: '20 menit', status: 'Publik' },
    { id: 9, title: 'Variabel dan Tipe Data', category: 'JavaScript', level: 'Pemula', duration: '15 menit', status: 'Publik' },
    { id: 10, title: 'Kondisi dan Perulangan', category: 'JavaScript', level: 'Pemula', duration: '18 menit', status: 'Publik' },
    { id: 11, title: 'Fungsi dan Array', category: 'JavaScript', level: 'Pemula', duration: '18 menit', status: 'Publik' },
    { id: 12, title: 'DOM dan Event Klik', category: 'JavaScript', level: 'Pemula', duration: '20 menit', status: 'Publik' }
  ],
  users: [
    { id: 1, name: 'Rizky Pratama', email: 'rizky@example.com', role: 'Siswa', status: 'Aktif' },
    { id: 2, name: 'Dina Maharani', email: 'dina@example.com', role: 'Siswa', status: 'Aktif' },
    { id: 3, name: 'Fajar Nugroho', email: 'fajar@example.com', role: 'Siswa', status: 'Aktif' },
    { id: 4, name: 'Andi Wijaya', email: 'andi@example.com', role: 'Mentor', status: 'Aktif' }
  ],
  forumTopics: [
    { id: 1, category: 'HTML', title: 'Kapan sebaiknya menggunakan elemen section?', author: 'Dina Maharani', replies: 3, time: '20 menit lalu' },
    { id: 2, category: 'CSS', title: 'Bagaimana membuat layout kartu tetap rapi di mobile?', author: 'Fajar Nugroho', replies: 5, time: '1 jam lalu' },
    { id: 3, category: 'JavaScript', title: 'Apa perbedaan let dan const?', author: 'Nadia Putri', replies: 2, time: 'Kemarin' }
  ]
};

function readDemoState() {
  try {
    const saved = localStorage.getItem(CODESTART_KEY);
    if (!saved) return structuredClone(initialDemoState);
    const parsed = JSON.parse(saved);
    return { ...structuredClone(initialDemoState), ...parsed };
  } catch (error) {
    console.error('Data demo tidak dapat dibaca dari penyimpanan browser.', error);
    return structuredClone(initialDemoState);
  }
}

function saveDemoState() {
  try {
    localStorage.setItem(CODESTART_KEY, JSON.stringify(demoState));
  } catch (error) {
    console.error('Data demo tidak dapat disimpan di browser.', error);
    window.alert('Perubahan tidak dapat disimpan. Periksa pengaturan penyimpanan browser.');
  }
}

const demoState = readDemoState();
const totalLessons = 12;

function getProgress() {
  return Math.round((demoState.completedLessons.length / totalLessons) * 100);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[character]));
}

function renderAppLayout() {
  const body = document.body;
  const layout = body.dataset.layout;
  if (layout === 'home') return;

  const isAdmin = layout === 'admin';
  const currentPage = body.dataset.page;
  const links = isAdmin
    ? [
      ['dashboard', 'Dashboard', 'bi-grid-1x2', 'dashboard.html'],
      ['tutorials', 'Tutorial', 'bi-journals', 'tutorials.html'],
      ['projects', 'Proyek', 'bi-kanban', 'projects.html'],
      ['progress-reports', 'Laporan Progres', 'bi-graph-up-arrow', 'progress-reports.html'],
      ['users', 'Pengguna', 'bi-people', 'users.html']
    ]
    : [
      ['dashboard', 'Dashboard', 'bi-grid-1x2', 'dashboard.html'],
      ['tutorials', 'Tutorial', 'bi-journal-code', 'tutorials.html'],
      ['learning-path', 'Jalur Belajar', 'bi-signpost-2', 'learning-path.html'],
      ['projects', 'Proyek Praktik', 'bi-kanban', 'projects.html'],
      ['forum', 'Forum Diskusi', 'bi-chat-dots', 'forum.html'],
      ['certificates', 'Sertifikat', 'bi-award', 'certificates.html'],
      ['profile', 'Profil Saya', 'bi-person', 'profile.html']
    ];
  const contentMarkup = document.querySelector('[data-page-content]').innerHTML;
  const linksMarkup = links.map(([key, title, icon, file]) => `
    <a class="sidebar-link ${currentPage === key ? 'active' : ''}" href="${file}">
      <i class="bi ${icon}"></i><span>${title}</span>
    </a>`).join('');
  const sidebar = `
    <div class="sidebar-backdrop" id="sidebarBackdrop"></div>
    <div class="app-shell">
      <aside class="app-sidebar" id="appSidebar">
        <a class="d-flex align-items-center gap-2 text-decoration-none mb-4 px-1" href="../../index.html">
          <span class="brand-mark"><i class="bi bi-code-slash"></i></span>
          <span><span class="brand-name d-block">CodeStart</span><small class="text-muted">${isAdmin ? 'Panel Admin' : 'Ruang Belajar'}</small></span>
        </a>
        <div class="sidebar-section-label">${isAdmin ? 'Pengelolaan' : 'Belajar'}</div>
        <nav class="d-grid gap-1">${linksMarkup}</nav>
        <div class="mt-auto pt-3 border-top">
          <a class="sidebar-link" href="../../index.html"><i class="bi bi-house"></i><span>Beranda</span></a>
          <a class="sidebar-link" href="${isAdmin ? '../user/dashboard.html' : '../admin/dashboard.html'}"><i class="bi bi-arrow-left-right"></i><span>Mode ${isAdmin ? 'User' : 'Admin'}</span></a>
        </div>
      </aside>
      <div class="app-main">
        <header class="app-topbar">
          <div class="d-flex align-items-center gap-3">
            <button class="btn btn-light border d-lg-none" id="sidebarToggle" aria-label="Buka navigasi"><i class="bi bi-list fs-5"></i></button>
            <div><div class="fw-bold">${isAdmin ? 'Administrator' : `Halo, ${escapeHTML(demoState.profile.name.split(' ')[0])}`}</div><small class="text-muted">${isAdmin ? 'Kelola platform CodeStart' : 'Semangat belajar hari ini!'}</small></div>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span class="tag hide-mobile"><i class="bi bi-stars"></i> ${isAdmin ? 'Mode demo' : `${getProgress()}% progres`}</span>
            <span class="rounded-circle bg-primary text-white d-grid place-items-center fw-bold" style="width:38px;height:38px">${isAdmin ? 'A' : escapeHTML(demoState.profile.name.charAt(0))}</span>
          </div>
        </header>
        <main class="app-content">${contentMarkup}</main>
      </div>
    </div>`;
  document.body.innerHTML = sidebar;
  const toggle = document.getElementById('sidebarToggle');
  const backdrop = document.getElementById('sidebarBackdrop');
  const appSidebar = document.getElementById('appSidebar');
  const closeSidebar = () => { appSidebar.classList.remove('show'); backdrop.classList.remove('show'); };
  toggle.addEventListener('click', () => { appSidebar.classList.add('show'); backdrop.classList.add('show'); });
  backdrop.addEventListener('click', closeSidebar);
}

document.addEventListener('DOMContentLoaded', () => {
  renderAppLayout();
  document.querySelectorAll('[data-progress-value]').forEach((element) => {
    element.textContent = `${getProgress()}%`;
  });
  document.querySelectorAll('[data-progress-bar]').forEach((element) => {
    element.style.width = `${getProgress()}%`;
    element.setAttribute('aria-valuenow', String(getProgress()));
  });
  document.querySelectorAll('[data-user-name]').forEach((element) => {
    element.textContent = demoState.profile.name;
  });
});
