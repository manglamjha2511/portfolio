// 1. Dark / Light Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  themeToggle.textContent = 'Light Mode';
}

themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-mode');
  themeToggle.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
});

// 2. Contact Form Email Validation
const contactForm = document.querySelector('#contact form');
const emailInput = document.getElementById('email');
const errorText = document.getElementById('email-error');
const successText = document.getElementById('form-success');

// Show the inline email error before checking the other required fields.
contactForm.noValidate = true;
contactForm.addEventListener('input', (event) => {
  successText.style.display = 'none';
  if (event.target === emailInput) {
    errorText.style.display = 'none';
  }
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const emailValue = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailValue === '') {
    errorText.textContent = 'Please enter your email address.';
    errorText.style.display = 'block';
    successText.style.display = 'none';
    emailInput.focus();
  } else if (!emailPattern.test(emailValue) || !emailInput.validity.valid) {
    errorText.textContent = 'Please enter a valid email (e.g., name@example.com).';
    errorText.style.display = 'block';
    successText.style.display = 'none';
    emailInput.focus();
  } else {
    errorText.style.display = 'none';
    if (!contactForm.reportValidity()) return;

    successText.textContent = 'Thank you! Your message has been validated.';
    successText.style.display = 'block';
    contactForm.reset();
  }
});

// 3. Back to Top Button (Visible on Scroll)
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
