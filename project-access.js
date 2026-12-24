const accessForm = document.querySelector('#projectAccessForm');
const passwordInput = document.querySelector('#projectPassword');
const accessError = document.querySelector('#projectAccessError');

function loadProjects() {
  const script = document.createElement('script');
  script.src = 'funded.js?v=10';
  script.onerror = () => { document.querySelector('#fundedProjects').textContent = '项目加载失败，请刷新页面。'; };
  document.body.append(script);
}

if (document.documentElement.classList.contains('project-unlocked')) loadProjects();

function unlockProjects() {
  sessionStorage.setItem('projectsAccess', 'granted');
  document.documentElement.classList.replace('project-locked', 'project-unlocked');
  loadProjects();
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
