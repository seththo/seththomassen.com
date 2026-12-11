// Gallery structure for "all" view
// { section: 'Title' } for section headers
// { file, place, year } — place is the state, or the country when it isn't in the US
// Shown as "New York, 2026". Leave place and year off until labeled.
const NEWEST = [
  'cops-rocksoth.jpg',         // cops on rocks / hikers
  'chairs-skateparkoth.jpg',   // green chairs by skatepark
  'guitar-pondoth.jpg',        // guitar by the pond
  'campfireoth.jpg',           // night campfire
  'mower-gapoth.jpg',         // red mower / graffiti
  'tow-truck-angolaoth.jpg',  // yellow tow truck, Angola NY
  'skatepark-fireoth.jpg',    // night skatepark fire
  'manhattan-lotnyc.jpg',     // skyline from vacant lot
  'graffiti-tunneloth.jpg',   // person in graffiti tunnel
  'rooftop-parknyc.jpg',      // rooftop overlooking park skyline
  '000098000008nyc.jpg',  // Manhattan skyline through fence
  '000098000005nyc.jpg',  // Verrazzano bridge / shoreline
  '000118940023nyc.jpg',  // subway police
  '3771AA011Aroa.jpg',    // train tracks
  '000112080011roa.jpg',  // car at night
];

// Keep these near the top after NEWEST (not lost in the shuffle)
const FEATURED = [
  'R0000971.jpg',         // deer
  'R0000912.jpg',
];

