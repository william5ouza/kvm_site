// Home page: before & after gallery filter.
function filterGallery(category, evt) {
  document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
    btn.classList.remove('bg-kvm-black', 'text-kvm-yellow');
    btn.classList.add('bg-gray-100', 'text-gray-700');
  });
  if (evt && evt.currentTarget) {
    evt.currentTarget.classList.remove('bg-gray-100', 'text-gray-700');
    evt.currentTarget.classList.add('bg-kvm-black', 'text-kvm-yellow');
  }

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.classList.toggle('hidden', !(category === 'all' || item.dataset.category === category));
  });
}
