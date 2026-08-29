const trackerData = {
  hotel: {
    heading: "Guest movement",
    count: "186",
    countLabel: "ACTIVE GUESTS",
    countSub: "+12% from yesterday",
    moments: "24",
    momentsLabel: "SERVICE MOMENTS",
    momentsSub: "8 need attention",
    dwell: "18",
    dwellSub: "Across all zones",
    mapStatus: "Live floor plan",
    activity: [
      ["AS", "Aarav checked in", "Lobby · Room 402", "2 min ago"],
      ["RK", "A service moment opened", "Pool deck · Table 03", "4 min ago"],
      ["NP", "Nisha entered the spa", "Wellness floor", "7 min ago"]
    ]
  },
  restaurant: {
    heading: "Table movement",
    count: "42",
    countLabel: "ACTIVE TABLES",
    countSub: "+6% from yesterday",
    moments: "11",
    momentsLabel: "SERVICE MOMENTS",
    momentsSub: "3 need attention",
    dwell: "46",
    dwellSub: "Average table time",
    mapStatus: "Live floor plan",
    activity: [
      ["JM", "Table 08 was seated", "Main dining · 4 guests", "1 min ago"],
      ["RK", "Order ready for pickup", "Kitchen pass · Order 421", "3 min ago"],
      ["AL", "Table 14 requested service", "Terrace · 2 guests", "6 min ago"]
    ]
  },
  school: {
    heading: "Campus movement",
    count: "1,248",
    countLabel: "STUDENTS ON CAMPUS",
    countSub: "+3% from yesterday",
    moments: "37",
    momentsLabel: "LIVE ALERTS",
    momentsSub: "5 need attention",
    dwell: "32",
    dwellSub: "Average zone time",
    mapStatus: "Live campus map",
    activity: [
      ["RS", "Riya entered the library", "North wing · Grade 8", "1 min ago"],
      ["TR", "Bus route 2 arrived", "East gate · 28 students", "4 min ago"],
      ["MK", "Attendance was completed", "Science block · Grade 10", "8 min ago"]
    ]
  },
  gym: {
    heading: "Member movement",
    count: "74",
    countLabel: "MEMBERS ACTIVE",
    countSub: "+9% from yesterday",
    moments: "16",
    momentsLabel: "COACH MOMENTS",
    momentsSub: "2 need attention",
    dwell: "54",
    dwellSub: "Average visit time",
    mapStatus: "Live gym floor",
    activity: [
      ["NV", "Neha started a workout", "Strength zone · Member 204", "1 min ago"],
      ["DA", "Coach check-in completed", "Studio 2 · Small group", "5 min ago"],
      ["SK", "New member toured the gym", "Welcome desk", "9 min ago"]
    ]
  },
  social: {
    heading: "Community movement",
    count: "3,842",
    countLabel: "PEOPLE ENGAGED",
    countSub: "+18% from yesterday",
    moments: "29",
    momentsLabel: "CONVERSATIONS",
    momentsSub: "6 need attention",
    dwell: "11",
    dwellSub: "Average reply time",
    mapStatus: "Live community view",
    activity: [
      ["PM", "A new mention needs a reply", "Instagram · @pavani", "1 min ago"],
      ["KT", "Campaign crossed 10k reach", "Summer launch · 10,240", "6 min ago"],
      ["VS", "Sentiment improved", "Weekly community pulse", "12 min ago"]
    ]
  }
};

const q = (selector, scope = document) => scope.querySelector(selector);
const qa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function renderActivity(items, feed) {
  if (!feed) return;
  feed.innerHTML = items.map(([initials, title, detail, time]) => `
    <div class="activity-item">
      <span class="activity-avatar">${initials}</span>
      <div><strong>${title}</strong><small>${detail}</small></div>
      <span class="activity-time">${time}</span>
    </div>
  `).join('');
}

