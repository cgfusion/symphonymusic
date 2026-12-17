// Static site generator for Symphony Music Centre. Zero dependencies: `node build.mjs`.
// Content lives here (verified facts) + site.config.json (contact details still to be confirmed).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'site');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'site.config.json'), 'utf8'));
const S = cfg.stats;
const PH = (t) => `<span class="ph" title="To be confirmed by the centre">${t}</span>`;

const waNumber = cfg.whatsapp ? String(cfg.whatsapp).replace(/\D/g, '') : null;
const waLink = waNumber ? `https://wa.me/${waNumber}?text=${encodeURIComponent('Hello Symphony Music Centre, I would like to enquire about music lessons.')}` : null;

const nav = [
  ['index.html', 'Home'], ['about.html', 'About Us'], ['programmes.html', 'Programmes'],
  ['instructors.html', 'Instructors'], ['achievements.html', 'Achievements'],
  ['events.html', 'Events & Gallery'], ['contact.html', 'Contact Us'],
];

const programmes = [
  { id: 'piano', icon: '🎹', name: 'Piano', verified: `Piano was the instrument of ${S.piano} of the ${S.recitalPerformers} performers at Music Recital 2026, from Level 1 to Grade 6.`, blurb: 'Build a strong foundation at the keyboard, from first notes to confident recital performance.', goals: ['Read music and play with a steady pulse', 'Develop hand coordination and technique', 'Perform pieces with expression at recitals'], skills: ['Note reading', 'Rhythm', 'Technique', 'Performance confidence'] },
  { id: 'violin', icon: '🎻', name: 'Violin', verified: `${S.violin} violinists performed at Music Recital 2026.`, blurb: 'Learn to produce a beautiful tone and play in tune, building towards solo and ensemble playing.', goals: ['Develop posture, bow hold and tone', 'Play in tune and in time', 'Perform simple pieces for an audience'], skills: ['Intonation', 'Bowing', 'Ear training', 'Stage presence'] },
  { id: 'ukulele', icon: '🎸', name: 'Ukulele', verified: `${S.ukulele} ukulele players, including a duet, performed at Music Recital 2026.`, blurb: 'A fun, friendly instrument for learning chords, strumming and singing along.', goals: ['Learn chords and strumming patterns', 'Play favourite songs and melodies', 'Perform solo or in a duet'], skills: ['Chords', 'Rhythm', 'Coordination', 'Playing with others'] },
  { id: 'vocal', icon: '🎤', name: 'Vocal', verified: `${S.vocal} vocalists performed at Music Recital 2026.`, blurb: 'Discover your voice, from breathing and pitch to singing with confidence on stage.', goals: ['Develop breath support and pitch', 'Sing songs with expression', 'Build confidence performing for an audience'], skills: ['Breathing', 'Pitch', 'Expression', 'Stage presence'] },
  { id: 'theory', icon: '𝄞', name: 'Music Theory', verified: null, blurb: 'Understand the language of music, which supports every instrument you play.', goals: ['Read and write musical notation', 'Understand rhythm, keys and scales', 'Connect theory with practical playing'], skills: ['Notation', 'Scales & keys', 'Rhythm', 'Listening'] },
  { id: 'ensemble', icon: '🎼', name: 'Ensemble & Performance', verified: `Group and duet items, including a ukulele duet, featured in Music Recital 2026.`, blurb: 'Learn to listen, blend and perform together on stage.', goals: ['Play and sing together with others', 'Build stage confidence', 'Prepare for recitals'], skills: ['Teamwork', 'Listening', 'Stagecraft', 'Confidence'] },
];

const gallery = [
  { src: 'recital-2026.webp', cat: 'recitals', alt: 'Music Recital 2026 artwork: a grand piano on a festive stage, 14 December 2026, Dewan Tun Hamdan, Tamparuli', cap: 'Music Recital 2026 – official backdrop artwork' },
  { src: 'banner.webp', cat: 'recitals', alt: 'Symphony Music Centre banner with the logo, programmes and students performing on piano, violin and cello', cap: 'Symphony Music Centre – programmes banner' },
  { src: 'students-performing.webp', cat: 'performances', alt: 'Students performing on a grand piano and cello with a violinist standing beside them', cap: 'Students performing together' },
  { src: 'certificate-sample.webp', cat: 'achievements', alt: 'Certificate of Achievement presented at the Music Recital 2026 (recipient name removed)', cap: 'Certificate of Achievement – Music Recital 2026 (sample, name removed)' },
];