const GALLERY = [
  { section: 'New York City' },
  { file: 'manhattan-lotnyc.jpg', place: 'New York', year: 2026 },
  { file: 'rooftop-parknyc.jpg', place: 'New York', year: 2024 },
  { file: '000098000008nyc.jpg', place: 'New York', year: 2026 },
  { file: '000098000005nyc.jpg', place: 'New York', year: 2026 },
  { file: '000118940023nyc.jpg', place: 'New York', year: 2026 },
  { file: 'R0000657nyc.jpg', place: 'New York', year: 2026 },
  { file: 'newyorkcity2nyc.jpg' },
  { file: '000095240011nyc.jpg', place: 'New York', year: 2025 },
  { file: '000112070005nyc.jpg', place: 'New York', year: 2025 },
  { file: '000194430004nyc.jpg', place: 'New York', year: 2026 },
  { file: '000194430021nyc.jpg', place: 'New York', year: 2026 },
  { file: '000194430024nyc.jpg', place: 'New York', year: 2026 },
  { file: 'R0000663nyc.jpg', place: 'New York', year: 2026 },
  { file: 'R0000680nyc.jpg', place: 'New York', year: 2026 },
  { file: 'R0000751nyc.jpg', place: 'New York', year: 2026 },
  { file: 'R0000759nyc.jpg', place: 'New York', year: 2026 },
  { file: '000309850010nyc.jpg', place: 'New York', year: 2026 },
  { file: '000309850019nyc.jpg', place: 'New York', year: 2026 },

  { section: 'Road Trip' },
  { file: '3771AA011Aroa.jpg', place: 'Maine', year: 2024 },
  { file: '000112080011roa.jpg', place: 'Illinois', year: 2025 },
  { file: '3793AA006roa.jpg', place: 'Wyoming', year: 2025 },
  { file: '3793AA013roa.jpg', place: 'Wyoming', year: 2025 },
  { file: '3793AA015roa.jpg', place: 'Wyoming', year: 2025 },
  { file: '3793AA016roa.jpg', year: 2025 },
  { file: '3793AA017roa.jpg' },
  { file: '3793AA023roa.jpg', year: 2025 },
  { file: '3793AA024roa.jpg', year: 2025 },
  { file: '3793AA025roa.jpg', year: 2025 },
  { file: '3770AA004roa.jpg', place: 'Utah', year: 2025 },
  { file: '3770AA006roa.jpg', place: 'Utah', year: 2025 },
  { file: '3770AA015roa.jpg', place: 'Utah', year: 2025 },
  { file: '3770AA036-2roa.jpg', year: 2025 },
  { file: '3771AA013Aroa.jpg', place: 'Utah', year: 2025 },
  { file: '000112080001roa.jpg' },
  { file: '000112080003roa.jpg' },
  { file: '000112080006roa.jpg', place: 'Minnesota', year: 2025 },
  { file: '000112080007roa.jpg', place: 'Ohio', year: 2025 },
  { file: '000112080009roa.jpg', place: 'Illinois', year: 2025 },

  { section: 'Vietnam' },
  { file: 'hochiminhvie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000040vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000041vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000043vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000044vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000045vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000051vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000054vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000060vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000064vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000065vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000066vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '000068vie.jpg', place: 'Vietnam', year: 2025 },
  { file: '69vie.jpg', place: 'Vietnam', year: 2025 },
  { file: 'DSCN3822vie.jpg', place: 'Vietnam', year: 2025 },

  { break: true },

  { file: 'cops-rocksoth.jpg', place: 'Massachusetts', year: 2023 },
  { file: 'chairs-skateparkoth.jpg', place: 'Massachusetts', year: 2025 },
  { file: 'guitar-pondoth.jpg', place: 'Massachusetts', year: 2024 },
  { file: 'campfireoth.jpg', place: 'Massachusetts', year: 2024 },
  { file: 'mower-gapoth.jpg', place: 'Florida', year: 2023 },
  { file: 'tow-truck-angolaoth.jpg', place: 'Illinois', year: 2023 },
  { file: 'skatepark-fireoth.jpg', place: 'Illinois', year: 2023 },
  { file: 'graffiti-tunneloth.jpg', place: 'Massachusetts', year: 2023 },
  { file: '000259350008oth.jpg', place: 'Massachusetts', year: 2026 },
  { file: 'florida.jpg', place: 'Florida', year: 2024 },
  { file: 'massachusetts.jpg', place: 'Massachusetts', year: 2024 },
  { file: 'massachusetts2.jpg', place: 'Massachusetts', year: 2023 },
  { file: 'newhampshire.jpg', place: 'New Hampshire', year: 2024 },
  { file: 'newhampshire2.jpg', place: 'Massachusetts', year: 2023 },
  { file: 'newhampshire3.jpg', place: 'New Hampshire', year: 2023 },
  { file: 'R0000912.jpg', place: 'New Hampshire', year: 2026 },
  { file: 'R0000971.jpg', place: 'New Jersey', year: 2026 },
  { file: '000052780010.jpg', place: 'New York', year: 2026 },
  { file: '000052780018.jpg', place: 'Massachusetts', year: 2026 },
  { file: '000056460015.jpg', place: 'Massachusetts', year: 2023 },
  { file: '000112080013.jpg', place: 'New Hampshire', year: 2025 },
  { file: '000112080015.jpg', place: 'New Hampshire', year: 2025 },
  { file: '3771AA003A.jpg', place: 'New Hampshire', year: 2025 },
  { file: '3771AA007A.jpg', place: 'New Hampshire', year: 2025 },
  { file: '3771AA012A.jpg', place: 'Massachusetts', year: 2024 },
  { file: 'GO5107008727-R1-023-10.jpg', place: 'Massachusetts', year: 2024 },
  { file: 'IMG_7453.jpg', place: 'Florida', year: 2024 },
  { file: 'IMG_8529.jpg', place: 'Massachusetts', year: 2020 },
];

// Flat list of all photo filenames (for category filtering)
const PHOTOS = GALLERY.filter(item => item.file).map(item => item.file);

let galleryItems = [];
let currentIndex = 0;
let zoom = 1;
let panX = 0;
let panY = 0;
let fitWidth = 0;
let fitHeight = 0;
const MIN_ZOOM = 1;
const MAX_ZOOM = 6;

function init() {
  const photoGrid = document.querySelector('.photo-grid');
  if (!photoGrid) return;

  const category = photoGrid.dataset.category || 'all';
  buildGallery(photoGrid, category);
  galleryItems = Array.from(photoGrid.querySelectorAll('.photo-thumb'));
  bindGallery(photoGrid);
  bindLightboxControls();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

function bindGallery(container) {
  container.addEventListener('click', (e) => {
    const thumb = e.target.closest('.photo-thumb');
    if (!thumb) return;
    openLightbox(thumb.dataset.src, galleryItems.indexOf(thumb));
  });

  document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox?.style.display !== 'flex') return;
    if (e.key === 'Escape') {
      if (zoom > 1.01) setZoom(1);
      else closeLightbox();
      return;
    }
    if (zoom > 1.01) return;
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });
}

