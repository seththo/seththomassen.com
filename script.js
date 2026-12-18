// Gallery structure for "all" view
// { section: 'Title' } for section headers
// { file, place, year } — place is the state, or the country when it isn't in the US
// Shown as "New York, 2026". Leave place and year off until labeled.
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

  { file: 'car-crash-commonwealthoth.jpg', place: 'Massachusetts', year: 2023 },
  { file: 'swampfest/bonfire-crowdoth.jpg', place: 'Florida', year: 2024 },
  { file: 'swampfest/mud-railoth.jpg', place: 'Florida', year: 2024 },
  { file: 'hottuboth.jpg', place: 'Massachusetts', year: 2024 },
  { file: 'cops-rocksoth.jpg', place: 'Massachusetts', year: 2023 },
  { file: 'chairs-skateparkoth.jpg', place: 'Massachusetts', year: 2025 },
  { file: 'guitar-pondoth.jpg', place: 'Massachusetts', year: 2024 },
  { file: 'campfireoth.jpg', place: 'Massachusetts', year: 2024 },
  { file: 'swampfest/mower-gapoth.jpg', place: 'Florida', year: 2024 },
  { file: 'tow-truck-angolaoth.jpg', place: 'Illinois', year: 2023 },
  { file: 'skatepark-fireoth.jpg', place: 'Illinois', year: 2023 },
  { file: 'graffiti-tunneloth.jpg', place: 'Massachusetts', year: 2023 },
  { file: '000259350008oth.jpg', place: 'Massachusetts', year: 2026 },
  { file: 'swampfest/florida.jpg', place: 'Florida', year: 2024 },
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
  { file: 'swampfest/IMG_7453.jpg', place: 'Florida', year: 2024 },
  { file: 'IMG_8529.jpg', place: 'Massachusetts', year: 2020 },
];

// Flat list of all photo filenames (for category filtering)
const PHOTOS = GALLERY.filter(item => item.file).map(item => item.file);

let galleryItems = [];
let currentIndex = 0;
let fitWidth = 0;
let fitHeight = 0;
let loupeOn = false;
const LOUPE_ZOOM = 1.5;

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
      if (loupeOn) hideLoupe();
      else closeLightbox();
      return;
    }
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
  const src = `photos/${filename}?v=3`;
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

function photoName(file) {
  return file.split('/').pop();
}

function getPhotos(category) {
  if (category === 'vietnam') {
    return PHOTOS.filter((file) => /vie\.(jpe?g|png|webp)$/i.test(photoName(file)));
  }
  if (category === 'roadtrip') {
    return PHOTOS.filter((file) => /roa\.(jpe?g|png|webp)$/i.test(photoName(file)));
  }
  if (category === 'nyc') {
    return PHOTOS.filter((file) => /nyc\.(jpe?g|png|webp)$/i.test(photoName(file)));
  }
  if (category === 'other') {
    // tagged oth + uncategorized (no nyc/roa/vie/oth suffix); swampfest has its own page
    return PHOTOS.filter((file) => {
      if (file.startsWith('swampfest/')) return false;
      const name = photoName(file);
      return /oth\.(jpe?g|png|webp)$/i.test(name) ||
        !/(nyc|roa|vie|oth)\.(jpe?g|png|webp)$/i.test(name);
    });
  }
  if (category === 'swampfest') {
    return PHOTOS.filter((file) => file.startsWith('swampfest/'));
  }
  return [...PHOTOS];
}

function buildGallery(photoGrid, category) {
  photoGrid.innerHTML = '';
  // Fresh random order on every page load / refresh
  shuffle(getPhotos(category)).forEach((filename) => appendPhoto(photoGrid, filename));
}

function getLightboxEls() {
  return {
    lightbox: document.getElementById('lightbox'),
    img: document.getElementById('lightbox-image'),
    stage: document.querySelector('.lightbox-stage'),
    loupe: document.querySelector('.lightbox-loupe'),
    loupeView: document.querySelector('.lightbox-loupe__view'),
  };
}

function ensureLightboxChrome() {
  const { lightbox, stage } = getLightboxEls();
  if (!lightbox) return;
  if (stage && !stage.querySelector('.lightbox-loupe')) {
    const loupe = document.createElement('div');
    loupe.className = 'lightbox-loupe';
    loupe.hidden = true;
    const view = document.createElement('div');
    view.className = 'lightbox-loupe__view';
    loupe.appendChild(view);
    stage.appendChild(loupe);
  }
  if (!lightbox.querySelector('.lightbox-caption')) {
    const caption = document.createElement('p');
    caption.className = 'lightbox-caption';
    caption.hidden = true;
    lightbox.appendChild(caption);
  }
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

function applyFit() {
  const { img } = getLightboxEls();
  if (!img || !fitWidth) return;
  img.style.width = `${fitWidth}px`;
  img.style.height = `${fitHeight}px`;
}

function moveLoupe(clientX, clientY) {
  const { img, stage, loupe, loupeView } = getLightboxEls();
  if (!img || !stage || !loupe || !loupeView || !fitWidth) return;

  const imgRect = img.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  loupe.style.maxWidth = `${imgRect.width}px`;
  loupe.style.maxHeight = `${imgRect.height}px`;
  const w = loupe.offsetWidth;
  const h = loupe.offsetHeight;
  const x = Math.min(Math.max(clientX - imgRect.left, w / 2), imgRect.width - w / 2);
  const y = Math.min(Math.max(clientY - imgRect.top, h / 2), imgRect.height - h / 2);

  loupe.style.left = `${imgRect.left - stageRect.left + x - w / 2}px`;
  loupe.style.top = `${imgRect.top - stageRect.top + y - h / 2}px`;
  loupeView.style.backgroundSize = `${imgRect.width * LOUPE_ZOOM}px ${imgRect.height * LOUPE_ZOOM}px`;
  loupeView.style.backgroundPosition = `${w / 2 - x * LOUPE_ZOOM}px ${h / 2 - y * LOUPE_ZOOM}px`;
}

function showLoupe(clientX, clientY) {
  const { img, lightbox, loupe, loupeView } = getLightboxEls();
  if (!img || !lightbox || !loupe || !loupeView) return;
  loupeOn = true;
  loupe.hidden = false;
  lightbox.classList.add('is-loupe');
  loupeView.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
  moveLoupe(clientX, clientY);
}

function hideLoupe() {
  const { lightbox, loupe } = getLightboxEls();
  loupeOn = false;
  if (loupe) loupe.hidden = true;
  lightbox?.classList.remove('is-loupe');
}

function openLightbox(imageSrc, index = 0) {
  const { lightbox, img, stage } = getLightboxEls();
  if (!lightbox || !img || !stage) return;

  ensureLightboxChrome();
  currentIndex = index;
  fitWidth = 0;
  fitHeight = 0;
  img.style.width = '';
  img.style.height = '';
  img.style.transform = '';
  hideLoupe();

  const onLoad = () => {
    measureFitSize();
    applyFit();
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
  if (img) {
    img.onload = null;
    img.style.width = '';
    img.style.height = '';
    img.style.transform = '';
  }
  hideLoupe();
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

  stage.addEventListener('click', (e) => {
    if (e.target.closest('.close-lightbox')) return;
    if (loupeOn) hideLoupe();
    else if (e.target === img) showLoupe(e.clientX, e.clientY);
  });

  stage.addEventListener('pointermove', (e) => {
    if (loupeOn) moveLoupe(e.clientX, e.clientY);
  });

  window.addEventListener('resize', () => {
    if (lightbox.style.display !== 'flex') return;
    measureFitSize();
    applyFit();
    hideLoupe();
  });
}
