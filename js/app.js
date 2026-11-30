/**
 * VELO COMMUTER - GLOBAL APPLICATION CONTROLLER
 * Theme toggle, mobile menu, toast notification system, smooth navigation, FAQ accordion.
 */

// Toast Notification Engine
window.showToast = function(message, type = 'info') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const iconMap = {
    success: 'ri-checkbox-circle-fill',
    warning: 'ri-alert-fill',
    info: 'ri-information-fill',
    error: 'ri-error-warning-fill'
  };

  toast.innerHTML = `
    <div class="toast-icon"><i class="${iconMap[type] || 'ri-notification-3-line'}"></i></div>
    <div class="toast-text">${message}</div>
    <button class="toast-close" type="button"><i class="ri-close-line"></i></button>
  `;

  toastContainer.appendChild(toast);

  // Auto dismiss after 3.5 seconds
  const dismissTimer = setTimeout(() => {
    removeToast(toast);
  }, 3500);

  toast.querySelector('.toast-close').addEventListener('click', () => {
    clearTimeout(dismissTimer);
    removeToast(toast);
  });

  function removeToast(el) {
    el.classList.add('fade-out');
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 300);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Management (Dark / Light) synced with #theme-toggle-input checkbox
  const themeToggleInput = document.getElementById('theme-toggle-input');
  const savedTheme = localStorage.getItem('velo_theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);
  if (themeToggleInput) {
    themeToggleInput.checked = (savedTheme === 'light');
    themeToggleInput.addEventListener('change', () => {
      const newTheme = themeToggleInput.checked ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('velo_theme', newTheme);
      if (window.showToast) {
        window.showToast(`Switched to ${newTheme === 'dark' ? 'Dark Mode' : 'Light Mode'}`, 'info');
      }
    });
  }

  // 1b. Header Account / Sign Out Handler
  const accountBtn = document.querySelector('.btn-header-account');
  if (accountBtn) {
    const isAdmin = localStorage.getItem('velo_admin_logged_in') === 'true';
    const isCustomer = localStorage.getItem('velo_customer_logged_in') === 'true';
    if (isAdmin) {
      accountBtn.href = 'admin.html';
      accountBtn.innerHTML = '<i class="ri-shield-user-line"></i> <span>Admin Portal</span>';
    } else if (isCustomer) {
      accountBtn.href = '#logout';
      accountBtn.title = 'Click to Sign Out';
      accountBtn.innerHTML = '<i class="ri-logout-box-r-line"></i> <span>Sign Out</span>';
      accountBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('velo_customer_logged_in');
        localStorage.removeItem('velo_admin_logged_in');
        localStorage.removeItem('velo_current_user');
        window.location.replace('login.html');
      });
    }
  }

  // 2. Sticky Navbar Glass Effect
  const navbar = document.getElementById('main-nav');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        navbar.classList.add('nav-scrolled');
      } else {
        navbar.classList.remove('nav-scrolled');
      }
    });
  }

  // 3. Mobile Navigation Menu Toggle synced with #mobile-menu-toggle
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav-drawer');
  if (mobileNav && mobileMenuToggle) {
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenuToggle.checked = false;
      });
    });
  }

  // 4. Smooth Anchor Link Scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#' || !targetId) return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 5. FAQ Accordion
  document.querySelectorAll('.faq-item-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.faq-item');
      const isOpen = item.classList.contains('active');

      // Close other open FAQ items
      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('active'));

      if (!isOpen) {
        item.classList.add('active');
      }
    });
  });

  // 6. Newsletter Subscription Handler
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[type="email"]');
      const email = emailInput ? emailInput.value.trim() : '';
      if (!email) return;

      const submitBtn = newsletterForm.querySelector('button[type="submit"]');
      submitBtn.innerHTML = '<i class="ri-check-line"></i> Subscribed!';
      submitBtn.disabled = true;

      window.showToast('Welcome to Velo! Use code "FIRSTCOMMUTE" for 15% off.', 'success');
      emailInput.value = '';

      setTimeout(() => {
        submitBtn.innerHTML = 'Join Newsletter';
        submitBtn.disabled = false;
      }, 3500);
    });
  }
});
