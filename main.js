



// ========== SECTION 1: HEADER ==========
const menuBtn      = document.getElementById('menuBtn');
const menuDropdown = document.getElementById('menuDropdown');
const hamburger    = document.getElementById('hamburger');
const mobileMenu   = document.getElementById('mobileMenu');

// Desktop "Menu" button toggles the dropdown
menuBtn.addEventListener('click', (e) => {
  e.stopPropagation();                    // don't let the document click below close it instantly
  menuDropdown.classList.toggle('open');
});

// Clicking anywhere else closes the dropdown
document.addEventListener('click', () => {
  menuDropdown.classList.remove('open');
});

// Mobile hamburger toggles the slide-down menu
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});


// ========== SECTION 3: GALLERY + OVERVIEW ==========
const shortlistBtn = document.getElementById('shortlistBtn');

// Toggle heart on/off
shortlistBtn.addEventListener('click', () => {
  shortlistBtn.classList.toggle('active');
  const on = shortlistBtn.classList.contains('active');
  shortlistBtn.textContent = on ? '♥ Shortlisted' : '♡ Shortlist';
});

// ========== SECTION 4: AMENITIES ==========
const amenityGrid   = document.getElementById('amenityGrid');
const moreAmenities = document.getElementById('moreAmenities');

moreAmenities.addEventListener('click', () => {
  const open = amenityGrid.classList.toggle('expanded');
  // Show "Show less" when open, "+5" when closed
  moreAmenities.textContent = open ? 'Show less' : '+5';
});

// ========== SECTION 5: DESCRIPTION "SHOW MORE" ==========
const descText = document.getElementById('descText');
const showMore = document.getElementById('showMore');

showMore.addEventListener('click', () => {
  const open = descText.classList.toggle('expanded');
  showMore.textContent = open ? 'Show Less ▴' : 'Show More ▾';
});

// ========== PHOTO VIEWER ==========

// 1. YOUR PHOTOS: replace these URLs with your own images.
//    The first 3 are the real ones from the page; the rest are placeholders.
const base = 'https://images.nobroker.in/images/8aa9a184a1a12f3801a1a19592cd3a3a/8aa9a184a1a12f3801a1a19592cd3a3a_';
const photos = [
  base + '31387_648195_medium.jpg',
  base + '5629_815349_medium.jpg',
  base + '39311_358469_medium.jpg',
  ...Array.from({ length: 10 }, (_, i) => `https://picsum.photos/seed/flat${i}/1000/700`)
];

const viewer      = document.getElementById('viewer');
const viewerImg   = document.getElementById('viewerImg');
const viewerCount = document.getElementById('viewerCount');
const viewerThumbs = document.getElementById('viewerThumbs');
let current = 0;                                   // index of the photo being shown

// 2. BUILD the thumbnail strip once
photos.forEach((src, i) => {
  const thumb = document.createElement('img');
  thumb.src = src;
  thumb.alt = `Photo ${i + 1}`;
  thumb.addEventListener('click', () => show(i));  // click a thumb to jump to it
  viewerThumbs.appendChild(thumb);
});

// 3. SHOW photo number i
function show(i) {
  // The % trick wraps around: after the last photo comes the first, and vice versa
  current = (i + photos.length) % photos.length;

  viewerImg.src = photos[current];
  viewerCount.textContent = `${current + 1} / ${photos.length}`;

  // Highlight the matching thumbnail and scroll it into view
  viewerThumbs.querySelectorAll('img').forEach((t, idx) => {
    t.classList.toggle('active', idx === current);
  });
  viewerThumbs.children[current].scrollIntoView({ inline: 'center', block: 'nearest' });
}

function openViewer(i) {
  show(i);
  viewer.showModal();
}

// 4. WHAT OPENS THE VIEWER
document.getElementById('photoBtn').addEventListener('click', () => openViewer(0));

// Clicking the big photo opens photo 1, the second photo opens 2, and "+10" opens photo 3
const galleryImgs = document.querySelectorAll('.gallery-main > img, .gallery-side img');
galleryImgs.forEach((img, i) => {
  img.style.cursor = 'pointer';
  img.addEventListener('click', () => openViewer(i));
});
document.querySelector('.more-overlay').addEventListener('click', () => openViewer(2));

// 5. ARROWS + CLOSE
document.getElementById('vPrev').addEventListener('click', () => show(current - 1));
document.getElementById('vNext').addEventListener('click', () => show(current + 1));
document.getElementById('viewerClose').addEventListener('click', () => viewer.close());

// 6. KEYBOARD: ← → (Esc is handled by <dialog> itself)
document.addEventListener('keydown', (e) => {
  if (!viewer.open) return;                        // ignore keys when the viewer is closed
  if (e.key === 'ArrowLeft')  show(current - 1);
  if (e.key === 'ArrowRight') show(current + 1);
});

// 7. SWIPE on touch screens
let touchStartX = 0;
viewerImg.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
});
viewerImg.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) show(dx < 0 ? current + 1 : current - 1);  // swipe left = next
});

