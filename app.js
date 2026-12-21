{
const S = window.SITE;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
const LIGHT = () => document.documentElement.dataset.mode !== 'dark';
const setLogos = () => document.querySelectorAll('[data-logo]').forEach(e => { const f = e.closest('.dk') ? 'logo.svg' : 'logo-ink.svg'; const at = e.tagName.toLowerCase() === 'image' ? 'href' : 'src'; if (e.getAttribute(at) !== f) e.setAttribute(at, f); });

/* ───────── icons ───────── */
const P = {
  setup: '<path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4"/>',
  pro: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18"/>',
  visa: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
  golden: '<path d="m12 3 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>',
  doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 15l2 2 4-4"/>',
  office: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  tm: '<circle cx="12" cy="12" r="9"/><path d="M7.5 10h4M9.5 10v5M13 15v-5l2 3 2-3v5"/>',
  mkt: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/>',
  legal: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  vat: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  invest: '<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 13.5a7 7 0 0 1 4 6.5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'
};
const ic = (k, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(P[k] || P.check).replace(/<(path|circle|rect)/g, '<$1 pathLength="1"')}</svg>`;
const cycle = ['shield', 'key', 'globe', 'users', 'check', 'invest', 'doc', 'pro'];
const pad = n => String(n).padStart(2, '0');
const ext = h => /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
const btn = (c, cls = '') => c ? `<a class="btn ${cls}" href="${c[1]}"${ext(c[1])} data-roll>${c[0]}<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>` : '';
const head = (b, c = '') => (b.h || b.intro || b.eyebrow) ? `<div class="head ${c}">${b.eyebrow ? `<div class="eyebrow rv">${b.eyebrow}</div>` : ''}${b.h ? `<h2 class="split">${b.h}</h2>` : ''}${b.intro ? `<p class="rv">${b.intro}</p>` : ''}</div>` : '';
const outro = b => b.outro ? `<p class="outro rv">${b.outro}</p>` : '';
const rvd = i => `style="--d:${(i % 6) * 0.07}s"`;

/* ───────── block renderers ───────── */
const R = {
  homehero: () => `
  <section class="hero2" id="top">
    <div class="h2bg"><img src="img/burj-hd.webp" alt=""></div>
    <div class="h2beam"></div>
    <div class="wrap h2grid">
      <div class="h2txt">
        <div class="kick rv"><b>IGCC</b> Business Setup in Dubai, UAE</div>
        <p class="h2pre rv" style="--d:.15s">We Create And Turn Into</p>
        <h1 class="split" id="h1a">Transforming Visions Into Success: <span class="shine">Reality</span></h1>
        <p class="lead rv" style="--d:.55s">Start your business in Dubai with IGCC. Mainland and free zone company formation, trade licence assistance, corporate PRO services and UAE visa processing.</p>
        <div class="ctas rv" style="--d:.7s">${btn(["Let's Talk", S.WA])}${btn(['BOOK A FREE CONSULTATION', '#book'], 'ghost')}</div>
        <div class="trust rv" style="--d:.85s">${[[20, '+', 'Years of legacy'], [2000, '+', 'Professionals'], [14000, '+', 'B2B agents']].map(t => `<div><b><span data-count="${t[0]}">0</span>${t[1]}</b><small>${t[2]}</small></div>`).join('')}</div>
      </div>
      <div class="h2vis rv" style="--d:.3s">
        <div class="hcol">
          <div class="hp hp1 ph"><img src="img/city.webp" alt="Looking over Dubai at sunset"></div>
          <div class="hp hp2 ph"><img src="img/team.webp" alt="IGCC consultants"></div>
          <div class="hcard hc1"><small>Free consultation</small><b>30 minutes · In person</b><a href="#book">Pick a day ${ic('arrow')}</a></div>
          <div class="hcard hc2"><small>Company formation</small><b>Mainland · Free Zone · Offshore</b></div>
        </div>
      </div>
    </div>
    <div class="wrap"><div class="feat">
      ${[['Mainland & Free Zone', 'Company formation across UAE jurisdictions', 'setup', '#business-setup'], ['Trade License', 'Licence applications and renewals', 'doc', '#pro-services'], ['Corporate PRO', 'Government transactions handled for you', 'pro', '#pro-services'], ['Visa Assistance', 'Employment, family and Golden Visa', 'visa', '#visa-services']]
      .map((f, i) => `<a class="card rv" href="${f[3]}" style="text-decoration:none;--d:${.9 + i * .08}s"><div class="ico">${ic(f[2])}</div><h3>${f[0]}</h3><p>${f[1]}</p></a>`).join('')}
    </div></div>
  </section>`,

  marquee: b => { const r2 = ['Mainland', 'Free Zone', 'Offshore', 'Corporate PRO', 'Employment Visa', 'Family Visa', 'Golden Visa', 'Document Attestation', 'VAT Services', 'Trade Mark', 'Virtual Office']; return `<div class="marq" aria-label="Group companies and services"><div class="track">${b.items.concat(b.items).map(t => `<span>${t}</span>`).join('')}</div><div class="track rev">${r2.concat(r2).map(t => `<span>${t}</span>`).join('')}</div></div>`; },

  intro: b => `
  <section class="introbg"><div class="ibg"><img src="img/skyline.webp" alt="Dubai skyline"></div>
    <div class="wrap intro">
    <div class="txt">${head({ eyebrow: 'Business Setup', h: b.h })}${b.p.map((p, i) => `<p class="rv lead" ${rvd(i)}>${p}</p>`).join('')}${btn(b.cta)}</div>
    <div class="stats rv glass" style="--d:.2s">${stats(b.stats)}</div>
  </div></section>`,

  journey: b => `
  <section class="journey"><div class="jpin">
    <div class="wrap jhead">${head({ eyebrow: 'Your setup journey', h: b.h, intro: b.intro })}</div>
    <div class="jtrack">
      <div class="jline"><i></i><b></b></div>
      ${b.items.map((s, i) => `<div class="jcard"><div class="jnum">${pad(i + 1)}</div><div class="ico">${ic(s[2])}</div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}
      <div class="jcard jend"><h3>Ready for step one?</h3><p>Book a free consultation and we will map your route.</p>${btn(['BOOK A FREE CONSULTATION', S.WA])}</div>
    </div>
    <div class="wrap jfoot"><div class="jbar"><i></i></div><span class="jcount">01 / ${pad(b.items.length)}</span><span class="jhint">Keep scrolling →</span></div>
  </div></section>`,

  finder: () => `
  <section class="finder"><div class="wrap">
    ${head({ eyebrow: 'Find your setup', h: 'Mainland, Free Zone or Offshore?', intro: 'Answer three quick questions to see which company structure may suit your plans. Our consultants confirm the right option for your business activity in a free consultation.' }, 'c')}
    <div class="fnd card rv" id="fnd">
      <div class="fq">
        <div class="fsteps"><i class="on"></i><i></i><i></i></div>
        <div class="fqbody" id="fqbody"></div>
        <button type="button" class="fback" id="fback" hidden>← Back</button>
      </div>
      <div class="fr">
        <div class="fmeters">${['Mainland', 'Free Zone', 'Offshore'].map((n, i) => `<div class="fm" data-k="${i}"><div class="fmh"><span>${n}</span><b>0%</b></div><div class="fbar"><i></i></div></div>`).join('')}</div>
        <div class="fres" id="fres" hidden></div>
        <p class="fnote">A starting point only. The right structure depends on your activity, visas and office needs.</p>
      </div>
    </div>
  </div></section>`,

  stats: b => `<section style="padding-top:0"><div class="wrap"><div class="stats rv">${stats(b.items)}</div><p class="rv" style="margin-top:14px;font-size:13.5px;color:var(--dim)">Figures from the IGCC company profile, covering IGCC and its group companies.</p></div></section>`,

  formation: b => {
    const items = b.items || S.pages.home.blocks.find(x => x.t === 'formation').items;
    return `<section><div class="wrap">${head(b)}
    <div class="fcards">${items.map((it, i) => `
      <a class="card fcard rv" ${rvd(i)} href="${it[2]}">
        <div class="viz">${VIZ[it[3]]()}</div>
        <div class="fbody"><div class="row"><h3>${it[0]}</h3><span class="no">${pad(i + 1)}</span></div><p>${it[1]}</p>
        <span class="more">Read More ${ic('arrow')}</span></div>
      </a>`).join('')}</div></div></section>`;
  },

  layer: b => `
  <section class="layer"><div class="wrap">
    ${head({ eyebrow: b.eyebrow, h: b.h }, 'c')}
    <div class="head c" style="margin-top:-30px">${b.p.map((p, i) => `<p class="rv" ${rvd(i)}>${p}</p>`).join('')}</div>
    <div class="beams rv" data-nodes='${JSON.stringify(b.nodes)}'></div>
    <div class="grid g3">${b.items.map((s, i) => svcCard(s, i)).join('')}</div>
  </div></section>`,

  svcgrid: b => `<section style="padding-top:20px"><div class="wrap"><div class="grid g3">${b.items.map((s, i) => svcCard(s, i)).join('')}</div></div></section>`,

  booking: () => `
  <section id="book"><div class="wrap">
    ${head({ eyebrow: 'IGCC Business Consult', h: 'IGCC: Your Free Expert Consultation Awaits' })}
    <div class="card book rv"><span class="glowb"></span>
      <div class="l">
        <h3>Free consultation</h3>
        <div class="meta"><span>${ic('clock')} 30 Minutes</span><span>${ic('pin')} In Person (Attendee Address)</span><span>${ic('globe')} Timezone: Asia/Dubai</span></div>
        <p>Take the first step towards a seamless business journey. Contact us for a free, personalized consultation to explore our comprehensive services tailored to your needs in the UAE.</p>
      </div>
      <div class="r">
        <div class="cal-h"><button type="button" id="cprev" aria-label="Previous month">‹</button><span id="cmon"></span><button type="button" id="cnext" aria-label="Next month">›</button></div>
        <div class="cal" id="cal"></div>
        <div class="slots" id="slots" hidden>${['Morning', 'Afternoon', 'Evening'].map(s => `<button type="button" data-s="${s}">${s}</button>`).join('')}</div>
        <div class="bookok" id="bookok" hidden><a class="btn" id="booklink" href="${S.WA}" target="_blank" rel="noopener" data-roll>Request on WhatsApp</a><small id="booksum"></small></div>
        <p class="tz">Pick a day and a time of day. Our team confirms the exact slot on WhatsApp.</p>
      </div>
    </div>
  </div></section>`,

  profile: b => `
  <section><div class="wrap prof">
    <div>${head({ eyebrow: 'Company Profile', h: b.h })}<p class="rv lead">${b.p}</p><div class="rv" style="margin-top:30px">${btn(b.cta)}</div></div>
    <div class="bro rv" id="bro"><div class="pg p3"></div><div class="pg p2"></div><div class="pg p1"><img src="logo-ink.svg" data-logo alt="" data-keep><div><small>Unified Launch Solutions</small><b>IN THE<br>GCC</b><small>COMPANY PROFILE</small></div></div></div>
  </div></section>`,

  about: b => `
  <section class="aboutx"><div class="wrap ax">
    <div class="bento">
      <div class="bt b1 ph"><img src="img/city.webp" alt="Looking over Dubai at sunset" loading="lazy"></div>
      <div class="bt b2 ph"><img src="img/team.webp" alt="IGCC consultants" loading="lazy"></div>
      <div class="bt b3 ph"><img src="img/tax.webp" alt="Tax consultancy meeting" loading="lazy"></div>
      <div class="badge rv" style="--d:.5s">
        <svg viewBox="0 0 160 160" aria-hidden="true"><defs><path id="rp" d="M80,80 m-62,0 a62,62 0 1,1 124,0 a62,62 0 1,1 -124,0"/></defs><text><textPath href="#rp">INDIA GCC BUSINESS LOUNGE • DUBAI • UAE • </textPath></text></svg>
        <div><b data-count="20">0</b><em>+</em><span>Years of legacy</span></div>
      </div>
      <div class="chip fchip axchip" style="animation-delay:-2s"><i></i>Dubai, UAE</div>
    </div>
    <div class="txt">${head({ eyebrow: b.eyebrow, h: b.h })}${b.p.map(p => `<p class="rv lead">${p}</p>`).join('')}
      <div class="pills rv">${['Corporate setup', 'Visa services', 'Document clearing', 'Tax consultancy', 'Social media management', 'Branding', 'Bookkeeping'].map((t, i) => `<span style="--k:${i}">${ic(['setup', 'visa', 'doc', 'vat', 'mkt', 'golden', 'invest'][i])}${t}</span>`).join('')}</div>
      <div class="rv" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:30px">${btn(b.cta)}${btn(['More about IGCC', '#about'], 'ghost')}</div>
    </div>
  </div></section>`,

  group: b => `
  <section style="padding-top:0"><div class="wrap">
    ${head({ h: b.h })}<p class="rv lead" style="max-width:900px">${b.p}</p>
    <div class="grp">${b.items.map((g, i) => `<div class="card rv" ${rvd(i)}><div class="mono">${g[0].split(' ').filter(w => /^[A-Z]/.test(w)).slice(0, 3).map(w => w[0]).join('')}</div><b>${g[0]}</b><small>${g[1]}</small></div>`).join('')}</div>
  </div></section>`,

  faq: (b, key) => {
    const img = { mainland: 'skyline', freezone: 'topmeet', offshore: 'city', 'visa-services': 'travel', 'golden-visa': 'burj', 'pro-services': 'gavel', 'document-attestation': 'gavel' }[key] || 'burj';
    return `
  <section class="faqx"><div class="wrap faq">
    <div class="fside">
      ${head({ eyebrow: 'FAQ', h: b.h })}
      <div class="fcard ph"><img src="img/${img}.webp" alt="" loading="lazy">
        <div class="fcin"><span class="live">IGCC consultants, Dubai</span><h3>Still have a question?</h3><p>Talk to our team on WhatsApp or call ${S.phone}.</p>
        <div class="fbtns">${btn(['WhatsApp Us', S.WA])}<a class="btn ghost" href="tel:${S.tel}">Call us</a></div></div>
      </div>
    </div>
    <div class="fmain">
      <label class="fsearch rv">${ic('chat')}<input type="search" placeholder="Search ${b.items.length} questions" aria-label="Search questions" data-fs><span class="fcount"></span></label>
      ${b.items.map((q, i) => `<div class="q rv ${i === 0 ? 'open' : ''}" ${rvd(i)}><button type="button" aria-expanded="${i === 0}"><span class="qn">${pad(i + 1)}</span><span class="qt">${q[0]}</span><span class="pm"></span></button><div class="ans"><div><p>${q[1]}</p></div></div></div>`).join('')}
      <p class="fnone" hidden>No question matches. <a href="${S.WA}" target="_blank" rel="noopener">Ask us on WhatsApp</a>.</p>
    </div>
  </div></section>`;
  },

  cta: b => `
  <section class="cta"><div class="wrap"><div class="box rv">
    <span class="ring"></span><span class="ring"></span><span class="ring"></span>
    <h2 class="split">${b.h}</h2><p>${b.p}</p>${btn(b.cta)}
  </div></div></section>`,

  pagehero: (b, key) => {
    const parent = S.nav.find(n => n[2] && n[2].some(c => c[1] === '#' + key));
    return `
  <section class="phero ${b.gold ? 'gold' : ''}" id="top">
    <div class="bgimg"><img src="${b.img || 'img/skyline.webp'}" alt=""></div>
    <div class="wrap">
      <div class="crumb rv"><a href="#home">Home</a> / ${parent ? `<a href="${parent[1]}">${parent[0]}</a> / ` : ''}<span>${navName(key)}</span></div>
      <div class="eyebrow rv">${b.eyebrow}</div>
      <h1 class="split">${b.h}</h1>
      <p class="lead rv" style="--d:.35s">${b.p}</p>
      ${b.cta ? `<div class="rv" style="--d:.5s">${btn(b.cta)}</div>` : ''}
    </div>
  </section>`;
  },

  prose: b => `<section class="prose"><div class="wrap">${b.p.map(p => `<p class="lit">${p}</p>`).join('')}</div></section>`,

  split: b => `
  <section><div class="wrap split2">
    <div class="txt">${head({ h: b.h })}${b.p.map((p, i) => `<p class="rv" ${rvd(i)}>${p}</p>`).join('')}${b.note ? `<div class="note rv">${b.note}</div>` : ''}</div>
    <div class="ph rv tilt"><img src="${b.img}" alt="" loading="lazy"></div>
  </div></section>`,

  cards: b => `
  <section><div class="wrap">${head(b)}
    <div class="grid ${b.cols === 2 ? 'g2' : 'g3'}">${b.items.map((c, i) => `<div class="card rv" ${rvd(i)}>
      <div style="display:flex;justify-content:space-between;align-items:flex-start"><div class="ico">${ic(cycle[i % cycle.length])}</div>${b.num ? `<span class="no">${pad(i + 1)}</span>` : ''}</div>
      <h3>${c[0]}</h3><p>${c[1]}</p></div>`).join('')}</div>${outro(b)}
  </div></section>`,

  why: b => `
  <section><div class="wrap">${head(b)}
    <div class="grid g3">${b.items.map((c, i) => `<div class="card rv" ${rvd(i)}><div class="tick" style="width:30px;height:30px;margin-bottom:18px">${ic('check')}</div><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join('')}</div>${outro(b)}
  </div></section>`,

  steps: b => `
  <section><div class="wrap steps">
    <div class="stick">${head(b)}${outro(b)}</div>
    <div class="tl"><div class="fill"></div>${b.items.map((s, i) => `<div class="st rv"><span class="dot">${pad(i + 1)}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>
  </div></section>`,

  checks: b => `
  <section><div class="wrap">${head(b)}
    <ul class="chk">${b.items.map((t, i) => `<li class="rv" ${rvd(i)}><span class="tick">${ic(b.docs ? 'doc' : 'check')}</span><span>${t}</span></li>`).join('')}</ul>${outro(b)}
  </div></section>`,

  tabs: b => `
  <section><div class="wrap">${head(b)}
    <div class="tabs rv" data-tabs='${JSON.stringify(b.items).replace(/'/g, '&#39;')}'>
      <div class="tabl" role="tablist">${b.items.map((t, i) => `<button type="button" role="tab" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}" data-i="${i}">${t[0]}</button>`).join('')}</div>
      <div class="card tabp" role="tabpanel"><div class="anim"><div class="big">01</div><h3>${b.items[0][0]}</h3><p>${b.items[0][1]}</p></div></div>
    </div>${outro(b)}
  </div></section>`,

  table: b => `
  <section><div class="wrap">${head(b)}
    <div class="tbl rv"><table class="stack"><thead><tr>${b.head.map(h => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${b.rows.map(r => `<tr>${r.map((c, i) => `<td data-l="${b.head[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    ${outro(b)}${b.links ? `<p class="outro rv">${b.links[0]}</p><div class="links rv">${b.links[1].map(l => btn(l, 'ghost')).join('')}</div>` : ''}
  </div></section>`,

  dual: b => `
  <section><div class="wrap">${head(b)}
    <div class="dual"><div class="card rv"><h3>Permitted activities</h3><p style="margin-top:8px">${b.a[0]}</p><ul>${b.a[1].map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div class="card rv no-ok" style="--d:.1s"><h3>Important limitations</h3><p style="margin-top:8px">${b.b[0]}</p><ul>${b.b[1].map(x => `<li>${x}</li>`).join('')}</ul></div></div>${outro(b)}
  </div></section>`,

  routes: b => `
  <section><div class="wrap">${head(b)}
    <div class="dual">${[b.a, b.b].map((r, i) => `<div class="card route rv" ${rvd(i)}><div class="ico">${ic(i ? 'globe' : 'doc')}</div><h3>${r[0]}</h3><ol>${r[1].map(x => `<li>${x}</li>`).join('')}</ol></div>`).join('')}</div>${outro(b)}
  </div></section>`,

  docchips: b => `<section style="padding-top:0"><div class="wrap">${head(b)}<div class="dchips">${b.items.map((d, i) => `<div class="dchip rv" ${rvd(i)}><span class="seal"></span>${d}</div>`).join('')}</div></div></section>`,

  visacards: b => `
  <section><div class="wrap">${head(b)}
    <div class="grid g3">${b.items.map((v, i) => `<div class="card rv" ${rvd(i)} style="display:flex;flex-direction:column">
      <div class="ico">${ic(['pro', 'setup', 'users'][i])}</div><h3>${v[0]}</h3><p>${v[1]}</p>
      ${v[2] ? `<p style="margin-top:18px;color:var(--ink);font:600 14px var(--hd)">${v[2]}</p>` : ''}
      <ul class="chk" style="display:flex;flex-direction:column;gap:8px;margin:14px 0 0;padding:0">${v[3].map(x => `<li style="padding:10px 12px;font-size:14.5px"><span class="tick" style="width:20px;height:20px">${ic('check')}</span>${x}</li>`).join('')}</ul>
      <a class="more" href="${S.WA}" target="_blank" rel="noopener">Read More ${ic('arrow')}</a></div>`).join('')}</div>
  </div></section>`,

  licence: b => `
  <section><div class="wrap">${head({ eyebrow: 'Our Corporate PRO Services in Dubai', h: b.h })}
    <div class="card rv" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:clamp(24px,4vw,56px)">
      <div><p class="lead">${b.p}</p><p style="margin-top:16px">${b.after}</p><div class="note">${b.tip}</div></div>
      <div><h3 style="font-size:17px">${b.listH}</h3><ul class="chk" style="display:flex;flex-direction:column;gap:8px;margin:16px 0 0;padding:0">${b.list.map(x => `<li><span class="tick">${ic('doc')}</span>${x}</li>`).join('')}</ul></div>
    </div>
  </div></section>`,

  chairman: b => `
  <section><div class="wrap chair">
    <div class="wrapic rv">
      <span class="ring2"></span>
      <div class="pic tilt"><img src="${b.img}" alt="${b.name}, Chairman of IGCC Business Lounge" loading="lazy"></div>
      <div class="chip fchip" style="left:-6%;top:14%"><i></i><b>Founder, TMG Global</b></div>
      <div class="chip fchip g" style="right:-6%;top:46%;animation-delay:-1.6s"><i></i><b>20 Years of Legacy</b></div>
      <div class="chip fchip" style="left:4%;bottom:10%;animation-delay:-3.2s"><i></i><b>2,000+ professionals</b></div>
    </div>
    <div class="txt"><div class="eyebrow rv">${b.home ? 'Meet our Chairman' : 'Leadership'}</div><h2 class="split nm">${b.name}</h2><div class="role rv">${b.role}, IGCC Business Lounge</div>${b.p.map((p, i) => `<p class="rv" ${rvd(i)}>${p}</p>`).join('')}
    ${b.home ? `<a class="more rv" href="#about">More about IGCC ${ic('arrow')}</a>` : ''}</div>
  </div></section>`,

  legacy: b => `
  <section><div class="wrap legacy">
    <div class="n rv" data-count="20">0</div>
    <div>${head({ h: b.h })}${b.p.map((p, i) => `<p class="rv lead" ${rvd(i)}>${p}</p>`).join('')}</div>
  </div></section>`,

  contact: () => `
  <section style="padding-top:20px"><div class="wrap">
    <div class="ccards">
      <a class="card rv" href="tel:${S.tel}"><div class="ico">${ic('phone')}</div><small>Call us</small><b>${S.phone}</b></a>
      <a class="card rv" ${rvd(1)} href="mailto:${S.email}"><div class="ico">${ic('mail')}</div><small>Email</small><b>${S.email}</b></a>
      <a class="card rv" ${rvd(2)} href="${S.WA}" target="_blank" rel="noopener"><div class="ico">${ic('chat')}</div><small>WhatsApp</small><b>Chat with our team</b></a>
      <a class="card rv" ${rvd(3)} href="https://maps.google.com/?q=Al+Twar+Centre+Al+Nahda+St+Al+Qusais+Dubai" target="_blank" rel="noopener"><div class="ico">${ic('pin')}</div><small>Visit</small><b>${S.address}</b></a>
    </div>
    <div class="cform" style="margin-top:60px">
      <div>${head({ eyebrow: 'Send a message', h: 'Tell us what your business needs' })}<p class="rv">Fill in the form and it opens as a ready-to-send WhatsApp message to our team. Nothing is sent until you press send in WhatsApp.</p>
        <div class="map rv"><div class="road" style="left:0;right:0;top:58%;height:10px"></div><div class="road" style="top:0;bottom:0;left:38%;width:8px"></div><div class="road" style="left:0;right:0;top:22%;height:5px;transform:rotate(-8deg)"></div><div class="pin"><i></i></div><div class="lab">Al Twar Centre, Al Qusais</div><a class="btn ghost" href="https://maps.google.com/?q=Al+Twar+Centre+Al+Nahda+St+Al+Qusais+Dubai" target="_blank" rel="noopener">Open in Maps</a></div>
      </div>
      <form class="card form rv" id="cform" novalidate>
        <div><label for="f-name">Full name</label><input id="f-name" name="name" autocomplete="name" required></div>
        <div><label for="f-phone">Phone / WhatsApp</label><input id="f-phone" name="tel" type="tel" autocomplete="tel" inputmode="tel"></div>
        <div class="full"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email"></div>
        <div class="full"><label for="f-svc">Service</label><select id="f-svc">${['Business Setup', 'Mainland Company', 'Free Zone Company', 'Offshore Company', 'Corporate PRO Services', 'Visa Services', 'Golden Visa', 'Document Attestation', 'Virtual Office & Office Space', 'Trade Mark', 'VAT Services', 'Other'].map(o => `<option>${o}</option>`).join('')}</select></div>
        <div class="full"><label for="f-msg">Message</label><textarea id="f-msg" placeholder="Tell us about your business activity, timeline or question"></textarea></div>
        <div class="full"><button class="btn" type="submit" data-roll>Prepare my message</button>
          <div class="sent" id="sent"><a class="btn" id="sendwa" href="${S.WA}" target="_blank" rel="noopener">Open WhatsApp to send</a><a class="btn ghost" id="sendmail" href="mailto:${S.email}">Or send by email</a></div>
        </div>
      </form>
    </div>
  </div></section>`
};

function stats(a) { const mx = Math.max(...a.map(s => Math.log10(s[0] + 1))); return a.map(s => `<div class="stat"><b><span data-count="${s[0]}">0</span><em>${s[1]}</em></b><span>${s[2]}</span><i class="bar" style="--w:${Math.round(35 + 65 * Math.log10(s[0] + 1) / mx)}%"></i></div>`).join(''); }
function svcCard(s, i) {
  return `<a class="card svc rv" ${rvd(i)} href="${s[2]}"><div class="ico">${ic(s[3])}</div><h3>${s[0].toLowerCase().replace(/\b(uae|pro|vat|dubai)\b/g, m => m === 'dubai' ? 'Dubai' : m.toUpperCase())}</h3><p>${s[1]}</p><span class="more">Learn more ${ic('arrow')}</span></a>`;
}
function navName(key) {
  for (const n of S.nav) { if (n[1] === '#' + key) return n[0]; if (n[2]) for (const c of n[2]) if (c[1] === '#' + key) return c[0]; }
  return key;
}

/* ───────── mini visuals for the formation cards ───────── */
const VIZ = {
  mainland: () => {
    const pts = [[50, 52, 'Dubai', 1], [20, 30, 'Abu Dhabi'], [78, 26, 'Sharjah'], [80, 74, 'Ajman'], [22, 78, 'Ras Al Khaimah']];
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none">${pts.slice(1).map(p => `<path class="flow" d="M50 52 Q ${(50 + p[0]) / 2 + 6} ${(52 + p[1]) / 2 - 8} ${p[0]} ${p[1]}" stroke="rgba(255,90,100,.6)" stroke-width=".5" fill="none" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
    ${pts.map(p => `<div class="chip ${p[3] ? '' : 'g'}" style="left:${p[0]}%;top:${p[1]}%;transform:translate(-50%,-50%)"><i></i>${p[2]}</div>`).join('')}`;
  },
  freezone: () => [['100% Foreign Ownership', 'Eligible'], ['Repatriation of profits', 'Allowed'], ['Flexi-desk to warehouse', 'Flexible'], ['Online registration', 'Streamlined']]
    .map((t, i) => `<div class="task" style="top:${18 + i * 48}px;animation-delay:${i * .35}s"><span class="bx"></span>${t[0]}<span class="pill">${t[1]}</span></div>`).join(''),
  offshore: () => `<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet">
    <defs><radialGradient id="og"><stop offset="0" stop-color="#ef2b3c" stop-opacity=".9"/><stop offset="1" stop-color="#ef2b3c" stop-opacity="0"/></radialGradient></defs>
    <circle cx="100" cy="60" r="26" fill="url(#og)"/><circle cx="100" cy="60" r="9" fill="#ef2b3c"/>
    <g class="orb" style="transform-origin:100px 60px"><ellipse cx="100" cy="60" rx="80" ry="34" fill="none" stroke="rgba(var(--i),.22)" stroke-dasharray="2 3"/><circle cx="180" cy="60" r="3.2" fill="var(--ink)"/><circle cx="20" cy="60" r="2.4" fill="#ff5a64"/></g>
    <g class="orb orb2" style="transform-origin:100px 60px"><ellipse cx="100" cy="60" rx="52" ry="52" fill="none" stroke="rgba(255,90,100,.3)"/><circle cx="100" cy="8" r="3" fill="#3ed07a"/></g></svg>
    <div class="chip" style="left:8%;top:14%"><i></i>RAK ICC</div><div class="chip g" style="right:8%;top:20%"><i></i>JAFZA Offshore</div><div class="chip" style="left:30%;bottom:10%"><i></i>Ajman Offshore</div>`
};

/* decorative orbit for inner page heroes */
function ORBIT(key) {
  const words = { mainland: ['DET', 'Trade licence', 'UAE market'], freezone: ['FZE', 'FZCO', '100% ownership'], offshore: ['RAK ICC', 'JAFZA', 'Ajman'], 'golden-visa': ['10 years', 'No sponsor', 'Family'], 'visa-services': ['Entry permit', 'Emirates ID', 'Stamping'], 'pro-services': ['Renewals', 'Visas', 'Approvals'], 'document-attestation': ['MOFA', 'Embassy', 'MEA'], about: ['TMG Global', '2,000+ team', '20 years'], 'business-setup': ['Mainland', 'Free Zone', 'Offshore'], services: ['PRO', 'Visas', 'Attestation'], contact: ['Call', 'WhatsApp', 'Visit'] }[key] || ['Dubai', 'UAE', 'GCC'];
  const gold = key === 'golden-visa' ? '#f0c36a' : '#ef2b3c';
  return `<svg class="orbit" viewBox="0 0 400 400" aria-hidden="true">
    <defs><radialGradient id="cg-${key}"><stop offset="0" stop-color="${gold}" stop-opacity=".55"/><stop offset=".5" stop-color="${gold}" stop-opacity=".08"/><stop offset="1" stop-color="${gold}" stop-opacity="0"/></radialGradient></defs>
    <circle cx="200" cy="200" r="190" fill="url(#cg-${key})"/>
    ${[70, 120, 170].map((r, i) => `<g class="orb" style="transform-origin:200px 200px;animation-duration:${30 + i * 16}s;${i % 2 ? 'animation-direction:reverse' : ''}"><circle cx="200" cy="200" r="${r}" fill="none" stroke="rgba(var(--i),${.2 - i * .04})" ${i === 1 ? 'stroke-dasharray="3 6"' : ''}/><circle cx="${200 + r}" cy="200" r="${4 - i * .6}" fill="${i ? 'var(--ink)' : gold}"/><text x="${200 + r + 10}" y="204" fill="var(--mute)" font-size="11" font-family="Plus Jakarta Sans" font-weight="600">${words[i]}</text></g>`).join('')}
    <image data-logo href="logo-ink.svg" x="168" y="168" width="64" height="64" opacity=".95"/>
  </svg>`;
}

/* ───────── router ───────── */
const app = $('#app'), curtain = $('#curtain');
const routes = Object.keys(S.pages);
let current = null;

function buildNav() {
  $('#nav').innerHTML = S.nav.map(n => n[2]
    ? `<div><a href="${n[1]}" data-r="${n[1].slice(1)}">${n[0]}${ic('chev')}</a><div class="dd">${n[2].map(c => `<a href="${c[1]}" data-r="${c[1].slice(1)}">${c[0]}</a>`).join('')}</div></div>`
    : `<div><a href="${n[1]}" data-r="${n[1].slice(1)}">${n[0]}</a></div>`).join('');
}
function routeFromHash() { const h = location.hash.slice(1); return routes.includes(h) ? h : (h === '' ? 'home' : null); }

function render(key) {
  const pg = S.pages[key];
  current = key;
  document.title = pg.title + ' | IGCC Business Lounge';
  const DARK = { homehero: 'top', pagehero: 'top', layer: 'slab', chairman: 'slab', steps: 'slab', legacy: 'slab', cta: 'slab', journey: 'jr' };
  app.innerHTML = pg.blocks.map(b => {
    let h = R[b.t] ? R[b.t](b, key) : '';
    if (DARK[b.t]) h = h.replace(/<section( class=")?/, (m, c) => (c ? `<section class="dk ${DARK[b.t]} ` : `<section class="dk ${DARK[b.t]}"`));
    return h;
  }).join('');
  $$('#nav a').forEach(a => {
    const r = a.dataset.r, kids = S.nav.find(n => n[1] === '#' + r)?.[2];
    a.classList.toggle('on', r === key || !!(kids && kids.some(c => c[1] === '#' + key)));
  });
  document.body.classList.remove('menu');
  window.scrollTo(0, 0);
  enhance();
  setLogos();
}

let busy = false;
function go(key, first) {
  if (first) { render(key); return; }
  if (busy) return; busy = true;
  curtain.classList.remove('out'); curtain.classList.add('in');
  void curtain.offsetWidth;
  curtain.classList.remove('in');
  setTimeout(() => { render(key); requestAnimationFrame(() => { curtain.classList.add('out'); busy = false; }); }, RM ? 0 : 720);
}
addEventListener('hashchange', () => { const el = location.hash.length > 1 && !routes.includes(location.hash.slice(1)) && document.getElementById(location.hash.slice(1)); if (el) { el.scrollIntoView({ behavior: 'smooth' }); return; } const k = routeFromHash(); if (k && k !== current) go(k); else if (k === current) scrollTo({ top: 0, behavior: 'smooth' }); });

/* ───────── per-page enhancements ───────── */
let io, pageCleanups = [];
function enhance() {
  pageCleanups.forEach(f => f()); pageCleanups = [];
  // split text into letters
  $$('.split', app).forEach(el => {
    if (el.dataset.done) return; el.dataset.done = 1;
    let i = 0;
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.append(' '); return; }
            const ws = document.createElement('span'); ws.className = 'w';
            [...w].forEach(ch => { const c = document.createElement('span'); c.className = 'c'; c.style.setProperty('--i', i++); c.textContent = ch; ws.append(c); });
            frag.append(ws);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
    el.setAttribute('aria-label', el.textContent);
  });
  // letter-roll buttons
  $$('[data-roll]').forEach(b => {
    if (b.dataset.rolled) return; b.dataset.rolled = 1;
    const t = [...b.childNodes].find(n => n.nodeType === 3 && n.textContent.trim());
    if (!t) return;
    const s = document.createElement('span'); s.className = 'roll'; s.setAttribute('aria-hidden', 'true');
    [...t.textContent.trim()].forEach((ch, i) => { const k = document.createElement('i'); k.textContent = ch; k.style.transitionDelay = i * 18 + 'ms'; s.append(k); });
    b.setAttribute('aria-label', t.textContent.trim()); t.replaceWith(s);
  });
  // motion classes per section type
  [['.fcards > .card', 'fx-flip'], ['.grid > .card', 'fx-flip'], ['.grp > .card', 'fx-flip'], ['.ccards > .card', 'fx-flip'], ['.feat > .card', 'fx-flip'],
   ['.faq .q', 'fx-right'], ['.st', 'fx-left'], ['.dchip', 'fx-zoom'], ['.dual > .card:first-child', 'fx-left'], ['.dual > .card:last-child', 'fx-right'],
   ['.chk > li.rv:nth-child(odd)', 'fx-left'], ['.chk > li.rv:nth-child(even)', 'fx-right'], ['.stats', 'fx-zoom'], ['.bro', 'fx-zoom'], ['.tabs', 'fx-flip'], ['.book', 'fx-flip'], ['.cta .box', 'fx-zoom']]
    .forEach(([sel, c]) => $$(sel, app).forEach(el => el.classList.add(c)));
  $$('.grid, .grp, .ccards, .feat, .fcards', app).forEach(g => [...g.children].forEach((c, i) => c.style.setProperty('--d', (i % 3) * .1 + Math.floor(i / 3) * .05 + 's')));
  $$('.card ul, .card ol, form.form', app).forEach(l => { l.classList.add('stg'); [...l.children].forEach((c, i) => c.style.setProperty('--k', i)); });
  $$('.tbl tbody tr', app).forEach((r, i) => r.style.setProperty('--k', i));
  $$('.route li', app).forEach((r, i) => r.style.setProperty('--k', [...r.parentNode.children].indexOf(r)));
  // scroll reveal
  io && io.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    $$('[data-count]', e.target).concat(e.target.dataset.count ? [e.target] : []).forEach(countUp);
  }), { rootMargin: '0px 0px -8% 0px', threshold: .12 });
  $$('.rv,.split,.ph,.bro,.stats,[data-count],.wrapic,.route,section.dk.slab', app).forEach(el => io.observe(el));
  if (RM) $$('.rv,.split', app).forEach(el => el.classList.add('in'));

  // FAQ
  $$('.faq .q button', app).forEach(b => b.addEventListener('click', () => {
    const q = b.parentElement, open = !q.classList.contains('open');
    q.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
  }));
  // faq search
  $$('[data-fs]', app).forEach(inp => {
    const root = inp.closest('.fmain'), qs = $$('.q', root), none = $('.fnone', root), cnt = $('.fcount', root);
    const orig = qs.map(q => [$('.qt', q).textContent, $('.ans p', q).textContent]);
    const esc = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
    inp.addEventListener('input', () => {
      const v = inp.value.trim().toLowerCase(); let n = 0;
      qs.forEach((q, i) => {
        const [t, a2] = orig[i], hit = !v || (t + ' ' + a2).toLowerCase().includes(v);
        q.hidden = !hit; if (hit) n++;
        const mark = s => v ? esc(s).replace(new RegExp(v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`) : esc(s);
        $('.qt', q).innerHTML = mark(t); $('.ans p', q).innerHTML = mark(a2);
        if (v && hit && n === 1) { q.classList.add('open'); $('button', q).setAttribute('aria-expanded', true); }
      });
      none.hidden = n > 0; cnt.textContent = v ? `${n} found` : '';
    });
  });
  // tabs
  $$('[data-tabs]', app).forEach(w => {
    const items = JSON.parse(w.dataset.tabs), panel = $('.tabp', w);
    const show = b => {
      $$('.tabl button', w).forEach(x => { x.classList.remove('on'); x.setAttribute('aria-selected', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-selected', 'true');
      const i = +b.dataset.i;
      panel.innerHTML = `<div class="anim"><div class="big">${pad(i + 1)}</div><h3>${items[i][0]}</h3><p>${items[i][1]}</p></div>`;
    };
    const btns = $$('.tabl button', w);
    btns.forEach(b => b.addEventListener('click', () => { w.classList.add('stop'); clearInterval(auto); show(b); }));
    const auto = setInterval(() => { if (!w.classList.contains('in') || w.classList.contains('stop')) return; const i = btns.findIndex(b => b.classList.contains('on')); show(btns[(i + 1) % btns.length]); }, 6000);
    pageCleanups.push(() => clearInterval(auto));
  });
  // prose words
  $$('p.lit', app).forEach(p => { p.innerHTML = p.textContent.split(' ').map(w => `<span class="wd">${w}</span>`).join(' '); });
  // hero rotator + globe
  const rot = $('#rot', app);
  if (rot) {
    const sp = $$('span', rot); let k = 0;
    const t = setInterval(() => { const o = sp[k]; o.classList.remove('on'); o.classList.add('off'); setTimeout(() => { o.style.transition = 'none'; o.classList.remove('off'); void o.offsetWidth; o.style.transition = ''; }, 950); k = (k + 1) % sp.length; sp[k].classList.add('on'); }, 2800);
    pageCleanups.push(() => clearInterval(t));
    setTimeout(() => $('#h1a', app)?.classList.add('in'), 60);
  }
  if (!rot && $('#h1a', app)) setTimeout(() => $('#h1a', app)?.classList.add('in'), 60);
  const gl = $('#globe', app); if (gl) pageCleanups.push(globe(gl));
  const hc = $('.hcol', app); if (hc && FINE && !RM) { const mv = e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; hc.style.setProperty('--hx', x.toFixed(3)); hc.style.setProperty('--hy', y.toFixed(3)); }; addEventListener('pointermove', mv); pageCleanups.push(() => removeEventListener('pointermove', mv)); }
  const bm = $('.beams', app); if (bm) { const f = () => beams(bm); f(); addEventListener('resize', f); pageCleanups.push(() => removeEventListener('resize', f)); }
  if ($('#fnd', app)) finder();
  if ($('.journey', app)) { const f = () => { sizeJourney(); onScroll(); }; f(); document.fonts?.ready.then(f); addEventListener('load', f, { once: true }); addEventListener('resize', f); pageCleanups.push(() => removeEventListener('resize', f)); }
  if ($('#cal', app)) booking();
  if ($('#cform', app)) contactForm();
  onScroll();
}

function countUp(el) {
  const to = +el.dataset.count; if (!to || el.dataset.c) return; el.dataset.c = 1;
  const t0 = performance.now(), d = 1800;
  const f = t => { const p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(to * e).toLocaleString('en-US'); if (p < 1) requestAnimationFrame(f); };
  RM ? el.textContent = to.toLocaleString('en-US') : requestAnimationFrame(f);
}

/* beams: services converging into the IGCC core */
function beams(el) {
  const nodes = JSON.parse(el.dataset.nodes), W = 1000, H = 300, n = nodes.length, mob = el.clientWidth < 700;
  const xs = nodes.map((_, i) => 60 + i * (W - 120) / (n - 1));
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <defs><linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef2b3c" stop-opacity="0"/><stop offset="1" stop-color="#ef2b3c"/></linearGradient></defs>
    ${xs.map((x, i) => { const y0 = mob && i % 2 ? 70 : 34; const d = `M${x} ${y0} C ${x} ${H * .62}, ${W / 2} ${H * .45}, ${W / 2} ${H - 40}`;
      return `<path d="${d}" stroke="rgba(var(--i),.14)" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke"/>
      <path d="${d}" pathLength="100" stroke="url(#bg1)" stroke-width="2.2" fill="none" stroke-linecap="round" vector-effect="non-scaling-stroke" stroke-dasharray="14 100" style="animation:beam ${2.4 + (i % 3) * .5}s ${i * .35}s linear infinite"/>`; }).join('')}
  </svg>
  ${xs.map((x, i) => `<div class="chip" style="left:${x / 10}%;top:${mob && i % 2 ? 46 : 8}px;transform:translateX(-50%);${mob ? 'font-size:11px;padding:6px 8px' : ''}"><i></i>${nodes[i]}</div>`).join('')}
  <div class="core"><img src="logo-ink.svg" data-logo alt=""></div>`;
}
const st = document.createElement('style'); st.textContent = '@keyframes beam{from{stroke-dashoffset:114}to{stroke-dashoffset:0}}'; document.head.append(st);

/* ───────── booking widget ───────── */
function booking() {
  const cal = $('#cal'), mon = $('#cmon'), now = new Date(); now.setHours(0, 0, 0, 0);
  let view = new Date(now.getFullYear(), now.getMonth(), 1), day = null, slot = null;
  const draw = () => {
    mon.textContent = view.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
    $('#cprev').disabled = view <= new Date(now.getFullYear(), now.getMonth(), 1);
    const first = (view.getDay() + 6) % 7, days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    let h = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map(d => `<div class="dw">${d}</div>`).join('');
    for (let i = 0; i < first; i++) h += '<div></div>';
    for (let d = 1; d <= days; d++) {
      const dt = new Date(view.getFullYear(), view.getMonth(), d);
      h += `<button type="button" style="--k:${d}" ${dt < now ? 'disabled' : ''} class="${day && +dt === +day ? 'on' : ''}" data-d="${d}">${d}</button>`;
    }
    cal.innerHTML = h;
  };
  const upd = () => {
    $('#slots').hidden = !day; $('#bookok').hidden = !(day && slot);
    if (day && slot) {
      const ds = day.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      $('#booksum').textContent = `${ds} · ${slot}`;
      $('#booklink').href = `https://wa.me/${S.wa}?text=${encodeURIComponent(`Hello IGCC, I'd like to book a free 30-minute consultation on ${ds} (${slot}).`)}`;
    }
  };
  cal.addEventListener('click', e => { const b = e.target.closest('button[data-d]'); if (!b) return; day = new Date(view.getFullYear(), view.getMonth(), +b.dataset.d); draw(); upd(); });
  $('#slots').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; slot = b.dataset.s; $$('#slots button').forEach(x => x.classList.toggle('on', x === b)); upd(); });
  $('#cprev').onclick = () => { view.setMonth(view.getMonth() - 1); draw(); };
  $('#cnext').onclick = () => { view.setMonth(view.getMonth() + 1); draw(); };
  draw(); upd();
}

function sizeJourney() {
  const sec = $('.journey', app); if (!sec) return;
  const tr = $('.jtrack', sec), extra = Math.max(0, tr.scrollWidth - innerWidth + 40);
  sec.style.height = (innerHeight + extra) + 'px'; sec.dataset.extra = extra;
}

function finder() {
  const Q = [
    ['Who will your main customers be?', [['Customers and businesses across the UAE, or government entities', [3, 0, 0]], ['International trade or a specialised industry', [0, 3, 1]], ['No UAE operations: holding shares, assets or investments', [0, 0, 3]]]],
    ['Do you need UAE residence visas through the company?', [['Yes, for myself, partners or employees', [1, 1, -3]], ['No, visas are not needed', [0, 0, 1]]]],
    ['What office set-up do you need?', [['A physical office, shop or warehouse', [2, 1, 0]], ['A flexi-desk or shared workspace is enough', [0, 2, 0]], ['No office in the UAE', [0, 0, 2]]]]
  ];
  const RES = [
    ['Mainland', 'A mainland company can conduct business across the UAE market, subject to its licensed activities. Most eligible activities allow 100% foreign ownership, and mainland companies can explore work with government and private organisations.', '#mainland'],
    ['Free Zone', 'Free zone companies generally allow 100% foreign ownership and repatriation of capital and profits, with business facilities for specific industries and flexible office options such as flexi-desks.', '#freezone'],
    ['Offshore', 'An offshore company is commonly used for holding assets, owning shares and managing permitted international business interests. It does not normally provide UAE residence visas or run day-to-day operations in the UAE.', '#offshore']
  ];
  let step = 0, ans = [];
  const body = $('#fqbody'), back = $('#fback'), res = $('#fres'), dots = $$('.fsteps i');
  const scores = () => { const s = [0, 0, 0]; ans.forEach((a, qi) => Q[qi][1][a][1].forEach((v, k) => s[k] += v)); return s; };
  const meters = () => {
    const s = scores(), mn = Math.min(0, ...s), tot = s.reduce((x, v) => x + (v - mn), 0) || 1;
    $$('.fm').forEach((m, k) => { const pc = ans.length ? Math.round((s[k] - mn) / tot * 100) : 0; $('b', m).textContent = pc + '%'; $('i', m).style.width = pc + '%'; });
    return s;
  };
  const draw = () => {
    dots.forEach((d, i) => d.classList.toggle('on', i <= step));
    back.hidden = step === 0;
    if (step < Q.length) {
      res.hidden = true; $$('.fm').forEach(m => m.classList.remove('win'));
      body.innerHTML = `<div class="fanim"><small>Question ${step + 1} of ${Q.length}</small><h3>${Q[step][0]}</h3><div class="fopts">${Q[step][1].map((o, i) => `<button type="button" data-i="${i}" style="--k:${i}"><span class="fdot"></span>${o[0]}</button>`).join('')}</div></div>`;
    } else {
      const s = meters(), w = s.indexOf(Math.max(...s)), r = RES[w];
      $$('.fm').forEach((m, k) => m.classList.toggle('win', k === w));
      body.innerHTML = `<div class="fanim"><small>Your suggested structure</small><h3 class="fwin">${r[0]}</h3><div class="fopts"><button type="button" id="fagain"><span class="fdot"></span>Start again</button></div></div>`;
      res.hidden = false;
      res.innerHTML = `<div class="burst">${Array.from({ length: 16 }, (_, i) => `<i style="--a:${i * 22.5}deg;--k:${i}"></i>`).join('')}</div><h4>${r[0]} company</h4><p>${r[1]}</p><div class="fbtns">${btn(['Read about ' + r[0], r[2]])}${btn(['Discuss on WhatsApp', `https://wa.me/${S.wa}?text=${encodeURIComponent(`Hello IGCC, the setup finder suggested a ${r[0]} company for me. Can we discuss?`)}`], 'ghost')}</div>`;
      enhanceButtons(res);
      $('#fagain').onclick = () => { step = 0; ans = []; meters(); draw(); };
    }
  };
  body.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (!b) return; ans[step] = +b.dataset.i; b.classList.add('pick'); meters(); setTimeout(() => { step++; draw(); }, 380); });
  back.onclick = () => { step = Math.max(0, step - 1); ans.length = step; meters(); draw(); };
  draw();
}
function enhanceButtons(root) {
  $$('[data-roll]', root).forEach(b => {
    if (b.dataset.rolled) return; b.dataset.rolled = 1;
    const t = [...b.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()); if (!t) return;
    const s = document.createElement('span'); s.className = 'roll'; s.setAttribute('aria-hidden', 'true');
    [...t.textContent.trim()].forEach((ch, i) => { const k = document.createElement('i'); k.textContent = ch; k.style.transitionDelay = i * 18 + 'ms'; s.append(k); });
    b.setAttribute('aria-label', t.textContent.trim()); t.replaceWith(s);
  });
}

function contactForm() {
  const f = $('#cform');
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => $('#' + id).value.trim();
    if (!v('f-name')) { $('#f-name').focus(); $('#f-name').style.borderColor = 'var(--acc)'; return; }
    const msg = `Hello IGCC,\nName: ${v('f-name')}\nPhone: ${v('f-phone') || '-'}\nEmail: ${v('f-email') || '-'}\nService: ${v('f-svc')}\n\n${v('f-msg')}`;
    $('#sendwa').href = `https://wa.me/${S.wa}?text=${encodeURIComponent(msg)}`;
    $('#sendmail').href = `mailto:${S.email}?subject=${encodeURIComponent('Enquiry: ' + v('f-svc'))}&body=${encodeURIComponent(msg)}`;
    $('#sent').classList.add('show');
  });
}

/* ───────── globe: India ↔ GCC ───────── */
function globe(box) {
  const cv = $('canvas', box), ctx = cv.getContext('2d');
  const L = window.LAND || '', land = [];
  const b36 = s => parseInt(s, 36);
  for (let i = 0; i + 6 <= L.length; i += 6) land.push([b36(L.substr(i, 3)) / 10 - 90, b36(L.substr(i + 3, 3)) / 10 - 180]);
  const D = Math.PI / 180;
  const vec = (la, lo) => [Math.cos(la * D) * Math.sin(lo * D), Math.sin(la * D), Math.cos(la * D) * Math.cos(lo * D)];
  const hub = vec(25.2, 55.27);
  const LV = land.map(p => { const v = vec(p[0], p[1]); const dd = Math.acos(Math.max(-1, Math.min(1, v[0] * hub[0] + v[1] * hub[1] + v[2] * hub[2]))); return [v, Math.max(0, 1 - dd / 0.55)]; });
  const C = { Dubai: [25.2, 55.27], 'Abu Dhabi': [24.45, 54.38], Riyadh: [24.71, 46.68], Doha: [25.29, 51.53], Muscat: [23.59, 58.41], Kuwait: [29.37, 47.98], Manama: [26.23, 50.59], Mumbai: [19.08, 72.88], Delhi: [28.61, 77.21], Kochi: [9.93, 76.27], Kozhikode: [11.26, 75.78], Chennai: [13.08, 80.27] };
  const CV = {}; for (const k in C) CV[k] = vec(...C[k]);
  const arcs = [['Mumbai', 'Dubai'], ['Delhi', 'Dubai'], ['Kochi', 'Dubai'], ['Kozhikode', 'Dubai'], ['Chennai', 'Dubai'], ['Dubai', 'Riyadh'], ['Dubai', 'Doha'], ['Dubai', 'Muscat'], ['Dubai', 'Kuwait'], ['Dubai', 'Manama'], ['Dubai', 'Abu Dhabi']].map(([a, b], i) => {
    const A = CV[a], B = CV[b], om = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]), pts = [];
    for (let s = 0; s <= 48; s++) { const t = s / 48, k1 = Math.sin((1 - t) * om) / Math.sin(om), k2 = Math.sin(t * om) / Math.sin(om), h = 1 + Math.sin(Math.PI * t) * om * .42; pts.push([(A[0] * k1 + B[0] * k2) * h, (A[1] * k1 + B[1] * k2) * h, (A[2] * k1 + B[2] * k2) * h]); }
    return { pts, off: i * .17, sp: .00022 + (i % 4) * .00005 };
  });
  const labels = ['Dubai', 'Mumbai', 'Delhi', 'Kochi', 'Riyadh', 'Doha', 'Muscat'];
  let w, h, dpr, R, cx, cy, mx = 0, tmx = 0, raf, vis = true, t0 = performance.now();
  const size = () => { dpr = Math.min(1.5, devicePixelRatio || 1); w = box.clientWidth; h = box.clientHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); if (box.classList.contains('gfull')) { R = Math.min(w, h) * .4; cx = w / 2; cy = h / 2; } else { R = Math.min(w * .44, h * .95, 560); cx = w / 2; cy = R + 24; } };
  size();
  const ro = new ResizeObserver(size); ro.observe(box);
  const mm = e => { tmx = (e.clientX / innerWidth - .5) * 2; };
  addEventListener('pointermove', mm);
  const vo = new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(frame); }); vo.observe(box);
  const proj = (v, l0, p0) => {
    const cl = Math.cos(l0), sl = Math.sin(l0), cp = Math.cos(p0), sp = Math.sin(p0);
    const x = v[0] * cl - v[2] * sl, z1 = v[0] * sl + v[2] * cl;
    const y = v[1] * cp - z1 * sp, z = v[1] * sp + z1 * cp;
    return [cx + R * x, cy - R * y, z, x, y];
  };
  function frame(now) {
    raf = null; if (!vis) return;
    const t = now - t0; mx += (tmx - mx) * .04;
    const full = box.classList.contains('gfull'), l0 = (62 + Math.sin(t * .00009) * 16 + mx * 14) * D, p0 = (full ? 16 : (w < 700 ? 6 : -6)) * D;
    ctx.clearRect(0, 0, w, h);
    // atmosphere
    let g = ctx.createRadialGradient(cx, cy, R * .82, cx, cy, R * 1.25);
    g.addColorStop(0, 'rgba(239,43,60,0)'); g.addColorStop(.25, !box.closest('.dk') ? 'rgba(239,43,60,.12)' : 'rgba(239,43,60,.20)'); g.addColorStop(1, 'rgba(239,43,60,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.25, 0, 7); ctx.fill();
    const lt = !box.closest('.dk');
    g = ctx.createRadialGradient(cx - R * .3, cy - R * .4, R * .1, cx, cy, R);
    if (lt) { g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#f1e6e6'); } else { g.addColorStop(0, 'rgba(40,18,22,.95)'); g.addColorStop(1, 'rgba(8,5,6,.98)'); }
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,90,100,.35)'; ctx.lineWidth = 1; ctx.stroke();
    // graticule
    ctx.strokeStyle = lt ? 'rgba(22,15,17,.06)' : 'rgba(255,255,255,.05)';
    for (let la = -60; la <= 60; la += 30) { ctx.beginPath(); let st = false; for (let lo = -180; lo <= 180; lo += 6) { const q = proj(vec(la, lo), l0, p0); if (q[2] > 0) { st ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); st = true; } else st = false; } ctx.stroke(); }
    // land dots
    const ds = Math.max(1.2, R / 300);
    for (const [v, hot] of LV) {
      const q = proj(v, l0, p0); if (q[2] <= 0) continue;
      const a = .22 + q[2] * .78;
      ctx.fillStyle = hot > 0 ? (lt ? `rgba(${Math.round(60 + hot * 167)},${Math.round(40 - hot * 8)},${Math.round(45 + hot * 13)},${Math.min(1, a * .55 + hot * .45)})` : `rgba(255,${Math.round(255 - hot * 170)},${Math.round(255 - hot * 160)},${Math.min(1, a + hot * .3)})`) : (lt ? `rgba(22,15,17,${a * .42})` : `rgba(255,255,255,${a * .62})`);
      const r = ds * (hot > 0 ? 1.15 : 1);
      ctx.fillRect(q[0] - r / 2, q[1] - r / 2, r, r);
    }
    // arcs
    ctx.lineCap = 'round';
    for (const a of arcs) {
      const P2 = a.pts.map(p => { const q = proj(p, l0, p0); const vis2 = q[2] > 0 || (q[3] * q[3] + q[4] * q[4]) > 1; return [q[0], q[1], vis2]; });
      ctx.strokeStyle = lt ? 'rgba(227,32,58,.35)' : 'rgba(255,90,100,.28)'; ctx.lineWidth = 1;
      ctx.beginPath(); let on = false; for (const p of P2) { if (p[2]) { on ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); on = true; } else on = false; } ctx.stroke();
      const head = ((t * a.sp + a.off) % 1.3), n = P2.length;
      for (let s = 0; s < 14; s++) {
        const f = head - s * .012; if (f < 0 || f > 1) continue;
        const p = P2[Math.min(n - 1, Math.floor(f * (n - 1)))]; if (!p[2]) continue;
        ctx.fillStyle = lt ? `rgba(227,${32 + s * 10},${58 + s * 8},${(1 - s / 14) * .95})` : `rgba(255,${180 - s * 8},${180 - s * 8},${(1 - s / 14) * .95})`;
        ctx.beginPath(); ctx.arc(p[0], p[1], 2.6 * (1 - s / 16), 0, 7); ctx.fill();
      }
    }
    // cities
    ctx.font = '600 12px "Plus Jakarta Sans",sans-serif';
    for (const k in CV) {
      const q = proj(CV[k], l0, p0); if (q[2] <= 0) continue;
      const big = k === 'Dubai', pulse = (t * .001 + (big ? 0 : k.length * .13)) % 1;
      ctx.strokeStyle = `rgba(255,90,100,${(1 - pulse) * .8})`; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(q[0], q[1], (big ? 6 : 3) + pulse * (big ? 22 : 12), 0, 7); ctx.stroke();
      ctx.fillStyle = big ? (lt ? '#9a1830' : '#fff') : (lt ? '#e3203a' : '#ff5a64'); ctx.shadowColor = '#ef2b3c'; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(q[0], q[1], big ? 4.5 : 2.6, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      if ((full ? ['Dubai', 'Mumbai', 'Delhi', 'Kochi'] : labels).includes(k) && w > (full ? 300 : 520)) { ctx.fillStyle = lt ? `rgba(22,15,17,${.45 + q[2] * .5})` : `rgba(255,255,255,${.35 + q[2] * .6})`; ctx.fillText(k, q[0] + 9, q[1] - 7); }
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return () => { cancelAnimationFrame(raf); raf = 1; vis = false; ro.disconnect(); vo.disconnect(); removeEventListener('pointermove', mm); };
}

/* ───────── background stars ───────── */
{
  const cv = $('#bg'), ctx = cv.getContext('2d'); let W, H, stars = [], sy = 0;
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    stars = Array.from({ length: Math.round(W * H / 9000) }, () => ({ x: Math.random() * W, y: Math.random() * H * 1.6, z: Math.random(), p: Math.random() * 6, cross: Math.random() < .05 })); };
  size(); addEventListener('resize', size);
  let lt = 0;
  const f = t => {
    if (!RM) requestAnimationFrame(f);
    if (t - lt < 33 || document.hidden) return; lt = t;
    ctx.clearRect(0, 0, W, H); sy += (scrollY - sy) * .2;
    for (const s of stars) {
      const y = ((s.y - sy * (.05 + s.z * .15)) % (H * 1.6) + H * 1.6) % (H * 1.6) - H * .3;
      const a = (.15 + s.z * .5) * (.55 + .45 * Math.sin(t * .0012 + s.p));
      ctx.fillStyle = LIGHT() ? `rgba(${120 + s.z * 80 | 0},30,45,${a * .45})` : `rgba(255,${200 + s.z * 55 | 0},${200 + s.z * 55 | 0},${a})`;
      if (s.cross) { ctx.fillRect(s.x - 4, y, 9, 1); ctx.fillRect(s.x, y - 4, 1, 9); }
      else { const r = .6 + s.z * 1.1; ctx.fillRect(s.x, y, r, r); }
    }
  };
  /* stars disabled */
}

