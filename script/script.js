document.getElementById('letterForm').addEventListener('submit', e => {
  e.preventDefault();
  const ok = [...e.target.elements].every(el => validate(el));
  if (ok) {
    alert('Письмо готово – Дед Мороз уже в пути!');
    e.target.reset();
    e.target.querySelectorAll('.err').forEach(s => s.remove());
  }
});

function validate(el) {
  const row = el.closest('.form-row') || el.closest('.check-box');
  if (!row) return true;          
  row.querySelector('.err')?.remove();

  let bad = false, txt = '';

  switch (el.name) {
    case 'name':
      bad = !/^[\p{L}]+\s[\p{L}]+$/u.test(el.value.trim());
      txt = 'Введи два слова (Имя Фамилия)';
      break;
    case 'email':
      bad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim());
      txt = 'Введи корректный e-mail';
      break;
    case 'wish':
      bad = el.value.trim().length < 20;
      txt = 'Минимум 20 символов';
      break;
    case 'agree':
      bad = !el.checked;
      txt = 'Подтверди согласие';
      break;
  }
  if (bad) showErr(row, txt);
  return !bad;
}


function showErr(container, text) {
  const s = document.createElement('span');
  s.className = 'err';
  s.textContent = text;
  container.appendChild(s);
}

document.querySelectorAll('#letterForm input, #letterForm textarea').forEach(el =>
  el.addEventListener('input', () => validate(el))
);





document.getElementById('subForm').addEventListener('submit', e => {
  e.preventDefault();                    
  alert('Ты подписан – письмо уже летит к тебе!'); 
  e.target.reset();         
});
