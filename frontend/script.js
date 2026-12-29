const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  mainNav.classList.toggle('open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('open');
    document.body.classList.remove('menu-open');
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 760) {
    menuToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('open');
    document.body.classList.remove('menu-open');
  }
});

const updateHeader = () => {
  document.querySelector('.site-header').classList.toggle('scrolled', window.scrollY > 80);
};
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mainNav.classList.contains('open')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    mainNav.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuToggle.focus();
  }
});

const tabs = document.querySelectorAll('.product-tabs button');
const panels = document.querySelectorAll('.product-panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-selected', 'false');
    });
    panels.forEach((panel) => panel.classList.remove('active'));

    tab.classList.add('active');
    tab.setAttribute('aria-selected', 'true');
    document.getElementById(tab.dataset.tab).classList.add('active');
    const count = { crushers: '01', spares: '02', casting: '03' };
    document.querySelector('#product-tab-count').textContent = count[tab.dataset.tab];
    document.querySelector('#product-tab-title').textContent = tab.textContent.trim();
  });
});

const accordion = document.querySelector('.accordion-toggle');
const accordionContent = document.querySelector('.accordion-content');

accordion.addEventListener('click', () => {
  const isOpen = accordion.getAttribute('aria-expanded') === 'true';
  accordion.setAttribute('aria-expanded', String(!isOpen));
  accordion.querySelector('.plus').textContent = isOpen ? '+' : '−';
  accordionContent.classList.toggle('open', !isOpen);
});

const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.main-nav a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: '-35% 0px -55%', threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

const quoteForm = document.querySelector('#quote-form');
quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = quoteForm.querySelector('.form-status');
  const formData = new FormData(quoteForm);
  const subject = encodeURIComponent(`Website enquiry: ${formData.get('requirement')}`);
  const body = encodeURIComponent(
    `Name: ${formData.get('name')}\n` +
    `Phone: ${formData.get('phone') || 'Not provided'}\n` +
    `Email: ${formData.get('email')}\n` +
    `Requirement: ${formData.get('requirement')}\n\n` +
    `Machine make/model: ${formData.get('machine') || 'Not provided'}\n` +
    `Target capacity (TPH): ${formData.get('tph') || 'Not provided'}\n` +
    `Alloy/material grade: ${formData.get('grade') || 'Not provided'}\n` +
    `Drawing/spec sheet: ${formData.get('drawing') || 'Not provided'}\n\n` +
    `${formData.get('message') || ''}`
  );
  status.textContent = 'Opening your email application…';
  window.location.href = `mailto:ektaengineering72@gmail.com?subject=${subject}&body=${body}`;
  quoteForm.reset();
});

document.querySelector('#year').textContent = new Date().getFullYear();

const openDialog = (id) => document.querySelector(id)?.showModal();
document.querySelector('#open-matrix')?.addEventListener('click', () => openDialog('#matrix-dialog'));
document.querySelector('#open-comparison')?.addEventListener('click', () => openDialog('#comparison-dialog'));
document.querySelector('#open-mtc')?.addEventListener('click', () => openDialog('#mtc-dialog'));
document.querySelector('#open-careers')?.addEventListener('click', () => openDialog('#careers-dialog'));

document.querySelectorAll('.dialog-close').forEach((button) => {
  button.addEventListener('click', () => button.closest('dialog').close());
});

document.querySelectorAll('.tool-dialog').forEach((dialog) => {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.querySelectorAll('[data-rfq-category], .spare-categories button').forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.dataset.rfqCategory || button.textContent.trim();
    const requirement = document.querySelector('#requirement');
    requirement.value = 'Spare parts';
    const message = document.querySelector('[name="message"]');
    message.value = `RFQ for: ${category}. Please include make/model, part number and worn-part dimensions.`;
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('.cad-callout').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.cad-callout').forEach((item) => item.classList.remove('selected'));
    button.classList.add('selected');
  });
});

document.querySelectorAll('.copy-button[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    await navigator.clipboard?.writeText(button.dataset.copy);
    const original = button.textContent;
    button.textContent = 'Copied';
    setTimeout(() => { button.textContent = original; }, 1600);
  });
});

const fileDrop = document.querySelector('#file-drop');
const fileInput = fileDrop?.querySelector('input');
['dragenter', 'dragover'].forEach((eventName) => {
  fileDrop?.addEventListener(eventName, (event) => {
    event.preventEventDefault();
    fileDrop.classList.add('dragging');
  });
});
['dragleave', 'drop'].forEach((eventName) => {
  fileDrop?.addEventListener(eventName, (event) => {
    event.preventEventDefault();
    fileDrop.classList.remove('dragging');
  });
});
fileDrop?.addEventListener('drop', (event) => {
  if (event.dataTransfer?.files?.length) fileInput.files = event.dataTransfer.files;
  fileDrop.querySelector('span').textContent = `${fileInput.files.length} file(s) selected`;
});
fileInput?.addEventListener('change', () => {
  fileDrop.querySelector('span').textContent = `${fileInput.files.length} file(s) selected`;
});

const careerForm = document.querySelector('#career-form');
careerForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(careerForm);
  const subject = encodeURIComponent(`Speculative application: ${data.get('career-area')}`);
  const body = encodeURIComponent(
    `Name: ${data.get('career-name')}\n` +
    `Email: ${data.get('career-email')}\n` +
    `Area: ${data.get('career-area')}\n\n` +
    `${data.get('career-experience') || ''}`
  );
  careerForm.querySelector('.form-status').textContent = 'Opening your email application…';
  window.location.href = `mailto:ektaengineering72@gmail.com?subject=${subject}&body=${body}`;
});

const catalogQuery = document.querySelector('#catalog-query');
catalogQuery?.addEventListener('input', () => {
  const query = catalogQuery.value.trim().toLowerCase();
  let matches = 0;
  document.querySelectorAll('.product-panel').forEach((panel) => {
    const matchesPanel = !query || panel.textContent.toLowerCase().includes(query);
    if (matchesPanel) matches += 1;
  });
  document.querySelector('#catalog-result-count').textContent = String(matches);
  if (query) {
    const target = [...document.querySelectorAll('.product-panel')].find((panel) => panel.textContent.toLowerCase().includes(query));
    if (target) {
      const tab = [...tabs].find((item) => item.dataset.tab === target.id);
      tab?.click();
    }
  }
});