const d = cvData, p = d.personal;
const $ = id => document.getElementById(id);
const chips = items => items.map(t => `<span class="chip">${t}</span>`).join('');

const ageOf = iso => {
  const b = new Date(iso), n = new Date();
  return n.getFullYear() - b.getFullYear() - (n < new Date(n.getFullYear(), b.getMonth(), b.getDate()) ? 1 : 0);
};

// Hero
$('brandName').textContent = p.name;
$('heroName').textContent = p.name;
$('heroTitle').textContent = p.title;
$('heroRoles').innerHTML = p.roles.map(r => `<span>${r}</span>`).join('');
$('heroIntro').textContent = p.intro;
$('heroGithub').href = p.github;
$('heroStats').innerHTML = [
  [p.experienceYears, 'Years experience'],
  [d.workExperience.length, 'Companies'],
  [p.city.split(',')[0], 'Based in'],
].map(([v, k]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');

// About
$('aboutText').textContent = p.about;
$('aboutFacts').innerHTML = [
  ['fa-user', 'Age', ageOf(p.birthday)],
  ['fa-location-dot', 'City', p.city],
  ['fa-envelope', 'Email', `<a href="mailto:${p.email}">${p.email}</a>`],
  ['fa-phone', 'Phone', `<a href="tel:${p.phone.replace(/\s/g, '')}">${p.phone}</a>`],
].map(([i, k, v]) => `<li><i class="fa-solid ${i}"></i><span class="muted">${k}</span><span>${v}</span></li>`).join('');

// AI
$('aiGrid').innerHTML = d.aiCapabilities.map(c => `
  <article class="card ai-card">
    <div class="ai-icon"><i class="fa-solid ${c.icon}"></i></div>
    <h3>${c.title}</h3>
    <p>${c.text}</p>
  </article>`).join('');
$('aiTools').innerHTML = chips(d.aiTools);

// Skills
$('skillsGrid').innerHTML = d.skillGroups.map(g => `
  <div class="card">
    <h3 class="card-title"><i class="fa-solid ${g.icon}"></i> ${g.name}</h3>
    <div class="chips">${chips(g.items)}</div>
  </div>`).join('');

// Experience & education
$('experienceList').innerHTML = d.workExperience.map(w => `
  <li class="card job">
    <img class="logo" src="${w.logo}" alt="" loading="lazy">
    <div>
      <div class="job-head">
        <div>
          <h3>${w.position}</h3>
          <a class="company" href="${w.link}" target="_blank" rel="noopener">${w.company} <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <span class="period">${w.period}</span>
      </div>
      <p class="muted">${w.description}</p>
      <ul class="bullets">${w.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul>
      <div class="chips">${chips(w.technologies)}</div>
    </div>
  </li>`).join('');
$('educationList').innerHTML = d.education.map(e => `
  <li class="card job">
    <img class="logo" src="${e.logo}" alt="" loading="lazy">
    <div class="job-head">
      <div><h3>${e.degree}</h3><span class="company">${e.institution}</span></div>
      <span class="period">${e.period}</span>
    </div>
  </li>`).join('');

// Projects & gallery
$('projectsGrid').innerHTML = d.projects.map(pr => `
  <article class="card project">
    <div class="project-media">${pr.image ? `<img src="${pr.image}" alt="" loading="lazy">` : `<i class="fa-solid ${pr.icon}"></i>`}</div>
    <h3>${pr.name}</h3>
    <p class="muted">${pr.description || ''}</p>
    <div class="chips">${chips(pr.technologies || [])}</div>
    <div class="links">${pr.links.map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.text} <i class="fa-solid fa-arrow-right"></i></a>`).join('')}</div>
  </article>`).join('');
$('gallery').innerHTML = d.gallery.map(g =>
  `<button class="thumb" data-src="${g.image}" title="${g.title}"><img src="${g.image}" alt="${g.title}" loading="lazy"></button>`).join('');
$('gallery').addEventListener('click', e => {
  const b = e.target.closest('.thumb');
  if (!b) return;
  $('lightbox').querySelector('img').src = b.dataset.src;
  $('lightbox').showModal();
});

// Contact & footer
$('contactGrid').innerHTML = [
  ['fa-solid fa-envelope', 'Email', p.email, `mailto:${p.email}`],
  ['fa-solid fa-phone', 'Phone', p.phone, `tel:${p.phone.replace(/\s/g, '')}`],
  ['fa-solid fa-globe', 'Website', p.website.replace('https://', ''), p.website],
  ['fa-brands fa-telegram', 'Telegram', '@' + p.telegram, `https://t.me/${p.telegram}`],
  ['fa-brands fa-github', 'GitHub', p.github.replace('https://', ''), p.github],
].map(([i, k, v, href]) => `
  <a class="card contact" href="${href}" target="_blank" rel="noopener">
    <i class="${i}"></i><span class="muted">${k}</span><strong>${v}</strong>
  </a>`).join('');