const waBtn = (cls = 'btn btn-ghost', label = 'WhatsApp us') => waLink ? `<a class="${cls}" href="${waLink}" target="_blank" rel="noopener">${label}</a>` : '';

function head({ title, desc, file, image = 'assets/img/recital-2026-1200.webp', ld = [] }) {
  const url = `${cfg.siteUrl}/${file === 'index.html' ? '' : file}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'MusicSchool', name: cfg.name, slogan: cfg.tagline,
    url: cfg.siteUrl, logo: `${cfg.siteUrl}/assets/img/logo.png`, image: `${cfg.siteUrl}/${image}`,
    areaServed: 'Tamparuli, Sabah, Malaysia',
    address: { '@type': 'PostalAddress', ...(cfg.address ? { streetAddress: cfg.address } : {}), addressLocality: 'Tamparuli', addressRegion: 'Sabah', addressCountry: 'MY' },
    ...(cfg.phone ? { telephone: cfg.phone } : {}), ...(cfg.email ? { email: cfg.email } : {}),
    sameAs: Object.values(cfg.social).filter(Boolean),
  };
  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#071A36">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${cfg.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${cfg.siteUrl}/${image}">
<meta property="og:locale" content="en_GB">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/webp" href="assets/img/logo-small.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="assets/css/style.css">
<script type="application/ld+json">${JSON.stringify([org, ...ld])}</script>
</head>`;
}

function header(file) {
  const links = nav.slice(0, -1).map(([f, l]) => `<li><a href="${f}"${f === file ? ' aria-current="page"' : ''}>${l}</a></li>`).join('');
  const contact = `<li><a href="contact.html"${file === 'contact.html' ? ' aria-current="page"' : ''}>Contact Us</a></li>`;
  return `<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="index.html" aria-label="Symphony Music Centre – home"><img src="assets/img/logo-small.webp" width="56" height="61" alt="Symphony Music Centre logo"><span><strong>Symphony</strong> Music Centre</span></a>
    <button class="nav-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav id="primary-nav" aria-label="Primary"><ul>${links}${contact}</ul><a class="btn btn-gold nav-cta" href="contact.html#enquire">Enquire Now</a></nav>
  </div>
</header>
<main id="main">`;
}

function footer() {
  const c = [];
  c.push(`<li>${cfg.address || PH('Address to be confirmed')}</li>`);
  c.push(`<li>${cfg.phone ? `<a href="tel:${cfg.phone.replace(/\s/g, '')}">${cfg.phone}</a>` : PH('Telephone to be confirmed')}</li>`);
  if (waLink) c.push(`<li><a href="${waLink}" target="_blank" rel="noopener">WhatsApp</a></li>`);
  c.push(`<li>${cfg.email ? `<a href="mailto:${cfg.email}">${cfg.email}</a>` : PH('Email to be confirmed')}</li>`);
  const soc = Object.entries(cfg.social).filter(([, v]) => v).map(([k, v]) => `<a href="${v}" target="_blank" rel="noopener">${k[0].toUpperCase() + k.slice(1)}</a>`).join(' · ');
  return `</main>
<footer class="site-footer">
  <div class="piano-rule" aria-hidden="true"></div>
  <div class="wrap foot-grid">
    <div class="foot-brand"><img src="assets/img/logo-small.webp" width="96" height="104" alt="Symphony Music Centre logo" loading="lazy"><p class="serif">Symphony Music Centre</p><p class="gold-italic">${cfg.tagline}</p><p class="muted">Tamparuli, Sabah, Malaysia</p></div>
    <div><h2>Explore</h2><ul>${nav.map(([f, l]) => `<li><a href="${f}">${l}</a></li>`).join('')}</ul></div>
    <div><h2>Contact</h2><ul>${c.join('')}</ul>${soc ? `<p class="muted">${soc}</p>` : ''}</div>
  </div>
  <div class="wrap copy">© <span id="yr">2026</span> Symphony Music Centre. All rights reserved.</div>
</footer>
<script src="assets/js/main.js" defer></script>
</body>
</html>`;
}

