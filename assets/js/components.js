// Shared page chrome: header, footer, mobile action bar and privacy modal.
// Edit the HTML below once and it updates on every page.

const SITE_HEADER = `
  <!-- TOP UTILITY BAR (Desktop) -->
  <div class="hidden lg:block bg-kvm-black text-gray-300 text-xs border-b border-neutral-800">
    <div class="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
      <div class="flex items-center space-x-6">
        <span class="flex items-center gap-1.5 text-white font-medium">
          <span class="w-2 h-2 rounded-full bg-kvm-yellow inline-block"></span>
          We Solve Property Problems.
        </span>
        <span class="flex items-center gap-1.5">
          <i data-lucide="map-pin" class="w-3.5 h-3.5 text-kvm-yellow"></i>
          Serving Dublin, Wicklow, Meath & Kildare
        </span>
      </div>
      <div class="flex items-center space-x-6">
        <a href="mailto:info@kvmbusiness.com" class="hover:text-kvm-yellow transition flex items-center gap-1.5">
          <i data-lucide="mail" class="w-3.5 h-3.5 text-kvm-yellow"></i>
          info@kvmbusiness.com
        </a>
        <a href="tel:+353833649106" class="hover:text-kvm-yellow transition flex items-center gap-1.5 font-semibold text-white">
          <i data-lucide="phone" class="w-3.5 h-3.5 text-kvm-yellow"></i>
          +353 83 364 9106
        </a>
      </div>
    </div>
  </div>

  <!-- STICKY MAIN HEADER -->
  <header class="sticky top-0 z-50 bg-kvm-black/95 backdrop-blur-md border-b border-neutral-800 shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-20">

        <!-- CLICKABLE BRAND LOGO (Returns to Home) -->
        <a href="index.html" class="flex items-center gap-3 text-left group focus:outline-none" aria-label="KVM Properties Services Home">
          <div class="flex flex-col">
            <div class="flex items-center">
              <svg class="h-10 sm:h-11 w-auto" viewBox="0 0 210 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 12H33L26 36L48 14C56 8 68 5 82 5C71 9 61 14 52 22L36 36L52 56H35L23 40L19 56H5L18 12Z" fill="#FFC700"/>
                <path d="M29 29C45 14 68 6 95 6C77 10 59 17 44 29H29Z" fill="#F97316"/>
                <path d="M62 24H76L81 44L95 24H109L86 56H72L62 24Z" fill="#FFC700"/>
                <path d="M113 24H126L124 29C128 25 133 23 139 23C145 23 149 25 151 30C156 25 161 23 168 23C177 23 182 28 180 38L176 56H162L166 39C167 35 165 33 161 33C157 33 153 35 152 40L148 56H134L138 39C139 35 137 33 133 33C129 33 125 35 124 40L120 56H106L113 24Z" fill="#FFC700"/>
              </svg>
            </div>
            <span class="text-[9px] sm:text-[10px] font-bold tracking-[0.22em] text-white uppercase -mt-1 pl-1 group-hover:text-kvm-yellow transition">
              Residential & Commercial Maintenance
            </span>
          </div>
        </a>

        <!-- DESKTOP NAVIGATION -->
        <nav class="hidden xl:flex items-center space-x-1">
          <a href="index.html" data-nav="home" class="nav-link px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-kvm-yellow transition">Home</a>
          <a href="about.html" data-nav="about" class="nav-link px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-kvm-yellow transition">About</a>
          <a href="services.html" data-nav="services" class="nav-link px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-kvm-yellow transition">Services</a>
          <a href="residential.html" data-nav="residential" class="nav-link px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-kvm-yellow transition">Residential</a>
          <a href="commercial.html" data-nav="commercial" class="nav-link px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-kvm-yellow transition">Commercial</a>
          <a href="areas.html" data-nav="areas" class="nav-link px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-kvm-yellow transition">Service Areas</a>
          <a href="contact.html" data-nav="contact" class="nav-link px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-kvm-yellow transition">Contact</a>
        </nav>

        <!-- DESKTOP CTA BUTTON -->
        <div class="hidden sm:flex items-center gap-3">
          <a href="quote.html" class="bg-kvm-yellow hover:bg-kvm-yellowHover text-kvm-black font-display font-bold text-sm px-5 py-2.5 rounded-lg shadow-md hover:shadow-lg transition transform active:scale-95 flex items-center gap-2">
            <span>Get a Free Quote</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </a>
        </div>

        <!-- MOBILE MENU HAMBURGER -->
        <div class="flex items-center gap-2 xl:hidden">
          <a href="quote.html" class="sm:hidden bg-kvm-yellow text-kvm-black font-bold text-xs px-3.5 py-2 rounded-lg">
            Free Quote
          </a>
          <button id="mobile-menu-btn" onclick="toggleMobileMenu()" class="p-2.5 rounded-lg text-gray-200 hover:text-kvm-yellow hover:bg-neutral-900 focus:outline-none" aria-label="Toggle Menu">
            <i data-lucide="menu" class="w-6 h-6"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- MOBILE NAVIGATION DRAWER -->
    <div id="mobile-menu" class="hidden xl:hidden bg-kvm-dark border-t border-neutral-800 px-4 pt-3 pb-6 space-y-1 shadow-2xl">
      <a href="index.html" class="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-white hover:bg-neutral-800 hover:text-kvm-yellow">Home</a>
      <a href="about.html" class="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:bg-neutral-800 hover:text-kvm-yellow">About Us & KVM Standard</a>
      <a href="services.html" class="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:bg-neutral-800 hover:text-kvm-yellow">All Services</a>
      <a href="residential.html" class="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:bg-neutral-800 hover:text-kvm-yellow">Residential Maintenance</a>
      <a href="commercial.html" class="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:bg-neutral-800 hover:text-kvm-yellow">Commercial & Property Managers</a>
      <a href="areas.html" class="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:bg-neutral-800 hover:text-kvm-yellow">Service Areas (Dublin, Wicklow, Meath, Kildare)</a>
      <a href="contact.html" class="block w-full text-left px-4 py-3 rounded-lg text-base font-medium text-gray-300 hover:bg-neutral-800 hover:text-kvm-yellow">Contact</a>
      <div class="pt-3 px-2">
        <a href="quote.html" class="w-full bg-kvm-yellow text-kvm-black font-display font-bold py-3.5 rounded-lg text-center shadow">
          Get a Free Quote
        </a>
      </div>
    </div>
  </header>
`;

