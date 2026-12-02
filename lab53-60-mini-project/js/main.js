// Contact form: simple client-side validation + confirmation
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.classList.add('was-validated'); return; }
    document.getElementById('formMsg').textContent = 'Thanks! Your message has been recorded (demo).';
    form.reset(); form.classList.remove('was-validated');
  });
}
document.getElementById('year').textContent = new Date().getFullYear();
