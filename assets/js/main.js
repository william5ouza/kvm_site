// Common behaviour for every page.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xkjradpz";

// Reviews: update these two values and every page follows.
// Replace the URL with your Google Business Profile link (Google Maps -> Share -> Copy link,
// or the "Ask for reviews" link from your Business Profile).
const GOOGLE_REVIEWS_URL = "https://www.google.com/search?q=KVM+Properties+Services+Ireland";
const GOOGLE_REVIEW_COUNT = 22;

function applyReviewSettings() {
  document.querySelectorAll('[data-review-count]').forEach(el => { el.textContent = GOOGLE_REVIEW_COUNT; });
  document.querySelectorAll('[data-google-reviews]').forEach(a => { a.href = GOOGLE_REVIEWS_URL; });
}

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
applyReviewSettings();
lucide.createIcons();
