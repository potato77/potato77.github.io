const accessForm = document.querySelector('#projectAccessForm');
const passwordInput = document.querySelector('#projectPassword');
const accessError = document.querySelector('#projectAccessError');

async function previewLocalProjects() {
  if (!['127.0.0.1', 'localhost'].includes(location.hostname)) return;
  const container = document.querySelector('#fundedProjects');
  try {
    const response = await fetch('funded-projects.local.html', { cache: 'no-store' });
    if (!response.ok) throw new Error('Missing local draft');
    container.innerHTML = await response.text();
  } catch {
    container.textContent = '本地科研项目草稿未加载，请检查预览文件。';
  }
}

if (document.documentElement.classList.contains('project-unlocked')) previewLocalProjects();

function unlockProjects() {
  sessionStorage.setItem('projectsAccess', 'granted');
  document.documentElement.classList.replace('project-locked', 'project-unlocked');
  previewLocalProjects();
  document.querySelector('.project-protected a, .project-protected button')?.focus();
}

accessForm.addEventListener('submit', event => {
  event.preventDefault();

  if (passwordInput.value === 'sysu') {
    unlockProjects();
    return;
  }

  accessError.textContent = '密码错误，请重新输入。';
  passwordInput.value = '';
  passwordInput.focus();
});
