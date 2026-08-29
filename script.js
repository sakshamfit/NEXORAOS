const venueData = {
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
    tabCount: "186",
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
    tabCount: "42",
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
    tabCount: "1,248",
    activity: [
      ["RS", "Riya entered the library", "North wing · Grade 8", "1 min ago"],
      ["TR", "Bus route 2 arrived", "East gate · 28 students", "4 min ago"],
      ["MK", "Attendance was completed", "Science block · Grade 10", "8 min ago"]
    ]
  }
};

const activityFeed = document.querySelector('#activity-feed');
const trackerHeading = document.querySelector('#tracker-heading');
const activeCount = document.querySelector('#active-count');
const metricLabelOne = document.querySelector('#metric-label-one');
const metricSubOne = document.querySelector('#metric-sub-one');
const momentCount = document.querySelector('#moment-count');
const metricLabelTwo = document.querySelector('#metric-label-two');
const metricSubTwo = document.querySelector('#metric-sub-two');
const dwellTime = document.querySelector('#dwell-time');
const metricSubThree = document.querySelector('#metric-sub-three');
const mapStatus = document.querySelector('#map-status');

function renderActivity(items) {
  activityFeed.innerHTML = items.map(([initials, title, detail, time]) => `
    <div class="activity-item">
      <span class="activity-avatar">${initials}</span>
      <div><strong>${title}</strong><small>${detail}</small></div>
      <span class="activity-time">${time}</span>
    </div>
  `).join('');
}

function setVenue(venue) {
  const data = venueData[venue];
  if (!data) return;
  trackerHeading.textContent = data.heading;
  activeCount.textContent = data.count;
  metricLabelOne.textContent = data.countLabel;
  metricSubOne.textContent = data.countSub;
  momentCount.textContent = data.moments;
  metricLabelTwo.textContent = data.momentsLabel;
  metricSubTwo.textContent = data.momentsSub;
  dwellTime.innerHTML = `${data.dwell}<small> min</small>`;
  metricSubThree.textContent = data.dwellSub;
  mapStatus.textContent = data.mapStatus;
  renderActivity(data.activity);
  document.querySelectorAll('.venue-tab').forEach((tab) => {
    const active = tab.dataset.venue === venue;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    if (active) tab.querySelector('span').textContent = data.tabCount;
  });
}

document.querySelectorAll('.venue-tab').forEach((tab) => {
  tab.addEventListener('click', () => setVenue(tab.dataset.venue));
});

renderActivity(venueData.hotel.activity);

function updateSyncTime() {
  const sync = document.querySelector('#last-sync');
  if (sync) sync.textContent = 'Synced just now';
}
setInterval(updateSyncTime, 30000);

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
menuToggle?.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('.mobile-menu a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const form = document.querySelector('#demo-form');
const formSuccess = document.querySelector('#form-success');
const toast = document.querySelector('#toast');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.querySelector('#work-email').value.trim();
  if (!email) return;
  formSuccess.textContent = `Thanks — we'll send a walkthrough to ${email}.`;
  form.reset();
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 4000);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
