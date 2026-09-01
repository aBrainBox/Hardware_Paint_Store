/**
 * ==========================================================================
 * PREMIUM HARDWARE & PAINT STORE — MAIN JAVASCRIPT ENGINE (MAIN.JS)
 * Fast, Vanilla JS, Zero External JS Dependencies, Full Commercial Features
 * ==========================================================================
 */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. THEME SWITCHER (DARK / LIGHT / SYSTEM PREFERENCE)
  // --------------------------------------------------------------------------
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const storedTheme = localStorage.getItem('vortex_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('vortex_theme', theme);
    themeToggleBtns.forEach(btn => {
      btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    });
  }

  // Initial theme determination
  if (storedTheme) {
    applyTheme(storedTheme);
  } else if (systemPrefersDark) {
    applyTheme('dark');
  } else {
    applyTheme('light');
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
      const toastIcon = newTheme === 'dark' ? 'bi-moon-stars-fill' : 'bi-sun-fill';
      showToast(`Switched to ${newTheme} mode`, toastIcon);
    });
  });

  // --------------------------------------------------------------------------
  // 2. RTL SWITCHER (BIDIRECTIONAL ARABIC/HEBREW TOGGLE)
  // --------------------------------------------------------------------------
  const rtlToggleBtns = document.querySelectorAll('.rtl-toggle-btn');
  const storedDir = localStorage.getItem('vortex_dir');

  function applyDir(dir) {
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem('vortex_dir', dir);
    rtlToggleBtns.forEach(btn => {
      btn.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
      btn.setAttribute('aria-label', dir === 'rtl' ? 'Switch to Left to Right' : 'Switch to Right to Left');
    });
  }

  if (storedDir) {
    applyDir(storedDir);
  } else {
    applyDir('ltr');
  }

  rtlToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
      const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
      applyDir(newDir);
      showToast(`Switched layout to ${newDir.toUpperCase()}`, 'bi-translate');
    });
  });

  // --------------------------------------------------------------------------
  // 3. STICKY HEADER & SCROLL BEHAVIOR
  // --------------------------------------------------------------------------
  const siteHeader = document.querySelector('.site-header');
  const backToTopBtn = document.querySelector('.back-to-top');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    if (siteHeader) {
      if (scrollPos > 20) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }

    if (backToTopBtn) {
      if (scrollPos > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --------------------------------------------------------------------------
  // 4. MOBILE NAVIGATION DRAWER
  // --------------------------------------------------------------------------
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const mobileDrawerOverlay = document.querySelector('.mobile-drawer-overlay');
  const mobileDrawerClose = document.querySelector('.mobile-drawer-close');

  function openMobileNav() {
    if (mobileDrawer && mobileDrawerOverlay) {
      mobileDrawer.classList.add('active');
      mobileDrawerOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      if (mobileNavToggle) mobileNavToggle.setAttribute('aria-expanded', 'true');
    }
  }

  function closeMobileNav() {
    if (mobileDrawer && mobileDrawerOverlay) {
      mobileDrawer.classList.remove('active');
      mobileDrawerOverlay.classList.remove('active');
      document.body.style.overflow = '';
      if (mobileNavToggle) mobileNavToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (mobileNavToggle) {
    mobileNavToggle.addEventListener('click', openMobileNav);
  }

  if (mobileDrawerClose) {
    mobileDrawerClose.addEventListener('click', closeMobileNav);
  }

  if (mobileDrawerOverlay) {
    mobileDrawerOverlay.addEventListener('click', closeMobileNav);
  }

  // Close on ESC key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileNav();
      closeModal();
    }
  });

  // --------------------------------------------------------------------------
  // 5. FAQ ACCORDION ENGINE
  // --------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');

    if (header && body) {
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Optional: close other accordions
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherBody = otherItem.querySelector('.faq-body');
            const otherHeader = otherItem.querySelector('.faq-header');
            if (otherBody) otherBody.style.maxHeight = null;
            if (otherHeader) otherHeader.setAttribute('aria-expanded', 'false');
          }
        });

        if (!isActive) {
          item.classList.add('active');
          body.style.maxHeight = body.scrollHeight + 'px';
          header.setAttribute('aria-expanded', 'true');
        } else {
          item.classList.remove('active');
          body.style.maxHeight = null;
          header.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  // --------------------------------------------------------------------------
  // 6. MODAL & QUOTE REQUEST ENGINE
  // --------------------------------------------------------------------------
  const modalOverlay = document.querySelector('.modal-overlay');
  const modalCloseBtns = document.querySelectorAll('.modal-close-btn, .modal-cancel');
  const quoteModalTriggers = document.querySelectorAll('.trigger-quote-modal');
  const quoteProductInput = document.getElementById('modal-product-name');

  window.openQuoteModal = function (productName = '', category = '') {
    if (modalOverlay) {
      if (quoteProductInput && productName) {
        quoteProductInput.value = productName;
      }
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      const firstInput = modalOverlay.querySelector('input:not([type="hidden"]), select, textarea');
      if (firstInput) setTimeout(() => firstInput.focus(), 100);
    }
  };

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  quoteModalTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const product = btn.getAttribute('data-product') || '';
      const category = btn.getAttribute('data-category') || '';
      openQuoteModal(product, category);
    });
  });

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', closeModal);
  });

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 7. TOAST NOTIFICATION UTILITY
  // --------------------------------------------------------------------------
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  window.showToast = function (message, iconClass = 'bi-check-circle-fill') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <i class="bi ${iconClass} toast-icon"></i>
      <span>${message}</span>
    `;
    toastContainer.appendChild(toast);

    // Trigger reveal
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    // Auto dismiss
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3500);
  };

  // --------------------------------------------------------------------------
  // 8. FORM VALIDATION & SUBMISSION HANDLING
  // --------------------------------------------------------------------------
  const forms = document.querySelectorAll('form[data-validate="true"], .enquiry-form');

  forms.forEach(form => {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;

      const requiredInputs = form.querySelectorAll('[required]');
      requiredInputs.forEach(input => {
        const group = input.closest('.form-group') || input.parentElement;
        const val = input.value.trim();

        if (!val) {
          isValid = false;
          if (group) group.classList.add('has-error');
        } else if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          isValid = false;
          if (group) group.classList.add('has-error');
        } else if (input.type === 'tel' && !/^[\d\s+\-()]{7,20}$/.test(val)) {
          isValid = false;
          if (group) group.classList.add('has-error');
        } else {
          if (group) group.classList.remove('has-error');
        }

        // Live clean-up on typing
        input.addEventListener('input', () => {
          if (group) group.classList.remove('has-error');
        }, { once: true });
      });

      if (isValid) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.innerHTML : 'Submit';

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<i class="bi bi-arrow-repeat spin"></i> Processing...`;
        }

        // Simulate fast server response
        setTimeout(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
          }
          form.reset();
          closeModal();
          showToast('Quote request received! Our team will contact you within 2 hours.', 'bi-check2-circle');
        }, 800);
      } else {
        showToast('Please check the required fields and try again.', 'bi-exclamation-triangle-fill');
      }
    });
  });

  // Newsletter Form
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (input && input.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
        showToast('Thank you for subscribing to product updates!', 'bi-envelope-check-fill');
        input.value = '';
      } else {
        showToast('Please enter a valid email address.', 'bi-exclamation-circle');
      }
    });
  });

  // --------------------------------------------------------------------------
  // 9. PRODUCT GALLERY THUMBNAILS (PRODUCT-DETAILS.HTML)
  // --------------------------------------------------------------------------
  const thumbs = document.querySelectorAll('.thumb-item');
  const mainGalleryImg = document.getElementById('main-gallery-image');

  if (thumbs.length > 0 && mainGalleryImg) {
    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        const targetSrc = thumb.getAttribute('data-full-img');
        if (targetSrc) {
          mainGalleryImg.style.opacity = '0.4';
          setTimeout(() => {
            mainGalleryImg.src = targetSrc;
            mainGalleryImg.style.opacity = '1';
          }, 150);
        }
      });
    });
  }

  // Variant selector
  const variantPills = document.querySelectorAll('.variant-pill');
  variantPills.forEach(pill => {
    pill.addEventListener('click', () => {
      variantPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const sizeText = pill.getAttribute('data-size');
      const selectedSizeDisplay = document.getElementById('selected-variant-display');
      if (selectedSizeDisplay && sizeText) {
        selectedSizeDisplay.textContent = sizeText;
      }
    });
  });

  // --------------------------------------------------------------------------
  // 10. CLIENT-SIDE CATALOG FILTER & SEARCH ENGINE (PRODUCTS.HTML)
  // --------------------------------------------------------------------------
  const catalogGrid = document.getElementById('catalog-products-grid');
  const catalogSearchInput = document.getElementById('catalog-search-input');
  const categoryCheckboxes = document.querySelectorAll('.category-filter-checkbox');
  const brandCheckboxes = document.querySelectorAll('.brand-filter-checkbox');
  const sortSelect = document.getElementById('catalog-sort-select');
  const resultCountElem = document.getElementById('catalog-result-count');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  function filterCatalog() {
    if (!catalogGrid) return;

    const cards = Array.from(catalogGrid.querySelectorAll('.product-card'));
    const query = catalogSearchInput ? catalogSearchInput.value.toLowerCase().trim() : '';

    const selectedCategories = Array.from(categoryCheckboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value.toLowerCase());

    const selectedBrands = Array.from(brandCheckboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value.toLowerCase());

    let matchCount = 0;

    cards.forEach(card => {
      const title = (card.getAttribute('data-name') || '').toLowerCase();
      const cat = (card.getAttribute('data-category') || '').toLowerCase();
      const brand = (card.getAttribute('data-brand') || '').toLowerCase();
      const spec = (card.getAttribute('data-spec') || '').toLowerCase();

      const matchesQuery = !query || title.includes(query) || spec.includes(query) || brand.includes(query) || cat.includes(query);
      const matchesCat = selectedCategories.length === 0 || selectedCategories.includes(cat);
      const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(brand);

      if (matchesQuery && matchesCat && matchesBrand) {
        card.style.display = '';
        matchCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (resultCountElem) {
      resultCountElem.textContent = `${matchCount} Products Found`;
    }

    // Sort visible cards
    if (sortSelect) {
      const sortVal = sortSelect.value;
      const sortedCards = cards.filter(c => c.style.display !== 'none').sort((a, b) => {
        const priceA = parseFloat(a.getAttribute('data-price') || '0');
        const priceB = parseFloat(b.getAttribute('data-price') || '0');
        const nameA = (a.getAttribute('data-name') || '').toLowerCase();
        const nameB = (b.getAttribute('data-name') || '').toLowerCase();

        if (sortVal === 'price-low') return priceA - priceB;
        if (sortVal === 'price-high') return priceB - priceA;
        if (sortVal === 'name-az') return nameA.localeCompare(nameB);
        return 0; // default featured
      });

      sortedCards.forEach(c => catalogGrid.appendChild(c));
    }
  }

  if (catalogSearchInput) {
    catalogSearchInput.addEventListener('input', filterCatalog);
  }

  categoryCheckboxes.forEach(cb => cb.addEventListener('change', filterCatalog));
  brandCheckboxes.forEach(cb => cb.addEventListener('change', filterCatalog));

  if (sortSelect) {
    sortSelect.addEventListener('change', filterCatalog);
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      if (catalogSearchInput) catalogSearchInput.value = '';
      categoryCheckboxes.forEach(cb => cb.checked = false);
      brandCheckboxes.forEach(cb => cb.checked = false);
      if (sortSelect) sortSelect.value = 'featured';
      filterCatalog();
      showToast('All filters reset', 'bi-arrow-clockwise');
    });
  }

  // --------------------------------------------------------------------------
  // 11. QUICK PRODUCT FINDER WIDGET (HOMEPAGE)
  // --------------------------------------------------------------------------
  const homeFinderForm = document.getElementById('home-finder-form');
  if (homeFinderForm) {
    homeFinderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const catSelect = document.getElementById('finder-category');
      const kwInput = document.getElementById('finder-keyword');
      const cat = catSelect ? catSelect.value : '';
      const kw = kwInput ? encodeURIComponent(kwInput.value.trim()) : '';

      window.location.href = `products.html?category=${encodeURIComponent(cat)}&query=${kw}`;
    });
  }

  // Check URL params on products.html
  if (window.location.pathname.includes('products.html')) {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    const queryParam = urlParams.get('query');

    if (categoryParam) {
      categoryCheckboxes.forEach(cb => {
        if (cb.value.toLowerCase() === categoryParam.toLowerCase()) {
          cb.checked = true;
        }
      });
    }

    if (queryParam && catalogSearchInput) {
      catalogSearchInput.value = queryParam;
    }

    if (categoryParam || queryParam) {
      setTimeout(filterCatalog, 50);
    }
  }

  // --------------------------------------------------------------------------
  // 12. COUNTDOWN TIMER (COMING-SOON.HTML)
  // --------------------------------------------------------------------------
  const countdownElem = document.getElementById('countdown-timer');
  if (countdownElem) {
    // 45 days from current
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 45);

    function updateCountdown() {
      const now = new Date().getTime();
      const difference = targetDate.getTime() - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        const daysEl = document.getElementById('count-days');
        const hoursEl = document.getElementById('count-hours');
        const minEl = document.getElementById('count-minutes');
        const secEl = document.getElementById('count-seconds');

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minEl) minEl.textContent = String(minutes).padStart(2, '0');
        if (secEl) secEl.textContent = String(seconds).padStart(2, '0');
      }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // --------------------------------------------------------------------------
  // 13. ADDITIONAL ADDITIONS FOR HOME PAGE 2 & NAVIGATION DROPDOWNS
  // --------------------------------------------------------------------------

  // A. Mobile Dropdown Submenu Accordion Toggler
  const mobileDropdowns = document.querySelectorAll('.mobile-dropdown');
  mobileDropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.mobile-dropdown-toggle');
    const submenu = dropdown.querySelector('.mobile-submenu');
    if (toggle && submenu) {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const isActive = dropdown.classList.contains('active');
        if (isActive) {
          dropdown.classList.remove('active');
          submenu.style.maxHeight = null;
        } else {
          // Close other mobile submenus if open
          mobileDropdowns.forEach(other => {
            if (other !== dropdown) {
              other.classList.remove('active');
              const otherSub = other.querySelector('.mobile-submenu');
              if (otherSub) otherSub.style.maxHeight = null;
            }
          });
          
          dropdown.classList.add('active');
          submenu.style.maxHeight = submenu.scrollHeight + 'px';
        }
      });
    }
  });

  // B. Live Room Paint Visualizer Engine
  const swatchButtons = document.querySelectorAll('.color-swatch-btn');
  const roomWalls = document.querySelectorAll('.preview-wall');
  const detailsName = document.querySelector('.color-details-name');
  const detailsMeta = document.querySelector('.color-details-meta');

  swatchButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all swatches in this visualizer
      swatchButtons.forEach(sb => sb.classList.remove('active'));
      
      // Add active to current clicked swatch
      btn.classList.add('active');
      
      const hex = btn.getAttribute('data-hex');
      const name = btn.getAttribute('data-name');
      const code = btn.getAttribute('data-code');
      const finish = btn.getAttribute('data-finish') || 'Matte Finish';

      // Apply fill color with transition to preview walls
      roomWalls.forEach(wall => {
        wall.style.fill = hex;
      });

      // Update text details in the UI
      if (detailsName) detailsName.textContent = name;
      if (detailsMeta) detailsMeta.textContent = `${code} | ${finish}`;
      
      // Proactive micro-interaction confirmation toast
      if (window.showToast) {
        window.showToast(`Previewing: ${name}`, 'bi-brush-fill');
      }
    });
  });

  // C. Smart Paint Volume & Cans Estimator
  const calcBtn = document.getElementById('calc-estimate-btn');
  if (calcBtn) {
    calcBtn.addEventListener('click', () => {
      const widthVal = document.getElementById('estimator-width');
      const heightVal = document.getElementById('estimator-height');
      const doorsVal = document.getElementById('estimator-doors');
      const windowsVal = document.getElementById('estimator-windows');

      const width = parseFloat(widthVal ? widthVal.value : 0) || 0;
      const height = parseFloat(heightVal ? heightVal.value : 0) || 0;
      const doors = parseInt(doorsVal ? doorsVal.value : 0) || 0;
      const windows = parseInt(windowsVal ? windowsVal.value : 0) || 0;
      
      if (width <= 0 || height <= 0) {
        if (window.showToast) {
          window.showToast('Please enter valid width and height dimensions', 'bi-exclamation-triangle-fill');
        } else {
          alert('Please enter valid width and height dimensions.');
        }
        return;
      }

      // Paint coverage calculations:
      // Standard: 1 gallon of paint covers approx 350 sq ft (1 L covers approx 90 sq ft).
      // Total wall surface area = (Width * Height) minus standard deductions (door: 21 sq ft, window: 15 sq ft)
      const totalArea = (width * height) - (doors * 21) - (windows * 15);
      const finalArea = Math.max(0, totalArea);

      const litersNeeded = (finalArea / 90).toFixed(1);
      const gallonsNeeded = (finalArea / 350).toFixed(1);
      const cansNeeded = Math.ceil(finalArea / 90); // 1-Liter standard cans

      // Update calculations results card
      const areaVal = document.getElementById('result-area');
      const volumeVal = document.getElementById('result-volume');
      const cansVal = document.getElementById('result-cans');
      const resultsBox = document.querySelector('.estimator-results');

      if (areaVal) areaVal.textContent = `${Math.round(finalArea)} sq ft`;
      if (volumeVal) volumeVal.textContent = `${litersNeeded} L (${gallonsNeeded} Gal)`;
      if (cansVal) cansVal.textContent = `${cansNeeded} Can${cansNeeded !== 1 ? 's' : ''} (1L)`;
      
      if (resultsBox) {
        resultsBox.classList.add('show');
      }
      
      if (window.showToast) {
        window.showToast('Calculations updated', 'bi-calculator');
      }
    });
  }

  // D. Dynamic Collections Tab Switcher (Home Page 2)
  const tabButtons = document.querySelectorAll('.collection-tab-btn');
  const tabPanes = document.querySelectorAll('.collection-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabTarget = btn.getAttribute('data-tab');
      if (!tabTarget) return;
      
      // Deactivate all buttons
      tabButtons.forEach(tb => tb.classList.remove('active'));
      // Deactivate all panes
      tabPanes.forEach(tp => tp.classList.remove('active'));

      // Activate current button
      btn.classList.add('active');
      
      // Activate target tab panel
      const activePane = document.getElementById(`pane-${tabTarget}`);
      if (activePane) {
        activePane.classList.add('active');
      }
    });
  });

  // E. Asymmetric Grid Mouse Coordinates Tracker (for hover glowing effect)
  const glowCards = document.querySelectorAll('.interactive-glow-card');
  glowCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

})();