const SITE_FOOTER = `
  <footer class="bg-kvm-black text-gray-400 border-t border-neutral-800">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        <div>
          <a href="index.html" class="text-left focus:outline-none mb-4 block">
            <span class="font-display font-extrabold text-2xl tracking-tight text-kvm-yellow italic">Kvm</span>
            <span class="font-display font-extrabold text-base tracking-wider text-white ml-1">PROPERTIES SERVICES</span>
            <span class="block text-[10px] tracking-[0.2em] text-gray-400 uppercase mt-0.5">Residential & Commercial Maintenance</span>
          </a>
          <p class="text-sm text-gray-400 leading-relaxed mb-4">
            We Solve Property Problems. Practical solutions, professional workmanship, and dependable maintenance across Dublin, Wicklow, Meath, and Kildare.
          </p>
          <div class="inline-flex items-center gap-1.5 text-xs font-bold text-kvm-yellow">
            <i data-lucide="star" class="w-4 h-4 fill-kvm-yellow"></i>
            <span>5.0 Rating (<span data-review-count>22</span> Five-Star Google Reviews)</span>
          </div>
        </div>

        <div>
          <h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Company</h4>
          <ul class="space-y-2.5 text-sm">
            <li><a href="index.html" class="hover:text-kvm-yellow transition">Home</a></li>
            <li><a href="about.html" class="hover:text-kvm-yellow transition">About Us & KVM Standard</a></li>
            <li><a href="services.html" class="hover:text-kvm-yellow transition">All Services</a></li>
            <li><a href="residential.html" class="hover:text-kvm-yellow transition">Residential Services</a></li>
            <li><a href="commercial.html" class="hover:text-kvm-yellow transition">Commercial & KVM Care</a></li>
            <li><a href="quote.html" class="hover:text-kvm-yellow transition text-kvm-yellow font-semibold">Get a Free Quote</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Service Areas</h4>
          <ul class="space-y-2.5 text-sm">
            <li><a href="areas.html#area-dublin" class="hover:text-kvm-yellow transition">Property Maintenance Dublin</a></li>
            <li><a href="areas.html#area-wicklow" class="hover:text-kvm-yellow transition">Property Maintenance Wicklow</a></li>
            <li><a href="areas.html#area-meath" class="hover:text-kvm-yellow transition">Property Maintenance Meath</a></li>
            <li><a href="areas.html#area-kildare" class="hover:text-kvm-yellow transition">Property Maintenance Kildare</a></li>
          </ul>
        </div>

        <div>
          <h4 class="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact</h4>
          <ul class="space-y-2.5 text-sm">
            <li class="flex items-center gap-2"><i data-lucide="phone" class="w-4 h-4 text-kvm-yellow"></i> <a href="tel:+353833649106" class="hover:text-white">+353 83 364 9106</a></li>
            <li class="flex items-center gap-2"><i data-lucide="mail" class="w-4 h-4 text-kvm-yellow"></i> <a href="mailto:info@kvmbusiness.com" class="hover:text-white">info@kvmbusiness.com</a></li>
            <li class="flex items-center gap-2"><i data-lucide="globe" class="w-4 h-4 text-kvm-yellow"></i> <span>kvmbusiness.com</span></li>
          </ul>
          <div class="mt-5 pt-4 border-t border-neutral-800 flex gap-4 text-xs">
            <button onclick="openPrivacyModal()" class="hover:text-kvm-yellow underline">Privacy & GDPR Policy</button>
            <button onclick="openPrivacyModal()" class="hover:text-kvm-yellow underline">Cookie Notice</button>
          </div>
        </div>

      </div>

      <div class="mt-12 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <p>&copy; 2026 KVM Properties Services (kvmbusiness.com). All rights reserved. Practical Solutions. Professional Results.</p>
        <p>Serving Residential & Commercial Properties in Ireland.</p>
      </div>
    </div>
  </footer>
`;

