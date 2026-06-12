// Mock Data for Services and Equipment
const SERVICES_DATA = [
  {
    id: 's1',
    name: 'Standard Periodic Service',
    category: 'periodic',
    price: 2999,
    description: 'Engine oil top-up, oil filter replacement, air filter cleaning, 40-point inspection, and car wash.',
    duration: '4 Hours',
    icon: 'wrench'
  },
  {
    id: 's2',
    name: 'Comprehensive Service Package',
    category: 'periodic',
    price: 5999,
    description: 'Spark plug replacement, cabin filter change, coolant top-up, brake cleaning, plus standard service checks.',
    duration: '6 Hours',
    icon: 'settings'
  },
  {
    id: 's3',
    name: 'Denting & Painting (Single Panel)',
    category: 'painting',
    price: 3499,
    description: '100% color match guarantee, Grade A primer, scratch removal, and glossy top-coat painting.',
    duration: '24 Hours',
    icon: 'paint-bucket'
  },
  {
    id: 's4',
    name: '9H Ceramic Coating',
    category: 'detailing',
    price: 14999,
    description: 'Ultra-glossy dual layer ceramic paint protection, chemical resistance, hydrophobic effect, and 3-year warranty.',
    duration: '2 Days',
    icon: 'shield'
  },
  {
    id: 's5',
    name: 'Deep Interior Detailing',
    category: 'detailing',
    price: 2499,
    description: 'Vacuuming, upholstery shampooing, dashboard polishing, sanitization, and odour removal.',
    duration: '3 Hours',
    icon: 'sparkles'
  },
  {
    id: 's6',
    name: 'Wheel Alignment & Balancing',
    category: 'repair',
    price: 999,
    description: 'Laser-guided precision wheel alignment, wheel balancing, tire rotation, and weight adjustment.',
    duration: '1 Hour',
    icon: 'activity'
  },
  {
    id: 's7',
    name: 'Monsoon Safety Checkup',
    category: 'periodic',
    price: 499,
    description: 'Wiper checks, tyre tread depth assessment, brake responsiveness check, and electrical insulation tests.',
    duration: '45 Mins',
    icon: 'cloud-rain'
  },
  {
    id: 's8',
    name: 'Brake Disc & Pads Replacement',
    category: 'repair',
    price: 1899,
    description: 'Front/rear brake pads replacement, rotor skimming or replacement, and brake fluid bleeding.',
    duration: '2 Hours',
    icon: 'disc'
  }
];

const PRODUCTS_DATA = [
  {
    id: 'p1',
    name: 'Apollo Alnac 4G Tubeless Tyre (185/65 R15)',
    category: 'tyres',
    price: 4850,
    rating: 4.6,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=400&q=80',
    badge: 'Popular'
  },
  {
    id: 'p2',
    name: 'Motul 8100 X-cess 5W-40 Synthetic Engine Oil (4L)',
    category: 'oils',
    price: 3600,
    rating: 4.8,
    reviews: 218,
    image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=400&q=80',
    badge: 'Best Seller'
  },
  {
    id: 'p3',
    name: 'Qubo Smart Dashcam Pro (GPS & ADAS)',
    category: 'electronics',
    price: 3990,
    rating: 4.5,
    reviews: 98,
    image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=400&q=80',
    badge: 'New'
  },
  {
    id: 'p4',
    name: 'Bosch Clear Advantage Wiper Blades (Set of 2)',
    category: 'accessories',
    price: 849,
    rating: 4.4,
    reviews: 340,
    image: 'https://images.unsplash.com/photo-1617469767053-d3b508a0d822?auto=format&fit=crop&w=400&q=80',
    badge: ''
  },
  {
    id: 'p5',
    name: '7D Premium Leatherette Car Foot Mats',
    category: 'accessories',
    price: 2499,
    rating: 4.7,
    reviews: 86,
    image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=400&q=80',
    badge: 'Custom Fit'
  },
  {
    id: 'p6',
    name: 'Philips GoPure Car Air Purifier',
    category: 'electronics',
    price: 5499,
    rating: 4.3,
    reviews: 62,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=400&q=80',
    badge: 'Sale'
  }
];

