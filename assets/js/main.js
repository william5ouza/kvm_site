// Common behaviour for every page.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkjradpz";

function setActiveNav() {
  const current = document.body.dataset.page;
  document.querySelectorAll('.nav-link').forEach(link => {
    const active = link.dataset.nav === current;
    link.classList.toggle('text-kvm-yellow', active);
    link.classList.toggle('font-bold', active);
    link.classList.toggle('text-gray-300', !active);
  });
}

function toggleMobileMenu() {
  document.getElementById('mobile-menu').classList.toggle('hidden');
}

function openPrivacyModal() {
  document.getElementById('privacy-modal').classList.remove('hidden');
}

function closePrivacyModal() {
  document.getElementById('privacy-modal').classList.add('hidden');
}

setActiveNav();
lucide.createIcons();
