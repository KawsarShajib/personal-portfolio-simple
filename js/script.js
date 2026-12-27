// Theme toggle (light/dark) with localStorage persistence
const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const themeLabel = themeToggle.querySelector('.theme-label');
const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

const getActiveTheme = () => {
  if (root.dataset.theme === 'light' || root.dataset.theme === 'dark') {
    return root.dataset.theme;
  }
  return darkMedia.matches ? 'dark' : 'light';
};

const syncThemeButton = theme => {
  const next = theme === 'dark' ? 'light' : 'dark';
  themeLabel.textContent = next === 'dark' ? 'Dark' : 'Light';
  themeToggle.setAttribute('aria-label', `Switch to ${next} mode`);
};

syncThemeButton(getActiveTheme());

themeToggle.addEventListener('click', () => {
  const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch (e) {}
  syncThemeButton(next);
});

darkMedia.addEventListener('change', () => {
  if (!root.dataset.theme) {
    syncThemeButton(getActiveTheme());
  }
});

// Mobile menu
const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
const setMenu = open => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
};
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });

// Build and animate skill bars from data-level
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const skillsSection = document.getElementById('skills');
const skillItems = [];

const skillCards = skillsSection ? skillsSection.querySelectorAll('.card') : [];
skillCards.forEach((card, cardIndex) => {
  card.style.setProperty('--card-delay', `${cardIndex * 90}ms`);
  card.querySelectorAll('[data-level]').forEach((skill, itemIndex) => {
    const level = Math.min(100, Math.max(0, Number(skill.dataset.level) || 0));
    const delay = cardIndex * 100 + itemIndex * 110 + 100;
    const nameText = skill.textContent.trim();

    const head = document.createElement('span');
    head.className = 'skill-head';
    const nameEl = document.createElement('span');
    nameEl.className = 'skill-name';
    nameEl.textContent = nameText;
    const pctEl = document.createElement('span');
    pctEl.className = 'skill-pct';
    pctEl.setAttribute('aria-hidden', 'true');
    pctEl.textContent = prefersReducedMotion ? `${level}%` : '0%';
    head.append(nameEl, pctEl);

    const bar = document.createElement('span');
    bar.className = 'bar';
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-label', `${nameText} proficiency`);
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
    bar.setAttribute('aria-valuenow', String(level));
    const fill = document.createElement('i');
    fill.style.setProperty('--level', String(level / 100));
    fill.style.setProperty('--delay', `${delay}ms`);
    bar.append(fill);

    skill.replaceChildren(head, bar);
    skillItems.push({ pctEl, level, delay });
  });
});

const animateSkillCounters = () => {
  const duration = 950;
  const startBase = performance.now();
  const step = now => {
    let pending = false;
    skillItems.forEach(item => {
      const elapsed = now - startBase - item.delay;
      if (elapsed <= 0) {
        pending = true;
        return;
      }
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      item.pctEl.textContent = `${Math.round(eased * item.level)}%`;
      if (progress < 1) pending = true;
    });
    if (pending) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

if (skillsSection && skillItems.length > 0) {
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    skillItems.forEach(item => { item.pctEl.textContent = `${item.level}%`; });
  } else {
    skillsSection.classList.add('skills-animate');
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        skillsSection.classList.add('in-view');
        animateSkillCounters();
        observer.unobserve(skillsSection);
      }
    }, { threshold: 0.12 });
    observer.observe(skillsSection);
  }
}

// Project filtering generated from each card's data-tags or .stack list
const projectsSection = document.getElementById('projects');
if (projectsSection) {
  const projectGrid = projectsSection.querySelector('.grid');
  const projectCards = Array.from(projectsSection.querySelectorAll('article.card'));

  const tagMap = new Map();
  const cardTags = projectCards.map(card => {
    const raw = card.dataset.tags || card.querySelector('.stack')?.textContent || '';
    const unique = new Map();
    raw.split(',').forEach(part => {
      const label = part.trim();
      if (!label) return;
      const key = label.toLowerCase();
      if (!unique.has(key)) unique.set(key, label);
    });
    unique.forEach((label, key) => {
      const entry = tagMap.get(key) || { key, label, count: 0 };
      entry.count += 1;
      tagMap.set(key, entry);
    });
    return new Set(unique.keys());
  });

  if (projectGrid && tagMap.size > 0) {
    const sortedTags = Array.from(tagMap.values()).sort(
      (a, b) => b.count - a.count || a.label.localeCompare(b.label)
    );

    const toolbar = document.createElement('div');
    toolbar.className = 'project-toolbar';

    const filters = document.createElement('div');
    filters.className = 'project-filters';
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', 'Filter projects by technology');

    const countEl = document.createElement('p');
    countEl.className = 'project-count';
    countEl.setAttribute('role', 'status');
    countEl.setAttribute('aria-live', 'polite');

    const makeFilterBtn = (key, label, count) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-btn';
      btn.dataset.filter = key;
      btn.setAttribute('aria-pressed', key === 'all' ? 'true' : 'false');

      const textSpan = document.createElement('span');
      textSpan.textContent = label;
      const countSpan = document.createElement('span');
      countSpan.className = 'filter-count';
      countSpan.setAttribute('aria-hidden', 'true');
      countSpan.textContent = String(count);

      btn.append(textSpan, countSpan);
      return btn;
    };

    filters.append(makeFilterBtn('all', 'All', projectCards.length));
    sortedTags.forEach(tag => {
      filters.append(makeFilterBtn(tag.key, tag.label, tag.count));
    });

    const updateCount = (shown, filterLabel) => {
      const total = projectCards.length;
      if (!filterLabel) {
        countEl.textContent = `Showing ${shown} of ${total} projects`;
      } else {
        const noun = shown === 1 ? 'project' : 'projects';
        countEl.textContent = `Showing ${shown} ${noun} for ${filterLabel}`;
      }
    };

    const applyFilter = (key, filterLabel) => {
      let shown = 0;
      projectCards.forEach((card, index) => {
        const matches = key === 'all' || cardTags[index].has(key);
        card.hidden = !matches;
        card.classList.remove('is-entering');
        if (matches) {
          shown += 1;
          if (!prefersReducedMotion) {
            void card.offsetWidth;
            card.classList.add('is-entering');
          }
        }
      });

      filters.querySelectorAll('.filter-btn').forEach(btn => {
        btn.setAttribute('aria-pressed', btn.dataset.filter === key ? 'true' : 'false');
      });

      updateCount(shown, key === 'all' ? '' : filterLabel);
    };

    filters.addEventListener('click', e => {
      const btn = e.target.closest('.filter-btn');
      if (!btn || btn.getAttribute('aria-pressed') === 'true') return;
      const key = btn.dataset.filter;
      const label = key === 'all' ? '' : (tagMap.get(key)?.label || key);
      applyFilter(key, label);
    });

    updateCount(projectCards.length, '');
    toolbar.append(filters, countEl);
    projectsSection.insertBefore(toolbar, projectGrid);
  }
}

