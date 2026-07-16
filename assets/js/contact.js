(() => {
  const form = document.getElementById('contact-form');
  const errorEl = document.getElementById('cf-error');
  if (!form || !errorEl) return;

  const showError = (msg) => {
    errorEl.textContent = msg;
    errorEl.classList.add('show');
  };

  const clearError = () => {
    errorEl.textContent = '';
    errorEl.classList.remove('show');
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (name) => (form.elements[name] ? form.elements[name].value.trim() : '');

    if (v('website_url')) return; // honeypot
    if (!v('name')) return showError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) return showError('Please enter a valid email address.');
    if (!v('area')) return showError('Please select an area of interest.');
    if (v('message').length < 10) return showError('Please write a short message (at least 10 characters).');

    clearError();
    const body = `Name: ${v('name')}\nEmail: ${v('email')}\nCompany: ${v('company') || '—'}\nArea of interest: ${v('area')}\n\n${v('message')}`;
    window.location.href = `mailto:hello@example.com?subject=${encodeURIComponent('Website enquiry — ' + v('area'))}&body=${encodeURIComponent(body)}`;
  });
})();