const SITE_EXTRAS = `
  <!-- ===================================================================== -->
  <div class="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-kvm-black/95 backdrop-blur-md border-t border-neutral-800 px-3 py-2.5 grid grid-cols-3 gap-2 shadow-2xl">
    <a href="tel:+353833649106" class="flex items-center justify-center gap-1.5 bg-neutral-800 text-white font-bold text-xs py-2.5 rounded-xl">
      <i data-lucide="phone" class="w-4 h-4 text-kvm-yellow"></i>
      <span>Call Now</span>
    </a>
    <a href="https://wa.me/353833649106" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-1.5 bg-green-600 text-white font-bold text-xs py-2.5 rounded-xl">
      <i data-lucide="message-circle" class="w-4 h-4"></i>
      <span>WhatsApp</span>
    </a>
    <a href="quote.html" class="flex items-center justify-center gap-1 bg-kvm-yellow text-kvm-black font-extrabold text-xs py-2.5 rounded-xl">
      <span>Free Quote</span>
    </a>
  </div>

  <!-- ===================================================================== -->
  <div id="privacy-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
    <div class="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-xl font-extrabold text-kvm-black">Privacy & GDPR Notice</h3>
        <button onclick="closePrivacyModal()" class="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div class="text-sm text-gray-600 space-y-3 leading-relaxed max-h-80 overflow-y-auto pr-1">
        <p>
          <strong>Data Controller:</strong> KVM Properties Services (kvmbusiness.com), operating across Dublin, Wicklow, Meath, and Kildare, Ireland.
        </p>
        <p>
          <strong>How We Use Your Information:</strong> When you submit a quote request or contact form, we collect your name, phone number, email address, property location/Eircode, job description, and any photos you voluntarily upload. This data is used strictly to assess your maintenance request, provide an accurate quotation, and schedule service delivery.
        </p>
        <p>
          <strong>Your Rights Under GDPR:</strong> You have the right to request access to, correction of, or deletion of your personal data at any time by emailing <a href="mailto:info@kvmbusiness.com" class="text-kvm-orange font-semibold underline">info@kvmbusiness.com</a>. We never sell or share your personal details with third-party marketers.
        </p>
      </div>
      <div class="mt-6 text-right">
        <button onclick="closePrivacyModal()" class="bg-kvm-black text-white font-bold text-sm px-6 py-2.5 rounded-xl hover:bg-neutral-800">
          Close
        </button>
      </div>
    </div>
  </div>
`;

document.getElementById('site-header').innerHTML = SITE_HEADER;
document.getElementById('site-footer').innerHTML = SITE_FOOTER;
document.getElementById('site-extras').innerHTML = SITE_EXTRAS;