// Download CV button feedback (keeps native PDF download intact)
const downloadCvBtn = document.getElementById('download-cv');
if (downloadCvBtn) {
  const cvLabel = downloadCvBtn.querySelector('.cv-label');
  let cvTimer = null;
  downloadCvBtn.addEventListener('click', () => {
    downloadCvBtn.classList.add('is-downloading');
    if (cvLabel) cvLabel.textContent = 'Download started';
    clearTimeout(cvTimer);
    cvTimer = setTimeout(() => {
      downloadCvBtn.classList.remove('is-downloading');
      if (cvLabel) cvLabel.textContent = 'Download CV';
    }, 2200);
  });
}

// Contact form: sends message directly via FormSubmit.co AJAX endpoint
const contactForm = document.getElementById('form');
if (contactForm) {
  const statusEl = document.getElementById('status');
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const defaultBtnText = submitBtn ? submitBtn.textContent : 'Send message';
  const contactEmail = 'kawsar117@gmail.com';
  const endpoint = `https://formsubmit.co/ajax/${contactEmail}`;
  // Alternative hashed alias for the same inbox:
  // const endpoint = 'https://formsubmit.co/ajax/c3ad4e12933a27760ba00a7d09efe892';

  const setStatus = (text, state = '', mailtoHref = '') => {
    if (!statusEl) return;
    statusEl.className = state ? `is-${state}` : '';
    statusEl.textContent = text;
    if (mailtoHref) {
      statusEl.append(' ');
      const link = document.createElement('a');
      link.href = mailtoHref;
      link.textContent = `Open email draft to ${contactEmail}`;
      statusEl.append(link);
    }
  };

  const buildMailtoHref = (name, email, message) => {
    const subject = encodeURIComponent(`Portfolio message from ${name || 'visitor'}`);
    const body = encodeURIComponent(`${message}\n\nReply to: ${email}`);
    return `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const data = new FormData(contactForm);

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const honey = String(data.get('_honey') || '').trim();
    const mailtoHref = buildMailtoHref(name, email, message);

    if (!name || !email || !message) {
      setStatus('Please fill in your name, email, and message.', 'error');
      return;
    }

    if (window.location.protocol === 'file:') {
      setStatus(
        'Direct sending requires running on a web server (Netlify or localhost).',
        'error',
        mailtoHref
      );
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
    setStatus('Sending your message...');

    const slowTimer = setTimeout(() => {
      setStatus(
        'Still sending — FormSubmit can take up to 60 seconds. Please keep this page open.'
      );
    }, 6000);

    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutTimer = setTimeout(() => {
      if (controller) controller.abort();
    }, 70000);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        signal: controller ? controller.signal : undefined,
        body: JSON.stringify({
          name,
          email,
          message,
          _replyto: email,
          _subject: String(
            data.get('_subject') || `Portfolio message from ${name}`
          ),
          _template: String(data.get('_template') || 'table'),
          _captcha: 'false',
          _url: window.location.href,
          _honey: honey
        })
      });

      let result = {};
      try {
        result = await response.json();
      } catch (parseErr) {}

      const succeeded =
        response.ok && (result.success === true || result.success === 'true');

      if (succeeded) {
        contactForm.reset();
        setStatus(
          'Message sent! Thank you for reaching out — I will reply soon.',
          'success'
        );
      } else {
        const msg = typeof result.message === 'string' ? result.message : '';
        if (msg.toLowerCase().includes('activat')) {
          setStatus(
            `Form activation pending. Check ${contactEmail} for the FormSubmit activation email.`,
            'error',
            mailtoHref
          );
        } else {
          const detail = msg || (!response.ok ? `Server error (HTTP ${response.status}).` : '');
          setStatus(
            detail
              ? `${detail} Could not send right now.`
              : 'Could not send your message right now.',
            'error',
            mailtoHref
          );
        }
      }
    } catch (err) {
      const isTimeout = err && err.name === 'AbortError';
      setStatus(
        isTimeout
          ? 'The email service timed out. Please try again.'
          : 'Network error — could not send your message. Please try again.',
        'error',
        mailtoHref
      );
    } finally {
      clearTimeout(slowTimer);
      clearTimeout(timeoutTimer);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = defaultBtnText;
      }
    }
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
