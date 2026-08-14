/**
 * Master Application Bootstrapper & Lifecycle Orchestrator
 * Yogesh Raj Portfolio — 2026 Production Build
 */

import { initMotionSystem } from './modules/motion.js';
import { initHeroTerminal } from './modules/hero-terminal.js';
import { initProjects } from './modules/projects.js';
import { initDashboard } from './modules/dashboard.js';
import { initAiAssistant } from './modules/ai-assistant.js';
import { initContact } from './modules/contact.js';
import { initCertModal } from './modules/cert-modal.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dismiss App Loader smoothly
  const loader = document.getElementById('app-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 850);
  }

  // 2. Initialize all functional modules
  initMotionSystem();
  initHeroTerminal();
  initProjects();
  initDashboard();
  initAiAssistant();
  initContact();
  initCertModal();

  console.log(
    '%c⚡ Yogesh Raj — Software Engineer & AI/ML Portfolio 2026 initialized successfully.',
    'color: #f59e0b; font-family: monospace; font-size: 13px; font-weight: bold;'
  );
});