/* ───────── global pointer + scroll effects ───────── */
const ring = $('#ring'), dot = $('#dot'); let rx = -100, ry = -100, px = -100, py = -100, vel = 0, sk = 0, prevY = scrollY;
addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; dot.style.transform = `translate3d(${px}px,${py}px,0)`; ring.classList.toggle('big', !!e.target.closest?.('a,button,.card,input,select,textarea')); }, { passive: true });
let lastSk = 0;
(function loop() {
  if (FINE && (Math.abs(px - rx) > .3 || Math.abs(py - ry) > .3)) { rx += (px - rx) * .2; ry += (py - ry) * .2; ring.style.transform = `translate3d(${rx}px,${ry}px,0)`; }
  const y = scrollY; vel = y - prevY; prevY = y; sk += (Math.max(-10, Math.min(10, vel * .3)) - sk) * .12;
  const r2 = Math.round(sk * 10) / 10;
  if (r2 !== lastSk) { lastSk = r2; app.querySelectorAll('.marq').forEach(m => m.style.transform = `skewX(${r2}deg)`); }
  requestAnimationFrame(loop);
})();
const cur = $('#cursor');
addEventListener('pointermove', e => {
  if (FINE) cur.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`;
  const c = e.target.closest?.('.card, .cta .box');
  if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px'); }
  if (!FINE || RM) return;
  const hb = $('.h2bg img', app); if (hb) { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; hb.style.translate = `${x * -24}px ${y * -16}px`; }
  const tl = e.target.closest?.('.tilt');
  if (tl) { const r = tl.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; tl.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`; }
  const b = e.target.closest?.('.btn');
  if (b) { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; }
}, { passive: true });
addEventListener('pointerout', e => {
  const hb = $('.h2bg img', app); if (hb) { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; hb.style.translate = `${x * -24}px ${y * -16}px`; }
  const tl = e.target.closest?.('.tilt'); if (tl && !tl.contains(e.relatedTarget)) tl.style.transform = '';
  const b = e.target.closest?.('.btn'); if (b && !b.contains(e.relatedTarget)) b.style.transform = '';
});

