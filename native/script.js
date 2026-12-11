const form = document.querySelector('form');
const savedEmail = localStorage.getItem('loginEmail');

if (savedEmail) {
  document.querySelector('#email').value = savedEmail;
  document.querySelector('#remember').checked = true;
}
function isLoginCorrect(email, password) {
  return email === 'angel@example.com' && password === 'Oblako123';
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const remember = document.querySelector('#remember').checked;
  console.log('Сохранять сессию:', remember);
  const message = document.querySelector('#login-message');
  const email = document.querySelector('#email').value.trim().toLowerCase();
  const password = document.querySelector('#password').value;
  message.className = '';
  void message.offsetWidth;
  if (email === '' || password === '') {
  message.className = 'hint';

  if (email === '') {
    message.textContent = 'Введи электронную почту.';
    document.querySelector('#email').focus();
  } else {
    message.textContent = 'Введи пароль.';
    document.querySelector('#password').focus();
  }

  return;
}
if (password.length < 8) {
  message.className = 'hint';
  message.textContent = 'Пароль должен содержать минимум 8 символов.';
  document.querySelector('#password').focus();
  return;
}
  if (isLoginCorrect(email, password)) {
    message.textContent = 'Заходи, мы тебя ждали!';
    message.className = 'angel';
    if (remember) {
      localStorage.setItem('loginEmail', email);
    } else {
      localStorage.removeItem('loginEmail');
    }
    const wings = document.createElement('span');
    wings.className = 'angel-wings';
    wings.setAttribute('aria-hidden', 'true');
    message.append(wings);
  } else {
    message.textContent = 'Ты что чунгачанга, не помнишь пароль?';
    message.className = 'demon';
    const tail = document.createElement('span');
    tail.className = 'demon-tail';
    tail.setAttribute('aria-hidden', 'true');
    message.append(tail);
  }
});
const passwordInput = document.querySelector('#password');
const togglePassword = document.querySelector('#toggle-password');

togglePassword.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';

  if (isHidden) {
    passwordInput.type = 'text';
    togglePassword.setAttribute('aria-label', 'Скрыть пароль');
  } else {
    passwordInput.type = 'password';
    togglePassword.setAttribute('aria-label', 'Показать пароль');
  }
});