function shuffle(array) {
  const items = [...array];
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function photoLabel(item) {
  if (!item) return '';
  const place = (item.place || '').trim();
  const year = item.year ? String(item.year) : '';
  if (place && year) return `${place}, ${year}`;
  return place || year;
}

function appendPhoto(photoGrid, filename) {
  const src = `photos/${filename}?v=2`;
  const galleryItem = GALLERY.find((g) => g.file === filename);
  const label = photoLabel(galleryItem);
  const button = document.createElement('button');
  button.className = 'photo-thumb';
  button.type = 'button';
  button.dataset.src = src;
  if (label) button.dataset.label = label;
  const image = document.createElement('img');
  image.src = src;
  image.alt = label;
  image.loading = 'eager';
  image.decoding = 'async';
  button.appendChild(image);
  if (galleryItem?.place || galleryItem?.year) {
    const meta = document.createElement('span');
    meta.className = 'photo-meta';
    if (galleryItem.place) {
      const place = document.createElement('span');
      place.className = 'photo-meta__place';
      place.textContent = galleryItem.place;
      meta.appendChild(place);
    }
    if (galleryItem.year) {
      const year = document.createElement('span');
      year.className = 'photo-meta__year';
      year.textContent = String(galleryItem.year);
      meta.appendChild(year);
    }
    button.appendChild(meta);
  }
  photoGrid.appendChild(button);
}

function getPhotos(category) {
  if (category === 'vietnam') {
    return PHOTOS.filter((file) => /vie\.(jpe?g|png|webp)$/i.test(file));
  }
  if (category === 'roadtrip') {
    return PHOTOS.filter((file) => /roa\.(jpe?g|png|webp)$/i.test(file));
  }
  if (category === 'nyc') {
    return PHOTOS.filter((file) => /nyc\.(jpe?g|png|webp)$/i.test(file));
  }
  if (category === 'other') {
    // tagged oth + uncategorized (no nyc/roa/vie/oth suffix)
    return PHOTOS.filter((file) =>
      /oth\.(jpe?g|png|webp)$/i.test(file) ||
      !/(nyc|roa|vie|oth)\.(jpe?g|png|webp)$/i.test(file)
    );
  }
  return [...PHOTOS];
}

function buildGallery(photoGrid, category) {
  photoGrid.innerHTML = '';

  if (category === 'all') {
    // First 5: latest PR photos, then featured (e.g. deer), then shuffle the rest once
    const pinned = new Set([...NEWEST, ...FEATURED]);
    const rest = shuffle(PHOTOS.filter((file) => !pinned.has(file)));
    const order = [...NEWEST, ...FEATURED.filter((f) => PHOTOS.includes(f)), ...rest];
    order.forEach((file) => appendPhoto(photoGrid, file));
  } else {
    getPhotos(category).forEach((filename) => appendPhoto(photoGrid, filename));
  }
}

function getLightboxEls() {
  return {
    lightbox: document.getElementById('lightbox'),
    img: document.getElementById('lightbox-image'),
    stage: document.querySelector('.lightbox-stage'),
  };
}

function ensureLightboxChrome() {
  const { lightbox } = getLightboxEls();
  if (!lightbox || lightbox.querySelector('.lightbox-caption')) return;
  const caption = document.createElement('p');
  caption.className = 'lightbox-caption';
  caption.hidden = true;
  lightbox.appendChild(caption);
}

function setLightboxCaption(text) {
  const caption = document.querySelector('.lightbox-caption');
  if (!caption) return;
  caption.textContent = text || '';
  caption.hidden = !text;
}

function measureFitSize() {
  const { img, stage } = getLightboxEls();
  if (!img || !stage || !img.naturalWidth) return;

  const maxW = Math.max(stage.clientWidth - 48, 100);
  const maxH = Math.max(stage.clientHeight - 48, 100);
  const scale = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
  fitWidth = img.naturalWidth * scale;
  fitHeight = img.naturalHeight * scale;
}

function clampPan() {
  if (zoom <= 1.01 || !fitWidth) {
    panX = 0;
    panY = 0;
    return;
  }
  const maxX = Math.max(0, (fitWidth * zoom - fitWidth) / 2);
  const maxY = Math.max(0, (fitHeight * zoom - fitHeight) / 2);
  panX = Math.max(-maxX, Math.min(maxX, panX));
  panY = Math.max(-maxY, Math.min(maxY, panY));
}

function applyZoom() {
  const { img, lightbox } = getLightboxEls();
  if (!img || !lightbox || !fitWidth) return;
  clampPan();
  img.style.width = `${fitWidth}px`;
  img.style.height = `${fitHeight}px`;
  img.style.transform = zoom <= 1.01
    ? ''
    : `translate(${panX}px, ${panY}px) scale(${zoom})`;
  lightbox.classList.toggle('is-zoomed', zoom > 1.01);
}

function setZoom(nextZoom, anchorX, anchorY) {
  const { stage } = getLightboxEls();
  if (!stage || !fitWidth) return;

  const prev = zoom;
  const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, nextZoom));
  if (anchorX != null && anchorY != null && prev > 0) {
    const rect = stage.getBoundingClientRect();
    const cx = anchorX - (rect.left + rect.width / 2);
    const cy = anchorY - (rect.top + rect.height / 2);
    const ratio = next / prev;
    panX = cx - (cx - panX) * ratio;
    panY = cy - (cy - panY) * ratio;
  }
  zoom = next;
  if (zoom <= 1.01) {
    panX = 0;
    panY = 0;
  }
  applyZoom();
}