let lastY = 0;
function onScroll() {
  const y = scrollY, H = innerHeight, max = document.documentElement.scrollHeight - H;
  $('#prog').style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  $('#hdr').classList.toggle('hide', y > 300 && y > lastY + 4 && !document.body.classList.contains('menu'));
  if (y < lastY - 4 || y < 300) $('#hdr').classList.remove('hide');
  lastY = y;
  // safety net: anything scrolled past or on screen is revealed, even on very fast scrolls
  $$('.rv:not(.in),.split:not(.in),.ph:not(.in),.wrapic:not(.in),.stats:not(.in),.route:not(.in),section.dk.slab:not(.in)', app).forEach(el => {
    if (el.getBoundingClientRect().top < H * .95) { el.classList.add('in'); io && io.unobserve(el); $$('[data-count]', el).concat(el.dataset.count ? [el] : []).forEach(countUp); }
  });
  // pinned horizontal journey
  $$('.journey', app).forEach(sec => {
    const r = sec.getBoundingClientRect(), ex = +sec.dataset.extra || 0, p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - H)));
    const tr = $('.jtrack', sec); tr.style.transform = `translate3d(${-p * ex}px,0,0)`;
    $('.jbar i', sec).style.transform = `scaleX(${p})`; $('.jline i', sec).style.transform = `scaleX(${p})`;
    $('.jline b', sec).style.left = (p * 100) + '%';
    const cards = $$('.jcard', sec), cx = innerWidth / 2; let best = 0, bd = 1e9;
    cards.forEach((c, i) => { const cr = c.getBoundingClientRect(), d = Math.abs(cr.left + cr.width / 2 - (innerWidth < 700 ? cx : cx * .8)); if (d < bd) { bd = d; best = i; } });
    cards.forEach((c, i) => c.classList.toggle('on', i === best));
    $('.jcount', sec).textContent = pad(Math.min(best + 1, cards.length - 1)) + ' / ' + pad(cards.length - 1);
  });
  $$('.introbg', app).forEach(el => { if (innerWidth <= 860) { el.style.removeProperty('--iy'); return; } const r = el.getBoundingClientRect(), lim = r.height * .1; el.style.setProperty('--iy', Math.max(-lim, Math.min(lim, r.top * -.12)).toFixed(1) + 'px'); });
  // parallax
  $$('.ph, .wrapic', app).forEach(el => { const r = el.getBoundingClientRect(); el.style.setProperty('--py', ((r.top + r.height / 2 - H / 2) * -.08).toFixed(1) + 'px'); });
  $$('.phero', app).forEach(el => { el.style.setProperty('--py', (y * .25).toFixed(1) + 'px'); el.style.setProperty('--orot', (y * .06).toFixed(1) + 'deg'); });
  $$('.cta .box', app).forEach(el => { const r = el.getBoundingClientRect(), p = Math.max(0, Math.min(1, (H - r.top) / (H * .8))); el.style.setProperty('--cs', (.88 + .12 * p).toFixed(3)); });
  // header adapts to the section under it
  const hdr = $('#hdr'), onDark = $$('section.dk, footer.dk').some(el => { const r = el.getBoundingClientRect(); return r.top < 44 && r.bottom > 44; });
  if (hdr.classList.contains('dk') !== onDark) { hdr.classList.toggle('dk', onDark); setLogos(); }
  // timelines
  $$('.tl', app).forEach(tl => {
    const r = tl.getBoundingClientRect(), p = Math.max(0, Math.min(1, (H * .6 - r.top) / r.height));
    $('.fill', tl).style.height = p * (r.height - 16) + 'px';
    $$('.st', tl).forEach(s => s.classList.toggle('on', s.getBoundingClientRect().top < H * .6));
  });
  // lit prose
  $$('p.lit', app).forEach(p => {
    const r = p.getBoundingClientRect(), pr = Math.max(0, Math.min(1, (H * .85 - r.top) / (r.height + H * .35)));
    const ws = p.children, n = Math.round(pr * ws.length), was = +(p.dataset.n || 0);
    if (n !== was) { for (let i = Math.min(n, was); i < Math.max(n, was); i++) ws[i].classList.toggle('lit', i < n); p.dataset.n = n; }
  });
}
let sTick = false;
addEventListener('scroll', () => { if (sTick) return; sTick = true; requestAnimationFrame(() => { sTick = false; onScroll(); }); }, { passive: true });
addEventListener('resize', () => onScroll());

/* ───────── boot ───────── */
buildNav();
setLogos();
{ const fo = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); fo.unobserve(e.target); } }), { threshold: .3 }); $$('.wordmark, .flag').forEach(el => fo.observe(el)); }
$('#burger').onclick = () => document.body.classList.toggle('menu');
$('#totop').onclick = e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); };
$('#yr').textContent = new Date().getFullYear();
go(routeFromHash() || 'home', true);
const num = $('#loadnum'); let n = 0;
const tick = setInterval(() => { n = Math.min(100, n + Math.ceil((100 - n) / 6)); num.textContent = n + '%'; }, 60);
Promise.all([document.fonts?.ready, new Promise(r => setTimeout(r, RM ? 0 : 1100))]).then(() => {
  clearInterval(tick); num.textContent = '100%';
  setTimeout(() => { curtain.classList.add('out'); setTimeout(() => { const p2 = curtain.children[1]; p2.style.transition = 'none'; curtain.classList.remove('boot'); void p2.offsetWidth; p2.style.transition = ''; }, 900); }, 150);
});
}
