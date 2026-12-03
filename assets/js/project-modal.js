'use strict';

// Opens project covers in a framed lightbox, keeping the Nord background/border.

const projectModal = document.getElementById('projectModal');

if (projectModal) {
  const modalImage = document.getElementById('projectModalImage');
  const modalTitle = document.getElementById('projectModalTitle');
  const modalCategory = document.getElementById('projectModalCategory');
  const projectLinks = document.querySelectorAll('.project-item > a');
  const closeTargets = projectModal.querySelectorAll('[data-project-close]');
  const closeButton = projectModal.querySelector('.project-modal-close');

  let lastFocusedElement = null;

  const openModal = (link) => {
    const sourceImage = link.querySelector('img');
    const title = link.querySelector('.project-title');
    const category = link.querySelector('.project-category');

    modalImage.src = link.getAttribute('href');
    modalImage.alt = sourceImage ? sourceImage.alt : '';
    modalTitle.textContent = title ? title.textContent : '';
    modalCategory.textContent = category ? category.textContent : '';

    lastFocusedElement = document.activeElement;
    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    window.dispatchEvent(new CustomEvent('project-modal:open'));

    window.requestAnimationFrame(() => closeButton.focus());
  };

  const closeModal = () => {
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    window.dispatchEvent(new CustomEvent('project-modal:close'));

    modalImage.src = '';

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  };

  projectLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      openModal(link);
    });
  });

  closeTargets.forEach((target) => {
    target.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (event) => {
    if (!projectModal.classList.contains('active')) return;

    if (event.key === 'Escape') {
      closeModal();
      return;
    }

    if (event.key === 'Tab') {
      // Only the close button is focusable inside the dialog.
      event.preventDefault();
      closeButton.focus();
    }
  });
}
