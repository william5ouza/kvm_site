// Contact page: quick contact form via Formspree.
async function handleQuickContact(e) {
  e.preventDefault();
  const form = e.currentTarget;
  const btn = document.getElementById('contact-submit-btn');
  const msgEl = document.getElementById('quick-contact-msg');
  const errEl = document.getElementById('quick-contact-err');

  const originalText = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Sending...';
  msgEl.classList.add('hidden');
  errEl.classList.add('hidden');

  try {
    const formData = new FormData(form);
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      msgEl.classList.remove('hidden');
      form.reset();
    } else {
      errEl.textContent = 'Could not send your message. Please try again or email info@kvmbusiness.com.';
      errEl.classList.remove('hidden');
    }
  } catch (err) {
    errEl.textContent = 'Connection error while sending. Please try again or email info@kvmbusiness.com.';
    errEl.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btn.textContent = originalText;
  }
}
