const lessonTitles = [
  'Mengenal Struktur HTML', 'Teks, Heading, dan Tautan', 'Gambar dan Daftar HTML', 'Membuat Formulir',
  'Selector dan Warna CSS', 'Box Model CSS', 'Layout dengan Flexbox', 'Desain Responsif',
  'Variabel dan Tipe Data', 'Kondisi dan Perulangan', 'Fungsi dan Array', 'DOM dan Event Klik'
];

function markLessonComplete(id) {
  if (!demoState.completedLessons.includes(id)) {
    demoState.completedLessons.push(id);
    saveDemoState();
  }
  window.location.href = 'learning-path.html';
}

function renderLessons() {
  const list = document.getElementById('lessonList');
  if (!list) return;
  list.innerHTML = lessonTitles.map((title, index) => {
    const id = index + 1;
    const tutorial = demoState.tutorials.find((item) => item.id === id);
    if (!tutorial) return '';
    const done = demoState.completedLessons.includes(id);
    const category = tutorial.category;
    return `<article class="lesson-row ${done ? 'is-complete' : ''} p-3 d-flex align-items-center justify-content-between gap-3">
      <div class="d-flex align-items-center gap-3 min-w-0">
        <span class="icon-tile flex-shrink-0">${done ? '<i class="bi bi-check-lg text-success"></i>' : `<span class="fw-bold">${String(id).padStart(2, '0')}</span>`}</span>
        <div class="min-w-0"><span class="tag mb-1">${escapeHTML(category)}</span><div class="fw-semibold">${escapeHTML(tutorial.title || title)}</div><small class="text-muted">Materi pemula · ${escapeHTML(tutorial.duration || '10–20 menit')}</small></div>
      </div>
      <a class="btn btn-sm ${done ? 'btn-outline-success' : 'btn-primary'} flex-shrink-0" href="tutorial-detail.html?id=${id}">${done ? 'Ulangi' : 'Belajar'} <i class="bi bi-arrow-right"></i></a>
    </article>`;
  }).join('');
}

function renderTutorialCards() {
  const container = document.getElementById('tutorialCards');
  if (!container) return;
  const tutorials = demoState.tutorials.filter((tutorial) => tutorial.status === 'Publik');
  container.innerHTML = tutorials.length ? tutorials.map((tutorial) => {
    const icon = tutorial.category === 'HTML' ? 'bi-filetype-html' : tutorial.category === 'CSS' ? 'bi-palette' : 'bi-braces';
    const completed = demoState.completedLessons.includes(tutorial.id);
    return `<div class="col-md-6 col-xl-4"><a class="surface-card hover-card p-4 d-block h-100 text-decoration-none text-reset" href="tutorial-detail.html?id=${encodeURIComponent(tutorial.id)}">
      <div class="d-flex justify-content-between mb-3"><span class="icon-tile"><i class="bi ${icon}"></i></span><span class="tag">${escapeHTML(tutorial.category)}</span></div>
      <h2 class="h5 fw-bold">${escapeHTML(tutorial.title)}</h2><p class="text-muted small">${escapeHTML(tutorial.duration)} · ${escapeHTML(tutorial.level || 'Pemula')}</p>
      <span class="small fw-semibold ${completed ? 'text-success' : 'text-primary'}">${completed ? 'Materi selesai' : 'Buka materi'} <i class="bi bi-arrow-right"></i></span>
    </a></div>`;
  }).join('') : '<div class="col-12"><div class="empty-state surface-card">Belum ada tutorial yang dipublikasikan.</div></div>';
}

function loadLessonDetail() {
  const titleEl = document.getElementById('lessonTitle');
  if (!titleEl) return;
  const id = Number(new URLSearchParams(window.location.search).get('id')) || 1;
  const tutorial = demoState.tutorials.find((item) => item.id === id);
  const title = tutorial && (tutorial.title || lessonTitles[id - 1]);
  if (!tutorial || !title) {
    titleEl.textContent = 'Materi tidak ditemukan';
    document.getElementById('lessonContent').textContent = 'Pilih materi dari jalur belajar untuk melanjutkan.';
    return;
  }
  titleEl.textContent = title;
  document.getElementById('lessonCategory').textContent = tutorial.category;
  document.getElementById('lessonContent').textContent = `${title} adalah bagian dari fondasi pengembangan web. Pelajari konsepnya, amati contoh kode, lalu coba ubah nilainya untuk melihat bagaimana hasilnya berubah.`;
  document.getElementById('lessonCode').textContent = tutorial.category === 'HTML'
    ? '<!doctype html>\\n<html lang="id">\\n  <body>\\n    <h1>Halo, dunia!</h1>\\n  </body>\\n</html>'
    : tutorial.category === 'CSS' ? '.kartu {\\n  padding: 1rem;\\n  color: #2563eb;\\n  border-radius: 12px;\\n}' : 'const pesan = "Halo, CodeStart!";\\nconsole.log(pesan);';
  const completeButton = document.getElementById('completeLesson');
  completeButton.textContent = demoState.completedLessons.includes(id) ? 'Materi sudah selesai' : 'Tandai selesai';
  completeButton.disabled = demoState.completedLessons.includes(id);
  completeButton.addEventListener('click', () => markLessonComplete(id));
}