function openLightbox(imageSrc, index = 0) {
  const { lightbox, img, stage } = getLightboxEls();
  if (!lightbox || !img || !stage) return;

  ensureLightboxChrome();
  currentIndex = index;
  zoom = 1;
  panX = 0;
  panY = 0;
  fitWidth = 0;
  fitHeight = 0;
  img.style.width = '';
  img.style.height = '';
  img.style.transform = '';
  stage.classList.remove('is-dragging');

  const onLoad = () => {
    measureFitSize();
    applyZoom();
  };

  img.onload = onLoad;
  img.src = imageSrc;
  img.alt = galleryItems[index]?.dataset.label || '';
  setLightboxCaption(img.alt);
  lightbox.style.display = 'flex';
  document.body.style.overflow = 'hidden';

  if (img.complete && img.naturalWidth) onLoad();
}

function closeLightbox() {
  const { lightbox, img } = getLightboxEls();
  if (!lightbox) return;
  zoom = 1;
  panX = 0;
  panY = 0;
  if (img) {
    img.onload = null;
    img.style.width = '';
    img.style.height = '';
    img.style.transform = '';
  }
  lightbox.classList.remove('is-zoomed');
  setLightboxCaption('');
  lightbox.style.display = 'none';
  document.body.style.overflow = '';
}

function navigateLightbox(direction) {
  if (!galleryItems.length) return;
  currentIndex = (currentIndex + direction + galleryItems.length) % galleryItems.length;
  openLightbox(galleryItems[currentIndex].dataset.src, currentIndex);
}

function bindLightboxControls() {
  const { lightbox, img, stage } = getLightboxEls();
  if (!lightbox || !img || !stage || lightbox.dataset.zoomBound) return;
  lightbox.dataset.zoomBound = '1';
  ensureLightboxChrome();

  lightbox.addEventListener('wheel', (e) => {
    if (lightbox.style.display !== 'flex') return;
    e.preventDefault();
    const factor = Math.exp(-e.deltaY * 0.0015);
    setZoom(zoom * factor, e.clientX, e.clientY);
  }, { passive: false });

  let lastTouchZoom = 0;

  img.addEventListener('dblclick', (e) => {
    if (Date.now() - lastTouchZoom < 500) return;
    e.preventDefault();
    e.stopPropagation();
    if (zoom > 1.05) setZoom(1);
    else setZoom(2.5, e.clientX, e.clientY);
  });

  let dragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let startPanX = 0;
  let startPanY = 0;
  const pointers = new Set();

  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.close-lightbox')) return;
    pointers.add(e.pointerId);
    if (pointers.size > 1) {
      dragging = false;
      stage.classList.remove('is-dragging');
      return;
    }
    if (zoom <= 1.01 || e.button !== 0) return;
    dragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    startPanX = panX;
    startPanY = panY;
    stage.classList.add('is-dragging');
    stage.setPointerCapture(e.pointerId);
  });

  stage.addEventListener('pointermove', (e) => {
    if (!dragging || pointers.size > 1) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) moved = true;
    panX = startPanX + dx;
    panY = startPanY + dy;
    applyZoom();
  });

  const endDrag = (e) => {
    if (e?.pointerId != null) pointers.delete(e.pointerId);
    dragging = false;
    stage.classList.remove('is-dragging');
  };
  stage.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  img.addEventListener('click', (e) => {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }
  });

  let pinchDist = 0;
  let pinchZoom = 1;
  let lastTap = 0;
  let lastTapX = 0;
  let lastTapY = 0;

  stage.addEventListener('touchstart', (e) => {
    if (e.touches.length === 2) {
      const [a, b] = e.touches;
      pinchDist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      pinchZoom = zoom;
      lastTap = 0;
    }
  }, { passive: true });

  stage.addEventListener('touchmove', (e) => {
    if (e.touches.length !== 2 || !pinchDist) return;
    e.preventDefault();
    const [a, b] = e.touches;
    const dist = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    const midX = (a.clientX + b.clientX) / 2;
    const midY = (a.clientY + b.clientY) / 2;
    setZoom(pinchZoom * (dist / pinchDist), midX, midY);
  }, { passive: false });

  stage.addEventListener('touchend', (e) => {
    if (e.touches.length < 2) pinchDist = 0;
    if (e.touches.length !== 0 || e.changedTouches.length !== 1) return;
    const t = e.changedTouches[0];
    const now = Date.now();
    const closeEnough = Math.hypot(t.clientX - lastTapX, t.clientY - lastTapY) < 28;
    if (lastTap && now - lastTap < 280 && closeEnough) {
      lastTouchZoom = now;
      lastTap = 0;
      if (zoom > 1.05) setZoom(1);
      else setZoom(2.5, t.clientX, t.clientY);
    } else {
      lastTap = now;
      lastTapX = t.clientX;
      lastTapY = t.clientY;
    }
  });

  window.addEventListener('resize', () => {
    if (lightbox.style.display !== 'flex') return;
    measureFitSize();
    applyZoom();
  });
}