function setTrackerVenue(venue, app) {
  const data = trackerData[venue];
  if (!data || !app) return;
  const setText = (selector, value) => { const element = q(selector, app); if (element) element.textContent = value; };
  setText('[data-tracker-heading]', data.heading);
  setText('[data-tracker-count]', data.count);
  setText('[data-tracker-count-label]', data.countLabel);
  setText('[data-tracker-count-sub]', data.countSub);
  setText('[data-tracker-moments]', data.moments);
  setText('[data-tracker-moments-label]', data.momentsLabel);
  setText('[data-tracker-moments-sub]', data.momentsSub);
  const dwell = q('[data-tracker-dwell]', app);
  if (dwell) dwell.innerHTML = `${data.dwell}<small> min</small>`;
  setText('[data-tracker-dwell-sub]', data.dwellSub);
  setText('[data-map-status]', data.mapStatus);
  renderActivity(data.activity, q('[data-activity-feed]', app));
  qa('.tracker-tab', app).forEach((tab) => {
    const active = tab.dataset.venue === venue;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    if (active && q('span', tab)) q('span', tab).textContent = data.count;
  });
}

qa('[data-tracker]').forEach((app) => {
  const defaultVenue = app.dataset.tracker || 'hotel';
  setTrackerVenue(defaultVenue, app);
  qa('.tracker-tab', app).forEach((tab) => tab.addEventListener('click', () => setTrackerVenue(tab.dataset.venue, app)));
});

qa('[data-mobile-toggle]').forEach((toggle) => {
  const target = q(`#${toggle.getAttribute('aria-controls')}`);
  toggle.addEventListener('click', () => {
    const open = target?.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  qa('a', target).forEach((link) => link.addEventListener('click', () => {
    target.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
});

qa('.faq-question').forEach((question) => {
  question.addEventListener('click', () => {
    const item = question.closest('.faq-item');
    const open = item.classList.toggle('open');
    question.setAttribute('aria-expanded', String(open));
  });
});

function showToast(message) {
  const toast = q('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove('show'), 4000);
}

const inquiryPhone = '918604683669';

function createInquiryMessage(form) {
  const data = new FormData(form);
  const value = (name, fallback = 'Not provided') => String(data.get(name) || fallback).trim();
  const page = document.title.split('|')[0].trim() || 'NEXORA OS website';
  return [
    'Hello NEXORA OS, I have a new inquiry.',
    '',
    `Source: ${page}`,
    `Name: ${value('name')}`,
    `Email: ${value('email')}`,
    `Company / organization: ${value('company')}`,
    `Business type: ${value('type')}`,
    `Message: ${value('message')}`
  ].join('\\n');
}

qa('[data-demo-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = q('input[type="email"]', form)?.value.trim();
    if (!email) return;
    const message = q('[data-form-message]', form);
    const inquiry = createInquiryMessage(form);
    const whatsappUrl = `https://wa.me/${inquiryPhone}?text=${encodeURIComponent(inquiry)}`;
    if (message) message.textContent = 'Opening WhatsApp with your inquiry...';
    form.reset();
    showToast('Opening WhatsApp — press Send to deliver your inquiry.');
    const popup = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (!popup) window.location.assign(whatsappUrl);
  });
});

const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 }) : null;
qa('.reveal').forEach((element) => revealObserver ? revealObserver.observe(element) : element.classList.add('visible'));

// Small pointer parallax gives the dashboard surfaces a tactile, product-like feel.
const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)');
if (motionPreference.matches) {
  qa('.hero-product, .platform-dashboard, .pulse-panel').forEach((surface) => {
    surface.addEventListener('pointermove', (event) => {
      const rect = surface.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      const depth = surface.classList.contains('hero-product') ? 5 : 2.5;
      surface.style.transform = `translate3d(${x * depth}px, ${y * depth}px, 0)`;
    });
    surface.addEventListener('pointerleave', () => {
      surface.style.removeProperty('transform');
    });
  });
}
