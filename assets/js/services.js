// Services page: category tabs, search, and ?cat= deep links.
function selectServiceCategory(cat) {
  document.querySelectorAll('.srv-tab').forEach(tab => {
    tab.classList.remove('bg-kvm-yellow', 'text-kvm-black');
    tab.classList.add('bg-kvm-card', 'text-gray-300');
  });
  const activeTab = Array.from(document.querySelectorAll('.srv-tab')).find(t =>
    t.getAttribute('onclick').includes(`'${cat}'`)
  );
  if (activeTab) {
    activeTab.classList.remove('bg-kvm-card', 'text-gray-300');
    activeTab.classList.add('bg-kvm-yellow', 'text-kvm-black');
  }

  document.querySelectorAll('.service-category-block').forEach(block => {
    block.classList.toggle('hidden', !(cat === 'all' || block.dataset.cat === cat));
  });
}

function filterServicesList() {
  const query = document.getElementById('service-search').value.toLowerCase().trim();
  selectServiceCategory('all');

  document.querySelectorAll('.service-category-block').forEach(block => {
    let hasVisible = false;
    block.querySelectorAll('.service-item').forEach(item => {
      const match = item.innerText.toLowerCase().includes(query);
      item.classList.toggle('hidden', !match);
      if (match) hasVisible = true;
    });
    block.classList.toggle('hidden', !hasVisible);
  });
}

const initialCat = new URLSearchParams(window.location.search).get('cat');
if (initialCat) selectServiceCategory(initialCat);
