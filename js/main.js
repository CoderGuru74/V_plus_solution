document.addEventListener('DOMContentLoaded', () => {
    // 1. Live Hero Camera Mode Switcher (index.html)
    const camBtns = document.querySelectorAll('[data-cam-mode]');
    const shutter = document.getElementById('privacyShutter');
    const statusLed = document.getElementById('statusLed');
    const irLeft = document.getElementById('irDotLeft');
    const irRight = document.getElementById('irDotRight');
  
    camBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        camBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.camMode;
  
        // Toggle dark studio background in IR Night mode
        document.body.classList.toggle('night-mode', mode === 'night');
  
        // Slide privacy shutter down over the entire lens
        if (shutter) {
          shutter.setAttribute('height', mode === 'privacy' ? '104' : '0');
        }
  
        // Change top status dot color: Green (Day) / Red (IR Night) / Amber (Privacy)
        if (statusLed) {
          const ledColor =
            mode === 'privacy' ? '#f59e0b' :
            mode === 'night'   ? '#ef4444' :
                                 '#22c55e';
          statusLed.setAttribute('fill', ledColor);
        }
  
        // Light up left & right IR LEDs in IR Night mode
        if (irLeft && irRight) {
          const irColor = mode === 'night' ? '#ff2a2a' : '#2a2d30';
          irLeft.setAttribute('fill', irColor);
          irRight.setAttribute('fill', irColor);
        }
      });
    });
  
    // 2. Dynamic Categories & Products (Admin + Products Page)
    const STORAGE_CATS = 'vplus_categories';
    const STORAGE_PRODS = 'vplus_products';
  
    const defaultCats = ['Cameras', 'Access & Locks', 'Hubs & Sensors'];
    const defaultProds = [
      {
        id: 1,
        name: 'V Plus Capsule 4K',
        category: 'Cameras',
        price: 4999,
        desc: 'Indoor smart camera with privacy shutter, IR night vision, and dual-band Wi-Fi.',
        image: ''
      },
      {
        id: 2,
        name: 'BioLock S2',
        category: 'Access & Locks',
        price: 11999,
        desc: 'Fingerprint, PIN, RFID card, and mobile app keyless smart door lock.',
        image: ''
      },
      {
        id: 3,
        name: 'Core Hub NVR',
        category: 'Hubs & Sensors',
        price: 9999,
        desc: 'Encrypted local hub supporting up to 8 cameras with 2TB internal storage.',
        image: ''
      }
    ];
  
    const getCats = () => JSON.parse(localStorage.getItem(STORAGE_CATS)) || defaultCats;
    const saveCats = (cats) => localStorage.setItem(STORAGE_CATS, JSON.stringify(cats));
    const getProds = () => JSON.parse(localStorage.getItem(STORAGE_PRODS)) || defaultProds;
    const saveProds = (prods) => localStorage.setItem(STORAGE_PRODS, JSON.stringify(prods));
  
    // A. Render Storefront (products.html)
    const productFilterBar = document.getElementById('productFilterBar');
    const productGrid = document.getElementById('productGrid');
    let activeFilter = 'all';
  
    function renderStorefront() {
      if (!productFilterBar || !productGrid) return;
      const cats = getCats();
      const prods = getProds();
  
      productFilterBar.innerHTML =
        `<button class="filter-btn ${activeFilter === 'all' ? 'active' : ''}" data-cat="all">All Products</button>` +
        cats.map(c => `<button class="filter-btn ${activeFilter === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('');
  
      productFilterBar.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          activeFilter = btn.dataset.cat;
          renderStorefront();
        });
      });
  
      const filtered = activeFilter === 'all' ? prods : prods.filter(p => p.category === activeFilter);
  
      productGrid.innerHTML = filtered.length
        ? filtered.map(p => `
          <article class="glass-card product-card">
            <div class="product-icon-box" style="overflow:hidden;">
              ${p.image
                ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" />`
                : `<i data-lucide="box" size="46"></i>`}
            </div>
            <div>
              <span class="product-tag">${p.category}</span>
              <h3 class="product-name">${p.name}</h3>
              <p class="page-subtitle" style="font-size:0.88rem;">${p.desc}</p>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="product-price">₹${Number(p.price).toLocaleString('en-IN')}</span>
              <a href="contact.html" class="btn-pill btn-dark">Inquire</a>
            </div>
          </article>`).join('')
        : `<p class="page-subtitle">No products in this category yet. Add some from the Admin panel.</p>`;
  
      if (window.lucide) lucide.createIcons();
    }
  
    // B. Render Admin Panel (admin.html)
    const adminCatList = document.getElementById('adminCategoryList');
    const adminProdList = document.getElementById('adminProductList');
    const prodCatSelect = document.getElementById('prodCategory');
  
    function renderAdmin() {
      if (!adminCatList || !adminProdList || !prodCatSelect) return;
      const cats = getCats();
      const prods = getProds();
  
      prodCatSelect.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
  
      adminCatList.innerHTML = cats.map(c => `
        <span class="filter-btn" style="display:inline-flex; align-items:center; gap:0.5rem;">
          ${c}
          <button type="button" data-del-cat="${c}" style="border:none;background:none;cursor:pointer;font-weight:700;color:#e53935;">×</button>
        </span>`).join('');
  
      adminCatList.querySelectorAll('[data-del-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          const updated = getCats().filter(c => c !== btn.dataset.delCat);
          saveCats(updated);
          renderAdmin();
        });
      });
  
      adminProdList.innerHTML = prods.map(p => `
        <div class="glass-card" style="padding:1.25rem; display:flex; flex-direction:column; justify-content:space-between; gap:0.75rem;">
          <div>
            <span class="product-tag">${p.category}</span>
            <h4 style="margin:0.2rem 0;">${p.name}</h4>
            <p style="font-size:0.85rem; color:var(--ink-muted);">₹${Number(p.price).toLocaleString('en-IN')}</p>
          </div>
          <button type="button" class="filter-btn" data-del-prod="${p.id}" style="color:#e53935; border-color:rgba(229,57,53,0.35);">Delete</button>
        </div>`).join('');
  
      adminProdList.querySelectorAll('[data-del-prod]').forEach(btn => {
        btn.addEventListener('click', () => {
          const updated = getProds().filter(p => String(p.id) !== btn.dataset.delProd);
          saveProds(updated);
          renderAdmin();
        });
      });
    }
  
    const addCatForm = document.getElementById('addCategoryForm');
    if (addCatForm) {
      addCatForm.addEventListener('submit', e => {
        e.preventDefault();
        const input = document.getElementById('newCatName');
        const name = input.value.trim();
        const cats = getCats();
        if (name && !cats.includes(name)) {
          cats.push(name);
          saveCats(cats);
        }
        input.value = '';
        renderAdmin();
      });
    }
  
    const addProdForm = document.getElementById('addProductForm');
    if (addProdForm) {
      addProdForm.addEventListener('submit', e => {
        e.preventDefault();
        const prods = getProds();
        prods.push({
          id: Date.now(),
          name: document.getElementById('prodName').value.trim(),
          category: document.getElementById('prodCategory').value,
          price: Number(document.getElementById('prodPrice').value),
          image: document.getElementById('prodImage').value.trim(),
          desc: document.getElementById('prodDesc').value.trim()
        });
        saveProds(prods);
        addProdForm.reset();
        renderAdmin();
      });
    }
  
    renderStorefront();
    renderAdmin();
  
    // 3. Setup Cost Estimator (services.html)
    const camInput = document.getElementById('camCount');
    const lockInput = document.getElementById('lockCount');
    const camVal = document.getElementById('camCountVal');
    const lockVal = document.getElementById('lockCountVal');
    const totalEl = document.getElementById('estimateTotal');
  
    function updateEstimate() {
      if (!camInput || !lockInput) return;
      const cams = parseInt(camInput.value, 10);
      const locks = parseInt(lockInput.value, 10);
      const installFee = 4000;
      const total = cams * 4999 + locks * 11999 + installFee;
  
      camVal.textContent = `${cams} Camera${cams > 1 ? 's' : ''}`;
      lockVal.textContent = `${locks} Lock${locks !== 1 ? 's' : ''}`;
      totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
    }
  
    if (camInput && lockInput) {
      camInput.addEventListener('input', updateEstimate);
      lockInput.addEventListener('input', updateEstimate);
      updateEstimate();
    }
  
    // 4. FAQ Accordion (contact.html)
    document.querySelectorAll('.faq-question').forEach(q => {
      q.addEventListener('click', () => {
        q.parentElement.classList.toggle('open');
      });
    });
  
    // 5. Contact Form Confirmation (contact.html)
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
  
    if (contactForm) {
      contactForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        formSuccess.textContent = `Thanks, ${name}! Our team will reach out shortly to confirm your consultation.`;
        formSuccess.style.display = 'block';
        contactForm.reset();
      });
    }
  });