$('footer').textContent = `© ${new Date().getFullYear()} ${p.name}`;

// Print-only resume: classic one-column layout, A4, 1–2 pages
const bare = url => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const sec = (title, body) => `<section><h2>${title}</h2>${body}</section>`;
$('resume').innerHTML = `
  <header class="r-head">
    <h1>${p.name}</h1>
    <p class="r-title">${p.title}</p>
    <p class="r-contact">
      <span>${p.city}</span>
      <a href="mailto:${p.email}">${p.email}</a>
      <span>${p.phone}</span>
      <a href="${p.website}">${bare(p.website)}</a>
      <a href="${p.github}">${bare(p.github)}</a>
    </p>
  </header>
  ${sec('Summary', `<p>${p.intro}</p>`)}
  ${sec('AI Capabilities', `
    <ul class="r-cols">${d.aiCapabilities.map(c => `<li>${c.title}</li>`).join('')}</ul>
    <p class="r-stack">Tools: ${d.aiTools.join(' · ')}</p>`)}
  ${sec('Technical Skills', d.skillGroups.map(g => `<p><strong>${g.name}:</strong> ${g.items.join(', ')}</p>`).join(''))}
  ${sec('Experience', d.workExperience.map(w => `
    <div class="r-item">
      <div class="r-row"><strong>${w.position}</strong><span>${w.period}</span></div>
      <div class="r-sub"><a href="${w.link}">${w.company}</a> — ${w.description}</div>
      <ul>${w.responsibilities.map(r => `<li>${r}</li>`).join('')}</ul>
      <div class="r-stack">${w.technologies.join(' · ')}</div>
    </div>`).join(''))}
  ${sec('Projects', d.projects.map(pr => `
    <p class="r-line"><strong>${pr.name}</strong> — ${pr.description} <a href="${pr.links[0].url}">${bare(pr.links[0].url)}</a></p>`).join(''))}
  ${sec('Education', d.education.map(e => `
    <div class="r-row"><span><strong>${e.degree}</strong> — ${e.institution}</span><span>${e.period}</span></div>`).join(''))}
  ${sec('Honors & Awards', d.gallery.map(g => `
    <div class="r-row"><span>${g.title}</span><span>${g.year}</span></div>`).join(''))}`;

// Theme toggle (dark/light, remembered per browser)
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
const isDark = () => {
  const t = document.documentElement.dataset.theme;
  return t ? t === 'dark' : darkMQ.matches;
};
const syncPhoto = () => { $('heroPhoto').src = isDark() ? p.profileImageDark : p.profileImage; };
syncPhoto();
darkMQ.addEventListener('change', syncPhoto);
$('themeToggle').onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = isDark() ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  syncPhoto();
};

// Highlight current section in nav
const links = [...document.querySelectorAll('.nav a')];
const navObs = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach(s => navObs.observe(s));
