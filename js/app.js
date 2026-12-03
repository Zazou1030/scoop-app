/* =========================================================
   SCOOP! — application (JavaScript natif, sans framework)
   Vues : accueil (#/), recherche (#/recherche), résultats (#/resultats)
   ========================================================= */

'use strict';

(function () {
  const DATA = window.SCOOP_DATA;
  const STORAGE_KEY = 'scoop:session';

  // Empreinte du code promotionnel (le code n'apparaît jamais en clair).
  const PROMO_FINGERPRINT = '2e973cb5';

  const state = {
    selected: null,   // personnalité choisie
    unlocked: null,   // personnalité débloquée par le code
  };

  const $ = (sel) => document.querySelector(sel);

  /* ---------- Utilitaires ---------- */

  function fingerprint(str) {
    // FNV-1a 32 bits
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, '0');
  }

  function normalize(str) {
    return str.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  }

  // Typographie française : espace fine insécable avant ? ! : ; » et après «
  function typo(str) {
    return str.replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« ');
  }

  function escapeHTML(str) {
    return str.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function saveSession() {
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ unlocked: state.unlocked })); } catch (e) { /* stockage indisponible */ }
  }

  function loadSession() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && DATA.personalities.includes(saved.unlocked)) state.unlocked = saved.unlocked;
    } catch (e) { /* stockage indisponible */ }
  }

  /* ---------- Accueil ---------- */

  function renderHome() {
    const date = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
    $('#header-date').textContent = date;

    // Bandeau flash (dupliqué pour un défilement continu)
    const items = DATA.ticker.map((t) => `<li>${escapeHTML(t)}</li>`).join('');
    $('#ticker-list').innerHTML = items + items.replace(/<li>/g, '<li aria-hidden="true">');

    const f = DATA.featured;
    $('#featured').innerHTML = `
      <div class="art art-${f.art} featured-art" aria-hidden="true"><span class="art-tag">À la une</span></div>
      <div class="featured-body">
        <p class="meta"><span class="tag">${escapeHTML(f.category)}</span><span>${f.time}</span><span>${f.read} de lecture</span></p>
        <h2 class="featured-title">${escapeHTML(f.title)}</h2>
        <p class="featured-excerpt">${escapeHTML(f.excerpt)}</p>
      </div>`;

    $('#trending-list').innerHTML = DATA.trending.map((a, i) => `
      <li class="rail-card">
        <div class="art art-${a.art} rail-art" aria-hidden="true"><span class="rail-rank">${i + 1}</span></div>
        <p class="meta"><span class="tag">${escapeHTML(a.category)}</span><span>${a.time}</span></p>
        <h3 class="rail-title">${escapeHTML(a.title)}</h3>
      </li>`).join('');

    $('#latest-list').innerHTML = DATA.latest.map((a) => `
      <li class="feed-item">
        <div class="art art-${a.art} feed-art" aria-hidden="true"></div>
        <div class="feed-body">
          <p class="meta"><span class="tag">${escapeHTML(a.category)}</span><span>${a.time}</span></p>
          <h3 class="feed-title">${escapeHTML(a.title)}</h3>
          <p class="feed-excerpt">${escapeHTML(a.excerpt)}</p>
        </div>
      </li>`).join('');
  }

  /* ---------- Liste déroulante filtrable (combobox ARIA) ---------- */

  function setupCombobox() {
    const names = [...DATA.personalities].sort((a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base' }));
    const combo = $('#combo');
    const input = $('#person-input');
    const list = $('#person-list');
    const toggle = $('#combo-toggle');
    const count = $('#combo-count');

    let filtered = names;
    let active = -1;

    function render() {
      const q = normalize(input.value);
      filtered = q ? names.filter((n) => normalize(n).includes(q)) : names;
      active = -1;
      input.removeAttribute('aria-activedescendant');

      list.innerHTML = filtered.length
        ? filtered.map((n, i) => `<li class="combo-option" id="opt-${i}" role="option" aria-selected="${n === state.selected}" data-name="${escapeHTML(n)}">${escapeHTML(n)}</li>`).join('')
        : '<li class="combo-empty" role="presentation">Aucune personnalité trouvée</li>';

      count.textContent = q
        ? `${filtered.length} résultat${filtered.length > 1 ? 's' : ''}`
        : `${names.length} personnalités dans la base`;
    }

    function open() {
      if (!list.hidden) return;
      render();
      list.hidden = false;
      combo.classList.add('is-open');
      input.setAttribute('aria-expanded', 'true');
    }

    function close() {
      list.hidden = true;
      combo.classList.remove('is-open');
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      active = -1;
    }

    function setActive(i) {
      const opts = list.querySelectorAll('.combo-option');
      if (!opts.length) return;
      active = (i + opts.length) % opts.length;
      opts.forEach((o, k) => o.classList.toggle('is-active', k === active));
      const el = opts[active];
      input.setAttribute('aria-activedescendant', el.id);
      el.scrollIntoView({ block: 'nearest' });
    }

    function choose(name) {
      state.selected = name;
      input.value = name;
      close();
      showPromo();
    }

    input.addEventListener('focus', open);
    input.addEventListener('click', open);

    input.addEventListener('input', () => {
      if (state.selected && input.value !== state.selected) {
        state.selected = null;
        hidePromo();
      }
      if (list.hidden) open(); else render();
    });

    input.addEventListener('keydown', (e) => {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          if (list.hidden) open();
          setActive(active + 1);
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (list.hidden) open();
          setActive(active - 1);
          break;
        case 'Enter': {
          if (list.hidden) return;
          e.preventDefault();
          if (active >= 0) { choose(filtered[active]); break; }
          const exact = filtered.find((n) => normalize(n) === normalize(input.value));
          if (exact) choose(exact);
          else if (filtered.length === 1) choose(filtered[0]);
          break;
        }
        case 'Escape':
          close();
          break;
        case 'Tab':
          close();
          break;
      }
    });

    // pointerdown + preventDefault : garde le focus dans le champ
    list.addEventListener('pointerdown', (e) => e.preventDefault());
    list.addEventListener('click', (e) => {
      const opt = e.target.closest('.combo-option');
      if (opt) choose(opt.dataset.name);
    });

    toggle.addEventListener('pointerdown', (e) => e.preventDefault());
    toggle.addEventListener('click', () => {
      if (list.hidden) { input.focus(); open(); } else close();
    });

    document.addEventListener('pointerdown', (e) => {
      if (!combo.contains(e.target)) close();
    });

    render();
  }

  /* ---------- Code promotionnel ---------- */

  const promoForm = () => $('#promo-form');

  function showPromo() {
    $('#selected-name').textContent = state.selected;
    const form = promoForm();
    const wasHidden = form.hidden;
    form.hidden = false;
    clearError();
    if (wasHidden) {
      $('#promo-input').value = '';
      form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    $('#promo-input').focus({ preventScroll: true });
  }

  function hidePromo() {
    promoForm().hidden = true;
    clearError();
  }

  function clearError() {
    $('#promo-error').textContent = '';
    $('#promo-input').removeAttribute('aria-invalid');
  }

  function setupPromo() {
    const form = promoForm();
    const input = $('#promo-input');

    input.addEventListener('input', clearError);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!state.selected) return;

      const code = input.value.replace(/\s+/g, '').toUpperCase();
      if (code && fingerprint(code) === PROMO_FINGERPRINT) {
        state.unlocked = state.selected;
        saveSession();
        input.value = '';
        location.hash = '#/resultats';
        return;
      }

      const err = $('#promo-error');
      err.textContent = 'Code promotionnel invalide. Veuillez réessayer.';
      input.setAttribute('aria-invalid', 'true');
      form.classList.remove('shake');
      void form.offsetWidth; // relance l'animation
      form.classList.add('shake');
      input.select();
    });
  }

  /* ---------- Résultats ---------- */

  const dossierFor = (name) => (DATA.dossiers && DATA.dossiers[name]) || null;

  function formatDate(iso) {
    return new Date(iso + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function img(photo, cls, extra = '') {
    return `<img class="${cls}" src="${photo.src}" width="${photo.w}" height="${photo.h}" alt="${escapeHTML(photo.alt)}" decoding="async" ${extra}>`;
  }

  function renderResults() {
    const name = state.unlocked;
    const b = DATA.briefs && DATA.briefs[name];
    $('#result-name').textContent = name;
    $('#result-placeholder').hidden = !!b;
    $('#result-brief').hidden = !b;
    if (!b) {
      $('#result-meta').textContent = '0 article exclusif · Base mise à jour aujourd’hui';
      $('#result-brief').innerHTML = '';
      return;
    }
    $('#result-meta').textContent = '1 article';
    $('#result-brief').innerHTML = `
      <div class="art art-${b.art} brief-art" aria-hidden="true"></div>
      <p class="meta"><span class="tag">${escapeHTML(b.category)}</span><time datetime="${b.date}">${formatDate(b.date)}</time></p>
      <h2 class="brief-title">${escapeHTML(typo(b.title))}</h2>
      <p class="brief-text">${escapeHTML(b.text)}</p>`;
  }

  function renderDossier(d) {
    const articles = d.articles;
    $('#dossier-cover').innerHTML = img(d.cover, 'dossier-cover-img', 'fetchpriority="high"');
    $('#dossier-title').textContent = typo(d.title);
    $('#dossier-intro').textContent = d.intro;
    const last = articles[articles.length - 1];
    $('#dossier-meta').innerHTML = `<span>${articles.length} articles</span><span>Mis à jour le <time datetime="${last.date}">${formatDate(last.date)}</time></span>`;

    $('#story-list').innerHTML = articles.map((a) => `
      <li>
        <a class="story-card" href="#/article/${a.slug}">
          <div class="story-media">${img(a.photos[0], 'story-img', 'loading="lazy"')}</div>
          <div class="story-body">
            <p class="meta"><span class="tag">${escapeHTML(a.category)}</span><time datetime="${a.date}">${formatDate(a.date)}</time></p>
            <h3 class="story-title">${escapeHTML(typo(a.title))}</h3>
            <p class="story-excerpt">${escapeHTML(a.excerpt)}</p>
            <span class="story-more">Lire l’article <svg class="icon" aria-hidden="true"><use href="#i-arrow"/></svg></span>
          </div>
        </a>
      </li>`).join('');
  }

  function renderArticle(d, a) {
    $('#article-tag').textContent = a.category;
    $('#article-dossier').textContent = 'Dossier ' + state.unlocked;
    $('#article-title').textContent = typo(a.title);
    $('#article-standfirst').textContent = a.standfirst;
    $('#article-byline').innerHTML = `Par la rédaction de SCOOP! · Publié le <time datetime="${a.date}">${formatDate(a.date)}</time> · ${a.read} de lecture`;

    let first = true;
    $('#article-body').innerHTML = a.body.map((b) => {
      if (b.p) {
        const cls = first ? ' class="dropcap"' : '';
        first = false;
        return `<p${cls}>${escapeHTML(b.p)}</p>`;
      }
      if (b.h) return `<h2>${escapeHTML(b.h)}</h2>`;
      if (b.quote) return `<blockquote class="pullquote"><p>${escapeHTML(b.quote)}</p><cite>${escapeHTML(b.cite)}</cite></blockquote>`;
      if (b.photo !== undefined) {
        const ph = a.photos[b.photo];
        return `
          <figure class="article-figure">
            <button class="zoomable" type="button" data-photo="${b.photo}" aria-label="Agrandir la photo en plein écran">
              ${img(ph, 'article-img', 'loading="lazy"')}
              <span class="zoom-badge" aria-hidden="true"><svg class="icon"><use href="#i-expand"/></svg></span>
            </button>
            <figcaption>${escapeHTML(ph.caption)} <span class="credit">© SCOOP!</span></figcaption>
          </figure>`;
      }
      if (b.map) {
        return `
          <figure class="article-figure article-map">
            <div class="map-box" id="nearby-map" role="img" aria-label="Carte du lieu de la prise de vue, autour de votre position">
              <p class="map-status">Localisation en cours…</p>
            </div>
            <figcaption>Lieu présumé de la prise de vue. <span class="credit">© OpenStreetMap</span></figcaption>
          </figure>`;
      }
      return '';
    }).join('');

    $('#article-body').querySelectorAll('.zoomable').forEach((btn) => {
      btn.addEventListener('click', () => Lightbox.open(a.photos[+btn.dataset.photo], btn));
    });

    NearbyMap.unmount();
    const mapEl = $('#nearby-map');
    if (mapEl) NearbyMap.mount(mapEl);

    $('#more-list').innerHTML = d.articles.filter((o) => o !== a).map((o) => `
      <li>
        <a class="more-card" href="#/article/${o.slug}">
          ${img(o.photos[0], 'more-img', 'loading="lazy"')}
          <span class="more-body">
            <span class="meta"><span class="tag">${escapeHTML(o.category)}</span><time datetime="${o.date}">${formatDate(o.date)}</time></span>
            <span class="more-title">${escapeHTML(typo(o.title))}</span>
          </span>
        </a>
      </li>`).join('');
  }

  /* ---------- Carte « prise de vue près d'ici » ----------
     Centre la carte sur la position de la personne qui lit la page :
     GPS du téléphone si autorisé, sinon position approximative via l'adresse IP. */

  const NearbyMap = (() => {
    const LEAFLET = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
    let leaflet = null;   // promesse de chargement de Leaflet
    let position = null;  // position mémorisée (une seule demande par visite)
    let map = null;

    function loadLeaflet() {
      if (window.L) return Promise.resolve(window.L);
      if (leaflet) return leaflet;
      leaflet = new Promise((resolve, reject) => {
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = LEAFLET + 'leaflet.min.css';
        document.head.appendChild(css);
        const js = document.createElement('script');
        js.src = LEAFLET + 'leaflet.min.js';
        js.onload = () => resolve(window.L);
        js.onerror = () => { leaflet = null; reject(new Error('Leaflet')); };
        document.head.appendChild(js);
      });
      return leaflet;
    }

    function fromGPS() {
      return new Promise((resolve, reject) => {
        if (!navigator.geolocation) { reject(new Error('GPS')); return; }
        navigator.geolocation.getCurrentPosition(
          (p) => resolve({ lat: p.coords.latitude, lng: p.coords.longitude, precise: true }),
          reject,
          { enableHighAccuracy: false, timeout: 12000, maximumAge: 600000 }
        );
      });
    }

    function fromIP() {
      return fetch('https://get.geojs.io/v1/ip/geo.json')
        .then((r) => r.json())
        .then((d) => {
          const lat = parseFloat(d.latitude), lng = parseFloat(d.longitude);
          if (!isFinite(lat) || !isFinite(lng)) throw new Error('IP');
          return { lat, lng, precise: false };
        });
    }

    function locate() {
      if (position) return Promise.resolve(position);
      return fromGPS().catch(fromIP).then((p) => (position = p)).catch(() => null);
    }

    function status(el, text) {
      el.innerHTML = `<p class="map-status">${escapeHTML(text)}</p>`;
    }

    function mount(el) {
      Promise.all([loadLeaflet(), locate()]).then(([L, p]) => {
        if (!document.contains(el)) return; // l'article a changé entre-temps
        if (!p) { status(el, 'Position indisponible'); return; }
        el.innerHTML = '';
        map = L.map(el, {
          scrollWheelZoom: false,
          dragging: !L.Browser.mobile, // sur téléphone, le doigt fait défiler la page
          tap: false,
        }).setView([p.lat, p.lng], p.precise ? 16 : 13);
        map.attributionControl.setPrefix(false);
        // Carte OpenStreetMap (noms dans la langue du pays : en français en France), passée en sombre
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          className: 'map-tiles-dark',
          attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
        }).addTo(map);
        const pink = '#ff1f8e';
        L.circle([p.lat, p.lng], {
          radius: p.precise ? 220 : 1500,
          color: pink, weight: 2, fillColor: pink, fillOpacity: 0.18,
        }).addTo(map);
        L.circleMarker([p.lat, p.lng], {
          radius: 7, color: '#fff', weight: 2, fillColor: pink, fillOpacity: 1,
        }).addTo(map);
      }).catch(() => {
        if (document.contains(el)) status(el, 'Carte indisponible hors connexion');
      });
    }

    function unmount() {
      if (map) { map.remove(); map = null; }
    }

    return { mount, unmount };
  })();

  /* ---------- Visionneuse plein écran avec zoom tactile ---------- */

  const Lightbox = (() => {
    const MAX = 5;
    let root, stage, image, opener;
    let s = 1, tx = 0, ty = 0;
    const pointers = new Map();
    let pinch = null, pan = null, lastTap = 0, moved = false;
    let isOpen = false;

    function apply(animate) {
      image.style.transition = animate ? 'transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)' : 'none';
      image.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
      root.classList.toggle('is-zoomed', s > 1.01);
    }

    function clamp() {
      const mx = Math.max(0, (image.offsetWidth * s - stage.clientWidth) / 2);
      const my = Math.max(0, (image.offsetHeight * s - stage.clientHeight) / 2);
      tx = Math.min(mx, Math.max(-mx, tx));
      ty = Math.min(my, Math.max(-my, ty));
    }

    // point relatif au centre de la scène
    function rel(x, y) {
      const r = stage.getBoundingClientRect();
      return { x: x - r.left - r.width / 2, y: y - r.top - r.height / 2 };
    }

    function zoomAt(p, next, animate) {
      next = Math.min(MAX, Math.max(1, next));
      tx = p.x - (p.x - tx) * (next / s);
      ty = p.y - (p.y - ty) * (next / s);
      s = next;
      if (s === 1) { tx = 0; ty = 0; }
      clamp();
      apply(animate);
    }

    function reset(animate) { s = 1; tx = 0; ty = 0; apply(animate); }

    function onDown(e) {
      stage.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved = false;
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()];
        pinch = { dist: Math.hypot(a.x - b.x, a.y - b.y), s, tx, ty, mid: rel((a.x + b.x) / 2, (a.y + b.y) / 2) };
        pan = null;
      } else if (pointers.size === 1) {
        pan = { x: e.clientX, y: e.clientY, tx, ty };
      }
    }

    function onMove(e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pointers.size >= 2) {
        const [a, b] = [...pointers.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        const mid = rel((a.x + b.x) / 2, (a.y + b.y) / 2);
        const next = Math.min(MAX, Math.max(1, pinch.s * dist / pinch.dist));
        tx = mid.x - (pinch.mid.x - pinch.tx) * (next / pinch.s);
        ty = mid.y - (pinch.mid.y - pinch.ty) * (next / pinch.s);
        s = next;
        clamp();
        apply(false);
        moved = true;
      } else if (pan) {
        const dx = e.clientX - pan.x, dy = e.clientY - pan.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
        if (s > 1) {
          tx = pan.tx + dx; ty = pan.ty + dy;
          clamp();
          apply(false);
        }
      }
    }

    function onUp(e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.delete(e.pointerId);
      if (pointers.size < 2) pinch = null;
      if (pointers.size === 1) {
        const [p] = [...pointers.values()];
        pan = { x: p.x, y: p.y, tx, ty };
        return;
      }
      pan = null;
      if (s < 1.02) reset(true);
      if (!moved && e.type === 'pointerup') {
        const now = Date.now();
        if (now - lastTap < 300) {
          lastTap = 0;
          if (s > 1) reset(true); else zoomAt(rel(e.clientX, e.clientY), 2.5, true);
        } else {
          lastTap = now;
        }
      }
    }

    function onWheel(e) {
      e.preventDefault();
      zoomAt(rel(e.clientX, e.clientY), s * (e.deltaY < 0 ? 1.2 : 1 / 1.2), false);
    }

    function onKey(e) {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab') { e.preventDefault(); $('#lb-close').focus(); }
    }

    function init() {
      root = $('#lightbox');
      stage = $('#lb-stage');
      image = $('#lb-img');
      stage.addEventListener('pointerdown', onDown);
      stage.addEventListener('pointermove', onMove);
      stage.addEventListener('pointerup', onUp);
      stage.addEventListener('pointercancel', onUp);
      stage.addEventListener('wheel', onWheel, { passive: false });
      $('#lb-close').addEventListener('click', close);
      // Bouton « retour » du téléphone : ferme la photo au lieu de quitter l'article
      window.addEventListener('popstate', () => { if (isOpen) hide(); });
    }

    function open(photo, from) {
      opener = from;
      image.src = photo.src;
      image.alt = photo.alt;
      $('#lb-caption').textContent = photo.caption;
      reset(false);
      root.hidden = false;
      isOpen = true;
      document.documentElement.classList.add('no-scroll');
      document.addEventListener('keydown', onKey);
      history.pushState({ lightbox: true }, '');
      $('#lb-close').focus();
    }

    function hide() {
      if (!isOpen) return;
      isOpen = false;
      root.hidden = true;
      pointers.clear(); pinch = null; pan = null;
      document.documentElement.classList.remove('no-scroll');
      document.removeEventListener('keydown', onKey);
      if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
    }

    function close() {
      if (!isOpen) return;
      if (history.state && history.state.lightbox) history.back(); // déclenche popstate → hide()
      else hide();
    }

    return { init, open, hide, get isOpen() { return isOpen; } };
  })();

  /* ---------- Historique : un appui sur « retour » = une étape ----------
     Pile visée : … → dossier → article (→ photo plein écran).
     - Carte du dossier → article : nouvelle entrée, marquée « fromDossier ».
     - Article → autre article (« Dans le même dossier ») : l'entrée est remplacée,
       le retour ramène donc toujours au dossier.
     - « Retour au dossier » : revient dans l'historique au lieu d'empiler. */

  let markFromDossier = false;

  function setupHistoryNav() {
    $('#story-list').addEventListener('click', (e) => {
      if (e.target.closest('.story-card')) markFromDossier = true;
    });

    $('#more-list').addEventListener('click', (e) => {
      const link = e.target.closest('.more-card');
      if (!link) return;
      e.preventDefault();
      markFromDossier = !!(history.state && history.state.fromDossier);
      location.replace(link.getAttribute('href'));
    });

    document.querySelectorAll('.view-article a[href="#/resultats"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        if (history.state && history.state.fromDossier) history.back();
        else location.replace('#/resultats');
      });
    });
  }

  /* ---------- Navigation (hash, compatible GitHub Pages) ---------- */

  const ROUTES ={ '': 'home', '#/': 'home', '#/recherche': 'search', '#/resultats': 'results' };
  const scrollMemory = {};
  let currentHash = null;

  function route() {
    const hash = location.hash;
    let view = ROUTES[hash] || 'home';
    let slug = null;
    if (hash.startsWith('#/article/')) { view = 'article'; slug = decodeURIComponent(hash.slice(10)); }

    Lightbox.hide();

    if ((view === 'results' || view === 'article') && !state.unlocked) {
      location.replace('#/recherche');
      return;
    }

    const dossier = state.unlocked ? dossierFor(state.unlocked) : null;
    if (view === 'results') {
      if (dossier) { view = 'dossier'; renderDossier(dossier); }
      else renderResults();
    }
    if (view === 'article') {
      const article = dossier && dossier.articles.find((a) => a.slug === slug);
      if (!article) { location.replace('#/resultats'); return; }
      renderArticle(dossier, article);
      if (markFromDossier) history.replaceState({ fromDossier: true }, '');
    }
    markFromDossier = false;

    if (currentHash !== null) scrollMemory[currentHash] = window.scrollY;
    currentHash = hash;

    document.querySelectorAll('.view').forEach((v) => { v.hidden = v.dataset.view !== view; });
    document.body.dataset.view = view;
    // Retour au dossier : on retrouve la position de lecture
    window.scrollTo(0, view === 'dossier' ? (scrollMemory[hash] || 0) : 0);

    // Focus sur le titre pour les lecteurs d'écran (sauf au premier chargement)
    if (route.ready) {
      const title = document.querySelector(`.view[data-view="${view}"] [tabindex="-1"]`);
      if (title) title.focus({ preventScroll: true });
    }
    route.ready = true;
  }

  /* ---------- Service worker (PWA) ---------- */

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    // Chemin relatif : fonctionne aussi sous un sous-dossier GitHub Pages (/nom-du-depot/)
    navigator.serviceWorker
      .register('./sw.js', { scope: './' })
      .catch((err) => console.warn('[SCOOP!] Service worker non enregistré :', err));
  }

  /* ---------- Initialisation ---------- */

  function init() {
    loadSession();
    renderHome();
    setupCombobox();
    setupPromo();
    Lightbox.init();
    setupHistoryNav();
    window.addEventListener('hashchange', route);
    route();
    registerServiceWorker();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