// SVG Icon Helper Object
const SVG_ICONS = {
  wrench: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17L17.25 21A2.65 2.65 0 1021 17.25l-5.87-5.83m-3.71 3.75L3 5.38a2.65 2.65 0 013.75-3.75l8.03 8.03m-3.71 3.75L12 12m-3.71 3.75l-4-4" /></svg>`,
  settings: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>`,
  'paint-bucket': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" /><path stroke-linecap="round" stroke-linejoin="round" d="M9 9h1a1 1 0 110 2H9m0 4h3a1 1 0 110 2H9" /></svg>`,
  shield: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>`,
  sparkles: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>`,
  activity: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>`,
  'cloud-rain': `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M19 16.2A5 5 0 0018 7h-1.26a8 8 0 10-11.62 8.58M9 14v10m3-8v8m3-6v6" /></svg>`,
  disc: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9" /></svg>`,
  star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>`,
  trash: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width:18px;height:18px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>`
};

// Global App State
let cart = [];
let bookingState = {
  step: 1,
  vehicleBrand: '',
  vehicleModel: '',
  services: [],
  name: '',
  phone: '',
  city: '',
  date: '',
  time: ''
};

// DOM Elements & Load Handling
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHeaderScroll();
  initServicesFilter();
  initShop();
  initBookingWidget();
  initCart();
  initFAQ();
});

// 1. Theme Manager
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const storedTheme = localStorage.getItem('theme');
  
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    updateThemeToggleIcon(theme);
  };

  const initialTheme = storedTheme || (systemDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });
  }
}

