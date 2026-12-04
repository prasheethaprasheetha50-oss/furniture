// 1. Scroll Reveal Animation
// 1. Scroll Reveal Animation (Repeats Every Time You Scroll Up & Down!)
function revealOnScroll() {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(function (el) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 70 && rect.bottom > 70) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// 2. Stanley-Style Hero Auto-Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');

function showSlide(index) {
  if (!slides.length) return;
  slides.forEach(function (s) {
    s.classList.remove('active');
  });
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}

function nextHeroSlide() {
  showSlide(currentSlide + 1);
}

function prevHeroSlide() {
  showSlide(currentSlide - 1);
}

if (slides.length) {
  setInterval(nextHeroSlide, 2500);
}

// 3. Horizontal Carousel Arrows
function slideLeft(id) {
  const slider = document.getElementById(id);
  if (slider) {
    slider.scrollBy({ left: -300, behavior: 'smooth' });
  }
}

function slideRight(id) {
  const slider = document.getElementById(id);
  if (slider) {
    slider.scrollBy({ left: 300, behavior: 'smooth' });
  }
}

// 4. Header Quote Modal Controls (Fixed WhatsApp Number)
function openQuoteModal(prefill) {
  const modal = document.getElementById('quoteModal');
  if (modal) {
    modal.style.display = 'flex';
    const itemInput = document.getElementById('qItem');
    if (prefill && itemInput) {
      itemInput.value = prefill;
    }
  }
}

function closeQuoteModal() {
  const modal = document.getElementById('quoteModal');
  if (modal) {
    modal.style.display = 'none';
  }
}

function sendQuoteWhatsApp(e) {
  e.preventDefault();
  const name = document.getElementById('qName').value;
  const phone = document.getElementById('qPhone').value;
  const item = document.getElementById('qItem').value;
  const msg = 'Hello Ammaiyappan Furnitures!\nName: ' + name + '\nPhone: ' + phone + '\nQuote Request For: ' + item;
  window.open('https://wa.me/918344667979?text=' + encodeURIComponent(msg), '_blank');
  closeQuoteModal();
}

// 5. Live Interactive Furniture Style Finder (Home Page)
let selectedRoom = 'bedroom';
let selectedMat = 'teak';

const styleDatabase = {
  'bedroom-teak': {
    title: 'Royal Carved Teak Wood King Cot',
    desc: '100% Seasoned Pure Teak • Carved Headboard • 5-Year Warranty',
    img: 'images/cot.jpg',
    cat: 'bedroom'
  },
  'bedroom-steel': {
    title: '2-Door Heavy-Gauge Steel Almirah',
    desc: 'Rust-Proof Powder Coated Steel • Secret Locker & Full Mirror',
    img: 'images/almirah.jpg',
    cat: 'wardrobe'
  },
  'bedroom-cushion': {
    title: 'Luxury Upholstered Cushion Storage Bed',
    desc: 'Plush Tufted Cushion Headboard • Hydraulic Box Storage',
    img: 'images/cot2.jpg',
    cat: 'bedroom'
  },
  'living-teak': {
    title: 'Royal Carved Teak 3+1+1 Sofa Set',
    desc: 'Hand-Carved Pure Teak Wood Frame • Glossy Walnut Finish',
    img: 'images/sofa.jpg',
    cat: 'living'
  },
  'living-steel': {
    title: '3-Door Family Wardrobe & Display Storage',
    desc: 'Heavy-Duty Lockable Doors • Multi-Shelf Living Organizer',
    img: 'images/g7.avif',
    cat: 'wardrobe'
  },
  'living-cushion': {
    title: 'Modern Plush Cushion Living Room Sofa',
    desc: 'High-Density Sag-Free Cushioning • Soft Premium Fabric',
    img: 'images/sofa2.jpg',
    cat: 'living'
  },
  'dining-teak': {
    title: '4-Seater Solid Teak Dining Table Set',
    desc: '100% Seasoned Teak Wood Table • 4 Matching Wooden Chairs',
    img: 'images/g9.jpg',
    cat: 'dining'
  },
  'dining-steel': {
    title: 'Multi-Shelf Crockery & Dining Storage Unit',
    desc: 'Durable Heavy-Duty Frame • Easy-Clean Dining Organizer',
    img: 'images/g8.jpg',
    cat: 'wardrobe'
  },
  'dining-cushion': {
    title: '4-Seater Cushioned Dining Table Set',
    desc: 'Soft Padded Comfort Chairs • Scratch-Resistant Dining Top',
    img: 'images/dining.jpg',
    cat: 'dining'
  },
  'office-teak': {
    title: 'Solid Teak Wood Study & Work Table',
    desc: '100% Seasoned Wood • Smooth Polish Finish for Home Office',
    img: 'images/g3.jpg',
    cat: 'office'
  },
     'office-steel': {
    title: 'Heavy-Gauge Steel Office File & Locker Almirah',
    desc: 'Rust-Proof Steel Cabinet • Secure Document Lockers & Shelves',
    img: 'images/office-steel.jpg',
    cat: 'office'
  },

  'office-cushion': {
    title: 'Plush Cushioned Office & Visitor Lounge Sofa',
    desc: 'High-Density Foam Seat • Comfortable Office Waiting & Study Seating',
    img: 'images/g12.jpg',
    cat: 'living'
  }

};


function updateFinder(type, val, btn) {
  if (type === 'room') {
    selectedRoom = val;
    document.querySelectorAll('.room-btn').forEach(function (b) { b.classList.remove('active'); });
  } else {
    selectedMat = val;
    document.querySelectorAll('.mat-btn').forEach(function (b) { b.classList.remove('active'); });
  }
  btn.classList.add('active');

  const key = selectedRoom + '-' + selectedMat;
  const data = styleDatabase[key] || styleDatabase['bedroom-teak'];
  const card = document.getElementById('liveFinderCard');
  if (card) {
    card.style.opacity = '0.3';
    setTimeout(function () {
      document.getElementById('lfImg').src = data.img;
      document.getElementById('lfTitle').innerText = data.title;
      document.getElementById('lfDesc').innerText = data.desc;
      document.getElementById('lfLink').href = 'furniture.html?cat=' + data.cat;
      card.style.opacity = '1';
    }, 180);
  }
}
// 6. Ashley Furniture Interactive Catalog & Left Side Drawer (For furniture.html)
const subMenus = {
  living: ["All Living Room", "Carved Teak Sofas", "Cushion Sofas", "Lounge & Bamboo Chairs"],
  bedroom: ["All Bedroom", "King Size Teak Cots", "Chest of Drawers"],
  dining: ["All Dining", "4-Seater Dining Sets", "Cane Dining Chairs"],
  wardrobe: ["All Wardrobes", "Steel Almirahs", "Wooden Mirror Wardrobes"],
  pooja: ["All Pooja Mandir", "Carved Mandapam", "Pillared Teak Mandir"],
  office: ["All Office", "Executive Desks", "Solid Wood Study Tables"]
};

const catalogProducts = [
  { id: 1, cat: "bedroom", sub: "King Size Teak Cots", title: "Royal Carved Teak King Cot", imgs: ["images/cot.jpg", "images/g2.jpg", "images/g10.jpg"], desc: "Handcrafted from 100% seasoned pure teak wood with a plush upholstered backrest headboard.", dim: "Length: 78 in (6.5 ft) | Width: 72 in (6 ft) | Headboard: 42 in", spec: "Material: Seasoned Teak Wood | Polish: Matte Natural | Warranty: 5 Years", care: "Wipe gently with a soft dry cotton cloth." },
  { id: 2, cat: "bedroom", sub: "Chest of Drawers", title: "3-Drawer Wooden Chest Organizer", imgs: ["images/g2.jpg", "images/cot.jpg", "images/g6.webp"], desc: "Compact solid wood storage chest with 3 smooth telescopic sliding drawers.", dim: "Height: 36 in | Width: 30 in | Depth: 18 in", spec: "Material: Solid Hardwood | Finish: Honey Oak | Warranty: 3 Years", care: "Clean with dry microfiber cloth." },
  { id: 3, cat: "living", sub: "Carved Teak Sofas", title: "Royal Carved Teak 3+1+1 Sofa Set", imgs: ["images/sofa.jpg", "images/g12.jpg", "images/g4.webp"], desc: "Traditional hand-carved pure teak wood 5-seater living room sofa set.", dim: "3-Seater: 74 x 30 in | Single Chairs: 28 x 30 in", spec: "Material: 100% Pure Teak | Polish: High-Gloss Walnut | Warranty: 5 Years", care: "Dust weekly with a dry cloth." },
  { id: 4, cat: "living", sub: "Cushion Sofas", title: "Modern 3-Seater Plush Cushion Sofa", imgs: ["images/g12.jpg", "images/sofa.jpg", "images/g5.jpg"], desc: "Contemporary teak frame sofa with high-density foam and washable fabric.", dim: "Length: 76 in | Depth: 32 in | Seat Height: 18 in", spec: "Material: Teak Base + 40-Density Foam | Warranty: 3 Years", care: "Vacuum cushions gently; mild hand wash for covers." },
  { id: 5, cat: "living", sub: "Lounge & Bamboo Chairs", title: "Slatted Teak Lounge Easy Chair", imgs: ["images/g4.webp", "images/g5.jpg", "images/g1.jpg"], desc: "Ergonomic angled wooden lounge chair for relaxed reading & verandah seating.", dim: "Height: 38 in | Width: 26 in | Depth: 34 in", spec: "Material: Seasoned Teak Wood | Warranty: 3 Years", care: "Wipe with clean dry cloth." },
  { id: 6, cat: "living", sub: "Lounge & Bamboo Chairs", title: "Handcrafted Bamboo Chair & Table", imgs: ["images/g5.jpg", "images/g4.webp", "images/g1.jpg"], desc: "Treated cane and bamboo accent chair paired with a round coffee table.", dim: "Chair: 32 x 24 in | Table Diameter: 20 in", spec: "Material: Natural Bamboo & Cane | Warranty: 2 Years", care: "Dust with soft brush." },
  { id: 7, cat: "wardrobe", sub: "Steel Almirahs", title: "2-Door Powder Coated Steel Almirah", imgs: ["images/almirah.jpg", "images/g7.avif", "images/g6.webp"], desc: "Heavy-gauge rust-proof steel bero with full mirror, secret locker & shelves.", dim: "Height: 78 in (6.5 ft) | Width: 36 in (3 ft) | Depth: 21 in", spec: "Material: CRCA Heavy Steel | Warranty: 3 Years", care: "Wipe exterior with damp cloth and dry immediately." },
  { id: 8, cat: "wardrobe", sub: "Wooden Mirror Wardrobes", title: "2-Door Wooden Mirror Wardrobe", imgs: ["images/g6.webp", "images/g7.avif", "images/g8.jpg"], desc: "Natural-oak finish wooden wardrobe with center dressing mirror & drawers.", dim: "Height: 78 in | Width: 42 in | Depth: 22 in", spec: "Material: High-Density Engineered Wood | Warranty: 3 Years", care: "Clean mirror with glass cleaner." },
  { id: 9, cat: "wardrobe", sub: "Wooden Mirror Wardrobes", title: "3-Door Teak Finish Family Almirah", imgs: ["images/g7.avif", "images/g8.jpg", "images/almirah.jpg"], desc: "Spacious 3-door wardrobe with hanging rod, shelves & 2 lockable drawers.", dim: "Height: 78 in | Width: 54 in | Depth: 22 in", spec: "Material: Seasoned Hardwood | Warranty: 3 Years", care: "Wipe with soft dry cloth." },
  { id: 10, cat: "dining", sub: "4-Seater Dining Sets", title: "4-Seater Solid Wood Dining Table Set", imgs: ["images/dining.jpg", "images/g9.jpg", "images/g1.jpg"], desc: "Compact family dining table crafted from solid timber with 4 cushioned chairs.", dim: "Table: 48 x 36 in | Chair Height: 36 in", spec: "Material: Solid Wood | Warranty: 3 Years", care: "Use coasters for hot vessels." },
  { id: 11, cat: "dining", sub: "4-Seater Dining Sets", title: "Classic Slat-Back 4-Seater Dining Set", imgs: ["images/g9.jpg", "images/dining.jpg", "images/g3.jpg"], desc: "Timeless vertical slat-back wooden dining chairs with rectangular table.", dim: "Table: 48 x 34 in | 4 Matching Chairs", spec: "Material: Seasoned Hardwood | Warranty: 3 Years", care: "Clean with dry soft cloth." },
  { id: 12, cat: "dining", sub: "Cane Dining Chairs", title: "Woven Rattan & Cane Dining Chairs", imgs: ["images/g1.jpg", "images/dining.jpg", "images/g5.jpg"], desc: "Woven cane backrest dining chairs with solid teak wood legs.", dim: "Height: 35 in | Seat Width: 19 in", spec: "Material: Teak + Rattan Cane | Warranty: 3 Years", care: "Dust cane weave gently." },
  { id: 13, cat: "pooja", sub: "Carved Mandapam", title: "Traditional Carved Om Pooja Mandapam", imgs: ["images/g10.jpg", "images/g11.jpg", "images/cot.jpg"], desc: "Intricately carved wooden pooja cabinet with Om motifs & storage drawer.", dim: "Height: 48 in | Width: 30 in | Depth: 18 in", spec: "Material: Seasoned Teak & Plywood | Warranty: 3 Years", care: "Wipe gently with dry soft cloth." },
  { id: 14, cat: "pooja", sub: "Pillared Teak Mandir", title: "Royal Pillared Teak Pooja Mandir", imgs: ["images/g11.jpg", "images/g10.", "images/sofa.jpg"], desc: "Temple-inspired teak mandir with turned pillars, tray slider & base cabinets.", dim: "Height: 60 in (5 ft) | Width: 36 in (3 ft) | Depth: 20 in", spec: "Material: 100% Seasoned Teak | Warranty: 5 Years", care: "Clean with dry cotton cloth." },
  { id: 15, cat: "office", sub: "Executive Desks", title: "Executive Office Desk with Drawers", imgs: ["images/office.jpg", "images/g3.jpg", "images/g2.jpg"], desc: "Office desk with 3 lockable side drawers, keyboard tray & cable port.", dim: "Length: 54 in (4.5 ft) | Width: 30 in | Height: 30 in", spec: "Material: Pre-Laminated Heavy Board | Warranty: 2 Years", care: "Wipe with soft damp cloth." },
  { id: 16, cat: "office", sub: "Solid Wood Study Tables", title: "Minimalist Solid Wood Study Table", imgs: ["images/g3.jpg", "images/office.jpg", "images/g9.jpg"], desc: "Sturdy solid wood table ideal for home office setups & study rooms.", dim: "Length: 48 in (4 ft) | Width: 24 in | Height: 30 in", spec: "Material: Seasoned Solid Wood | Warranty: 3 Years", care: "Clean with dry microfiber cloth." }
];

function renderCatalogGrid(list, heading) {
  const grid = document.getElementById('furnitureGrid');
  if (!grid) return;
  document.getElementById('detailView').style.display = 'none';
  document.getElementById('gridView').style.display = 'block';
  document.getElementById('gridHeading').innerText = heading || "All Furniture Collections";
  grid.innerHTML = list.map(function (p) {
    return '<div class="card" onclick="openProductDetail(' + p.id + ')" style="cursor:pointer;">' +
      '<img src="' + p.imgs[0] + '" alt="' + p.title + '">' +
      '<div class="card-body">' +
        '<small style="color:var(--brand-magenta); font-weight:700; text-transform:uppercase;">' + p.sub + '</small>' +
        '<h3 style="margin-top:4px;">' + p.title + '</h3>' +
        '<p>' + p.desc.substring(0, 62) + '...</p>' +
        '<span style="color:var(--brand-purple); font-weight:700; font-size:0.9rem;">View Angles &amp; Specs &rarr;</span>' +
      '</div></div>';
  }).join('');
}

function openRoomMenu(cat, btn) {
  document.querySelectorAll('.cat-tab').forEach(function (b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  const drawer = document.getElementById('sideSubDrawer');
  const listBox = document.getElementById('sideSubList');
  if (!drawer) return;

  if (cat === 'all') {
    drawer.classList.remove('open');
    renderCatalogGrid(catalogProducts, "All Furniture Collections");
    return;
  }

  document.getElementById('sideDrawerTitle').innerText = cat.toUpperCase() + " CATEGORIES";
  const subs = subMenus[cat] || [];
  listBox.innerHTML = subs.map(function (s, idx) {
    return '<button class="side-sub-btn ' + (idx === 0 ? 'active' : '') + '" onclick="filterSub(\'' + cat + '\', \'' + s + '\', this)">' + s + ' &rarr;</button>';
  }).join('');
  drawer.classList.add('open');
  renderCatalogGrid(catalogProducts.filter(function (p) { return p.cat === cat; }), cat.toUpperCase() + " COLLECTION");
}

function closeSideDrawer() {
  const drawer = document.getElementById('sideSubDrawer');
  if (drawer) drawer.classList.remove('open');
}

function filterSub(cat, subName, btn) {
  document.querySelectorAll('.side-sub-btn').forEach(function (p) { p.classList.remove('active'); });
  btn.classList.add('active');
  closeSideDrawer();
  if (subName.indexOf("All ") === 0) {
    renderCatalogGrid(catalogProducts.filter(function (p) { return p.cat === cat; }), subName);
  } else {
    const match = catalogProducts.find(function (p) { return p.sub === subName; });
    if (match) {
      openProductDetail(match.id);
    }
  }
}

function searchCatalog() {
  const q = document.getElementById('liveSearchInput').value.toLowerCase();
  const filtered = catalogProducts.filter(function (p) {
return p.title.toLowerCase().indexOf(q) !== -1 || p.sub.toLowerCase().indexOf(q) !== -1 || p.desc.toLowerCase().indexOf(q) !== -1;
});
renderCatalogGrid(filtered, q ? 'Search Results for "' + q + '"' : "All Furniture Collections");
}
function openProductDetail(id) {
const p = catalogProducts.find(function (item) { return item.id === id; });
if (!p) return;
closeSideDrawer();
document.getElementById('gridView').style.display = 'none';
document.getElementById('detailView').style.display = 'block';
window.scrollTo({ top: 140, behavior: 'smooth' });
document.getElementById('dtMainImg').src = p.imgs[0];
document.getElementById('dtCatTag').innerText = p.cat + " / " + p.sub;
document.getElementById('dtTitle').innerText = p.title;
document.getElementById('dtDesc').innerText = p.desc;
document.getElementById('dtDim').innerText = p.dim;
document.getElementById('dtSpec').innerText = p.spec;
document.getElementById('dtCare').innerText = p.care;
document.getElementById('dtQuoteBtn').onclick = function () { openQuoteModal(p.title); };
document.getElementById('dtThumbs').innerHTML = p.imgs.map(function (src, idx) {
  return '<div class="thumb-box ' + (idx === 0 ? 'active' : '') + '" onclick="switchAngle(\'' + src + '\', this)"><img src="' + src + '" alt="Angle ' + (idx + 1) + '"></div>';
}).join('');
   const strictlyRelated = catalogProducts.filter(function (item) {
    return item.cat === p.cat && item.id !== p.id;
  });

  document.getElementById('relatedRow').innerHTML = strictlyRelated.map(function (r) {
    return '<div class="rel-card" onclick="openProductDetail(' + r.id + ')" style="border:1px solid #eadcf5; border-radius:10px; overflow:hidden; background:#fff; cursor:pointer;">' +
      '<img src="' + r.imgs[0] + '" alt="' + r.title + '" style="width:100%; height:170px; object-fit:cover; display:block;">' +
      '<h4 style="padding:12px; text-align:center; color:#4a0080;">' + r.title + '</h4>' +
    '</div>';
  }).join('');


}
function switchAngle(src, box) {
document.getElementById('dtMainImg').src = src;
document.querySelectorAll('.thumb-box').forEach(function (t) { t.classList.remove('active'); });
box.classList.add('active');
}
function backToGrid() {
document.getElementById('detailView').style.display = 'none';
document.getElementById('gridView').style.display = 'block';
}
window.addEventListener('DOMContentLoaded', function () {
if (!document.getElementById('furnitureGrid')) return;
const params = new URLSearchParams(window.location.search);
const catParam = params.get('cat');
if (catParam && subMenus[catParam]) {
const targetBtn = Array.from(document.querySelectorAll('.cat-tab')).find(function (b) {
return b.getAttribute('onclick').indexOf("'" + catParam + "'") !== -1;
});
openRoomMenu(catParam, targetBtn);
} else {
renderCatalogGrid(catalogProducts, "All Furniture Collections");
}
});
// Mobile Hamburger Menu (☰) — Auto-Injects & Closes on Link Click
document.addEventListener('DOMContentLoaded', function () {
  const header = document.querySelector('header');
  const nav = document.querySelector('header nav');
  if (!header || !nav) return;

  const btn = document.createElement('button');
  btn.className = 'mobile-menu-btn';
  btn.innerHTML = '&#9776;';
  btn.setAttribute('aria-label', 'Toggle Menu');
  header.insertBefore(btn, nav);

  btn.addEventListener('click', function () {
    nav.classList.toggle('open');
    btn.innerHTML = nav.classList.contains('open') ? '&times;' : '&#9776;';
  });

  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('open');
      btn.innerHTML = '&#9776;';
    });
  });
});

