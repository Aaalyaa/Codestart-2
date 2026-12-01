function renderAdminDashboard() {
  const students = demoState.users.filter((user) => user.role === 'Siswa');
  const progressValues = students.map((user, index) =>
    user.id === 1 ? getProgress() : [72, 48, 86][index - 1] || 35
  );
  const average = progressValues.length
    ? Math.round(progressValues.reduce((total, value) => total + value, 0) / progressValues.length)
    : 0;
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = String(value);
  };
  setText('adminUserCount', demoState.users.length);
  setText('adminTutorialCount', demoState.tutorials.length);
  setText('adminProjectCount', demoState.projects.length);
  setText('adminAvgProgress', `${average}%`);
  const progressList = document.getElementById('dashboardProgress');
  if (progressList) progressList.innerHTML = students.slice(0, 4).map((user, index) => {
    const progress = progressValues[index];
    return `<div><div class="d-flex justify-content-between small mb-1"><span class="fw-semibold">${escapeHTML(user.name)}</span><span class="text-primary fw-bold">${progress}%</span></div><div class="report-bar"><span style="width:${progress}%"></span></div></div>`;
  }).join('') || '<p class="text-muted mb-0">Belum ada data progres siswa.</p>';
}

function renderAdminTutorials() {
  const body = document.getElementById('tutorialTableBody');
  if (!body) return;
  const query = document.getElementById('tutorialSearch').value.toLowerCase().trim();
  const category = document.getElementById('tutorialFilter').value;
  const items = demoState.tutorials.filter((item) =>
    (category === 'Semua kategori' || item.category === category) &&
    item.title.toLowerCase().includes(query)
  );
  body.innerHTML = items.length ? items.map((item, index) => `
    <tr><td>${index + 1}</td><td class="fw-semibold">${escapeHTML(item.title)}</td><td>${escapeHTML(item.category)}</td><td>${escapeHTML(item.duration)}</td><td><span class="badge text-bg-success">${escapeHTML(item.status)}</span></td><td><button class="btn btn-sm btn-outline-primary me-1" data-edit-tutorial="${item.id}" aria-label="Edit ${escapeHTML(item.title)}"><i class="bi bi-pencil"></i></button><button class="btn btn-sm btn-outline-danger" data-delete-tutorial="${item.id}" aria-label="Hapus ${escapeHTML(item.title)}"><i class="bi bi-trash"></i></button></td></tr>`).join('')
    : '<tr><td colspan="6" class="text-center text-muted py-4">Tidak ada tutorial yang cocok.</td></tr>';
}

function renderAdminProjects() {
  const body = document.getElementById('adminProjectTable');
  if (!body) return;
  body.innerHTML = demoState.projects.map((project, index) => `
    <tr><td>${index + 1}</td><td class="fw-semibold">${escapeHTML(project.title)}</td><td>${escapeHTML(project.tools)}</td><td>${escapeHTML(project.level)}</td><td><span class="badge text-bg-light">${escapeHTML(project.status)}</span></td><td><button class="btn btn-sm btn-outline-primary me-1" data-edit-project="${project.id}" aria-label="Edit ${escapeHTML(project.title)}"><i class="bi bi-pencil"></i></button><button class="btn btn-sm btn-outline-danger" data-delete-project="${project.id}" aria-label="Hapus ${escapeHTML(project.title)}"><i class="bi bi-trash"></i></button></td></tr>`).join('');
}

function renderAdminUsers() {
  const body = document.getElementById('userTableBody');
  if (!body) return;
  const query = document.getElementById('userSearch').value.toLowerCase().trim();
  const items = demoState.users.filter((user) => `${user.name} ${user.email}`.toLowerCase().includes(query));
  body.innerHTML = items.length ? items.map((user, index) => `
    <tr><td>${index + 1}</td><td class="fw-semibold">${escapeHTML(user.name)}</td><td>${escapeHTML(user.email)}</td><td>${escapeHTML(user.role)}</td><td><span class="badge ${user.status === 'Aktif' ? 'text-bg-success' : 'text-bg-secondary'}">${escapeHTML(user.status)}</span></td><td><button class="btn btn-sm btn-outline-secondary" data-toggle-user="${user.id}">${user.status === 'Aktif' ? 'Nonaktifkan' : 'Aktifkan'}</button></td></tr>`).join('')
    : '<tr><td colspan="6" class="text-center text-muted py-4">Pengguna tidak ditemukan.</td></tr>';
}

