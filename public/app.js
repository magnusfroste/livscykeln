/* app.js – Livscykeln.
   Mekanik: två tryck. Tryck i lådan → steget läggs i första tomma rutan
   (kontrolleras mot facit direkt: fel → förklaring, inget förloras).
   Tryck på en fylld ruta (inte ett ankare) → steget tas bort.
   Nästa tomma ruta pulserar hela tiden. Tolv produkter, en stjärna var. */
(function () {
  'use strict';
  const D = window.LVC;
  const S = {
    skarm: 'start', niva: 0, uppdrag: 0, stjarnor: 0, totalt: 0,
    fylld: [], lag: [], pos: 0, ankIds: [], felForsok: 0,
    klar: false, ljud: true, fraga: '', arende: ''
  };

  const $ = (s) => document.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* ----- Kotten: egen SVG, fem uttryck ----- */
  function kotte(variant) {
    const mun = {
      nyfiken: '<path d="M30 62 q10 8 20 0" fill="none" stroke="#2C2A26" stroke-width="3.5" stroke-linecap="round"/><circle cx="40" cy="65" r="3" fill="#2C2A26"/>',
      tanke:   '<path d="M31 64 q9 -6 18 0" fill="none" stroke="#2C2A26" stroke-width="3.5" stroke-linecap="round"/>',
      hejar:   '<path d="M27 60 q13 14 26 0 z" fill="#2C2A26"/><path d="M31 66 q9 5 18 0" fill="#C9453D"/>',
      firar:   '<path d="M27 58 q13 18 26 0 z" fill="#2C2A26"/><path d="M32 66 q8 6 16 0" fill="#E8B94A"/>',
      trostar: '<path d="M32 66 q8 -5 16 0" fill="none" stroke="#2C2A26" stroke-width="3.5" stroke-linecap="round"/>'
    }[variant] || '';
    const gon = variant === 'tanke'
      ? '<circle cx="32" cy="44" r="5" fill="#2C2A26"/><path d="M42 40 l10 6 M46 34 l7 4" stroke="#2C2A26" stroke-width="3" stroke-linecap="round"/>'
      : '<circle cx="33" cy="43" r="6" fill="#fff" stroke="#2C2A26" stroke-width="2"/><circle cx="51" cy="43" r="6" fill="#fff" stroke="#2C2A26" stroke-width="2"/><circle cx="34.5" cy="44" r="2.6" fill="#2C2A26"/><circle cx="52.5" cy="44" r="2.6" fill="#2C2A26"/>';
    const fllor = variant === 'firar'
      ? '<path d="M18 14 l4 10 M74 12 l-5 11 M46 6 l0 11" stroke="#E8B94A" stroke-width="3.5" stroke-linecap="round"/>'
      : '';
    return '<svg viewBox="0 0 84 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Kotten">' +
      fllor +
      '<ellipse cx="42" cy="74" rx="26" ry="16" fill="#8A6B4A"/>' +
      '<path d="M18 66 h48 v-6 q-24 -14 -48 0 z" fill="#6E5439"/>' +
      '<circle cx="42" cy="30" r="9" fill="#A98456"/>' +
      '<path d="M42 16 q10 4 8 12 q-6 -6 -14 -4 z" fill="#6E5439"/>' +
      gon + mun +
      '<circle cx="22" cy="52" r="4" fill="#E8B94A" opacity=".55"/><circle cx="62" cy="52" r="4" fill="#E8B94A" opacity=".55"/>' +
      '</svg>';
  }

  /* ----- scener (ritas i kod, en per produkt) ----- */
  const SCENER = {
    flaska: '<svg viewBox="0 0 76 76" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="8" width="16" height="12" rx="3" fill="#7FA7A0"/><path d="M30 20 q-8 10 -8 22 v18 q0 8 8 8 h16 q8 0 8 -8 v-18 q0 -12 -8 -22 z" fill="#9CC3BA"/><rect x="26" y="44" width="24" height="16" rx="3" fill="#E8B94A"/></svg>',
    burk: '<svg viewBox="0 0 76 76" xmlns="http://www.w3.org/2000/svg"><rect x="22" y="14" width="32" height="52" rx="7" fill="#B9C4C9"/><rect x="22" y="14" width="32" height="10" rx="5" fill="#8E9BA1"/><rect x="26" y="34" width="24" height="14" rx="3" fill="#C9453D"/><circle cx="38" cy="20" r="3" fill="#6E7679"/></svg>',
    papper: '<svg viewBox="0 0 76 76" xmlns="http://www.w3.org/2000/svg"><path d="M18 22 h40 l-4 46 h-32 z" fill="#D9C79E"/><path d="M18 22 l6 -10 h28 l6 10 z" fill="#C2AE80"/><path d="M28 32 v26 M38 32 v26 M48 32 v26" stroke="#A8915F" stroke-width="2"/></svg>',
    tyg: '<svg viewBox="0 0 76 76" xmlns="http://www.w3.org/2000/svg"><path d="M24 14 l14 -6 14 6 l8 12 -8 6 v28 h-28 v-28 l-8 -6 z" fill="#7FA7A0"/><path d="M24 14 q14 12 28 0" fill="none" stroke="#5E857E" stroke-width="3"/><rect x="30" y="40" width="16" height="10" rx="2" fill="#FBF7EF" opacity=".5"/></svg>',
    mat: '<svg viewBox="0 0 76 76" xmlns="http://www.w3.org/2000/svg"><path d="M14 34 h48 l-6 32 h-36 z" fill="#8A6B4A"/><rect x="10" y="26" width="56" height="10" rx="4" fill="#6E5439"/><path d="M30 20 q-6 -10 4 -14 M46 20 q6 -10 -4 -14" stroke="#6E8C4A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    mobil: '<svg viewBox="0 0 76 76" xmlns="http://www.w3.org/2000/svg"><rect x="22" y="8" width="32" height="60" rx="7" fill="#3A3F44"/><rect x="26" y="16" width="24" height="42" rx="3" fill="#9CC3BA"/><circle cx="38" cy="63" r="3" fill="#B9C4C9"/></svg>',
    mugg: '<svg viewBox="0 0 76 76" xmlns="http://www.w3.org/2000/svg"><path d="M18 20 h34 l-4 44 h-26 z" fill="#D9C79E"/><rect x="18" y="16" width="34" height="8" rx="3" fill="#C2AE80"/><path d="M52 30 q14 2 12 14 q-2 10 -14 8" fill="none" stroke="#C2AE80" stroke-width="5"/></svg>'
  };

  function saga(t) { if (t && S.ljud && window.__rost) window.__rost(t); }
  function ljudText() { $('#ljud').textContent = S.ljud ? '🔊' : '🔇'; $('#ljud').setAttribute('aria-pressed', String(S.ljud)); $('#ljud').setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Slå på ljudet'); }

  function niv() { return D.NIVAER[S.niva]; }
  function upp() { return niv().uppdrag[S.uppdrag]; }
  function lopp() { return upp().kedja; }
  function totalt() { return D.NIVAER.reduce((a, n) => a + n.uppdrag.length, 0); }

  function startaUppgift() {
    const u = upp();
    S.ankIds = u.ankare.slice();
    S.fylld = u.kedja.map(id => (S.ankIds.includes(id) ? id : null));
    S.lag = blanda(u.kedja.filter(id => !S.ankIds.includes(id)));
    S.pos = S.ankIds.length;
    S.felForsok = 0; S.klar = false;
    S.fraga = u.fraga; S.arende = u.titel;
    SvarText('', false);
    $('#nasta').hidden = true;
    render();
    saga(D.FRASER.start);
    if (window.skolappar && window.skolappar.event) {
      if (S.uppdrag === 0) window.skolappar.event('level', S.niva + 1);
      window.skolappar.event('round_start');
    }
    ritaPrickar();
  }

  function blanda(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.length > 1 && a[0] === lopp()[S.pos]) { const t = a[0]; a[0] = a[a.length - 1]; a[a.length - 1] = t; }
    return a;
  }

  function SvarText(t, arFel) { const e = $('#svarText'); e.textContent = t; e.className = arFel ? 'fel' : ''; }

  function render() {
    $('#arende').textContent = S.arende;
    $('#fragText').textContent = S.fraga;
    $('#scen').innerHTML = SCENER[upp().scen] || SCENER.burk;
    $('#nivaKnapp').textContent = 'Nivå ' + (S.niva + 1);
    $('#stjarnText').textContent = String(S.stjarnor);

    const ol = $('#kedja'); ol.innerHTML = '';
    lopp().forEach((id, i) => {
      const li = el('li');
      const v = S.fylld[i];
      li.dataset.idx = String(i);
      if (S.ankIds.includes(id) && v) li.className = 'ankare';
      else if (!v) li.className = 'tom' + (i === S.pos ? ' nu' : '');
      li.appendChild(el('span', 'nr', String(i + 1)));
      const span = el('span', 'lagtext', v ? D.STEG[v].kort : 'Här kommer ett steg');
      if (!v) span.style.opacity = '0.75';
      li.appendChild(span);
      if (v) {
        const tag = el('span', 'aktor', D.STEG[v].fas);
        li.appendChild(tag);
        if (!S.ankIds.includes(v)) {
          li.addEventListener('click', () => { if (S.klar) return; taBort(i); });
          li.style.cursor = 'pointer';
          li.title = 'Tryck för att ta bort';
        }
      }
      ol.appendChild(li);
    });

    const lag = $('#lag'); lag.innerHTML = '';
    S.lag.forEach(id => {
      const b = el('button', 'chip', D.STEG[id].kort);
      b.type = 'button'; b.dataset.id = id;
      b.addEventListener('click', () => placera(id));
      lag.appendChild(b);
    });
  }

  function placera(id) {
    if (S.klar) return false;
    const i = S.pos;
    if (i >= lopp().length) return false;
    if (id !== lopp()[i]) {
      S.felForsok++;
      SvarText(S.felForsok <= 1 ? D.FRASER.felPos : D.FRASER.fel2, true);
      saga(S.felForsok <= 1 ? D.FRASER.felPos : D.FRASER.fel2);
      tarningHint(S.felForsok >= 2);
      ritaPrickar();
      if (window.skolappar && window.skolappar.event && S.felForsok === 1) window.skolappar.event('hint');
      return false;
    }
    S.fylld[i] = id;
    S.lag = S.lag.filter(x => x !== id);
    S.pos++;
    SvarText('Bra! ' + D.STEG[id].text, false);
    saga(D.STEG[id].text);
    tarningHint(false);
    render();
    if (S.pos >= lopp().length) complete();
    ritaPrickar();
    return true;
  }

  function tarningHint(extra) {
    document.querySelectorAll('.chip.pulsera').forEach(c => c.classList.remove('pulsera'));
    document.querySelectorAll('#kedja li.pulsera').forEach(c => c.classList.remove('pulsera'));
    if (extra && S.pos < lopp().length) {
      const ratt = lopp()[S.pos];
      const chip = document.querySelector('.chip[data-id="' + ratt + '"]');
      if (chip) chip.classList.add('pulsera');
      const ruta = document.querySelectorAll('#kedja li')[S.pos];
      if (ruta) ruta.classList.add('pulsera');
    }
  }

  function taBort(i) {
    if (i < S.ankIds.length || S.klar) return false;
    if (!S.fylld[i]) return false;
    for (let j = i; j >= S.ankIds.length; j--) {
      if (S.fylld[j]) { S.lag.push(S.fylld[j]); S.fylld[j] = null; S.pos = j; }
    }
    SvarText(D.FRASER.tillbaka, false);
    saga(D.FRASER.tillbaka);
    tarningHint(false);
    render();
    ritaPrickar();
    return true;
  }

  function complete() {
    S.klar = true;
    SvarText(D.FRASER.klarniva + ' ' + upp().paverkan, false);
    saga(D.FRASER.klarniva + ' ' + upp().paverkan);
    if (S.felForsok === 0) { S.stjarnor++; S.totalt++; }
    $('#stjarnText').textContent = String(S.stjarnor);
    $('#nasta').hidden = false;
    $('#nasta').textContent = sistaUppdrag() ? 'Se resultat' : 'Nästa';
    if (window.skolappar && window.skolappar.event) window.skolappar.event('round_done', S.felForsok === 0 ? 100 : 50);
  }

  function sistaUppdrag() { return S.niva === D.NIVAER.length - 1 && S.uppdrag === niv().uppdrag.length - 1; }

  function nasta() {
    if (sistaUppdrag()) { slutruta(); return; }
    S.uppdrag++;
    let bytt = false;
    if (S.uppdrag >= niv().uppdrag.length) { S.uppdrag = 0; S.niva++; bytt = true; }
    if (bytt) saga(D.NIVAER[S.niva].nr === 2 ? D.FRASER.klar1 : D.FRASER.klar2);
    startaUppgift();
  }

  function slutruta() {
    $('#rutaKotte').innerHTML = kotte('firar');
    $('#rutaText').textContent = D.FRASER.klar;
    $('#rutaSiffra').textContent = S.totalt + ' av ' + totalt() + ' stjärnor';
    $('#rutaKnapp').setAttribute('aria-label', 'Spela igen');
    $('#ruta').hidden = false;
    saga(D.FRASER.klar);
    S.skarm = 'slut';
  }

  function ritaPrickar() {
    const p = $('#prickar'); p.innerHTML = '';
    lopp().forEach((_, i) => {
      const d = el('i');
      if (S.fylld[i]) d.className = 'gjord';
      else if (i === S.pos) d.className = 'nu';
      p.appendChild(d);
    });
  }

  function starta() {
    $('#startskarm').hidden = true;
    $('#hud').hidden = false;
    $('#spel').hidden = false;
    S.skarm = 'spel'; S.niva = 0; S.uppdrag = 0; S.stjarnor = 0; S.totalt = 0;
    startaUppgift();
  }

  function init() {
    $('#startkotte').innerHTML = kotte('nyfiken');
    $('#kallor').innerHTML = '<strong>Källor:</strong> ' + D.KALLOR.join(' ');
    $('#spela').addEventListener('click', starta);
    $('#nasta').addEventListener('click', nasta);
    $('#rutaKnapp').addEventListener('click', () => { $('#ruta').hidden = true; S.skarm = 'spel'; S.niva = 0; S.uppdrag = 0; S.stjarnor = 0; S.totalt = 0; startaUppgift(); });
    $('#ljud').addEventListener('click', () => {
      S.ljud = !S.ljud;
      if (!S.ljud && window.__rostStopp) window.__rostStopp();
      ljudText();
      if (window.skolappar && window.skolappar.event) window.skolappar.event('sound_off');
    });
    ljudText();
    document.addEventListener('keydown', (e) => {
      if (S.skarm !== 'spel') return;
      if (e.key === 'Enter' && !$('#nasta').hidden) nasta();
    });
    window.__game = { S, starta, placera, taBort, nasta, startaUppgift, lopp,
      set: (o) => { Object.assign(S, o); render(); } };
  }
  init();
})();
