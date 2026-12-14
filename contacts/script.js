document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const msg  = document.getElementById('form-message');
  if (!form || !msg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      msg.textContent = 'Ошибка: заполните все обязательные поля';
      msg.className = 'form-message error';
      return;
    }

    msg.textContent = 'Заявка успешно отправлена';
    msg.className = 'form-message success';

    form.reset();

    setTimeout(() => {
      msg.textContent = '';
      msg.className = 'form-message';
    }, 5000);
  });
});
