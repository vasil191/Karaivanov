const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const form = document.getElementById('quote-form');
form?.addEventListener('submit', (event) => {
  event.preventEvent?.();
  event.preventDefault();

  const data = new FormData(form);
  const subject = encodeURIComponent('Нова заявка от сайта - Караиванов');
  const body = encodeURIComponent(
    `Име: ${data.get('name')}\nТелефон: ${data.get('phone')}\nОт: ${data.get('from')}\nДо: ${data.get('to')}\nУслуга: ${data.get('service')}\nИнформация: ${data.get('message')}`
  );

  const status = form.querySelector('.form-status');
  status.textContent = 'Заявката е подготвена за изпращане…';
  window.location.href = `mailto:vasilkaraivanov7777@gmail.com?subject=${subject}&body=${body}`;

  setTimeout(() => {
    status.textContent = 'Ако имейлът не се отвори, обадете се на 087 983 7160.';
  }, 1000);
});