const ctaBand = `<section class="cta-band"><div class="wrap center"><h2 class="serif">Begin your musical journey</h2><p>Speak to us about lessons for children, teens and adults.</p><div class="actions"><a class="btn btn-gold" href="contact.html#enquire">Enquire Now</a>${waBtn('btn btn-ghost-light')}</div></div></section>`;

const pageHead = (eyebrow, title, lead) => `<section class="page-hero"><div class="wrap"><p class="eyebrow">${eyebrow}</p><h1 class="serif">${title}</h1><p class="lead">${lead}</p></div><div class="piano-rule" aria-hidden="true"></div></section>`;

const figure = (g, i) => `<figure class="g-item" data-cat="${g.cat}"><button type="button" class="g-open" data-index="${i}" aria-label="Open image: ${g.cap}"><img src="assets/img/${g.src}" alt="${g.alt}" loading="lazy" decoding="async"></button><figcaption>${g.cap}</figcaption></figure>`;

const pages = {};

/* ---------------- HOME ---------------- */
pages['index.html'] = {
  title: 'Symphony Music Centre – Music Classes in Tamparuli, Sabah | Growing Through Music',
  desc: 'Symphony Music Centre in Tamparuli, Sabah offers piano, violin and music education for children, teens and adults. Growing Through Music.',
  body: `
<section class="hero">
  <div class="hero-bg" style="background-image:url(assets/img/recital-2026.webp)"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Music Centre · Tamparuli, Sabah</p>
      <h1 class="serif">Symphony Music Centre</h1>
      <p class="tagline serif">${cfg.tagline}</p>
      <p class="lead">A welcoming home for music education in Tamparuli, where students of all ages learn, perform and grow with qualified instructors and a clear learning path.</p>
      <div class="actions"><a class="btn btn-gold" href="contact.html#enquire">Enquire Now</a><a class="btn btn-ghost-light" href="programmes.html">Explore Our Programmes</a></div>
    </div>
    <div class="hero-logo"><div class="logo-badge"><img src="assets/img/logo-512.webp" width="512" height="556" alt="Symphony Music Centre official logo: a keyboard arch, grand piano and violin"></div></div>
  </div>
  <div class="piano-rule" aria-hidden="true"></div>
</section>

<section class="section"><div class="wrap split">
  <div><p class="eyebrow dark">Welcome</p><h2 class="serif">Welcome to Symphony Music Centre</h2>
  <p>Symphony Music Centre is a music education centre in Tamparuli, Sabah. Our motto, <em>Growing Through Music</em>, reflects what we believe: learning music builds skill, discipline and confidence that stay with a student for life.</p>
  <p>Our students progress through clear levels and grades, and each year they step on stage to share what they have learned. In December 2026, <strong>${S.recitalPerformers} students</strong> performed at our Music Recital at Dewan Tun Hamdan, Tamparuli.</p>
  <a class="link-arrow" href="about.html">More about us</a></div>
  <figure class="frame"><img src="assets/img/students-performing.webp" width="610" height="376" alt="Students performing on a grand piano and cello with a violinist beside them" loading="lazy"><figcaption>Students performing together</figcaption></figure>
</div></section>

<section class="section ivory"><div class="wrap">
  <div class="center head"><p class="eyebrow dark">Programmes</p><h2 class="serif">Our Music Programmes</h2><p class="lead dark">Lessons for children, teens and adults.</p></div>
  <div class="cards six">${programmes.map((p) => `<a class="card prog" href="programmes.html#${p.id}"><span class="ico" aria-hidden="true">${p.icon}</span><h3 class="serif">${p.name}</h3><p>${p.blurb}</p></a>`).join('')}</div>
</div></section>

<section class="section navy"><div class="wrap">
  <div class="center head"><p class="eyebrow">Why Choose Us</p><h2 class="serif">Why families choose Symphony</h2></div>
  <div class="cards four">
    <div class="card dark"><h3 class="serif">Qualified instructors</h3><p>A dedicated team of ${S.teachers} music teachers led by our Director.</p></div>
    <div class="card dark"><h3 class="serif">Structured learning path</h3><p>Progress from Beginner through Levels 1–3 and Grades 1–6.</p></div>
    <div class="card dark"><h3 class="serif">Recitals &amp; performance</h3><p>Every student is encouraged to perform and build stage confidence.</p></div>
    <div class="card dark"><h3 class="serif">Certificates &amp; achievement</h3><p>Performers are recognised with a Certificate of Achievement.</p></div>
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="center head"><p class="eyebrow dark">Our Teaching Approach</p><h2 class="serif">Learn, practise, perform</h2></div>
  <ol class="steps">
    <li><h3 class="serif">Learn</h3><p>Lessons guided by experienced teachers, matched to each student's level.</p></li>
    <li><h3 class="serif">Progress</h3><p>A clear pathway from Beginner to Level 3, then Grade 1 and beyond.</p></li>
    <li><h3 class="serif">Perform</h3><p>Annual recitals give students a real stage and a real audience.</p></li>
    <li><h3 class="serif">Celebrate</h3><p>Achievements are recognised with certificates and family celebration.</p></li>
  </ol>
</div></section>

<section class="section ivory"><div class="wrap">
  <div class="center head"><p class="eyebrow dark">Student Achievements</p><h2 class="serif">Music Recital 2026 in numbers</h2></div>
  <ul class="stats">
    <li><strong>${S.recitalPerformers}</strong><span>student performers</span></li>
    <li><strong>${S.teachers}</strong><span>music teachers</span></li>
    <li><strong>Beginner–Gr. 6</strong><span>levels on stage</span></li>
    <li><strong>${S.recitalPerformers}</strong><span>certificates presented</span></li>
  </ul>
  <p class="center"><a class="link-arrow" href="achievements.html">See student achievements</a></p>
</div></section>

<section class="section navy"><div class="wrap split rev">
  <figure class="frame"><img src="assets/img/recital-2026-1200.webp" width="1200" height="676" alt="Music Recital 2026 poster artwork: a grand piano on a festive stage" loading="lazy"></figure>
  <div><p class="eyebrow">Recitals &amp; Performances</p><h2 class="serif">Music Recital 2026</h2>
  <p>On <strong>Monday 14 December 2026, at 9:00 a.m.</strong>, our students took the stage at <strong>Dewan Tun Hamdan, Tamparuli</strong> for the Music Recital 2026, themed <em>“Growing Through Music”</em>. Piano, violin, ukulele and vocal performances were presented by ${S.recitalPerformers} students.</p>
  <a class="btn btn-gold" href="events.html">Events &amp; Gallery</a></div>
</div></section>

<section class="section"><div class="wrap">
  <div class="center head"><p class="eyebrow dark">Gallery</p><h2 class="serif">A glimpse of our recital</h2></div>
  <div class="g-grid preview">${gallery.slice(0, 3).map((g) => `<figure class="g-item"><img src="assets/img/${g.src}" alt="${g.alt}" loading="lazy" decoding="async"></figure>`).join('')}</div>
  <p class="center"><a class="link-arrow" href="events.html#gallery">View the full gallery</a></p>
</div></section>
${ctaBand}`,
};