function updateThemeToggleIcon(theme) {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;
  themeToggle.innerHTML = theme === 'dark' 
    ? `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width:20px;height:20px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m2.828-9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 9.75c-1.03 0-1.9.693-2.166 1.638l-.834-.833z" /></svg>` 
    : `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="width:20px;height:20px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;
}

// 2. Header Scroll Transition
function initHeaderScroll() {
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// 3. Services Rendering & Filtering
function initServicesFilter() {
  const servicesGrid = document.getElementById('services-grid');
  const filterContainer = document.getElementById('services-filters');
  if (!servicesGrid || !filterContainer) return;

  const renderServices = (filter = 'all') => {
    servicesGrid.innerHTML = '';
    const filtered = filter === 'all' 
      ? SERVICES_DATA 
      : SERVICES_DATA.filter(s => s.category === filter);

    filtered.forEach(service => {
      const card = document.createElement('div');
      card.className = 'service-card';
      card.innerHTML = `
        <div class="service-icon">
          ${SVG_ICONS[service.icon] || SVG_ICONS.wrench}
        </div>
        <h3 class="service-name">${service.name}</h3>
        <p class="service-desc">${service.description}</p>
        <div class="service-footer">
          <div class="service-price">₹${service.price.toLocaleString('en-IN')} <span>Incl. Oil/Labour</span></div>
          <button class="btn btn-secondary btn-select-booking" data-id="${service.id}">Book Now</button>
        </div>
      `;
      servicesGrid.appendChild(card);
    });

    // Handle "Book Now" clicks from cards to navigate to booking section
    servicesGrid.querySelectorAll('.btn-select-booking').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const serviceId = e.target.getAttribute('data-id');
        const service = SERVICES_DATA.find(s => s.id === serviceId);
        
        // Populate booking state and jump to booking section
        bookingState.services = [service];
        updateSelectedServicesUI();
        updateBookingSummary();
        
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        
        // Advance to step 2 directly
        goToBookingStep(2);
      });
    });
  };

  // Setup Event Listeners on Filter Buttons
  filterContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
      filterContainer.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');
      renderServices(e.target.getAttribute('data-filter'));
    }
  });

  renderServices();
}

// 4. Equipment Shop logic
function initShop() {
  const shopGrid = document.getElementById('shop-grid');
  const searchInput = document.getElementById('shop-search');
  const categoryContainer = document.getElementById('shop-categories');
  if (!shopGrid) return;

  let activeCategory = 'all';
  let searchQuery = '';

  const renderProducts = () => {
    shopGrid.innerHTML = '';
    const filtered = PRODUCTS_DATA.filter(p => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
      shopGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">No products found matching your search.</div>`;
      return;
    }

    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-img-wrapper">
          <img class="product-img" src="${p.image}" alt="${p.name}" loading="lazy">
          ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        </div>
        <div class="product-info">
          <div class="product-category">${p.category}</div>
          <h4 class="product-title">${p.name}</h4>
          <div class="product-rating">
            ${SVG_ICONS.star}${SVG_ICONS.star}${SVG_ICONS.star}${SVG_ICONS.star}${SVG_ICONS.star}
            <span>(${p.reviews})</span>
          </div>
          <div class="product-bottom">
            <div class="product-price">₹${p.price.toLocaleString('en-IN')}</div>
            <button class="btn btn-primary btn-add-cart" data-id="${p.id}" style="padding: 8px 12px; font-size: 0.85rem;">Add to Cart</button>
          </div>
        </div>
      `;
      shopGrid.appendChild(card);
    });

    // Bind Add to Cart Buttons
    shopGrid.querySelectorAll('.btn-add-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        addToCart(e.target.getAttribute('data-id'));
      });
    });
  };

  // Search filter listener
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Category side bar links listener
  if (categoryContainer) {
    categoryContainer.addEventListener('click', (e) => {
      const button = e.target.closest('button');
      if (!button) return;
      
      const item = button.parentElement;
      categoryContainer.querySelectorAll('.category-item').forEach(li => li.classList.remove('active'));
      item.classList.add('active');
      
      activeCategory = button.getAttribute('data-category');
      renderProducts();
    });
  }

  renderProducts();
}

// 5. Shopping Cart
function initCart() {
  const cartToggleBtn = document.getElementById('cart-toggle');
  const cartDrawer = document.getElementById('cart-drawer');
  const cartBackdrop = document.getElementById('cart-backdrop');
  const cartCloseBtn = document.getElementById('cart-close');
  const checkoutBtn = document.getElementById('checkout-btn');

  const toggleCart = () => {
    cartDrawer.classList.toggle('open');
    cartBackdrop.classList.toggle('open');
  };

  if (cartToggleBtn) cartToggleBtn.addEventListener('click', toggleCart);
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', toggleCart);
  if (cartBackdrop) cartBackdrop.addEventListener('click', toggleCart);

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      
      // Close Cart
      toggleCart();
      
      // Show Order Success Modal
      showSuccessModal(
        'Order Placed Successfully!',
        `Your automobile equipment and accessories are reserved. Our team will contact you shortly to arrange quick installation/delivery. Payment is Cash/UPI on delivery.`
      );
      
      // Clear Cart
      cart = [];
      updateCartUI();
    });
  }
}

function addToCart(productId) {
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  
  // Show notification or open cart drawer
  const cartDrawer = document.getElementById('cart-drawer');
  if (cartDrawer && !cartDrawer.classList.contains('open')) {
    cartDrawer.classList.add('open');
    document.getElementById('cart-backdrop').classList.add('open');
  }
}

function updateCartUI() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartCountBadges = document.querySelectorAll('.cart-badge');
  const cartTotalVal = document.getElementById('cart-total-val');
  const checkoutBtn = document.getElementById('checkout-btn');
  if (!cartItemsContainer) return;

  // Render items
  cartItemsContainer.innerHTML = '';
  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<div style="text-align: center; padding: 40px 0; color: var(--text-muted);">Your cart is empty.</div>`;
    if (checkoutBtn) checkoutBtn.disabled = true;
  } else {
    if (checkoutBtn) checkoutBtn.disabled = false;
    cart.forEach(item => {
      total += item.price * item.qty;
      count += item.qty;

      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
        <div class="cart-item-info">
          <h4 class="cart-item-title">${item.name}</h4>
          <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
          <div class="cart-item-qty">
            <button class="qty-btn minus" data-id="${item.id}">-</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn plus" data-id="${item.id}">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-id="${item.id}">
          ${SVG_ICONS.trash}
        </button>
      `;
      cartItemsContainer.appendChild(itemEl);
    });
  }

  // Update Badges & Total
  cartCountBadges.forEach(badge => {
    badge.innerText = count;
    badge.style.display = count > 0 ? 'block' : 'none';
  });
  
  if (cartTotalVal) {
    cartTotalVal.innerText = `₹${total.toLocaleString('en-IN')}`;
  }

  // Re-bind click events for dynamic controls in drawer
  cartItemsContainer.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-id');
      const action = e.target.classList.contains('plus') ? 1 : -1;
      const item = cart.find(item => item.id === id);
      if (item) {
        item.qty += action;
        if (item.qty <= 0) {
          cart = cart.filter(c => c.id !== id);
        }
        updateCartUI();
      }
    });
  });

  cartItemsContainer.querySelectorAll('.cart-item-remove').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.target.closest('.cart-item-remove').getAttribute('data-id');
      cart = cart.filter(c => c.id !== id);
      updateCartUI();
    });
  });
}

// 6. Interactive Booking Widget
function initBookingWidget() {
  const brandGrid = document.getElementById('brand-grid');
  const servicesList = document.getElementById('services-select-list');
  const bookingForm = document.getElementById('booking-form');

  if (!brandGrid || !servicesList) return;

  // Step 1: Populate Brands
  const popularBrands = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Mahindra', 'Honda', 'Toyota'];
  brandGrid.innerHTML = '';
  popularBrands.forEach(brand => {
    const el = document.createElement('div');
    el.className = 'brand-option';
    el.innerText = brand;
    el.addEventListener('click', () => {
      brandGrid.querySelectorAll('.brand-option').forEach(opt => opt.classList.remove('selected'));
      el.classList.add('selected');
      bookingState.vehicleBrand = brand;
      updateBookingSummary();
    });
    brandGrid.appendChild(el);
  });

  // Step 2: Populate Service Checklist
  servicesList.innerHTML = '';
  SERVICES_DATA.forEach(service => {
    const item = document.createElement('div');
    item.className = 'service-select-item';
    item.setAttribute('data-id', service.id);
    item.innerHTML = `
      <div class="service-select-left">
        <div class="checkbox-custom"></div>
        <div>
          <div style="font-weight: 700; font-size: 0.95rem;">${service.name}</div>
          <div style="font-size: 0.75rem; color: var(--text-muted);">Duration: ${service.duration}</div>
        </div>
      </div>
      <div style="font-weight: 700; color: var(--primary);">₹${service.price.toLocaleString('en-IN')}</div>
    `;
    item.addEventListener('click', () => {
      const isSelected = item.classList.toggle('selected');
      if (isSelected) {
        bookingState.services.push(service);
      } else {
        bookingState.services = bookingState.services.filter(s => s.id !== service.id);
      }
      updateBookingSummary();
    });
    servicesList.appendChild(item);
  });

  // Next / Prev Step Navigation Buttons
  const stepNodes = document.querySelectorAll('.step-node');
  const formSteps = document.querySelectorAll('.form-step');
  const btnNext1 = document.getElementById('btn-next-1');
  const btnNext2 = document.getElementById('btn-next-2');
  const btnPrev2 = document.getElementById('btn-prev-2');
  const btnPrev3 = document.getElementById('btn-prev-3');

  if (btnNext1) {
    btnNext1.addEventListener('click', () => {
      // Validation for Step 1
      const customModel = document.getElementById('car-model').value.trim();
      if (!bookingState.vehicleBrand) {
        alert('Please select a car brand.');
        return;
      }
      if (!customModel) {
        alert('Please enter your car model (e.g. Swift, Creta, Nexon).');
        return;
      }
      bookingState.vehicleModel = customModel;
      updateBookingSummary();
      goToBookingStep(2);
    });
  }

  if (btnNext2) {
    btnNext2.addEventListener('click', () => {
      // Validation for Step 2
      if (bookingState.services.length === 0) {
        alert('Please select at least one service to perform.');
        return;
      }
      goToBookingStep(3);
    });
  }

  if (btnPrev2) btnPrev2.addEventListener('click', () => goToBookingStep(1));
  if (btnPrev3) btnPrev3.addEventListener('click', () => goToBookingStep(2));

  // Form Submission
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('cust-name').value.trim();
      const phone = document.getElementById('cust-phone').value.trim();
      const city = document.getElementById('cust-city').value;
      const date = document.getElementById('book-date').value;
      const time = document.getElementById('book-time').value;

      // Indian mobile format check (10 digits starting with 6-9)
      const phonePattern = /^[6-9]\d{9}$/;
      if (!phone || !phonePattern.test(phone)) {
        alert('Please enter a valid 10-digit Indian mobile number.');
        return;
      }
      if (!name || !city || !date || !time) {
        alert('Please complete all details to confirm your appointment.');
        return;
      }

      bookingState = {
        ...bookingState,
        name,
        phone,
        city,
        date,
        time
      };

      // Close booking, clear state
      const totalCost = calculateBookingTotal();
      showSuccessModal(
        'Booking Confirmed!',
        `Thank you ${name}! Your service appointment is scheduled for ${date} at ${time} in ${city}. <br><br>
        <strong>Vehicle:</strong> ${bookingState.vehicleBrand} ${bookingState.vehicleModel}<br>
        <strong>Payable Amount (incl. 18% GST):</strong> ₹${totalCost.toLocaleString('en-IN')}<br><br>
        We have sent a confirmation details to <strong>+91 ${phone}</strong>. Our service manager will call you to confirm pick-up.`
      );

      // Reset Form and Booking State
      bookingForm.reset();
      bookingState = {
        step: 1,
        vehicleBrand: '',
        vehicleModel: '',
        services: [],
        name: '',
        phone: '',
        city: '',
        date: '',
        time: ''
      };
      
      // Clear Brand visual selection
      brandGrid.querySelectorAll('.brand-option').forEach(opt => opt.classList.remove('selected'));
      // Clear Services selection list
      servicesList.querySelectorAll('.service-select-item').forEach(item => item.classList.remove('selected'));
      
      updateSelectedServicesUI();
      updateBookingSummary();
      goToBookingStep(1);
    });
  }
}

function updateSelectedServicesUI() {
  const items = document.querySelectorAll('.service-select-item');
  items.forEach(item => {
    const id = item.getAttribute('data-id');
    const isSelectedInState = bookingState.services.some(s => s.id === id);
    if (isSelectedInState) {
      item.classList.add('selected');
    } else {
      item.classList.remove('selected');
    }
  });
}

function goToBookingStep(stepNum) {
  bookingState.step = stepNum;
  
  // Update step nodes indicator
  const stepNodes = document.querySelectorAll('.step-node');
  stepNodes.forEach((node, idx) => {
    const nodeStep = idx + 1;
    node.className = 'step-node';
    if (nodeStep < stepNum) {
      node.classList.add('completed');
    } else if (nodeStep === stepNum) {
      node.classList.add('active');
    }
  });

  // Update display form panel
  const formSteps = document.querySelectorAll('.form-step');
  formSteps.forEach((stepEl, idx) => {
    if (idx + 1 === stepNum) {
      stepEl.classList.add('active');
    } else {
      stepEl.classList.remove('active');
    }
  });
}

function calculateBookingTotal() {
  const subtotal = bookingState.services.reduce((acc, curr) => acc + curr.price, 0);
  const gst = Math.round(subtotal * 0.18); // 18% GST typical for automobile services in India
  return subtotal + gst;
}

function updateBookingSummary() {
  const sumCar = document.getElementById('sum-car');
  const sumServicesList = document.getElementById('sum-services');
  const sumSubtotal = document.getElementById('sum-subtotal');
  const sumTax = document.getElementById('sum-tax');
  const sumTotal = document.getElementById('sum-total');

  if (!sumCar) return;

  // Car Details
  if (bookingState.vehicleBrand || bookingState.vehicleModel) {
    sumCar.innerText = `${bookingState.vehicleBrand || ''} ${bookingState.vehicleModel || ''}`.trim();
  } else {
    sumCar.innerText = 'Not Selected';
  }

  // Selected Services List
  sumServicesList.innerHTML = '';
  if (bookingState.services.length === 0) {
    sumServicesList.innerHTML = `<li style="color:#64748b; font-size:0.85rem;">No services selected yet</li>`;
  } else {
    bookingState.services.forEach(s => {
      const li = document.createElement('li');
      li.style.display = 'flex';
      li.style.justify = 'space-between';
      li.style.fontSize = '0.85rem';
      li.innerHTML = `<span>${s.name}</span><span style="color:white; font-weight:600;">₹${s.price.toLocaleString('en-IN')}</span>`;
      sumServicesList.appendChild(li);
    });
  }

  // Pricing Calculation
  const subtotal = bookingState.services.reduce((acc, curr) => acc + curr.price, 0);
  const cgst = Math.round(subtotal * 0.09); // Central GST 9%
  const sgst = Math.round(subtotal * 0.09); // State GST 9%
  const totalGst = cgst + sgst;
  const grandTotal = subtotal + totalGst;

  sumSubtotal.innerText = `₹${subtotal.toLocaleString('en-IN')}`;
  sumTax.innerText = `₹${totalGst.toLocaleString('en-IN')} (18% GST)`;
  sumTotal.innerText = `₹${grandTotal.toLocaleString('en-IN')}`;
}

// 7. Modal Controls
function showSuccessModal(title, text) {
  const overlay = document.getElementById('modal-overlay');
  const modalTitle = document.getElementById('modal-title');
  const modalText = document.getElementById('modal-text');
  const modalClose = document.getElementById('modal-close-btn');

  if (!overlay || !modalTitle || !modalText) return;

  modalTitle.innerText = title;
  modalText.innerHTML = text;

  overlay.classList.add('open');

  const closeModal = () => {
    overlay.classList.remove('open');
  };

  if (modalClose) {
    modalClose.addEventListener('click', closeModal, { once: true });
  }
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      closeModal();
    }
  }, { once: true });
}

// 8. Collapsible FAQs
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}
