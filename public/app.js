/* ==========================================================================
   ESSÊNCIA DIGITAL — Interactions, Telemetry & Official Conversion Engine
   Domain: https://essenciadigital.chat · WhatsApp: +55 (21) 99557-7207
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '5521995577207';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 1. Scroll Progress & Sticky Navbar State ─────────────────────────── */
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const href = link.getAttribute('href') || '';
      if (!href.startsWith('#')) return null;
      return document.querySelector(href);
    })
    .filter(Boolean);

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;

    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (navbar) navbar.classList.toggle('scrolled', scrollTop > 24);

    if (observedSections.length > 0) {
      let currentId = '';
      for (const sec of observedSections) {
        const top = sec.offsetTop - 160;
        if (scrollTop >= top) currentId = `#${sec.id}`;
      }
      navLinks.forEach((link) => {
        const href = link.getAttribute('href') || '';
        if (href.startsWith('#')) {
          link.classList.toggle('active', href === currentId);
        }
      });
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ── 2. Reveal on Scroll & KPI Counter ────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else if (revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  const counterEl = document.querySelector('[data-counter-target]');
  if (counterEl && !prefersReducedMotion) {
    const target = Number(counterEl.dataset.counterTarget || 1200);
    const prefix = counterEl.dataset.counterPrefix || '';
    const suffix = counterEl.dataset.counterSuffix || '';
    const duration = 1200;
    const startTime = performance.now();

    function tick(now) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      counterEl.textContent = `${prefix}${current.toLocaleString('pt-BR')}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ── 3. Tactile Cursor Spotlight on Cards ─────────────────────────────── */
  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-spotlight]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  /* ── 4. Interactive Case Study Telemetry Bars ─────────────────────────── */
  document.querySelectorAll('[data-case-chart]').forEach((chart) => {
    const readout = chart.querySelector('[data-chart-readout]');
    const bars = Array.from(chart.querySelectorAll('.case-bar-btn'));

    function activateBar(btn) {
      bars.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (readout && btn.dataset.label) {
        readout.textContent = btn.dataset.label;
      }
    }

    bars.forEach((btn) => {
      btn.addEventListener('mouseenter', () => activateBar(btn));
      btn.addEventListener('focus', () => activateBar(btn));
      btn.addEventListener('click', () => activateBar(btn));
    });
  });

  /* ── 5. Interactive Scale Simulator ───────────────────────────────────── */
  const budgetRange = document.getElementById('budgetRange');
  const budgetValueEl = document.getElementById('budgetValue');
  const simLeadsRangeEl = document.getElementById('simLeadsRange');
  const simCplRangeEl = document.getElementById('simCplRange');
  const simDailyLeadsEl = document.getElementById('simDailyLeads');
  const nicheButtons = Array.from(document.querySelectorAll('.niche-btn'));
  const simCtaBtn = document.getElementById('simCtaBtn');

  const simState = {
    budget: 2500,
    niche: 'Saúde & Clínicas',
    cplMin: 3.5,
    cplMax: 6.2,
  };

  function formatBRL(val, decimals = 0) {
    return val.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  function updateSimulator() {
    if (!budgetRange) return;
    const min = Number(budgetRange.min);
    const max = Number(budgetRange.max);
    const pct = ((simState.budget - min) / (max - min)) * 100;

    budgetRange.style.background = `linear-gradient(90deg, #C8A86B 0%, #E7CFA0 ${pct}%, rgba(245,243,238,0.12) ${pct}%)`;

    const leadsConservative = Math.round(simState.budget / simState.cplMax);
    const leadsOptimistic = Math.round(simState.budget / simState.cplMin);
    const dailyMin = Math.max(1, Math.round(leadsConservative / 30));
    const dailyMax = Math.max(2, Math.round(leadsOptimistic / 30));

    if (budgetValueEl) budgetValueEl.textContent = formatBRL(simState.budget);
    if (simLeadsRangeEl) {
      simLeadsRangeEl.textContent = `${leadsConservative.toLocaleString('pt-BR')} – ${leadsOptimistic.toLocaleString('pt-BR')}`;
    }
    if (simCplRangeEl) {
      simCplRangeEl.textContent = `${formatBRL(simState.cplMin, 2)} – ${formatBRL(simState.cplMax, 2)}`;
    }
    if (simDailyLeadsEl) {
      simDailyLeadsEl.textContent = `${dailyMin} – ${dailyMax} contatos/dia`;
    }
  }

  if (budgetRange) {
    budgetRange.addEventListener('input', (e) => {
      simState.budget = Math.max(1000, Number(e.target.value));
      updateSimulator();
    });
  }

  nicheButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      nicheButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      simState.niche = btn.dataset.niche || 'Saúde & Clínicas';
      simState.cplMin = Number(btn.dataset.cplMin || 3.5);
      simState.cplMax = Number(btn.dataset.cplMax || 6.2);
      updateSimulator();
    });
  });

  updateSimulator();

  /* ── 6. FAQ Accordion ─────────────────────────────────────────────────── */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));

  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-trigger');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ── 7. Mobile Navigation Drawer ──────────────────────────────────────── */
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerOpen(open) {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (navToggle) navToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer && mobileDrawer.classList.contains('open');
      setDrawerOpen(!isOpen);
    });
  }

  document.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => setDrawerOpen(false));
  });

  /* ── 8. Diagnostic Modal & Official WhatsApp Handoff ──────────────────── */
  const modal = document.getElementById('diagnosticModal');
  const modalContextChip = document.getElementById('modalContextChip');
  const form = document.getElementById('diagnosticForm');
  const leadNameInput = document.getElementById('leadName');
  const leadNicheSelect = document.getElementById('leadNiche');
  const leadBudgetSelect = document.getElementById('leadBudget');

  let activeContext = 'Análise Gratuita';

  function mapBudgetToOption(budget) {
    if (budget <= 1500) return 'R$ 1.000 a R$ 1.500/mês';
    if (budget <= 3500) return 'R$ 1.500 a R$ 3.500/mês';
    if (budget <= 8000) return 'R$ 3.500 a R$ 8.000/mês';
    return 'Acima de R$ 8.000/mês';
  }

  function openModal(context, prefillNiche, prefillBudget) {
    if (!modal) return;
    activeContext = context || 'Análise Gratuita';
    if (modalContextChip) modalContextChip.textContent = activeContext;

    if (prefillNiche && leadNicheSelect) {
      const match = Array.from(leadNicheSelect.options).find(
        (opt) => opt.value.toLowerCase() === prefillNiche.toLowerCase()
      );
      if (match) leadNicheSelect.value = match.value;
    }

    if (typeof prefillBudget === 'number' && leadBudgetSelect) {
      leadBudgetSelect.value = mapBudgetToOption(prefillBudget);
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      if (leadNameInput) leadNameInput.focus();
    }, 120);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.openModal, btn.dataset.prefillNiche);
    });
  });

  if (simCtaBtn) {
    simCtaBtn.addEventListener('click', () => {
      const label = `Simulação · ${simState.niche} (${formatBRL(simState.budget)}/mês)`;
      openModal(label, simState.niche, simState.budget);
    });
  }

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && modal.classList.contains('open')) closeModal();
      if (mobileDrawer && mobileDrawer.classList.contains('open')) setDrawerOpen(false);
    }
  });

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = leadNameInput ? leadNameInput.value.trim() : '';
      const niche = leadNicheSelect ? leadNicheSelect.value : '';
      const budget = leadBudgetSelect ? leadBudgetSelect.value : '';

      const message = [
        'Olá, equipe Essência Digital!',
        'Vim pelo site (essenciadigital.chat) e gostaria de solicitar uma análise gratuita para atrair mais clientes e melhorar o atendimento no WhatsApp.',
        '',
        `• Interesse: ${activeContext}`,
        `• Nome / Empresa: ${name || 'Não informado'}`,
        `• Foco Principal: ${niche}`,
        `• Investimento estimado em anúncios: ${budget}`,
      ].join('\n');

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      closeModal();
      form.reset();
    });
  }
})();