/* ---------------- ABOUT ---------------- */
pages['about.html'] = {
  title: 'About Us – Symphony Music Centre, Tamparuli',
  desc: 'Learn about Symphony Music Centre, a music education centre in Tamparuli, Sabah, and its approach: Growing Through Music.',
  body: `${pageHead('About Us', 'About Symphony Music Centre', 'A music education centre in Tamparuli, Sabah, built around one idea: Growing Through Music.')}
<section class="section"><div class="wrap split">
  <div><h2 class="serif">Our story</h2>
  <p>Symphony Music Centre serves families in Tamparuli and nearby communities in Sabah with music lessons for children, teens and adults. Our students learn piano, violin and other instruments, and progress through levels and grades.</p>
  <p>Each year the centre brings students together for a recital where they perform for family and friends. The most recent was <strong>Music Recital 2026</strong> on 14 December 2026 at Dewan Tun Hamdan, Tamparuli, with ${S.recitalPerformers} performers.</p>
  <p class="note">${PH('Founding year and centre history to be provided by the centre.')}</p></div>
  <figure class="frame"><img src="assets/img/banner.webp" width="1600" height="901" alt="Symphony Music Centre banner showing the logo, programmes and students performing" loading="lazy"></figure>
</div></section>
<section class="section ivory"><div class="wrap"><div class="cards three">
  <div class="card"><h3 class="serif">Our motto</h3><p><em>Growing Through Music.</em> Music is a way for students to grow in skill, patience and confidence.</p></div>
  <div class="card"><h3 class="serif">Mission &amp; vision</h3><p>${PH('Official mission and vision statements to be provided.')}</p></div>
  <div class="card"><h3 class="serif">Values</h3><p>${PH('Centre values to be confirmed.')}</p></div>
</div></div></section>
<section class="section"><div class="wrap narrow">
  <h2 class="serif center">Our teaching approach</h2>
  <p>Students are placed on a clear pathway, from <strong>Beginner</strong> to <strong>Levels 1–3</strong>, then <strong>Grades 1–6</strong>, and are encouraged to perform at recitals so that practice has a purpose and a stage. Achievements are recognised with a Certificate of Achievement.</p>
  <h2 class="serif center">Why music education matters</h2>
  <p>Learning an instrument helps children and adults build concentration, perseverance and self-expression, and performing builds confidence. Above all, it is a source of joy shared with family and community.</p>
</div></section>
${ctaBand}`,
};