function renderProgressReport() {
  const body = document.getElementById('progressReportBody');
  if (!body) return;
  body.innerHTML = demoState.users.filter((user) => user.role === 'Siswa').map((user, index) => {
    const progress = user.id === 1 ? getProgress() : [72, 48, 86][index - 1] || 35;
    return `<tr><td>${index + 1}</td><td class="fw-semibold">${escapeHTML(user.name)}</td><td>${progress}%</td><td><div class="report-bar"><span style="width:${progress}%"></span></div></td><td>${Math.round((progress / 100) * totalLessons)} / ${totalLessons}</td></tr>`;
  }).join('');
  const students = demoState.users.filter((user) => user.role === 'Siswa');
  const progress = students.map((user, index) => user.id === 1 ? getProgress() : [72, 48, 86][index - 1] || 35);
  const average = progress.length ? Math.round(progress.reduce((total, value) => total + value, 0) / progress.length) : 0;
  const averageElement = document.getElementById('reportAverage');
  const completedElement = document.getElementById('reportCompleted');
  if (averageElement) averageElement.textContent = `${average}%`;
  if (completedElement) completedElement.textContent = String(progress.filter((value) => value === 100).length);
}

function downloadProgressCsv() {
  const rows = [['Nama', 'Email', 'Progres (%)', 'Materi selesai']];
  demoState.users.filter((user) => user.role === 'Siswa').forEach((user, index) => {
    const progress = user.id === 1 ? getProgress() : [72, 48, 86][index - 1] || 35;
    rows.push([user.name, user.email, String(progress), `${Math.round((progress / 100) * totalLessons)}/${totalLessons}`]);
  });
  const csv = rows.map((row) => row.map((field) => `"${String(field).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'laporan-progres-codestart.csv';
  link.click();
  URL.revokeObjectURL(url);
}

function setupAdminInteractions() {
  renderAdminDashboard();
  renderAdminTutorials();
  renderAdminProjects();
  renderAdminUsers();
  renderProgressReport();
  const tutorialForm = document.getElementById('newTutorialForm');
  const addTutorialButton = document.getElementById('addTutorialButton');
  if (addTutorialButton) addTutorialButton.addEventListener('click', () => {
    tutorialForm.reset();
    tutorialForm.elements.tutorialId.value = '';
    document.querySelector('#newTutorialModal .modal-title').textContent = 'Tambah tutorial';
  });
  if (tutorialForm) tutorialForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(tutorialForm);
    const tutorialId = Number(tutorialForm.elements.tutorialId.value);
    const tutorial = {
      title: String(data.get('title')).trim(),
      category: String(data.get('category')),
      duration: String(data.get('duration')).trim(),
      level: 'Pemula',
      status: 'Publik'
    };
    if (tutorialId) {
      Object.assign(demoState.tutorials.find((item) => item.id === tutorialId), tutorial);
    } else {
      demoState.tutorials.push({ id: Date.now(), ...tutorial });
    }
    saveDemoState();
    tutorialForm.reset();
    document.querySelector('#newTutorialModal .modal-title').textContent = 'Tambah tutorial';
    renderAdminTutorials();
    renderAdminDashboard();
    window.bootstrap.Modal.getOrCreateInstance(document.getElementById('newTutorialModal')).hide();
  });
  const projectForm = document.getElementById('newProjectForm');
  const addProjectButton = document.getElementById('addProjectButton');
  if (addProjectButton) addProjectButton.addEventListener('click', () => {
    projectForm.reset();
    projectForm.elements.projectId.value = '';
    document.querySelector('#newProjectModal .modal-title').textContent = 'Tambah proyek';
  });
  if (projectForm) projectForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(projectForm);
    const projectId = Number(projectForm.elements.projectId.value);
    const project = {
      title: String(data.get('title')).trim(),
      level: String(data.get('level')),
      tools: String(data.get('tools')).trim(),
      description: String(data.get('description')).trim(),
      status: 'Belum dimulai'
    };
    if (projectId) {
      Object.assign(demoState.projects.find((item) => item.id === projectId), project);
    } else {
      demoState.projects.push({ id: Date.now(), ...project });
    }
    saveDemoState();
    projectForm.reset();
    document.querySelector('#newProjectModal .modal-title').textContent = 'Tambah proyek';
    renderAdminProjects();
    renderAdminDashboard();
    window.bootstrap.Modal.getOrCreateInstance(document.getElementById('newProjectModal')).hide();
  });
  const userSearch = document.getElementById('userSearch');
  const tutorialSearch = document.getElementById('tutorialSearch');
  const tutorialFilter = document.getElementById('tutorialFilter');
  if (userSearch) userSearch.addEventListener('input', renderAdminUsers);
  if (tutorialSearch) tutorialSearch.addEventListener('input', renderAdminTutorials);
  if (tutorialFilter) tutorialFilter.addEventListener('change', renderAdminTutorials);
  document.addEventListener('click', (event) => {
    const deleteTutorial = event.target.closest('[data-delete-tutorial]');
    const deleteProject = event.target.closest('[data-delete-project]');
    const editTutorial = event.target.closest('[data-edit-tutorial]');
    const editProject = event.target.closest('[data-edit-project]');
    const toggleUser = event.target.closest('[data-toggle-user]');
    if (editTutorial) {
      const tutorial = demoState.tutorials.find((item) => item.id === Number(editTutorial.dataset.editTutorial));
      if (tutorial) {
        const form = document.getElementById('newTutorialForm');
        form.elements.tutorialId.value = String(tutorial.id);
        form.elements.title.value = tutorial.title;
        form.elements.category.value = tutorial.category;
        form.elements.duration.value = tutorial.duration;
        document.querySelector('#newTutorialModal .modal-title').textContent = 'Edit tutorial';
        bootstrap.Modal.getOrCreateInstance(document.getElementById('newTutorialModal')).show();
      }
    }
    if (editProject) {
      const project = demoState.projects.find((item) => item.id === Number(editProject.dataset.editProject));
      if (project) {
        const form = document.getElementById('newProjectForm');
        form.elements.projectId.value = String(project.id);
        form.elements.title.value = project.title;
        form.elements.level.value = project.level;
        form.elements.tools.value = project.tools;
        form.elements.description.value = project.description;
        document.querySelector('#newProjectModal .modal-title').textContent = 'Edit proyek';
        bootstrap.Modal.getOrCreateInstance(document.getElementById('newProjectModal')).show();
      }
    }
    if (deleteTutorial && window.confirm('Hapus tutorial ini?')) {
      demoState.tutorials = demoState.tutorials.filter((item) => item.id !== Number(deleteTutorial.dataset.deleteTutorial));
      saveDemoState(); renderAdminTutorials(); renderAdminDashboard();
    }
    if (deleteProject && window.confirm('Hapus proyek ini?')) {
      demoState.projects = demoState.projects.filter((item) => item.id !== Number(deleteProject.dataset.deleteProject));
      saveDemoState(); renderAdminProjects(); renderAdminDashboard();
    }
    if (toggleUser) {
      const user = demoState.users.find((item) => item.id === Number(toggleUser.dataset.toggleUser));
      if (user) user.status = user.status === 'Aktif' ? 'Nonaktif' : 'Aktif';
      saveDemoState(); renderAdminUsers(); renderAdminDashboard(); renderProgressReport();
    }
  });
  const exportButton = document.getElementById('exportReport');
  if (exportButton) exportButton.addEventListener('click', downloadProgressCsv);
  const resetButton = document.getElementById('resetDemo');
  if (resetButton) resetButton.addEventListener('click', () => {
    if (!window.confirm('Kembalikan semua data demo ke kondisi awal?')) return;
    localStorage.removeItem(CODESTART_KEY);
    window.location.reload();
  });
}

document.addEventListener('DOMContentLoaded', setupAdminInteractions);
