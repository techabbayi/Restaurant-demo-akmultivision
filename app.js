// app.js — main site logic
(function(){
  const state = { cart: {}, menuCategory: 'Starters' };
  function $q(s, el = document) { return el.querySelector(s); }
  function $qa(s, el = document) { return Array.from(el.querySelectorAll(s)); }

  function getData() { return window.AKMV.load(); }
  function saveData(d) { window.AKMV.save(d); }

  function formatPrice(p) { return p.toFixed(0); }

  // Scroll Progress Bar
  function updateScrollProgress() {
    const scrollProgress = $q('#scroll-progress');
    if (!scrollProgress) return;
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
    
    // Show/hide back to top button
    const backToTop = $q('#back-to-top');
    if (backToTop) {
      if (winScroll > 300) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }
  }

  // Add parallax effect to hero
  function initParallax() {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const hero = $q('.hero');
      if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 600);
      }
    });
  }
  
  // Back to top functionality
  function initBackToTop() {
    const backToTop = $q('#back-to-top');
    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
  }

  function renderInfo() {
    const d = getData();
    if (!d) return;
    $q('#rest-name').textContent = d.info.name;
  }

  function renderMenuTabs() {
    const tabsContainer = $q('#menu-tabs');
    if (!tabsContainer) return;
    const categories = [...new Set(getData().menu.map(item => item.category || 'General'))];
    tabsContainer.innerHTML = categories.map(cat => `<button data-category="${cat}">${cat}</button>`).join('');
    $qa('button', tabsContainer).forEach(btn => {
      if (btn.dataset.category === state.menuCategory) {
        btn.classList.add('active');
      }
      btn.addEventListener('click', () => {
        state.menuCategory = btn.dataset.category;
        renderMenuTabs();
        renderMenu();
      });
    });
  }

  function renderMenu() {
    const grid = $q('#menu-grid');
    grid.innerHTML = '';
    const d = getData();
    const filteredMenu = d.menu.filter(item => (item.category || 'General') === state.menuCategory);

    filteredMenu.forEach(item => {
      const card = document.createElement('div');
      card.className = 'card animate-in';
      card.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <div class="card-content">
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
          <div class="meta">
            <strong class="price">₹${formatPrice(item.price)}</strong>
            <button class="btn btn-primary add-to-cart-btn" data-id="${item.id}">Add to Cart</button>
          </div>
        </div>`;
      grid.appendChild(card);
    });

    $qa('.add-to-cart-btn', grid).forEach(btn => btn.addEventListener('click', e => {
      const id = e.currentTarget.dataset.id;
      addToCart(id);
    }));
    initScrollAnimations(); // Re-run for new items
  }

  function renderGallery() {
    const g = $q('#gallery-grid');
    g.innerHTML = '';
    const d = getData();
    d.gallery.forEach(src => {
      const i = document.createElement('img');
      i.src = src;
      i.className = 'animate-in';
      g.appendChild(i);
    });
  }

  function renderSocials() {
    const el = $q('#socials');
    el.innerHTML = '';
    const d = getData();
    // Assuming you have font-awesome or similar icons
    const iconMap = { Facebook: 'fab fa-facebook-f', Instagram: 'fab fa-instagram', Twitter: 'fab fa-twitter' };
    d.socials.forEach(s => {
      const a = document.createElement('a');
      a.href = s.url;
      a.target = '_blank';
      a.innerHTML = `<i class="${iconMap[s.name] || 'fas fa-link'}"></i>`;
      el.appendChild(a);
    });
  }

  function addToCart(id) {
    const d = getData();
    const item = d.menu.find(m => m.id === id);
    if (!item) return;
    state.cart[id] = (state.cart[id] || 0) + 1;
    updateCartCount();
    showToast(`${item.name} added to your order.`);
  }

  function updateCartCount() {
    const count = Object.values(state.cart).reduce((s, n) => s + n, 0);
    // No cart count in the new design, but we can open the cart directly
    if (count > 0) {
      $q('#order-now-btn').textContent = `View Order (${count})`;
    } else {
      $q('#order-now-btn').textContent = 'Order Now';
    }
  }

  function showCart() {
    const modal = $q('#cart-modal');
    const itemsWrap = $q('#cart-items');
    itemsWrap.innerHTML = '';
    const d = getData();
    let total = 0;
    if (Object.keys(state.cart).length === 0) {
      itemsWrap.innerHTML = '<p>Your cart is empty.</p>';
    } else {
      for (const id in state.cart) {
        const qty = state.cart[id];
        const it = d.menu.find(m => m.id === id);
        if (!it) continue;
        total += it.price * qty;
        const el = document.createElement('div');
        el.className = 'cart-row'; // You'll need to style this
        el.innerHTML = `<span>${it.name} x ${qty}</span> <span>₹${formatPrice(it.price * qty)}</span>`;
        itemsWrap.appendChild(el);
      }
    }
    $q('#cart-total').textContent = formatPrice(total);
    modal.classList.remove('hidden');
  }

  function hideCart() { $q('#cart-modal').classList.add('hidden'); }
  function showCheckout() { $q('#checkout-modal').classList.remove('hidden'); }
  function hideCheckout() { $q('#checkout-modal').classList.add('hidden'); }

  function placeOrder(formData) {
    const d = getData();
    const id = 'ord_' + Date.now();
    const order = {
      id,
      created: Date.now(),
      customer: formData.customer,
      phone: formData.phone,
      address: formData.address,
      items: Object.entries(state.cart).map(([iid, qty]) => {
        const it = d.menu.find(m => m.id === iid);
        return { id: iid, name: it ? it.name : '-', price: it ? it.price : 0, qty };
      }),
      status: 'pending'
    };
    d.orders.push(order);
    saveData(d);
    state.cart = {};
    updateCartCount();
    hideCart();
    hideCheckout();
    showToast('Order placed successfully! Check Admin page to manage.');
  }

  function handleReservation(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const reservation = {
      id: 'res_' + Date.now(),
      name: formData.get('res-name'),
      email: formData.get('res-email'),
      phone: formData.get('res-phone'),
      date: formData.get('res-date'),
      time: formData.get('res-time'),
      guests: formData.get('res-guests'),
      status: 'confirmed'
    };
    const d = getData();
    d.reservations = d.reservations || [];
    d.reservations.push(reservation);
    saveData(d);
    showToast(`Reservation confirmed for ${reservation.name}!`);
    e.target.reset();
  }

  function initEvents() {
    $q('#view-menu-hero').addEventListener('click', () => $q('#menu').scrollIntoView());
    $q('#book-table-hero').addEventListener('click', () => $q('#reservations').scrollIntoView());
    $q('#order-now-btn').addEventListener('click', showCart);
    $q('#close-cart').addEventListener('click', hideCart);
    $q('#checkout').addEventListener('click', () => { hideCart(); showCheckout(); });
    $q('#close-checkout').addEventListener('click', hideCheckout);
    $q('#checkout-form').addEventListener('submit', e => {
      e.preventDefault();
      placeOrder({
        customer: $q('#cust-name').value.trim(),
        phone: $q('#cust-phone').value.trim(),
        address: $q('#cust-address').value.trim()
      });
    });
    $q('#reservation-form').addEventListener('submit', handleReservation);

    // Mobile nav
    const mobileNavToggle = $q('.mobile-nav-toggle');
    const mobileNav = $q('.mobile-nav');
    mobileNavToggle.addEventListener('click', () => mobileNav.classList.toggle('active'));
    $qa('.mobile-nav a').forEach(link => link.addEventListener('click', () => mobileNav.classList.remove('active')));
    
    // Scroll progress
    window.addEventListener('scroll', updateScrollProgress);
  }

  function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    $qa('.animate-in').forEach(el => observer.observe(el));
  }

  function showToast(msg) {
    let toast = $q('.toast');
    if (toast) toast.remove();
    toast = document.createElement('div');
    toast.className = 'toast'; // Style this class
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderInfo();
    renderMenuTabs();
    renderMenu();
    renderGallery();
    renderSocials();
    initEvents();
    updateCartCount();
    initScrollAnimations();
    initParallax();
    initBackToTop();
    updateScrollProgress();
  });
})();
