/**
 * Bibliothèque en ligne — app.js
 * Gère : burger menu, modale de suppression, toggle mot de passe
 */

'use strict';

/* ── Burger menu (navigation mobile) ──────────────────────── */
(function initBurger() {
  const burger  = document.getElementById('navBurger');
  const menu    = document.getElementById('navMenu');
  if (!burger || !menu) return;

  burger.addEventListener('click', function () {
    const isOpen = menu.classList.toggle('is-open');
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  // Fermer le menu si on clique en dehors
  document.addEventListener('click', function (e) {
    if (!burger.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });

  // Fermer le menu sur resize vers desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth >= 768) {
      menu.classList.remove('is-open');
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
})();


/* ── Modale de confirmation de suppression ─────────────────── */
(function initDeleteModal() {
  const modal      = document.getElementById('deleteModal');
  const cancelBtn  = document.getElementById('modalCancel');
  const deleteForm = document.getElementById('deleteForm');
  const titleEl    = document.getElementById('modalBookTitle');

  if (!modal) return;

  // Ouvrir la modale au clic sur un bouton "Supprimer"
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('[data-delete-id]');
    if (!btn) return;

    const bookId    = btn.dataset.deleteId;
    const bookTitle = btn.dataset.deleteTitle;

    if (titleEl)    titleEl.textContent = bookTitle;
    if (deleteForm) deleteForm.action   = '/admin/books/' + bookId + '/delete';

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    // Focus sur le bouton Annuler (accessibilité)
    if (cancelBtn) cancelBtn.focus();
  });

  // Fermer la modale
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

  // Fermer en cliquant sur l'overlay
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  // Fermer avec Échap
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
})();


/* ── Toggle affichage mot de passe ─────────────────────────── */
(function initPasswordToggle() {
  document.querySelectorAll('.password-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const targetId = btn.dataset.target;
      const input    = document.getElementById(targetId);
      if (!input) return;

      const isHidden = input.type === 'password';
      input.type     = isHidden ? 'text' : 'password';
      btn.textContent = isHidden ? '🙈' : '👁';
      btn.setAttribute('aria-label', isHidden ? 'Masquer le mot de passe' : 'Afficher le mot de passe');
    });
  });
})();


/* ── Disparition automatique des alertes flash ─────────────── */
(function initAlertAutoDismiss() {
  const alerts = document.querySelectorAll('.alert');
  alerts.forEach(function (alert) {
    setTimeout(function () {
      alert.style.transition = 'opacity 0.5s ease';
      alert.style.opacity    = '0';
      setTimeout(function () { alert.remove(); }, 500);
    }, 4000); // disparaît après 4 secondes
  });
})();


/* ── Confirmation de navigation si formulaire modifié ──────── */
(function initUnsavedChanges() {
  const form = document.querySelector('form.form');
  if (!form) return;

  let isDirty = false;

  form.addEventListener('input', function () { isDirty = true; });
  form.addEventListener('submit', function () { isDirty = false; });

  window.addEventListener('beforeunload', function (e) {
    if (isDirty) {
      e.preventDefault();
      e.returnValue = 'Des modifications non sauvegardées seront perdues.';
    }
  });
})();
