/* =====================================================================
   SITE SCRIPT: builds every page from data.js. Rarely needs editing.
   Content lives in data.js; layout in style.css; pages are the .html files.
   ===================================================================== */
(function () {
  var S = window.SITE;
  if (!S) { return; }

  /* ---------- helpers ---------- */
  var STUB = { style: {}, classList: { add: function () {}, remove: function () {}, toggle: function () {} }, setAttribute: function () {} };
  /* each page holds only some of the elements, so missing ones are ignored */
  function $(id) { return document.getElementById(id) || STUB; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function each(list, fn) { return (list || []).map(fn).join(''); }
  function groupBy(list, keyFn, itemFn) {
    var out = [], total = (list || []).length;
    (list || []).forEach(function (x, i) {
      var k = keyFn(x), item = itemFn(x, total - i);
      var g = out.filter(function (o) { return o.key === k; })[0];
      if (g) { g.items.push(item); } else { out.push({ key: k, items: [item] }); }
    });
    return out;
  }

  /* ---------- pages (one window per page) ---------- */
  var PAGES = [
    { id: 'research',     file: 'research.html',     label: 'Curiosity',    desc: 'What I am curious about: the questions behind the work.' },
    { id: 'communications', file: 'communications.html', label: 'Research Communications', desc: 'Theses, journal articles, a book chapter, conferences and seminars.' },
    { id: 'people',       file: 'people.html',       label: 'People',       desc: 'The people and places on the path so far.' },
    { id: 'cv',           file: 'cv.html',           label: 'CV',           desc: 'Experience, education, awards and methods.' },
    { id: 'teaching',     file: 'teaching.html',     label: 'Teaching',     desc: 'Courses at Vikram Dev University and study material.' },
    { id: 'elsewhere',    file: 'elsewhere.html',    label: 'Elsewhere',    desc: 'Tools, databases and explainers I recommend.' },
    { id: 'gallery',      file: 'gallery.html',      label: 'Gallery',      desc: 'From the bench and the microscope, and beyond the lab.' },
    { id: 'outreach',     file: 'outreach.html',     label: 'Outreach',     desc: 'Science communication.' }
  ];
  var here = document.body.getAttribute('data-page') || 'index';

  var nav = document.getElementById('siteNav');
  if (nav) {
    nav.outerHTML =
      '<nav style="position:sticky;top:0;z-index:50;background:rgba(251,250,247,0.86);backdrop-filter:blur(10px);border-bottom:1px solid #ece6da">' +
      '<div data-r="nav" style="max-width:1360px;margin:0 auto;padding:15px 48px;display:flex;align-items:center;justify-content:space-between">' +
      '<a href="index.html" id="navName" style="font-weight:700;font-size:17px;letter-spacing:-0.01em">' + esc(S.name) + '</a>' +
      '<div data-r="navlinks" id="navLinks" style="display:flex;align-items:center;gap:17px;font-size:15px;color:#5b564c">' +
      each(PAGES, function (p) {
        return '<a class="hv-nav' + (p.id === here ? ' on' : '') + '" href="' + p.file + '" style="color:#5b564c"' + (p.id === here ? ' aria-current="page"' : '') + '>' + esc(p.label) + '</a>';
      }) + '</div></div></nav>';
    var cur = document.querySelector('#navLinks a.on');
    var box = document.getElementById('navLinks');
    if (cur && box) { box.scrollLeft = Math.max(0, cur.offsetLeft - 40); }
  }

  var foot = document.getElementById('siteFooter');
  if (foot) {
    foot.outerHTML =
      '<footer style="border-top:1px solid #ece6da;background:#1c1a17;color:#efece4">' +
      '<div data-r="foot" style="max-width:1360px;margin:0 auto;padding:48px 48px 28px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:26px;align-items:flex-end">' +
      '<div><div id="footHeading" style="font-family:\'Spectral\',serif;font-size:29px;letter-spacing:-0.015em;line-height:1.2;margin-bottom:10px"></div>' +
      '<div id="footSub" style="font-size:15px;color:#8a857b;line-height:1.6;max-width:340px"></div></div>' +
      '<div id="footLinks" style="display:flex;gap:12px;flex-wrap:wrap;align-items:center"></div></div>' +
      '<div data-r="footbottom" style="max-width:1360px;margin:0 auto;padding:0 48px 34px">' +
      '<div style="border-top:1px solid #332f29;padding-top:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">' +
      '<div style="display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center">' +
      '<span id="copyright" style="font-family:\'JetBrains Mono\',monospace;font-size:13.5px;color:#8a857b"></span>' +
      '<span id="visitors" style="font-family:\'JetBrains Mono\',monospace;font-size:13.5px;color:#8a857b;display:none"></span></div>' +
      '<a href="#" data-top class="hv-teal" style="font-family:\'JetBrains Mono\',monospace;font-size:13.5px;color:#8a857b">Back to top ↑</a>' +
      '</div></div></footer>';
  }

  /* ---------- theses ---------- */
  $('theses-list').innerHTML = each(S.theses, function (t) {
    var mono = "font-family:'JetBrains Mono',monospace;";
    var link = t.url
      ? '<a href="' + esc(t.url) + '" target="_blank" rel="noopener" class="hv-teal-b" style="font-size:15px;color:#2f6f6a;border-bottom:1px solid #b6d0cc;padding-bottom:2px">Read the thesis on Shodhganga →</a>'
      : '<span style="' + mono + 'font-size:13px;color:#8a857b">Shodhganga link coming soon</span>';
    return '<div class="hv-card" style="background:#fbfaf7;border:1px solid #e7e1d6;border-radius:8px;padding:20px 22px 22px">' +
      '<div style="' + mono + 'font-size:12.5px;letter-spacing:0.08em;text-transform:uppercase;color:#2f6f6a;margin-bottom:8px">' + esc(t.degree) + ' · ' + esc(t.years) + '</div>' +
      '<h3 style="font-family:\'Spectral\',serif;font-weight:500;font-size:21px;letter-spacing:-0.01em;line-height:1.3;margin-bottom:8px">' + esc(t.title || t.topic || t.degree) + '</h3>' +
      '<div style="font-size:15px;line-height:1.55;color:#6b665d;margin-bottom:14px">' + esc(t.school) + (t.supervisor ? '. Supervisor: ' + esc(t.supervisor) : '') + '</div>' +
      link + '</div>';
  });

  /* ---------- home: links to every page ---------- */
  $('exploreGrid').innerHTML = each(PAGES, function (p) {
    return '<a class="explore-card hv-card" href="' + p.file + '" style="color:#1c1a17">' +
      '<div style="font-family:\'Spectral\',serif;font-weight:500;font-size:21px;letter-spacing:-0.01em;margin-bottom:6px">' + esc(p.label) + ' <span style="color:#2f6f6a" aria-hidden="true">→</span></div>' +
      '<div style="font-size:15px;line-height:1.55;color:#6b665d">' + esc(p.desc) + '</div></a>';
  });


  /* ---------- social icons ---------- */
  var ICONS = {
    orcid: { label: 'ORCID', hs: 22, fs: 20, color: '#A6CE39', heroBg: '#f4f8e9', footColor: '#A6CE39', footBorder: '#A6CE39',
      path: 'M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947 0 .525-.422.947-.947.947a.95.95 0 01-.947-.947c0-.516.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z' },
    linkedin: { label: 'LinkedIn', hs: 20, fs: 18, color: '#0A66C2', heroBg: '#eaf2fb', footColor: '#4a9eea', footBorder: '#0A66C2',
      path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z' },
    bluesky: { label: 'Bluesky', hs: 20, fs: 18, color: '#1185FE', heroBg: '#e8f2ff', footColor: '#4aa3ff', footBorder: '#1185FE',
      path: 'M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.038.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.018.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.479 0-.688-.139-1.86-.902-2.203-.659-.299-1.664-.621-4.3 1.24C16.046 4.747 13.087 8.686 12 10.8Z' },
    x: { label: 'X', hs: 18, fs: 16, color: '#000', heroBg: '#f1efe9', footColor: '#fff', footBorder: '#fff',
      path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.153h7.594l5.243 6.932 6.064-6.932zm-1.291 19.494h2.039L6.486 3.24H4.298l13.312 17.407z' },
    scholar: { label: 'Google Scholar', hs: 20, fs: 18, color: '#4285F4', heroBg: '#eaf1fe', footColor: '#fbfaf7', footBorder: '#9fc9c3',
      path: 'M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z' }
  };
  var ENVELOPE = '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3 7l9 6 9-6"/>';

  function heroIcon(s) {
    var k = ICONS[s.key]; if (!k) { return ''; }
    return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener" title="' + k.label + '" aria-label="' + k.label + '" class="hv-soc" style="--c:' + k.color + ';--bg:' + k.heroBg + ';display:inline-flex;align-items:center;justify-content:center;width:42px;height:42px;border-radius:50%;background:#fff;border:1px solid #e4ded3;color:' + k.color + '">' +
      '<svg width="' + k.hs + '" height="' + k.hs + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + k.path + '"/></svg></a>';
  }
  function footIcon(s) {
    var k = ICONS[s.key]; if (!k) { return ''; }
    return '<a href="' + esc(s.url) + '" target="_blank" rel="noopener" title="' + k.label + '" aria-label="' + k.label + '" class="hv-socf" style="--hc:' + k.footColor + ';--bc:' + k.footBorder + ';display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.06);border:1px solid #3c382f;color:#b8b2a6">' +
      '<svg width="' + k.fs + '" height="' + k.fs + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + k.path + '"/></svg></a>';
  }
  function envelope(size) {
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ENVELOPE + '</svg>';
  }
  function social(key) {
    return (S.social || []).filter(function (s) { return s.key === key; })[0];
  }

  /* ---------- nav, hero ---------- */
  $('navName').textContent = S.name;
  $('name').innerHTML = esc(S.name) + ' <span style="font-size:0.44em;font-weight:500;color:#6b665d;letter-spacing:0;white-space:nowrap">' + esc(S.degree) + '</span>';
  $('tagline').textContent = S.tagline;
  $('intro').innerHTML = S.introHtml;

  $('heroLinks').innerHTML =
    '<a href="mailto:' + esc(S.email) + '" class="hv-email" style="display:inline-flex;align-items:center;gap:7px;background:#2f6f6a;color:#fbfaf7;padding:10px 18px;border-radius:999px;font-size:15px;font-weight:500">' + envelope(15) + 'Email</a>' +
    each((S.social || []).filter(function (s) { return s.hero; }), heroIcon);

  var pt = $('portrait'); pt.src = S.portrait.src; pt.alt = S.portrait.alt;

  var af = S.affiliation, fm = S.formerly;
  var lk = function (url, name) { return '<a href="' + esc(url) + '" target="_blank" rel="noopener" class="hv-teal-b" style="color:#6b665d;border-bottom:1px solid #ded6c8">' + esc(name) + '</a>'; };
  $('affil').innerHTML =
    '<span style="color:#2f6f6a">' + esc(S.role) + '</span>' +
    '<span>' + (af.department ? lk(af.department.url, af.department.name) + ', ' : '') + lk(af.url, af.name) + ', ' + esc(af.place) + '</span>' +
    '<span style="margin-top:9px;padding-top:9px;border-top:1px solid #e6dfd2;color:#8b857a">Formerly ' +
    (fm.links || []).map(function (l) {
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener" class="hv-teal-b" style="color:#8b857a;border-bottom:1px solid #ded6c8">' + esc(l.name) + '</a>';
    }).join(' · ') + ', ' + esc(fm.place) + '</span>';

  /* ---------- research ---------- */
  $('researchLead').innerHTML = S.researchLeadHtml;
  $('focus').innerHTML = each(S.focus, function (f, i) {
    var num = ('0' + (i + 1)).slice(-2);
    return '<div style="display:grid;grid-template-columns:16px 1fr;gap:11px;align-items:baseline;flex:1 1 280px;background:#fbfaf7;border:1px solid #e7e1d6;border-radius:8px;padding:16px 18px">' +
      '<span style="font-family:\'JetBrains Mono\',monospace;font-size:12.5px;color:#2f6f6a">' + num + '</span>' +
      '<div><div style="font-family:\'Spectral\',serif;font-weight:600;font-size:18px;letter-spacing:-0.005em;line-height:1.3;color:#211e1a;margin-bottom:4px">' + esc(f.title) + '</div>' +
      '<div style="font-size:15px;line-height:1.5;color:#6b665d">' + esc(f.body) + '</div></div></div>';
  });

  /* ---------- publications ---------- */
  function pubItem(p, n) {
    return '<div style="display:grid;grid-template-columns:22px 1fr;gap:11px">' +
      '<span style="font-family:\'JetBrains Mono\',monospace;font-size:13.5px;color:#a89f8e;padding-top:5px;text-align:right">' + n + '</span>' +
      '<div><a href="' + esc(p.doi) + '" target="_blank" rel="noopener" class="hv-teal" style="display:block;font-family:\'Spectral\',serif;font-weight:600;font-size:18px;line-height:1.4;letter-spacing:-0.005em;color:#211e1a;margin-bottom:6px">' + esc(p.title) + '</a>' +
      '<div style="font-size:15px;color:#6b665d;line-height:1.5;margin-bottom:8px">' + esc(p.authors) + '</div>' +
      '<div style="font-size:15px;font-weight:600;font-style:italic;font-family:\'Spectral\',serif;color:#2f6f6a">' + esc(p.venue) + '</div></div></div>';
  }
  $('pubs').innerHTML = each(groupBy(S.pubs, function (p) { return p.year; }, pubItem), function (g) {
    return '<div data-r="row" style="display:grid;grid-template-columns:64px 1fr;gap:22px;padding:20px 4px 22px;border-top:1px solid #ece6da">' +
      '<span style="font-family:\'JetBrains Mono\',monospace;font-size:15px;font-weight:500;color:#2f6f6a;padding-top:3px">' + esc(g.key) + '</span>' +
      '<div style="display:flex;flex-direction:column;gap:19px">' + g.items.join('') + '</div></div>';
  });
  $('pubCount').textContent = S.pubs.length + ' peer-reviewed articles · ' + S.chapters.length + ' book chapter' + (S.chapters.length === 1 ? '' : 's');
  $('chapters').innerHTML = each(S.chapters, function (c) {
    return '<div data-r="row" style="display:grid;grid-template-columns:64px 1fr;gap:22px;padding:14px 4px 20px">' +
      '<span style="font-family:\'JetBrains Mono\',monospace;font-size:13.5px;color:#2f6f6a;padding-top:4px">' + esc(c.year) + '</span>' +
      '<div><a href="' + esc(c.doi) + '" target="_blank" rel="noopener" class="hv-teal" style="display:block;font-family:\'Spectral\',serif;font-weight:600;font-size:18px;line-height:1.4;letter-spacing:-0.005em;color:#211e1a;margin-bottom:6px">' + esc(c.title) + '</a>' +
      '<div style="font-size:15px;color:#6b665d;line-height:1.5;margin-bottom:8px">' + esc(c.authors) + '</div>' +
      '<div style="font-size:15px;font-weight:600;font-style:italic;font-family:\'Spectral\',serif;color:#2f6f6a">' + esc(c.venue) + '</div></div></div>';
  });
  var sch = social('scholar'); if (sch) { $('scholarLink').href = sch.url; }

  /* ---------- conferences ---------- */
  function newsItem(n) {
    var month = String(n.date).split(' ')[0];
    return '<div style="font-size:17px;line-height:1.55;color:#3a3631"><span style="font-family:\'JetBrains Mono\',monospace;font-size:13.5px;color:#6b665d;margin-right:8px">' + esc(month) + '</span>' + esc(n.text) +
      ' <span style="font-family:\'JetBrains Mono\',monospace;font-size:12.5px;letter-spacing:0.03em;color:#2f6f6a;white-space:nowrap">(' + esc(n.type) + ')</span></div>';
  }
  $('news').innerHTML = each(groupBy(S.news, function (n) { var p = String(n.date).split(' '); return p[1] || p[0]; }, newsItem), function (g) {
    return '<div data-r="row" style="display:grid;grid-template-columns:64px 1fr;gap:22px;padding:18px 0 20px;border-top:1px solid #e0d9cc">' +
      '<span style="font-family:\'JetBrains Mono\',monospace;font-size:15px;font-weight:500;color:#2f6f6a;padding-top:2px">' + esc(g.key) + '</span>' +
      '<div style="display:flex;flex-direction:column;gap:13px">' + g.items.join('') + '</div></div>';
  });

  /* ---------- people & path ---------- */
  $('peopleLead').innerHTML = S.peopleLeadHtml;
  $('path').innerHTML = each(S.path, function (p) {
    var place = p.placeUrl
      ? '<a href="' + esc(p.placeUrl) + '" target="_blank" rel="noopener" class="hv-dark" style="font-size:13.5px;color:#2f6f6a;margin-top:2px;display:inline-block;border-bottom:1px solid #cfe0dd">' + esc(p.place) + ' ↗</a>'
      : (p.place ? '<div style="font-size:13.5px;color:#6b665d;margin-top:2px">' + esc(p.place) + '</div>' : '');
    var lab = p.labUrl
      ? '<a href="' + esc(p.labUrl) + '" target="_blank" rel="noopener" class="hv-dark-b" style="display:inline-flex;align-items:center;gap:6px;margin-top:9px;font-size:15px;color:#2f6f6a;border-bottom:1px solid #b6d0cc;padding-bottom:1px">' + esc(p.labName) + ' ↗</a>'
      : '';
    return '<div data-r="timeline" style="display:grid;grid-template-columns:128px 1fr;gap:4px">' +
      '<div style="text-align:right;padding:1px 26px 0 0"><div style="font-family:\'JetBrains Mono\',monospace;font-size:13.5px;color:#3a3631">' + esc(p.year) + '</div>' + place + '</div>' +
      '<div style="position:relative;border-left:2px solid #e2dbcf;padding:0 0 34px 28px">' +
      '<span style="position:absolute;left:-7px;top:3px;width:12px;height:12px;border-radius:50%;background:#2f6f6a;border:2px solid #fbfaf7"></span>' +
      '<div style="font-family:\'JetBrains Mono\',monospace;font-size:12.5px;letter-spacing:0.08em;text-transform:uppercase;color:#2f6f6a;margin-bottom:8px">' + esc(p.tag) + '</div>' +
      '<div style="font-size:17px;line-height:1.58;color:#3a3631">' + esc(p.text) + '</div>' + lab + '</div></div>';
  });

  /* ---------- CV ---------- */
  $('experience').innerHTML = each(S.experience, function (e) {
    return '<div style="padding-bottom:20px;margin-bottom:20px;border-bottom:1px solid #ece6da">' +
      '<div style="display:flex;justify-content:space-between;gap:12px;align-items:baseline;margin-bottom:5px">' +
      '<span style="font-family:\'Spectral\',serif;font-weight:600;font-size:18px;letter-spacing:-0.005em;color:#211e1a">' + esc(e.role) + '</span>' +
      '<span style="font-family:\'JetBrains Mono\',monospace;font-size:13.5px;color:#6b665d;white-space:nowrap">' + esc(e.years) + '</span></div>' +
      '<div style="font-size:16px;color:#5b564c;line-height:1.5">' + esc(e.org) + '</div></div>';
  });
  $('education').innerHTML = each(S.education, function (ed) {
    return '<div style="display:grid;grid-template-columns:1fr auto;gap:12px;padding:11px 0;border-top:1px solid #ece6da;align-items:baseline">' +
      '<div><div style="font-size:17px;color:#211e1a">' + esc(ed.degree) + '</div><div style="font-size:15px;color:#6b665d">' + esc(ed.school) + '</div></div>' +
      '<span style="font-family:\'JetBrains Mono\',monospace;font-size:13.5px;color:#6b665d">' + esc(ed.years) + '</span></div>';
  });
  $('cvTeaching').innerHTML = each(S.teaching, function (t) {
    return '<div style="padding:11px 0;border-top:1px solid #ece6da">' +
      '<div style="font-family:\'JetBrains Mono\',monospace;font-size:13.5px;color:#6b665d;margin-bottom:6px">' + esc(t.level) + '</div>' +
      '<div style="display:flex;flex-direction:column;gap:5px">' +
      each(t.courses, function (c) { return '<div style="font-size:17px;line-height:1.5;color:#211e1a"><span style="color:#2f6f6a">·</span> ' + esc(c) + '</div>'; }) +
      '</div></div>';
  });
  $('awards').innerHTML = each(S.awards, function (a) {
    return '<div style="padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid #ece6da">' +
      '<a href="' + esc(a.url) + '" target="_blank" rel="noopener" class="hv-teal" style="display:block;font-family:\'Spectral\',serif;font-weight:600;font-size:18px;letter-spacing:-0.005em;color:#211e1a;margin-bottom:3px">' + esc(a.title) + '</a>' +
      '<div style="font-size:15px;color:#6b665d;line-height:1.5">' + esc(a.org) + '</div></div>';
  });
  $('skills').innerHTML = each(S.skills, function (s) {
    return '<span style="font-size:13.5px;color:#3a3631;background:#fbfaf7;border:1px solid #e4ded3;border-radius:999px;padding:6px 13px">' + esc(s) + '</span>';
  });
  $('memberships').innerHTML = each(S.memberships, function (m) {
    return '<div style="font-size:17px;line-height:1.55;color:#3a3631"><span style="color:#2f6f6a">·</span> ' + esc(m.role) + ', <a href="' + esc(m.url) + '" target="_blank" rel="noopener" class="hv-dark-b" style="color:#2f6f6a;border-bottom:1px solid #b6d0cc">' + esc(m.name) + '</a></div>';
  });

  /* ---------- elsewhere ---------- */
  $('links').innerHTML = each(S.links, function (l) {
    return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener" data-r="linkrow" class="hv-bg" style="display:grid;grid-template-columns:1fr auto;gap:24px;align-items:baseline;padding:20px 8px;border-top:1px solid #ece6da">' +
      '<span><span style="display:block;font-family:\'Spectral\',serif;font-weight:600;font-size:18px;line-height:1.4;letter-spacing:-0.005em;color:#211e1a;margin-bottom:5px">' + esc(l.name) + '</span>' +
      '<span style="display:block;font-size:15px;color:#6b665d;line-height:1.5">' + esc(l.desc) + '</span></span>' +
      '<span style="font-family:\'JetBrains Mono\',monospace;font-size:12.5px;letter-spacing:0.06em;text-transform:uppercase;color:#2f6f6a;white-space:nowrap;padding-top:5px">' + esc(l.tag) + ' ↗</span></a>';
  });

  /* ---------- gallery ---------- */
  $('galleryGrid').innerHTML = each(S.gallery, function (g) {
    return '<figure><div class="hv-card" style="aspect-ratio:4/3;border-radius:8px;overflow:hidden;border:1px solid #e0d9cc;background:' + esc(g.bg || '#ece7dd') + '">' +
      '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block"></div>' +
      '<figcaption style="font-size:13.5px;color:#6b665d;margin-top:9px;line-height:1.45">' + g.captionHtml + '</figcaption></figure>';
  });
  $('gardenBlurb').textContent = S.garden.blurb;
  $('garden').innerHTML = each(S.garden.groups, function (grp, i) {
    return '<div style="font-family:\'JetBrains Mono\',monospace;font-size:12.5px;letter-spacing:0.08em;text-transform:uppercase;color:#5f6a4f;margin:' + (i === 0 ? '0 0 12px' : '30px 0 12px') + '">' + esc(grp.label) + '</div>' +
      '<div data-r="g2" style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">' +
      each(grp.items, function (it) {
        return '<figure><div class="hv-card" style="aspect-ratio:1/1;border-radius:8px;overflow:hidden;border:1px solid #dde4d0;background:#eaeee4">' +
          '<img src="' + esc(it.src) + '" alt="' + esc(it.alt) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block"></div>' +
          '<figcaption style="font-size:13.5px;color:#6b665d;margin-top:8px">' + esc(it.caption) + '</figcaption></figure>';
      }) + '</div>';
  });

  /* ---------- outreach ---------- */
  $('outreachLead').innerHTML = S.outreachLeadHtml;
  $('outreachGrid').innerHTML = each(S.outreach, function (o) {
    return '<div class="hv-card" style="background:#fbfaf7;border:1px solid #e7e1d6;border-radius:8px;overflow:hidden">' +
      '<div style="aspect-ratio:16/10;background-color:#ece7dd;background-image:repeating-linear-gradient(135deg,#e4ddd0 0 2px,transparent 2px 11px);display:flex;align-items:center;justify-content:center">' +
      '<span style="font-family:\'JetBrains Mono\',monospace;font-size:12.5px;color:#6b665d;background:#fbfaf7;padding:5px 10px;border-radius:5px">' + esc(o.slot) + '</span></div>' +
      '<div style="padding:18px 18px 20px">' +
      '<div style="display:inline-block;font-family:\'JetBrains Mono\',monospace;font-size:12.5px;letter-spacing:0.08em;text-transform:uppercase;color:#2f6f6a;background:#e8efed;border-radius:999px;padding:4px 9px;margin-bottom:11px">' + esc(o.tag) + '</div>' +
      '<h3 style="font-family:\'Spectral\',serif;font-weight:500;font-size:19.5px;letter-spacing:-0.01em;margin-bottom:6px;line-height:1.25">' + esc(o.title) + '</h3>' +
      '<p style="font-size:15px;line-height:1.55;color:#6b665d">' + esc(o.body) + '</p></div></div>';
  });

  /* ---------- footer ---------- */
  $('footHeading').textContent = S.footer.heading;
  $('footSub').textContent = S.footer.sub;
  $('footLinks').innerHTML =
    '<a href="mailto:' + esc(S.email) + '" title="Email" aria-label="Email" class="hv-socf" style="--hc:#fbfaf7;--bc:#9fc9c3;display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,0.06);border:1px solid #3c382f;color:#b8b2a6">' + envelope(18) + '</a>' +
    each(S.social, footIcon);
  $('copyright').textContent = '© ' + S.copyrightYear + ' ' + S.name + ' · Updated ' + S.updated;
  /* ---------- teaching window ---------- */
  var T = S.teachingPage;
  if (T) {
    $('teachTerm').textContent = T.term || '';
    $('teachLead').innerHTML = T.leadHtml || '';
    var arrow = ' <span aria-hidden="true">→</span>';
    $('teachLinks').innerHTML =
      (T.materialsUrl ? '<a class="teach-btn primary" href="' + esc(T.materialsUrl) + '" target="_blank" rel="noopener">Study material' + arrow + '</a>' : '') +
      (T.profileUrl ? '<a class="teach-btn" href="' + esc(T.profileUrl) + '" target="_blank" rel="noopener">Faculty profile' + arrow + '</a>' : '') +
      (T.departmentUrl ? '<a class="teach-btn" href="' + esc(T.departmentUrl) + '" target="_blank" rel="noopener">Department of Physics, VDU' + arrow + '</a>' : '');
    var mono = "font-family:'JetBrains Mono',monospace;";
    var small = function (t) { return '<div style="' + mono + 'font-size:12.5px;letter-spacing:0.08em;text-transform:uppercase;color:#6b665d;margin:16px 0 8px">' + t + '</div>'; };
    $('teachCourses').innerHTML = each(T.courses, function (c) {
      return '<div class="hv-card" style="background:#fbfaf7;border:1px solid #e7e1d6;border-radius:8px;padding:22px 22px 24px">' +
        '<div style="' + mono + 'font-size:12.5px;letter-spacing:0.08em;text-transform:uppercase;color:#2f6f6a;margin-bottom:8px">' + esc(c.code) + (c.level ? ' · ' + esc(c.level) : '') + '</div>' +
        '<h3 style="font-family:\'Spectral\',serif;font-weight:500;font-size:22px;letter-spacing:-0.01em;line-height:1.25;margin-bottom:10px">' + esc(c.title) + '</h3>' +
        (c.about ? '<p style="font-size:15.5px;line-height:1.6;color:#5b564c">' + esc(c.about) + '</p>' : '') +
        (c.units && c.units.length ? small('Units') + '<div style="display:flex;flex-direction:column;gap:7px">' + each(c.units, function (u) {
          return '<div style="display:grid;grid-template-columns:118px 1fr;gap:10px;font-size:15px;line-height:1.5"><span style="' + mono + 'font-size:12.5px;color:#8a857b;padding-top:2px">' + esc(u.label) + '</span><span style="color:#211e1a">' + esc(u.title) + '</span></div>';
        }) + '</div>' : '') +
        (c.items && c.items.length ? small('Includes') + '<div style="display:flex;flex-direction:column;gap:5px">' + each(c.items, function (i) { return '<div style="font-size:15.5px;line-height:1.5;color:#211e1a"><span style="color:#2f6f6a">·</span> ' + esc(i) + '</div>'; }) + '</div>' : '') +
        (c.books && c.books.length ? small('Reference') + '<div style="display:flex;flex-direction:column;gap:5px">' + each(c.books, function (b) { return '<div style="font-size:15px;line-height:1.5;color:#5b564c">' + esc(b) + '</div>'; }) + '</div>' : '') +
        (c.materials && T.materialsUrl ? '<div style="margin-top:18px"><a href="' + esc(T.materialsUrl) + '" target="_blank" rel="noopener" class="hv-teal-b" style="font-size:15px;color:#2f6f6a;border-bottom:1px solid #b6d0cc;padding-bottom:2px">Syllabus, slides, notes and model Q&amp;A →</a></div>' : '') +
        '</div>';
    });
  }

  /* ---------- back to top ---------- */
  var up = document.querySelector('footer a[data-top]');
  if (up) { up.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }); }

  /* ---------- visitor counter (GoatCounter) ---------- */
  try {
    fetch('https://bikashbiophy.goatcounter.com/counter/TOTAL.json')
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (d) {
        var n = d.count_unique || d.count;
        if (!n) { return; }
        var v = $('visitors');
        v.textContent = n + ' visitors';
        v.style.display = '';
      })
      .catch(function () {});
  } catch (err) {}
})();
