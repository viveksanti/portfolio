const data = window.PORTFOLIO;

document.querySelector('#hero-intro').textContent = data.intro;
document.querySelector('#about-copy').textContent = data.about;
document.querySelector('#year').textContent = new Date().getFullYear();

/* ── Projects: horizontal scroll-snap slider ── */
const projectTrack = document.querySelector('#project-list');
projectTrack.innerHTML = data.projects.map((project, i) => `
  <article class="proj-card" data-accent="${project.accent}" style="--i:${i}">
    <div class="proj-card-inner">
      <div class="proj-card-head">
        <span class="proj-num">${project.number}</span>
        <p class="proj-type">${project.type}</p>
      </div>
      <div class="proj-card-body">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tags">${project.tags.map(t => `<span>${t}</span>`).join('')}</div>
        ${project.link ? `<a class="project-link" href="${project.link.url}" target="_blank" rel="noreferrer">${project.link.label} ↗</a>` : ''}
      </div>
      <div class="proj-card-visual ${project.accent}" aria-hidden="true">
        <div class="visual-bar"><i></i><i></i><i></i></div>
        <div class="visual-grid"><span></span><span></span><span></span><span></span><span></span><span></span></div>
        <b>${project.number}</b>
      </div>
    </div>
  </article>`).join('');

/* Slider nav dots */
const dotsWrap = document.querySelector('#proj-dots');
data.projects.forEach((_, i) => {
  const d = document.createElement('button');
  d.setAttribute('aria-label', `Go to project ${i + 1}`);
  d.className = i === 0 ? 'active' : '';
  d.addEventListener('click', () => {
    const cards = projectTrack.querySelectorAll('.proj-card');
    cards[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
  });
  dotsWrap.appendChild(d);
});

/* Update active dot on scroll */
const cards = () => projectTrack.querySelectorAll('.proj-card');
projectTrack.addEventListener('scroll', () => {
  const trackLeft = projectTrack.scrollLeft;
  const cardW = projectTrack.firstElementChild.offsetWidth;
  const idx = Math.round(trackLeft / cardW);
  document.querySelectorAll('#proj-dots button').forEach((d, i) => {
    d.className = i === idx ? 'active' : '';
  });
}, { passive: true });

/* Prev / next arrows */
document.querySelector('#proj-prev').addEventListener('click', () => {
  projectTrack.scrollBy({ left: -projectTrack.firstElementChild.offsetWidth, behavior: 'smooth' });
});
document.querySelector('#proj-next').addEventListener('click', () => {
  projectTrack.scrollBy({ left: projectTrack.firstElementChild.offsetWidth, behavior: 'smooth' });
});

/* ── Experience: staggered slide-in with timeline ── */
document.querySelector('#experience-list').innerHTML = data.experience.map((item, i) => `
  <article class="exp-item exp-slide" data-dir="${i % 2 === 0 ? 'left' : 'right'}" style="--i:${i}">
    <div class="exp-timeline-dot"></div>
    <div class="exp-content">
      <time>${item.period}</time>
      <h3>${item.role}</h3>
      <p class="company">${item.company}</p>
      <p class="exp-summary">${item.summary}</p>
    </div>
  </article>`).join('');

/* IntersectionObserver for .reveal, .exp-slide, and .proj-card */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal, .exp-slide, .proj-card').forEach((el) => revealObs.observe(el));

/* ── Skills: slot-drum wheel ── */
const skillEntries = Object.entries(data.skills);
const skillsContainer = document.querySelector('#skills-list');

skillsContainer.innerHTML = skillEntries.map(([group, skills], gi) => `
  <div class="sk-drum" style="--gi:${gi}">
    <div class="sk-drum-face">
      <div class="sk-drum-reel">
        <span class="sk-drum-blank"></span>
        <span class="sk-drum-label">${group}</span>
      </div>
      <div class="sk-drum-line"></div>
    </div>
    <div class="sk-tags">
      ${skills.map((s, si) => `<span class="sk-tag" style="--si:${si}">${s}</span>`).join('')}
    </div>
  </div>`).join('');

/* Trigger drum spin when skills panel enters viewport */
const skillsObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.sk-drum').forEach((drum, i) => {
        setTimeout(() => drum.classList.add('spun'), i * 90);
      });
      skillsObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

skillsObs.observe(skillsContainer);

/* ── Meta panel ── */
const m = data.meta;
document.querySelector('#meta-panel').innerHTML = `
  <div class="meta-block">
    <h3>Education</h3>
    <p class="meta-primary">${m.education.degree}</p>
    <p class="meta-secondary">${m.education.field} · ${m.education.years}</p>
    <p class="meta-note">${m.education.note}</p>
  </div>
  <div class="meta-block">
    <h3>Languages</h3>
    ${m.languages.map(l => `<p class="meta-primary">${l.name} <span class="meta-level">${l.level}</span></p>`).join('')}
  </div>
  <div class="meta-block">
    <h3>Interests</h3>
    <p class="meta-secondary">${m.interests.join(' · ')}</p>
  </div>`;

document.querySelector('#back-top').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