/* ---------------- PROGRAMMES ---------------- */
pages['programmes.html'] = {
  title: 'Music Programmes – Piano, Violin, Ukulele & Vocal | Symphony Music Centre Tamparuli',
  desc: 'Explore music programmes at Symphony Music Centre, Tamparuli: piano, violin, ukulele, vocal, music theory and ensemble performance for all ages.',
  body: `${pageHead('Programmes', 'Our Music Programmes', 'Lessons for children, teens and adults, with a clear pathway from first lesson to recital stage.')}
<section class="section"><div class="wrap narrow center">
  <h2 class="serif">Learning pathway</h2>
  <ol class="path"><li>Beginner</li><li>Level 1</li><li>Level 2</li><li>Level 3</li><li>Grade 1</li><li>Grade 2</li><li>Grade 3</li><li>Grade 4</li><li>Grade 5</li><li>Grade 6</li></ol>
  <p class="muted">Levels and grades shown are those represented among our performers at Music Recital 2026.</p>
</div></section>
${programmes.map((p, i) => `<section class="section ${i % 2 ? '' : 'ivory'}" id="${p.id}"><div class="wrap prog-detail">
  <div class="pd-head"><span class="ico big" aria-hidden="true">${p.icon}</span><h2 class="serif">${p.name}</h2><p>${p.blurb}</p>${p.verified ? `<p class="fact">${p.verified}</p>` : ''}</div>
  <div><h3 class="serif">Learning objectives</h3><ul class="tick">${p.goals.map((g) => `<li>${g}</li>`).join('')}</ul>
  <h3 class="serif">Skills developed</h3><p class="tags">${p.skills.map((s) => `<span>${s}</span>`).join('')}</p></div>
  <div><h3 class="serif">Suitable ages</h3><p>The centre welcomes children, teens and adults. ${PH('Minimum age for ' + p.name + ' to be confirmed.')}</p>
  <h3 class="serif">Fees &amp; schedule</h3><p>${PH('To be confirmed')}</p>
  <a class="btn btn-gold" href="contact.html?programme=${p.id}#enquire">Enquire about ${p.name}</a></div>
</div></section>`).join('')}
<section class="section"><div class="wrap narrow center"><p class="muted">Programme descriptions are introductory. Syllabus, examination affiliations and class formats will be added once confirmed by the centre.</p></div></section>
${ctaBand}`,
};

/* ---------------- INSTRUCTORS ---------------- */
pages['instructors.html'] = {
  title: 'Our Instructors – Symphony Music Centre, Tamparuli',
  desc: 'Meet the music teachers at Symphony Music Centre in Tamparuli, Sabah, led by Director and Music Teacher Amilia Binti Bujang.',
  body: `${pageHead('Instructors', 'Our Instructors', `A team of ${S.teachers} music teachers guiding students from their first lesson to the recital stage.`)}
<section class="section"><div class="wrap">
  <div class="cards three">
    <article class="card person"><div class="avatar" aria-hidden="true">${cfg.director.split(' ').filter((w) => /^[A-Z]/.test(w) && w !== 'Binti')[0][0]}</div><h3 class="serif">${cfg.director}</h3><p class="role">Director and Music Teacher</p><p>${PH('Instrument speciality, qualifications and experience to be provided.')}</p></article>
    ${Array.from({ length: 2 }, () => `<article class="card person"><div class="avatar" aria-hidden="true">♪</div><h3 class="serif">${PH('Teacher name')}</h3><p class="role">Music Teacher</p><p>${PH('Profile, qualifications and photograph to be provided with the teacher’s consent.')}</p></article>`).join('')}
  </div>
  <p class="center muted">Symphony Music Centre currently has ${S.teachers} music teachers. Individual profiles will be added once credentials and permission to publish are confirmed.</p>
</div></section>
${ctaBand}`,
};

