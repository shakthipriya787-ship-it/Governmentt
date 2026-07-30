document.addEventListener('DOMContentLoaded', function () {

  // ===== CHECK AUTH =====
  const user = JSON.parse(localStorage.getItem('govUser'));
  const currentPage = window.location.pathname.split('/').pop();

  if (!user) {
    window.location.href = 'login.html';
    return;
  }

  if (currentPage === 'dashboard-admin.html' && user.role !== 'admin') {
    window.location.href = 'dashboard-user.html';
    return;
  }

  if (currentPage === 'dashboard-user.html' && user.role === 'admin') {
    window.location.href = 'dashboard-admin.html';
    return;
  }

  // ===== POPULATE USER INFO =====
  document.querySelectorAll('.display-name').forEach(function (el) {
    el.textContent = user.name;
  });

  document.querySelectorAll('.display-role').forEach(function (el) {
    el.textContent = user.role === 'admin' ? 'Administrator' : 'User';
  });

  document.querySelectorAll('.display-email').forEach(function (el) {
    el.textContent = user.email;
  });

  document.querySelectorAll('.display-avatar').forEach(function (el) {
    const initials = user.name.split(' ').map(function (n) { return n[0]; }).join('').toUpperCase();
    el.textContent = initials;
  });

  const logoutLinks = document.querySelectorAll('.logout-link');
  logoutLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      localStorage.removeItem('govUser');
      window.location.href = 'login.html';
    });
  });

  // ===== SIDEBAR TOGGLE =====
  const toggleBtn = document.querySelector('.toggle-sidebar');
  const sidebar = document.querySelector('.dashboard-sidebar');
  const overlay = document.querySelector('.sidebar-overlay');

  if (toggleBtn) {
    toggleBtn.setAttribute('aria-label', 'Open dashboard menu');
    toggleBtn.setAttribute('aria-expanded', 'false');

    const mobileBrand = document.createElement('span');
    mobileBrand.className = 'dashboard-mobile-brand';
    mobileBrand.innerHTML = '<img src="images/stackly logo.webp" alt="Stackly">';
    toggleBtn.insertAdjacentElement('beforebegin', mobileBrand);
  }

  function toggleSidebar(open) {
    if (open) {
      sidebar.classList.add('open');
      if (overlay) overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    } else {
      sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (toggleBtn) {
      const icon = toggleBtn.querySelector('i');
      toggleBtn.classList.toggle('menu-open', open);
      if (icon) {
        icon.classList.toggle('fa-bars', !open);
        icon.classList.toggle('fa-xmark', open);
      }
      toggleBtn.setAttribute('aria-expanded', String(open));
      toggleBtn.setAttribute('aria-label', open ? 'Close dashboard menu' : 'Open dashboard menu');
    }
  }

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', function () {
      var isOpen = sidebar.classList.contains('open');
      toggleSidebar(!isOpen);
    });

    if (overlay) {
      overlay.addEventListener('click', function () {
        toggleSidebar(false);
      });
    }
  }

  // ===== ACTIVE SIDEBAR LINK =====
  document.querySelectorAll('.sidebar-nav a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // ===== REDIRECT ALL NON-SIDEBAR CLICKS TO 404 =====
  document.addEventListener('click', function (e) {
    var target = e.target.closest('a, button, .notification-icon, .user-dropdown');
    if (!target) return;

    var isSidebarLink = target.closest('.sidebar-nav, .sidebar-footer');
    var isToggleBtn = target.closest('.toggle-sidebar');
    var isOverlay = target.closest('.sidebar-overlay');

    if (isSidebarLink || isToggleBtn || isOverlay) return;

    e.preventDefault();
    window.location.href = '404.html';
  });

});
