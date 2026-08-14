/**
 * Credentials & Certification Modal Module
 */

import { PORTFOLIO_DATA } from '../config.js';

export function initCertModal() {
  const modal = document.getElementById('cert-modal');
  const closeBtn = document.getElementById('modal-close-cert');
  const modalContent = document.getElementById('modal-cert-content');

  if (!modal || !modalContent) return;

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.btn-open-cert-modal');
    if (!card) return;

    const certName = card.getAttribute('data-cert-name');
    const cert = PORTFOLIO_DATA.certifications.find(c => c.name === certName) || {
      name: certName,
      organization: "Parul University / Industry Program",
      skillsGained: ["Computer Science", "Engineering Practices"]
    };

    modalContent.innerHTML = `
      <div style="padding: var(--space-8);">
        <span class="badge badge-amber" style="margin-bottom: var(--space-2);">Verified Credential</span>
        <h2 style="font-size: var(--font-size-xl); font-weight: 700; color: #ffffff; margin-bottom: var(--space-2);">${cert.name}</h2>
        <p style="font-size: var(--font-size-sm); color: var(--accent-amber-light); margin-bottom: var(--space-4);">${cert.organization}</p>
        <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: var(--space-4); margin-bottom: var(--space-6);">
          <h4 style="font-size: var(--font-size-xs); font-family: var(--font-mono); color: var(--text-secondary); text-transform: uppercase; margin-bottom: var(--space-2);">Key Competencies</h4>
          <div class="tech-tag-list">
            ${(cert.skillsGained || []).map(s => `<span class="tech-tag">${s}</span>`).join('')}
          </div>
        </div>
        <div style="display: flex; justify-content: flex-end;">
          <button class="btn btn-secondary btn-sm" id="btn-close-cert-inner">Close Preview</button>
        </div>
      </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    document.getElementById('btn-close-cert-inner')?.addEventListener('click', closeModal);
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });
}