/* ---------------- ACHIEVEMENTS ---------------- */
pages['achievements.html'] = {
  title: 'Student Achievements – Symphony Music Centre, Tamparuli',
  desc: 'Student achievements at Symphony Music Centre: 125 performers and Certificates of Achievement at Music Recital 2026, Tamparuli.',
  body: `${pageHead('Achievements', 'Student Achievements', 'Every performer at our recital is recognised with a Certificate of Achievement.')}
<section class="section"><div class="wrap split">
  <div><h2 class="serif">Music Recital 2026</h2>
  <p>All ${S.recitalPerformers} students who performed at Music Recital 2026 received a <strong>Certificate of Achievement</strong> “in appreciation of your remarkable performance and enthusiasm”, signed by our Director.</p>
  <ul class="stats small">
    <li><strong>${S.piano}</strong><span>pianists</span></li><li><strong>${S.violin}</strong><span>violinists</span></li><li><strong>${S.vocal}</strong><span>vocalists</span></li><li><strong>${S.ukulele}</strong><span>ukulele players</span></li>
  </ul>
  <p class="muted">Performers ranged from Beginner and Level 1 through to Grade 6.</p></div>
  <figure class="frame cert"><img src="assets/img/certificate-sample.webp" width="910" height="1287" alt="Certificate of Achievement for Music Recital 2026 (recipient name removed)" loading="lazy"><figcaption>Sample Certificate of Achievement</figcaption></figure>
</div></section>
<section class="section ivory"><div class="wrap narrow center"><h2 class="serif">More to come</h2><p>Examination results, medals and student milestones will be showcased here once the centre provides verified information and permission from students and parents.</p><p>${PH('Examination results, medals and testimonials to be provided.')}</p></div></section>
${ctaBand}`,
};

/* ---------------- EVENTS & GALLERY ---------------- */
pages['events.html'] = {
  title: 'Events & Gallery – Music Recital 2026 | Symphony Music Centre',
  desc: 'Music Recital 2026 by Symphony Music Centre, 14 December 2026 at Dewan Tun Hamdan, Tamparuli, plus our photo gallery.',
  body: `${pageHead('Events & Gallery', 'Recitals &amp; Events', 'Where our students step on stage and celebrate what they have learned.')}
<section class="section"><div class="wrap split">
  <figure class="frame"><img src="assets/img/recital-2026-1200.webp" width="1200" height="676" alt="Music Recital 2026 poster: Growing Through Music, 14 December 2026, Dewan Tun Hamdan, Tamparuli" loading="lazy"></figure>
  <article class="event"><p class="eyebrow dark">Past event</p><h2 class="serif">Music Recital 2026</h2><p class="tagline-dark serif">“Growing Through Music”</p>
  <dl><dt>Date</dt><dd>Monday, 14 December 2026</dd><dt>Time</dt><dd>9:00 a.m.</dd><dt>Venue</dt><dd>Dewan Tun Hamdan, Tamparuli</dd><dt>Performers</dt><dd>${S.recitalPerformers} students: piano, violin, ukulele and vocal</dd></dl>
  <p>Students performed in front of family and friends, and each received a Certificate of Achievement.</p></article>
</div></section>
<section class="section ivory"><div class="wrap narrow center"><h2 class="serif">Upcoming events</h2><p>${PH('Upcoming events will be listed here.')}</p></div></section>
<section class="section" id="gallery"><div class="wrap">
  <div class="center head"><p class="eyebrow dark">Gallery</p><h2 class="serif">Photo Gallery</h2></div>
  <div class="filters" role="group" aria-label="Filter gallery"><button class="on" data-filter="all">All</button><button data-filter="recitals">Recitals</button><button data-filter="performances">Student Performances</button><button data-filter="achievements">Awards &amp; Achievements</button></div>
  <div class="g-grid" id="gallery-grid">${gallery.map(figure).join('')}</div>
  <p class="center muted">More photographs from the recital will be added once available.</p>
</div></section>
<dialog id="lightbox" aria-label="Image viewer"><button class="lb-close" aria-label="Close">×</button><button class="lb-prev" aria-label="Previous image">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-next" aria-label="Next image">›</button></dialog>
<script>window.GALLERY=${JSON.stringify(gallery.map((g) => ({ src: 'assets/img/' + g.src, alt: g.alt, cap: g.cap, cat: g.cat })))};</script>
${ctaBand}`,
};