function renderProjectCards() {
  const container = document.getElementById('projectCards');
  if (!container) return;
  container.innerHTML = demoState.projects.map((project) => `
    <div class="col-md-6 col-xl-4"><article class="surface-card hover-card h-100 p-4 d-flex flex-column">
      <div class="d-flex justify-content-between mb-3"><span class="icon-tile"><i class="bi bi-window-stack"></i></span><span class="tag">${escapeHTML(project.level)}</span></div>
      <h3 class="h5 fw-bold">${escapeHTML(project.title)}</h3><p class="text-muted">${escapeHTML(project.description)}</p>
      <div class="mt-auto d-flex justify-content-between align-items-center"><small class="text-muted">${escapeHTML(project.tools)}</small><a class="btn btn-sm btn-outline-primary" href="project-detail.html?id=${project.id}">Lihat detail</a></div>
    </article></div>`).join('');
}

function loadProjectDetail() {
  const title = document.getElementById('projectTitle');
  if (!title) return;
  const id = Number(new URLSearchParams(window.location.search).get('id')) || 1;
  const project = demoState.projects.find((item) => item.id === id);
  if (!project) {
    title.textContent = 'Proyek tidak ditemukan';
    return;
  }
  title.textContent = project.title;
  document.getElementById('projectDescription').textContent = project.description;
  document.getElementById('projectTools').textContent = project.tools;
  document.getElementById('projectLevel').textContent = project.level;
  const form = document.getElementById('projectSubmission');
  const savedLink = localStorage.getItem(`codestart_project_${id}`) || '';
  form.elements.projectUrl.value = savedLink;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    localStorage.setItem(`codestart_project_${id}`, form.elements.projectUrl.value.trim());
    window.alert('Tautan proyek berhasil disimpan di browser ini.');
  });
}

function renderForumTopics() {
  const container = document.getElementById('forumTopics');
  if (!container) return;
  const search = document.getElementById('forumSearch').value.toLowerCase().trim();
  const category = document.getElementById('forumCategory').value;
  const topics = demoState.forumTopics.filter((topic) =>
    (category === 'Semua kategori' || topic.category === category) &&
    `${topic.title} ${topic.author}`.toLowerCase().includes(search)
  );
  container.innerHTML = topics.length ? topics.map((topic) => `
    <article class="surface-card forum-topic p-3 p-md-4 mb-3">
      <div class="d-flex justify-content-between gap-3"><div><span class="tag mb-2">${escapeHTML(topic.category)}</span><h2 class="h5 fw-bold">${escapeHTML(topic.title)}</h2><small class="text-muted">oleh ${escapeHTML(topic.author)} · ${escapeHTML(topic.time)}</small></div><span class="text-muted small flex-shrink-0"><i class="bi bi-chat"></i> ${topic.replies}</span></div>
    </article>`).join('') : '<div class="empty-state surface-card">Belum ada topik yang cocok.</div>';
}

function setupUserInteractions() {
  renderLessons();
  renderTutorialCards();
  loadLessonDetail();
  renderProjectCards();
  loadProjectDetail();
  renderForumTopics();
  const completedCount = document.getElementById('completedLessonCount');
  if (completedCount) completedCount.textContent = String(demoState.completedLessons.length);
  const certificateButton = document.getElementById('printCertificate');
  if (certificateButton) {
    certificateButton.disabled = demoState.completedLessons.length < totalLessons;
    if (certificateButton.disabled) certificateButton.title = 'Selesaikan seluruh materi untuk membuka sertifikat.';
  }
  const search = document.getElementById('forumSearch');
  const category = document.getElementById('forumCategory');
  if (search) search.addEventListener('input', renderForumTopics);
  if (category) category.addEventListener('change', renderForumTopics);
  const newTopicForm = document.getElementById('newTopicForm');
  if (newTopicForm) newTopicForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(newTopicForm);
    demoState.forumTopics.unshift({
      id: Date.now(),
      title: String(data.get('title')).trim(),
      category: String(data.get('category')),
      author: demoState.profile.name,
      replies: 0,
      time: 'Baru saja'
    });
    saveDemoState();
    newTopicForm.reset();
    renderForumTopics();
    bootstrap.Modal.getOrCreateInstance(document.getElementById('newTopicModal')).hide();
  });
  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.elements.name.value = demoState.profile.name;
    profileForm.elements.email.value = demoState.profile.email;
    profileForm.elements.focus.value = demoState.profile.focus;
    profileForm.addEventListener('submit', (event) => {
      event.preventDefault();
      demoState.profile = {
        name: profileForm.elements.name.value.trim(),
        email: profileForm.elements.email.value.trim(),
        focus: profileForm.elements.focus.value
      };
      saveDemoState();
      window.alert('Profil berhasil disimpan.');
      window.location.reload();
    });
  }
}

document.addEventListener('DOMContentLoaded', setupUserInteractions);