// ========== POPUP (display only) ==========
const loginModal   = document.getElementById('loginModal');
const modalHeading = document.getElementById('modalHeading');
const modalSubmit  = document.getElementById('modalSubmit');

// Any element with data-modal opens the popup and sets its heading/button text
document.querySelectorAll('[data-modal]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    modalHeading.textContent = trigger.dataset.title;
    modalSubmit.textContent  = trigger.dataset.title;
    loginModal.showModal();
  });
});

// × button closes it
loginModal.querySelector('[data-close]').addEventListener('click', () => loginModal.close());

// Clicking the dark area closes it (the click lands on the <dialog> itself)
loginModal.addEventListener('click', (e) => {
  if (e.target === loginModal) loginModal.close();
});

// The form does nothing: stop it from reloading the page
loginModal.querySelector('form').addEventListener('submit', (e) => e.preventDefault());


// ========== SECTION 7: NEIGHBOURHOOD ==========

// 1. DATA: edit this to change what the list shows.
//    Transit > Bus Stations is from your page. The rest is placeholder.
const hoodData = {
  transit: [
    { icon: '🚌', title: 'Bus Stations', items: [
      ['Veeranapalya', '0.7 km | 8 mins'],
      ['Veerannapalya', '0.7 km | 8 mins'],
      ['Nagavara', '1.4 km | 17 mins'],
      ['L R Bande Bus Stop', '1.2 km | 16 mins'],
      ['APSRTC Bus Stop', '1.9 km | 25 mins'],
    ]},
    { icon: '✈️', title: 'Airport',        items: [['Kempegowda International Airport', '32 km | 55 mins']] },
    { icon: '🚇', title: 'Metro Stations', items: [['Nagawara Metro Station', '1.5 km | 18 mins']] },
    { icon: '🚆', title: 'Train Stations', items: [['Hebbal Railway Station', '4 km | 20 mins']] },
  ],
  essentials: [
    { icon: '🛒', title: 'Supermarkets', items: [['D Mart', '1.1 km | 13 mins'], ['Easy Bazar', '0.9 km | 11 mins'], ['Nandini Store', '0.4 km | 5 mins']] },
    { icon: '🏥', title: 'Hospitals',    items: [['Bangalore Baptist Hospital', '1.6 km | 20 mins'], ['DJ Halli Urban Health Centre', '2.1 km | 26 mins']] },
    { icon: '🏫', title: 'Schools',      items: [['Government High School', '0.8 km | 10 mins'], ['KLAY Prep Schools and DayCare', '1.3 km | 16 mins']] },
  ],
  utility: [
    { icon: '🏧', title: 'ATMs',          items: [['Karnataka Bank ATM', '0.3 km | 4 mins']] },
    { icon: '⛽', title: 'Petrol Pumps',  items: [['Indian Oil Petrol Pump', '1.0 km | 12 mins']] },
    { icon: '🎬', title: 'Entertainment', items: [['PVR Regalia', '2.4 km | 30 mins'], ['Sri Vinayaka Digital 2K Theatre', '2.8 km | 34 mins']] },
  ],
};

const hoodTabs = document.querySelectorAll('.hood-tab');
const hoodList = document.getElementById('hoodList');

// 2. RENDER the groups for one tab. The first group starts open.
function renderHood(tab) {
  hoodList.innerHTML = hoodData[tab].map((g, i) => `
    <div class="hood-group ${i === 0 ? 'open' : ''}">
      <button class="hood-group-head">
        <span>${g.icon} ${g.title}</span>
        <span class="chev">▲</span>
      </button>
      <div class="hood-items">
        ${g.items.map(([name, dist]) => `
          <div class="hood-item">
            <span class="hood-name">${name}</span>
            <span class="hood-dist">${dist}</span>
          </div>`).join('')}
      </div>
    </div>
  `).join('');
}

// 3. TAB CLICKS: highlight the tab and redraw the list
hoodTabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    hoodTabs.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderHood(btn.dataset.tab);
  });
});

// 4. ACCORDION: one listener on the list handles every group (event delegation)
hoodList.addEventListener('click', (e) => {
  const head = e.target.closest('.hood-group-head');
  if (!head) return;                               // click wasn't on a header

  const group  = head.parentElement;
  const wasOpen = group.classList.contains('open');

  // Close all groups, then reopen this one if it was closed
  hoodList.querySelectorAll('.hood-group').forEach((g) => g.classList.remove('open'));
  if (!wasOpen) group.classList.add('open');
});

// 5. GET DIRECTIONS: open Google Maps in a new tab (no API key needed)
document.getElementById('dirBtn').addEventListener('click', () => {
  const from = document.getElementById('dirInput').value.trim();
  if (!from) return;                               // nothing typed, do nothing
  const url = 'https://www.google.com/maps/dir/?api=1'
            + '&origin=' + encodeURIComponent(from)
            + '&destination=13.036822,77.615835';
  window.open(url, '_blank');
});

renderHood('transit');   // show Transit on page load


// ========== LOCATION BUTTON: SCROLL TO MAP ==========
document.querySelectorAll('[data-scroll]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.scroll).scrollIntoView();
  });
});