/* ---------------- CONTACT ---------------- */
pages['contact.html'] = {
  title: 'Contact Us & Enquire – Symphony Music Centre, Tamparuli',
  desc: 'Contact Symphony Music Centre in Tamparuli, Sabah. Enquire about piano, violin and music lessons for children, teens and adults.',
  body: `${pageHead('Contact Us', 'Get in touch', 'Tell us about the student and the instrument they would like to learn, and we will be happy to help.')}
<section class="section"><div class="wrap contact-grid">
  <div class="contact-info">
    <h2 class="serif">Visit &amp; contact</h2>
    <dl>
      <dt>Location</dt><dd>${cfg.address || `Tamparuli, Sabah, Malaysia<br>${PH('Full street address to be confirmed')}`}</dd>
      <dt>Telephone</dt><dd>${cfg.phone ? `<a href="tel:${cfg.phone.replace(/\s/g, '')}">${cfg.phone}</a>` : PH('To be confirmed')}</dd>
      <dt>WhatsApp</dt><dd>${waLink ? `<a href="${waLink}" target="_blank" rel="noopener">Chat on WhatsApp</a>` : PH('To be confirmed')}</dd>
      <dt>Email</dt><dd>${cfg.email ? `<a href="mailto:${cfg.email}">${cfg.email}</a>` : PH('To be confirmed')}</dd>
      <dt>Operating hours</dt><dd>${cfg.hours || PH('To be confirmed')}</dd>
    </dl>
    ${cfg.mapEmbedUrl ? `<iframe class="map" src="${cfg.mapEmbedUrl}" title="Map to Symphony Music Centre" loading="lazy"></iframe>` : `<div class="map-ph">${PH('Map will appear here once the address is confirmed.')}</div>`}
  </div>
  <form id="enquire" class="enquiry" novalidate data-wa="${waNumber || ''}" data-email="${cfg.email || ''}">
    <h2 class="serif">Enquire now</h2>
    <p class="muted">Fields marked * are required.</p>
    <div class="field"><label for="f-name">Parent / student name *</label><input id="f-name" name="name" autocomplete="name" required minlength="2" maxlength="80"><p class="err" id="e-name" aria-live="polite"></p></div>
    <div class="field"><label for="f-phone">Contact number *</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="e.g. 012-345 6789" maxlength="20"><p class="err" id="e-phone" aria-live="polite"></p></div>
    <div class="row">
      <div class="field"><label for="f-prog">Programme of interest *</label><select id="f-prog" name="programme" required><option value="">Select…</option>${programmes.map((p) => `<option value="${p.id}">${p.name}</option>`).join('')}<option value="other">Other / not sure</option></select><p class="err" id="e-prog" aria-live="polite"></p></div>
      <div class="field"><label for="f-age">Student age group *</label><select id="f-age" name="age" required><option value="">Select…</option><option>Child (under 12)</option><option>Teen (12–17)</option><option>Adult (18+)</option></select><p class="err" id="e-age" aria-live="polite"></p></div>
    </div>
    <div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" rows="4" maxlength="800"></textarea></div>
    <div class="hp" aria-hidden="true"><label>Leave empty <input name="website" tabindex="-1" autocomplete="off"></label></div>
    <button class="btn btn-gold" type="submit">Send enquiry</button>
    <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
  </form>
</div></section>`,
};

/* ---------------- WRITE ---------------- */
for (const [file, p] of Object.entries(pages)) {
  fs.writeFileSync(path.join(out, file), head({ title: p.title, desc: p.desc, file }) + '\n' + header(file) + '\n' + p.body + '\n' + footer());
}
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pages).map((f) => `  <url><loc>${cfg.siteUrl}/${f === 'index.html' ? '' : f}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${cfg.siteUrl}/sitemap.xml\n`);
console.log(`Built ${Object.keys(pages).length} pages into site/`);
