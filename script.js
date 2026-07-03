/* =========================================================
   script.js
   Funcionalidades isoladas em funções nomeadas, inicializadas
   uma única vez ao carregar o DOM.
========================================================= */

/**
 * Inicializa os ícones Lucide (substitui as tags <i data-lucide="...">
 * pelos SVGs correspondentes).
 */
function initIcons() {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}

/**
 * Inicializa o AOS (Animate On Scroll) com animações discretas,
 * conforme especificado no briefing (fade up, fade left, fade right, zoom in).
 */
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }
}

/**
 * Controla a abertura/fechamento do menu mobile (off-canvas).
 */
function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  const closeMenu = () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
}

/**
 * Aplica um fundo com blur ao header assim que a página é rolada.
 */
function initNavbarScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 20);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

/**
 * Rolagem suave para âncoras internas, compensando a altura do header fixo.
 */
function initSmoothScroll() {
  const headerOffset = 84;

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/**
 * Controla o accordion de perguntas frequentes — apenas um item
 * aberto por vez.
 */
function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach((item) => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach((other) => other.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}

/**
 * Reserva para tracking de conversão nos botões de WhatsApp.
 * Preparado para Google Analytics (gtag) e Meta Pixel (fbq),
 * ativado automaticamente caso os scripts estejam presentes na página.
 */
function initConversionTracking() {
  document.querySelectorAll('a[href*="wa.me"]').forEach((button) => {
    button.addEventListener('click', () => {
      if (typeof gtag === 'function') {
        gtag('event', 'contato_whatsapp', {
          event_category: 'conversao',
          event_label: 'clique_whatsapp',
        });
      }
      if (typeof fbq === 'function') {
        fbq('track', 'Contact');
      }
    });
  });
}

/* ---------- Inicialização ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initAOS();
  initMobileMenu();
  initNavbarScroll();
  initSmoothScroll();
  initFaqAccordion();
  initConversionTracking();
});
