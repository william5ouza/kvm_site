// Quote page: prefill from URL (?service= / ?type= / ?location=), photo preview, Formspree submit.
(function prefillFromUrl() {
  const params = new URLSearchParams(window.location.search);

  const service = params.get('service');
  if (service) {
    const select = document.getElementById('q-service');
    const notes = document.getElementById('q-notes');
    let matched = false;
    for (let i = 0; i < select.options.length; i++) {
      if (select.options[i].value.toLowerCase().includes(service.toLowerCase())) {
        select.selectedIndex = i;
        matched = true;
        break;
      }
    }
    if (!matched) {
      select.value = 'Multiple Services';
      notes.value = `Interested in: ${service}`;
    }
  }

  const type = params.get('type');
  if (type) document.getElementById('q-type').value = type;

  const location = params.get('location');
  if (location) document.getElementById('q-location').value = `${location}, Ireland`;
})();

function previewUploadedPhotos(event) {
  const container = document.getElementById('photo-preview-list');
  container.innerHTML = '';
  const files = Array.from(event.target.files).slice(0, 5);
  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      const thumb = document.createElement('div');
      thumb.className = 'relative w-20 h-20 rounded-xl overflow-hidden border border-gray-300 shadow-sm';
      thumb.innerHTML = `<img src="${e.target.result}" alt="${file.name}" class="w-full h-full object-cover" />`;
      container.appendChild(thumb);
    };
    reader.readAsDataURL(file);
  });
}

async function handleQuoteSubmit(e) {
  e.preventDefault();
  const form = e.currentTarget;
  const submitBtn = document.getElementById('quote-submit-btn');
  const statusEl = document.getElementById('quote-form-status');
  const name = document.getElementById('q-name').value.trim();
  const service = document.getElementById('q-service').value;

  const originalBtnHtml = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.classList.add('opacity-70', 'cursor-not-allowed');
  submitBtn.innerHTML = '<span>Sending Request...</span>';
  statusEl.classList.add('hidden');

  try {
    const formData = new FormData(form);
    formData.set('_subject', `New Quote Request from ${name || 'Website Visitor'} — KVM Properties Services`);

    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      document.getElementById('conf-name').innerText = name;
      document.getElementById('conf-service').innerText = service;
      document.getElementById('quote-form-wrapper').classList.add('hidden');
      document.getElementById('quote-confirmation').classList.remove('hidden');
      window.scrollTo({ top: 150, behavior: 'smooth' });
    } else {
      const data = await response.json().catch(() => ({}));
      const errMsg = data && Array.isArray(data.errors) && data.errors.length
        ? data.errors.map(err => err.message).join(', ')
        : 'Could not send your request. Please try again or email info@kvmbusiness.com.';
      statusEl.textContent = errMsg;
      statusEl.className = 'mt-3 text-sm font-semibold text-red-600';
    }
  } catch (err) {
    statusEl.textContent = 'Connection error while sending. Please try again or email info@kvmbusiness.com.';
    statusEl.className = 'mt-3 text-sm font-semibold text-red-600';
  } finally {
    submitBtn.disabled = false;
    submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
    submitBtn.innerHTML = originalBtnHtml;
    lucide.createIcons();
  }
}

function resetQuoteForm() {
  document.getElementById('smart-quote-form').reset();
  document.getElementById('photo-preview-list').innerHTML = '';
  document.getElementById('quote-form-status').classList.add('hidden');
  document.getElementById('quote-confirmation').classList.add('hidden');
  document.getElementById('quote-form-wrapper').classList.remove('hidden');
}
