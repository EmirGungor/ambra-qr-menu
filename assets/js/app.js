/* Ambra — Dijital QR Menü */
(function () {
  'use strict';

  var M = window.MENU;
  var B = M.brand;
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var store = {
    get: function (k, d, session) {
      try {
        var v = (session ? sessionStorage : localStorage).getItem('ambra:' + k);
        return v == null ? d : JSON.parse(v);
      } catch (e) { return d; }
    },
    set: function (k, v, session) {
      try { (session ? sessionStorage : localStorage).setItem('ambra:' + k, JSON.stringify(v)); } catch (e) {}
    }
  };

  /* ------------------------------------------------------------------------
     Metinler
     ------------------------------------------------------------------------ */
  var T = {
    tr: {
      skip: 'Menüye geç',
      tagline: B.tagline.tr,
      showcaseEyebrow: 'Dijital QR Menü',
      showcaseTitle: 'Masadaki kodu okutun,<br><em>menü cebinizde.</em>',
      showcaseScan: 'Telefon kameranızla okutup deneyin',
      sc1: 'Türkçe / İngilizce, tek dokunuşla',
      sc2: '14 alerjen için filtre ve uyarılar',
      sc3: 'Masadan garson çağırma ve hesap isteme',
      sc4: 'Uygulama indirmeden, anında açılır',
      tableCards: 'Masa kartlarını gör',
      waCta: "WhatsApp'tan yazın", designBy: 'Tasarım & geliştirme',
      search: 'Ara', theme: 'Temayı değiştir', toMenu: 'Menüye in', filters: 'Filtreler',
      categories: 'Kategoriler',
      featuredEyebrow: 'Mutfaktan', featuredTitle: 'Şefin Seçkisi',
      emptyFilters: 'Seçtiğiniz filtrelere uyan ürün bulunamadı.', clearFilters: 'Filtreleri temizle',
      hours: 'Çalışma Saatleri', network: 'Ağ', password: 'Şifre', copyPassword: 'Şifreyi kopyala',
      contact: 'İletişim', directions: 'Yol tarifi', call: 'Ara', legalTitle: 'Bilgilendirme',
      demoCta: 'Bu QR menüyü işletmenize uyarlayalım',
      credits: 'Görseller: Unsplash · Ambra, tasarım demosu için kurgulanmış bir işletmedir.',
      waiter: 'Garson', myList: 'Listem', close: 'Kapat', quantity: 'Adet', decrease: 'Azalt', increase: 'Arttır',
      addToList: 'Listeme ekle', added: 'Eklendi',
      listHint: 'Seçtiklerinizi not alın, garsonunuza gösterin. Bu liste sipariş yerine geçmez.',
      total: 'Toplam', showWaiter: 'Garsona göster',
      waiterTitle: 'Nasıl yardımcı olalım?', callWaiter: 'Garson çağır', askBill: 'Hesabı iste',
      askWater: 'Su / peçete', payCard: 'Kartla ödeme',
      demoNote: 'Demo: Gerçek kurulumda bu istekler anında garson paneline düşer.',
      dietTitle: 'Beslenme tercihi', allergenTitle: 'Şunları içermesin',
      allergenHint: 'Seçtiğiniz alerjenleri içeren ürünler menüde gizlenir.',
      clear: 'Temizle', searchPh: 'Ürün veya içerik ara…', orderNote: 'Sipariş notu',
      showN: function (n) { return n ? n + ' ürünü göster' : 'Uygun ürün yok'; },
      openNow: function (t) { return 'Şu an açık · Kapanış ' + t; },
      closingSoon: function (t) { return 'Kapanmak üzere · ' + t; },
      closedNow: function (d, t) { return 'Şu an kapalı · Açılış ' + d + ' ' + t; },
      today: 'bugün', tomorrow: 'yarın',
      table: function (n) { return 'Masa ' + n; },
      kitchen: function (t) { return 'Mutfak son sipariş: ' + t; },
      legal: [
        'Fiyatlarımıza KDV dahildir.',
        'Servis ve kuver ücreti alınmamaktadır.',
        'Gramajlar yaklaşık servis ağırlığı, kalori değerleri porsiyon başınadır.',
        'Alerjenler hakkında personelimize danışabilirsiniz; mutfağımızda çapraz bulaşma riski tamamen ortadan kaldırılamaz.',
        'Talep etmeniz halinde basılı fiyat listemiz sunulur.',
        'Son güncelleme: {date}'
      ],
      tags: { chef: 'Şefin önerisi', new: 'Yeni', popular: 'Favori', veg: 'Vejetaryen', vegan: 'Vegan', gf: 'Glutensiz', spicy: 'Acılı' },
      allergens: {
        gluten: 'Gluten', milk: 'Süt', egg: 'Yumurta', nuts: 'Sert kabuklu yemiş', peanut: 'Yer fıstığı',
        sesame: 'Susam', soy: 'Soya', fish: 'Balık', crustacean: 'Kabuklu deniz ürünü', mollusc: 'Yumuşakça',
        celery: 'Kereviz', mustard: 'Hardal', sulphite: 'Sülfit', lupin: 'Acı bakla'
      },
      kcal: 'kcal', gram: 'gram', prep: 'dk', prepLabel: 'hazırlık', serves: function (n) { return n + ' kişilik'; },
      allergenInfo: 'Alerjen bilgisi', noAllergens: 'Bilinen alerjen içermez',
      required: 'zorunlu', optional: 'isteğe bağlı', pairing: 'Yanında iyi gider',
      soldOut: 'Tükendi', soldOutNote: 'Bu ürün bugünlük tükendi. Yarın yeniden hazırlıyoruz!',
      listEmpty: 'Listeniz şimdilik boş.', listEmptyHint: 'Beğendiğiniz ürünleri + ile ekleyin.',
      removed: 'Listeden çıkarıldı',
      addedToast: function (n) { return n + ' listenize eklendi'; },
      sent: { waiter: 'Garsonunuz geliyor', bill: 'Hesabınız hazırlanıyor', water: 'Su ve peçete geliyor', card: 'POS cihazı getiriliyor' },
      sentRepeat: 'İsteğiniz zaten iletildi',
      copied: 'Wi-Fi şifresi kopyalandı',
      igDemo: 'Demo hesap: @',
      searchCount: function (n) { return n + ' sonuç'; },
      searchNone: 'Sonuç bulunamadı. Farklı bir kelime deneyin.',
      searchPopular: 'Çok tercih edilenler',
      suggestions: ['Kahve', 'Vegan', 'Cheesecake', 'Glutensiz', 'Kahvaltı', 'Matcha'],
      days: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
      activeFilters: function (n) { return '<strong>' + n + '</strong> filtre aktif'; },
      itemsCount: function (n) { return n + ' ürün'; }
    },
    en: {
      skip: 'Skip to menu',
      tagline: B.tagline.en,
      showcaseEyebrow: 'Digital QR Menu',
      showcaseTitle: 'Scan the code on your table,<br><em>the menu is in your pocket.</em>',
      showcaseScan: 'Point your phone camera here to try it',
      sc1: 'Turkish / English in one tap',
      sc2: 'Filters & warnings for 14 allergens',
      sc3: 'Call a waiter or ask for the bill from the table',
      sc4: 'No app to install, opens instantly',
      tableCards: 'See table cards',
      waCta: 'Message on WhatsApp', designBy: 'Design & development',
      search: 'Search', theme: 'Toggle theme', toMenu: 'Go to menu', filters: 'Filters',
      categories: 'Categories',
      featuredEyebrow: 'From the kitchen', featuredTitle: "Chef's Selection",
      emptyFilters: 'No dishes match your filters.', clearFilters: 'Clear filters',
      hours: 'Opening Hours', network: 'Network', password: 'Password', copyPassword: 'Copy password',
      contact: 'Contact', directions: 'Directions', call: 'Call', legalTitle: 'Good to know',
      demoCta: 'Get this QR menu for your venue',
      credits: 'Photos: Unsplash · Ambra is a fictional venue created as a design demo.',
      waiter: 'Waiter', myList: 'My list', close: 'Close', quantity: 'Quantity', decrease: 'Decrease', increase: 'Increase',
      addToList: 'Add to list', added: 'Added',
      listHint: 'Note down your picks and show them to your waiter. This list is not an order.',
      total: 'Total', showWaiter: 'Show waiter',
      waiterTitle: 'How can we help?', callWaiter: 'Call waiter', askBill: 'Ask for the bill',
      askWater: 'Water / napkins', payCard: 'Pay by card',
      demoNote: 'Demo: in a live setup these requests reach the staff panel instantly.',
      dietTitle: 'Dietary preference', allergenTitle: 'Leave out',
      allergenHint: 'Dishes containing the selected allergens are hidden.',
      clear: 'Clear', searchPh: 'Search dishes or ingredients…', orderNote: 'Order note',
      showN: function (n) { return n ? 'Show ' + n + ' dishes' : 'No matches'; },
      openNow: function (t) { return 'Open now · Closes ' + t; },
      closingSoon: function (t) { return 'Closing soon · ' + t; },
      closedNow: function (d, t) { return 'Closed · Opens ' + d + ' ' + t; },
      today: 'today', tomorrow: 'tomorrow',
      table: function (n) { return 'Table ' + n; },
      kitchen: function (t) { return 'Kitchen last orders: ' + t; },
      legal: [
        'All prices include VAT.',
        'No service charge or cover charge.',
        'Weights are approximate serving weights; calories are per portion.',
        'Please ask our team about allergens; cross-contact cannot be fully ruled out in our kitchen.',
        'A printed price list is available on request.',
        'Last updated: {date}'
      ],
      tags: { chef: "Chef's pick", new: 'New', popular: 'Favourite', veg: 'Vegetarian', vegan: 'Vegan', gf: 'Gluten-free', spicy: 'Spicy' },
      allergens: {
        gluten: 'Gluten', milk: 'Milk', egg: 'Egg', nuts: 'Tree nuts', peanut: 'Peanuts',
        sesame: 'Sesame', soy: 'Soy', fish: 'Fish', crustacean: 'Crustaceans', mollusc: 'Molluscs',
        celery: 'Celery', mustard: 'Mustard', sulphite: 'Sulphites', lupin: 'Lupin'
      },
      kcal: 'kcal', gram: 'grams', prep: 'min', prepLabel: 'prep', serves: function (n) { return 'Serves ' + n; },
      allergenInfo: 'Allergens', noAllergens: 'No known allergens',
      required: 'required', optional: 'optional', pairing: 'Goes well with',
      soldOut: 'Sold out', soldOutNote: "This one is sold out for today. We'll make more tomorrow!",
      listEmpty: 'Your list is empty for now.', listEmptyHint: 'Tap + on anything you like.',
      removed: 'Removed from list',
      addedToast: function (n) { return n + ' added to your list'; },
      sent: { waiter: 'Your waiter is on the way', bill: 'Your bill is being prepared', water: 'Water & napkins coming', card: 'Card terminal on the way' },
      sentRepeat: 'Your request was already sent',
      copied: 'Wi-Fi password copied',
      igDemo: 'Demo account: @',
      searchCount: function (n) { return n + (n === 1 ? ' result' : ' results'); },
      searchNone: 'Nothing found. Try another word.',
      searchPopular: 'Guest favourites',
      suggestions: ['Coffee', 'Vegan', 'Cheesecake', 'Gluten-free', 'Breakfast', 'Matcha'],
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      activeFilters: function (n) { return '<strong>' + n + '</strong> ' + (n === 1 ? 'filter' : 'filters') + ' on'; },
      itemsCount: function (n) { return n + (n === 1 ? ' item' : ' items'); }
    }
  };

  var TAG_ICON = { chef: 'award', new: 'sparkles', popular: 'heart', veg: 'leaf', vegan: 'sprout', gf: 'wheat-off', spicy: 'flame' };
  var ALLERGEN_ICON = {
    gluten: 'wheat', milk: 'milk', egg: 'egg', nuts: 'nut', peanut: 'nut', sesame: 'bean', soy: 'bean',
    fish: 'fish', crustacean: 'shrimp', mollusc: 'shrimp', celery: 'leaf', mustard: 'droplets',
    sulphite: 'droplets', lupin: 'sprout'
  };
  var TAG_ORDER = ['chef', 'new', 'popular', 'vegan', 'veg', 'gf', 'spicy'];
  var ALL_ALLERGENS = Object.keys(ALLERGEN_ICON);
  var DIETS = ['veg', 'vegan', 'gf'];

  /* ------------------------------------------------------------------------
     Durum
     ------------------------------------------------------------------------ */
  var lang = root.lang === 'en' ? 'en' : 'tr';
  var filters = (function () {
    var f = store.get('filters', { diet: [], allergens: [] });
    return { diet: f.diet || [], allergens: f.allergens || [] };
  })();
  var list = store.get('list', []);
  var table = (function () {
    var p = new URLSearchParams(location.search);
    var raw = p.get('masa') || p.get('table') || p.get('m');
    if (raw) {
      raw = String(raw).replace(/[^0-9a-zA-Z-]/g, '').slice(0, 5);
      if (raw) { store.set('table', raw, true); return raw; }
    }
    return store.get('table', '', true);
  })();

  var items = [];
  var byId = {};
  var catOf = {};
  M.categories.forEach(function (c) {
    c.items.forEach(function (it) {
      it.tags = it.tags || [];
      it.allergens = it.allergens || [];
      items.push(it);
      byId[it.id] = it;
      catOf[it.id] = c;
    });
  });

  var t = function (k) { return T[lang][k]; };
  var L = function (o) { return o == null ? '' : (typeof o === 'string' ? o : (o[lang] || o.tr)); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var icon = function (name) { return '<svg class="ic" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; };

  var moneyFmt = {};
  function money(n) {
    var loc = lang === 'en' ? 'en-GB' : 'tr-TR';
    if (!moneyFmt[loc]) {
      try {
        moneyFmt[loc] = new Intl.NumberFormat(loc, { style: 'currency', currency: 'TRY', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 });
      } catch (e) {
        moneyFmt[loc] = { format: function (v) { return '₺' + Math.round(v).toLocaleString(loc); } };
      }
    }
    return moneyFmt[loc].format(n);
  }
  var hhmm = function (x) {
    x = ((x % 24) + 24) % 24;
    var h = Math.floor(x), m = Math.round((x - h) * 60);
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  };

  /* ------------------------------------------------------------------------
     Filtreleme
     ------------------------------------------------------------------------ */
  function passes(it, f) {
    f = f || filters;
    if (f.diet.indexOf('veg') > -1 && it.tags.indexOf('veg') < 0 && it.tags.indexOf('vegan') < 0) return false;
    if (f.diet.indexOf('vegan') > -1 && it.tags.indexOf('vegan') < 0) return false;
    if (f.diet.indexOf('gf') > -1 && it.tags.indexOf('gf') < 0) return false;
    for (var i = 0; i < f.allergens.length; i++) {
      if (it.allergens.indexOf(f.allergens[i]) > -1) return false;
    }
    return true;
  }
  var filterCount = function (f) { f = f || filters; return f.diet.length + f.allergens.length; };

  /* ------------------------------------------------------------------------
     Arama yardımcıları (Türkçe karakterlere duyarsız, indeks korur)
     ------------------------------------------------------------------------ */
  var FOLD = { 'İ': 'i', 'I': 'i', 'ı': 'i', 'Ç': 'c', 'ç': 'c', 'Ğ': 'g', 'ğ': 'g', 'Ö': 'o', 'ö': 'o', 'Ş': 's', 'ş': 's', 'Ü': 'u', 'ü': 'u', 'â': 'a', 'Â': 'a', 'é': 'e', 'è': 'e', 'à': 'a', 'î': 'i', 'û': 'u' };
  function fold(s) {
    return String(s).split('').map(function (ch) {
      if (FOLD[ch]) return FOLD[ch];
      var l = ch.toLowerCase();
      return l.length === 1 ? l : ch;
    }).join('');
  }
  function highlight(text, q) {
    if (!q) return esc(text);
    var f = fold(text), out = '', i = 0, j;
    while ((j = f.indexOf(q, i)) > -1) {
      out += esc(text.slice(i, j)) + '<mark>' + esc(text.slice(j, j + q.length)) + '</mark>';
      i = j + q.length;
    }
    return out + esc(text.slice(i));
  }

  /* ------------------------------------------------------------------------
     Şablonlar
     ------------------------------------------------------------------------ */
  function tagsHTML(it, max) {
    var out = [];
    if (it.soldOut) out.push('<span class="tag tag-soldout">' + esc(t('soldOut')) + '</span>');
    TAG_ORDER.forEach(function (k) {
      if (it.tags.indexOf(k) < 0) return;
      if (k === 'veg' && it.tags.indexOf('vegan') > -1) return;
      out.push('<span class="tag tag-' + k + '">' + icon(TAG_ICON[k]) + esc(t('tags')[k]) + '</span>');
    });
    return out.slice(0, max || 3).join('');
  }

  function itemHTML(it, opts) {
    opts = opts || {};
    var name = L(it.name), desc = L(it.desc), q = opts.q || '';
    var needsSheet = (it.options || []).some(function (g) { return g.required; });
    return '<article class="item' + (opts.reveal ? ' reveal' : '') + (it.soldOut ? ' is-soldout' : '') + '" data-id="' + it.id + '">' +
      '<button class="item-hit" type="button" data-open="' + it.id + '" aria-label="' + esc(name) + ', ' + esc(money(it.price)) + '"></button>' +
      '<div class="item-body">' +
        '<h3 class="item-name">' + highlight(name, q) + '</h3>' +
        '<p class="item-desc">' + highlight(desc, q) + '</p>' +
        '<div class="item-foot"><span class="price">' + money(it.price) + (it.serves ? ' <small>· ' + esc(t('serves')(it.serves)) + '</small>' : '') + '</span>' +
        '<span class="tags">' + tagsHTML(it, 2) + '</span></div>' +
      '</div>' +
      '<div class="item-media">' +
        '<img src="assets/img/' + it.id + '-s.webp" alt="" width="140" height="140" loading="lazy" decoding="async">' +
        (it.soldOut
          ? '<span class="soldout-label">' + esc(t('soldOut')) + '</span>'
          : '<button class="quick-add" type="button" data-add="' + it.id + '"' + (needsSheet ? ' data-needs-sheet' : '') +
            ' aria-label="' + esc(t('addToList')) + ': ' + esc(name) + '">' + icon('plus') + '</button>') +
      '</div>' +
    '</article>';
  }

  /* ------------------------------------------------------------------------
     Menü çizimi
     ------------------------------------------------------------------------ */
  var firstRender = true;

  function renderMenu() {
    var reveal = firstRender && !reduceMotion;
    root.classList.toggle('motion', !reduceMotion);

    // Kategoriler
    $('#cats').innerHTML = M.categories.map(function (c) {
      return '<a class="chip" role="listitem" href="#sec-' + c.id + '" data-cat="' + c.id + '">' + esc(L(c.name)) + '</a>';
    }).join('');

    // Şefin seçkisi
    $('#featuredTrack').innerHTML = M.featured.map(function (id) {
      var it = byId[id];
      if (!it) return '';
      var badge = it.tags.indexOf('chef') > -1 ? 'chef' : (it.tags.indexOf('popular') > -1 ? 'popular' : null);
      return '<button class="feat' + (reveal ? ' reveal' : '') + '" type="button" data-open="' + it.id + '" data-id="' + it.id + '">' +
        '<img src="assets/img/' + it.id + '-l.webp" alt="" width="960" height="720" loading="lazy" decoding="async">' +
        (badge ? '<span class="feat-badge">' + icon(TAG_ICON[badge]) + esc(t('tags')[badge]) + '</span>' : '') +
        '<span class="feat-body"><span class="feat-name">' + esc(L(it.name)) + '</span>' +
        '<span class="feat-price">' + money(it.price) + '</span></span>' +
      '</button>';
    }).join('');

    // Bölümler
    $('#sections').innerHTML = M.categories.map(function (c, ci) {
      return '<section class="menu-section" id="sec-' + c.id + '" data-cat="' + c.id + '" aria-labelledby="h-' + c.id + '">' +
        '<div class="section-head' + (reveal ? ' reveal' : '') + '">' +
          '<p class="eyebrow">' + String(ci + 1).padStart(2, '0') + '</p>' +
          '<h2 class="section-title" id="h-' + c.id + '">' + esc(L(c.name)) + '</h2>' +
          (c.note ? '<p class="section-note">' + esc(L(c.note)) + '</p>' : '') +
        '</div>' +
        '<div class="items">' + c.items.map(function (it) { return itemHTML(it, { reveal: reveal }); }).join('') + '</div>' +
      '</section>';
    }).join('');

    applyFilters();
    markLoadedImages();
    if (reveal) observeReveals();
    observeSections();
    firstRender = false;
  }

  function applyFilters() {
    var visibleTotal = 0;
    M.categories.forEach(function (c) {
      var sec = document.getElementById('sec-' + c.id);
      var n = 0;
      c.items.forEach(function (it) {
        var ok = passes(it);
        var el = sec && sec.querySelector('.item[data-id="' + it.id + '"]');
        if (el) el.hidden = !ok;
        if (ok) n++;
      });
      if (sec) sec.hidden = n === 0;
      var chip = $('.chip[data-cat="' + c.id + '"]');
      if (chip) chip.hidden = n === 0;
      visibleTotal += n;
    });

    var featVisible = 0;
    $$('#featuredTrack .feat').forEach(function (el) {
      var ok = passes(byId[el.dataset.id]);
      el.hidden = !ok;
      if (ok) featVisible++;
    });
    $('#featured').hidden = featVisible === 0;
    $('#emptyState').hidden = visibleTotal > 0;

    var n = filterCount();
    var badge = $('#filterBadge');
    badge.hidden = n === 0;
    badge.textContent = n;
    $('#filterBtn').classList.toggle('is-active', n > 0);

    var af = $('#activeFilters');
    if (n) {
      var names = filters.diet.map(function (d) { return t('tags')[d]; })
        .concat(filters.allergens.map(function (a) { return '−' + t('allergens')[a]; }));
      af.innerHTML = '<span>' + t('activeFilters')(n) + ': ' + esc(names.join(', ')) + '</span>' +
        '<button type="button" data-clear-filters>' + esc(t('clear')) + '</button>';
      af.hidden = false;
    } else {
      af.hidden = true;
      af.innerHTML = '';
    }
  }

  function markLoadedImages(scope) {
    $$('img', scope).forEach(function (img) {
      if (img.complete && img.naturalWidth) img.classList.add('is-loaded');
    });
  }
  document.addEventListener('load', function (e) {
    if (e.target && e.target.tagName === 'IMG') e.target.classList.add('is-loaded');
  }, true);

  /* ------------------------------------------------------------------------
     Kaydırma animasyonları ve kategori takibi
     ------------------------------------------------------------------------ */
  var revealIO;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('.reveal').forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    if (revealIO) revealIO.disconnect();
    revealIO = new IntersectionObserver(function (entries) {
      var k = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.style.setProperty('--d', Math.min(k++ * 70, 350) + 'ms');
        en.target.classList.add('is-in');
        revealIO.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach(function (el) { revealIO.observe(el); });
  }

  var sectionIO, activeCat = null, spyLock = 0;
  function observeSections() {
    if (!('IntersectionObserver' in window)) return;
    if (sectionIO) sectionIO.disconnect();
    var top = $('#topbar').offsetHeight + $('#catbar').offsetHeight;
    sectionIO = new IntersectionObserver(function (entries) {
      if (Date.now() < spyLock) return;
      entries.forEach(function (en) {
        if (en.isIntersecting) setActiveCat(en.target.dataset.cat);
      });
    }, { rootMargin: '-' + (top + 2) + 'px 0px -55% 0px', threshold: 0 });
    $$('.menu-section').forEach(function (s) { sectionIO.observe(s); });
  }

  function setActiveCat(id) {
    if (activeCat === id) return;
    activeCat = id;
    $$('.chip').forEach(function (c) {
      var on = c.dataset.cat === id;
      c.classList.toggle('is-active', on);
      if (on) {
        c.setAttribute('aria-current', 'true');
        var cats = $('#cats');
        cats.scrollTo({ left: c.offsetLeft - 56, behavior: reduceMotion ? 'auto' : 'smooth' });
      } else {
        c.removeAttribute('aria-current');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Alt sayfa (sheet) yöneticisi — geri tuşu ve kaydırarak kapatma destekli
     ------------------------------------------------------------------------ */
  var stack = [];
  var skipPop = 0;
  var lastFocus = [];

  function openLayer(el, focusSel) {
    if (stack.indexOf(el) > -1) return;
    lastFocus.push(document.activeElement);
    el.hidden = false;
    void el.offsetWidth;
    el.classList.add('is-open');
    stack.push(el);
    document.body.classList.add('is-locked');
    try { history.pushState({ layer: el.id }, ''); } catch (e) {}
    setTimeout(function () {
      var f = (focusSel && $(focusSel, el)) || $('[data-close]:not(.sheet-backdrop), button', el);
      if (f) f.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 60);
  }

  function closeLayer(fromPop) {
    var el = stack.pop();
    if (!el) return;
    el.classList.remove('is-open', 'is-dragging');
    el.style.removeProperty('--drag');
    setTimeout(function () { if (!el.classList.contains('is-open')) el.hidden = true; }, reduceMotion ? 0 : 280);
    if (!stack.length) document.body.classList.remove('is-locked');
    if (!fromPop) { skipPop++; history.back(); }
    var f = lastFocus.pop();
    if (f && f.focus && document.contains(f)) f.focus({ preventScroll: true });
  }

  function closeAll() { while (stack.length) closeLayer(); }

  window.addEventListener('popstate', function () {
    if (skipPop > 0) { skipPop--; return; }
    if (stack.length) closeLayer(true);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && stack.length) { e.preventDefault(); closeLayer(); }
    if (e.key === 'Tab' && stack.length) trapFocus(e, stack[stack.length - 1]);
  });

  function trapFocus(e, el) {
    var f = $$('button:not([disabled]), [href], input, [tabindex]:not([tabindex="-1"])', el)
      .filter(function (n) { return n.offsetParent !== null && !n.classList.contains('sheet-backdrop'); });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  document.addEventListener('click', function (e) {
    var c = e.target.closest('[data-close]');
    if (c && stack.length && stack[stack.length - 1].contains(c)) closeLayer();
  });

  // Aşağı kaydırarak kapatma
  $$('.sheet:not(.sheet-full)').forEach(function (sheet) {
    var panel = $('.sheet-panel', sheet);
    var startY = 0, dy = 0, startT = 0, active = false, armed = false;
    panel.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      var scroller = $('.sheet-scroll', panel);
      var rect = panel.getBoundingClientRect();
      var y = e.touches[0].clientY;
      armed = (y - rect.top < 72) || !scroller || scroller.scrollTop <= 0;
      if (e.target.closest('.sheet-footer')) armed = false;
      startY = y; dy = 0; startT = Date.now(); active = false;
    }, { passive: true });
    panel.addEventListener('touchmove', function (e) {
      if (!armed) return;
      dy = e.touches[0].clientY - startY;
      if (!active) {
        if (dy > 8) { active = true; sheet.classList.add('is-dragging'); }
        else if (dy < -4) { armed = false; return; }
        else return;
      }
      e.preventDefault();
      sheet.style.setProperty('--drag', Math.max(0, dy - 8) + 'px');
    }, { passive: false });
    panel.addEventListener('touchend', function () {
      if (!active) return;
      sheet.classList.remove('is-dragging');
      var v = dy / Math.max(1, Date.now() - startT);
      if (dy > 130 || v > 0.6) closeLayer();
      else sheet.style.setProperty('--drag', '0px');
      active = false; armed = false;
    });
  });

  /* ------------------------------------------------------------------------
     Ürün detayı
     ------------------------------------------------------------------------ */
  var cur = null;

  function defaultSel(it) {
    return (it.options || []).map(function (g) { return g.required ? [0] : []; });
  }
  function unitPrice(it, sel) {
    var p = it.price;
    (it.options || []).forEach(function (g, gi) {
      (sel[gi] || []).forEach(function (ci) { p += g.choices[ci].add || 0; });
    });
    return p;
  }
  function selText(it, sel) {
    var out = [];
    (it.options || []).forEach(function (g, gi) {
      (sel[gi] || []).forEach(function (ci) { out.push(L(g.choices[ci])); });
    });
    return out.join(', ');
  }

  function openItem(id, keepOpen) {
    var it = byId[id];
    if (!it) return;
    cur = { it: it, qty: 1, sel: defaultSel(it) };
    var name = L(it.name);

    var facts = [];
    if (it.kcal != null) facts.push({ ic: 'zap', v: it.kcal, l: t('kcal') });
    if (it.gram != null) facts.push({ ic: 'scale', v: it.gram, l: t('gram') });
    if (it.prep != null) facts.push({ ic: 'timer', v: it.prep + ' ' + t('prep'), l: t('prepLabel') });

    var optsHTML = (it.options || []).map(function (g, gi) {
      var type = g.multi ? 'checkbox' : 'radio';
      return '<fieldset class="opt-group"><legend>' + esc(L(g.name)) + '<em>' + esc(g.required ? t('required') : t('optional')) + '</em></legend>' +
        '<div class="opt-list">' + g.choices.map(function (ch, ci) {
          var checked = cur.sel[gi].indexOf(ci) > -1 ? ' checked' : '';
          var add = ch.add ? '<small>' + (ch.add > 0 ? '+' : '−') + money(Math.abs(ch.add)) + '</small>' : '';
          return '<label class="opt"><input type="' + type + '" name="opt-' + gi + '" value="' + ci + '" data-g="' + gi + '"' + checked + (it.soldOut ? ' disabled' : '') + '>' +
            '<span>' + esc(L(ch)) + add + '</span></label>';
        }).join('') + '</div></fieldset>';
    }).join('');

    var allergens = it.allergens.length
      ? it.allergens.map(function (a) { return '<span class="allergen">' + icon(ALLERGEN_ICON[a] || 'info') + esc(t('allergens')[a]) + '</span>'; }).join('')
      : '<span class="allergen allergen-none">' + icon('circle-check') + esc(t('noAllergens')) + '</span>';

    var pair = it.pairing && byId[it.pairing];
    var pairHTML = pair
      ? '<div><h3 class="block-title">' + esc(t('pairing')) + '</h3>' +
        '<button class="pairing" type="button" data-pair="' + pair.id + '">' +
        '<img src="assets/img/' + pair.id + '-s.webp" alt="" width="56" height="56" loading="lazy">' +
        '<span class="pairing-body"><small>' + esc(L(catOf[pair.id].name)) + '</small><strong>' + esc(L(pair.name)) + '</strong>' +
        '<span class="price">' + money(pair.price) + '</span></span>' + icon('plus') + '</button></div>'
      : '';

    $('#itemBody').innerHTML =
      '<figure class="sheet-hero"><img src="assets/img/' + it.id + '-l.webp" alt="' + esc(name) + '" width="960" height="720"></figure>' +
      '<div class="detail">' +
        '<div class="detail-head">' +
          '<div class="tags">' + tagsHTML(it, 4) + '</div>' +
          '<h2 class="detail-title" id="itemTitle">' + esc(name) + '</h2>' +
          '<p class="detail-price" id="detailPrice">' + money(it.price) + (it.serves ? ' <small class="muted">· ' + esc(t('serves')(it.serves)) + '</small>' : '') + '</p>' +
        '</div>' +
        '<p class="detail-desc">' + esc(L(it.desc)) + '</p>' +
        (facts.length ? '<div class="facts" style="grid-template-columns:repeat(' + facts.length + ',1fr)">' + facts.map(function (f) {
          return '<div class="fact">' + icon(f.ic) + '<strong>' + esc(String(f.v)) + '</strong><span>' + esc(f.l) + '</span></div>';
        }).join('') + '</div>' : '') +
        (it.soldOut ? '<p class="soldout-note">' + esc(t('soldOutNote')) + '</p>' : '') +
        optsHTML +
        '<div><h3 class="block-title">' + esc(t('allergenInfo')) + '</h3><div class="allergens">' + allergens + '</div></div>' +
        pairHTML +
      '</div>';

    $('#itemFooter').hidden = !!it.soldOut;
    updateItemFooter();
    markLoadedImages($('#itemBody'));

    var sheet = $('#itemSheet');
    if (keepOpen && stack.indexOf(sheet) > -1) {
      $('.sheet-scroll', sheet).scrollTop = 0;
    } else {
      $('.sheet-scroll', sheet).scrollTop = 0;
      openLayer(sheet, it.soldOut ? '[data-close]:not(.sheet-backdrop)' : '#addBtn');
    }
  }

  function updateItemFooter() {
    if (!cur) return;
    var u = unitPrice(cur.it, cur.sel);
    $('#qtyOut').textContent = cur.qty;
    $('#qtyMinus').disabled = cur.qty <= 1;
    $('#addPrice').textContent = money(u * cur.qty);
    var dp = $('#detailPrice');
    if (dp && u !== cur.it.price) dp.firstChild.textContent = money(u);
  }

  $('#itemBody').addEventListener('change', function (e) {
    var inp = e.target;
    if (!cur || !inp.dataset || inp.dataset.g == null) return;
    var gi = +inp.dataset.g;
    var g = cur.it.options[gi];
    if (g.multi) {
      cur.sel[gi] = $$('input[data-g="' + gi + '"]:checked', $('#itemBody')).map(function (n) { return +n.value; });
    } else {
      cur.sel[gi] = [+inp.value];
    }
    updateItemFooter();
  });
  $('#itemBody').addEventListener('click', function (e) {
    var p = e.target.closest('[data-pair]');
    if (p) openItem(p.dataset.pair, true);
  });
  $('#qtyMinus').addEventListener('click', function () { if (cur && cur.qty > 1) { cur.qty--; updateItemFooter(); } });
  $('#qtyPlus').addEventListener('click', function () { if (cur && cur.qty < 20) { cur.qty++; updateItemFooter(); } });
  $('#addBtn').addEventListener('click', function () {
    if (!cur || cur.it.soldOut) return;
    var btn = this;
    addToList(cur.it.id, cur.sel, cur.qty);
    btn.classList.add('is-done');
    btn.firstElementChild.textContent = t('added');
    vibrate(20);
    setTimeout(function () {
      btn.classList.remove('is-done');
      btn.firstElementChild.textContent = t('addToList');
      if (stack[stack.length - 1] === $('#itemSheet')) closeLayer();
    }, reduceMotion ? 300 : 650);
  });

  /* ------------------------------------------------------------------------
     Listem
     ------------------------------------------------------------------------ */
  function lineKey(id, sel) { return id + '|' + JSON.stringify(sel); }

  function addToList(id, sel, qty, silent) {
    var key = lineKey(id, sel);
    var line = list.filter(function (l) { return l.key === key; })[0];
    if (line) line.qty = Math.min(line.qty + qty, 50);
    else list.push({ key: key, id: id, sel: sel, qty: qty });
    saveList();
    updateDock(true);
    if (!silent) {
      var it = byId[id], st = selText(it, sel);
      toast(t('addedToast')(L(it.name) + (st ? ' (' + st + ')' : '')));
    }
  }

  function saveList() {
    list = list.filter(function (l) { return byId[l.id] && l.qty > 0; });
    store.set('list', list);
  }

  function listTotals() {
    var count = 0, sum = 0;
    list.forEach(function (l) {
      var it = byId[l.id];
      if (!it) return;
      count += l.qty;
      sum += unitPrice(it, l.sel) * l.qty;
    });
    return { count: count, sum: sum };
  }

  function updateDock(bump) {
    var tot = listTotals();
    var btn = $('#listBtn');
    btn.classList.toggle('has-items', tot.count > 0);
    $('#listCount').textContent = tot.count;
    $('#listTotal').textContent = tot.count ? money(tot.sum) : '';
    btn.setAttribute('aria-label', t('myList') + ': ' + t('itemsCount')(tot.count) + (tot.count ? ', ' + money(tot.sum) : ''));
    if (bump && !reduceMotion) {
      var c = $('#listCount');
      c.classList.remove('is-bump'); void c.offsetWidth; c.classList.add('is-bump');
    }
  }

  function renderList() {
    var body = $('#listBody');
    if (!list.length) {
      body.innerHTML = '<div class="list-empty">' + icon('receipt') + '<p><strong>' + esc(t('listEmpty')) + '</strong></p><p class="small">' + esc(t('listEmptyHint')) + '</p></div>';
    } else {
      body.innerHTML = list.map(function (l, i) {
        var it = byId[l.id], st = selText(it, l.sel);
        return '<div class="list-item" style="animation-delay:' + Math.min(i * 40, 240) + 'ms">' +
          '<img src="assets/img/' + it.id + '-s.webp" alt="" width="56" height="56">' +
          '<div class="list-item-body"><strong>' + esc(L(it.name)) + '</strong>' +
          (st ? '<small>' + esc(st) + '</small>' : '') +
          '<span class="price">' + money(unitPrice(it, l.sel) * l.qty) + '</span></div>' +
          '<div class="stepper" role="group" aria-label="' + esc(t('quantity')) + '">' +
            '<button type="button" class="icon-btn" data-dec="' + i + '" aria-label="' + esc(t('decrease')) + '">' + icon(l.qty > 1 ? 'minus' : 'trash-2') + '</button>' +
            '<output>' + l.qty + '</output>' +
            '<button type="button" class="icon-btn" data-inc="' + i + '" aria-label="' + esc(t('increase')) + '">' + icon('plus') + '</button>' +
          '</div></div>';
      }).join('');
    }
    var tot = listTotals();
    $('#listSum').textContent = money(tot.sum);
    $('#showWaiterBtn').disabled = !list.length;
  }

  $('#listBody').addEventListener('click', function (e) {
    var d = e.target.closest('[data-dec]'), u = e.target.closest('[data-inc]');
    if (!d && !u) return;
    var i = +(d || u).dataset[d ? 'dec' : 'inc'];
    if (!list[i]) return;
    if (u) list[i].qty = Math.min(list[i].qty + 1, 50);
    else {
      list[i].qty--;
      if (list[i].qty <= 0) { list.splice(i, 1); toast(t('removed')); }
    }
    saveList();
    renderList();
    updateDock();
  });

  $('#listBtn').addEventListener('click', function () { renderList(); openLayer($('#listSheet')); });

  $('#showWaiterBtn').addEventListener('click', function () {
    var tot = listTotals();
    $('#wvTable').textContent = table ? t('table')(table) : B.name;
    $('#wvList').innerHTML = list.map(function (l) {
      var it = byId[l.id], st = selText(it, l.sel);
      return '<li><span class="wv-qty">' + l.qty + '×</span><div><div class="wv-name">' + esc(L(it.name)) + '</div>' +
        (st ? '<div class="wv-opts">' + esc(st) + '</div>' : '') + '</div></li>';
    }).join('');
    $('#wvSum').textContent = money(tot.sum);
    openLayer($('#waiterView'), '#wvClose');
  });
  $('#wvClose').addEventListener('click', function () { closeLayer(); });

  /* ------------------------------------------------------------------------
     Garson çağırma (demo)
     ------------------------------------------------------------------------ */
  var sentAt = {};
  $('#waiterBtn').addEventListener('click', function () {
    $('#waiterTable').textContent = table ? t('table')(table) : '';
    $('#waiterTable').hidden = !table;
    $$('.waiter-opt').forEach(function (b) {
      b.classList.toggle('is-sent', !!sentAt[b.dataset.call] && Date.now() - sentAt[b.dataset.call] < 60000);
    });
    openLayer($('#waiterSheet'));
  });
  $$('.waiter-opt').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.call;
      if (sentAt[k] && Date.now() - sentAt[k] < 60000) { toast(t('sentRepeat')); return; }
      sentAt[k] = Date.now();
      b.classList.add('is-sent');
      vibrate([20, 40, 20]);
      var wb = $('#waiterBtn');
      wb.classList.remove('is-called'); void wb.offsetWidth; wb.classList.add('is-called');
      toast(t('sent')[k] + (table ? ' · ' + t('table')(table) : ''));
      setTimeout(function () { if (stack[stack.length - 1] === $('#waiterSheet')) closeLayer(); }, 700);
    });
  });

  /* ------------------------------------------------------------------------
     Filtre sayfası
     ------------------------------------------------------------------------ */
  var pending = null;
  function renderFilterSheet() {
    $('#dietToggles').innerHTML = DIETS.map(function (d) {
      return '<label class="toggle"><input type="checkbox" data-diet="' + d + '"' + (pending.diet.indexOf(d) > -1 ? ' checked' : '') + '>' +
        '<span>' + icon(TAG_ICON[d]) + esc(t('tags')[d]) + '</span></label>';
    }).join('');
    $('#allergenToggles').innerHTML = ALL_ALLERGENS.map(function (a) {
      return '<label class="toggle"><input type="checkbox" data-allergen="' + a + '"' + (pending.allergens.indexOf(a) > -1 ? ' checked' : '') + '>' +
        '<span>' + icon(ALLERGEN_ICON[a]) + esc(t('allergens')[a]) + '</span></label>';
    }).join('');
    updateFilterApply();
  }
  function updateFilterApply() {
    var n = items.filter(function (it) { return passes(it, pending); }).length;
    var b = $('#filterApply');
    b.textContent = t('showN')(n);
    b.disabled = n === 0;
  }
  $('#filterBtn').addEventListener('click', function () {
    pending = { diet: filters.diet.slice(), allergens: filters.allergens.slice() };
    renderFilterSheet();
    openLayer($('#filterSheet'));
  });
  $('#filterSheet').addEventListener('change', function (e) {
    var el = e.target;
    var arr = el.dataset.diet ? pending.diet : el.dataset.allergen ? pending.allergens : null;
    if (!arr) return;
    var v = el.dataset.diet || el.dataset.allergen;
    var i = arr.indexOf(v);
    if (el.checked && i < 0) arr.push(v);
    if (!el.checked && i > -1) arr.splice(i, 1);
    updateFilterApply();
  });
  $('#filterClear').addEventListener('click', function () {
    pending = { diet: [], allergens: [] };
    renderFilterSheet();
  });
  $('#filterApply').addEventListener('click', function () {
    filters = pending;
    store.set('filters', filters);
    applyFilters();
    closeLayer();
    var first = $('.menu-section:not([hidden])');
    if (first && window.scrollY > $('.hero').offsetHeight) scrollToEl($('#menu'));
  });
  function clearFilters() {
    filters = { diet: [], allergens: [] };
    store.set('filters', filters);
    applyFilters();
  }
  $('#emptyClear').addEventListener('click', clearFilters);
  $('#activeFilters').addEventListener('click', function (e) { if (e.target.closest('[data-clear-filters]')) clearFilters(); });

  /* ------------------------------------------------------------------------
     Arama
     ------------------------------------------------------------------------ */
  var searchIndex = items.map(function (it) {
    var tagWords = it.tags.map(function (k) { return T.tr.tags[k] + ' ' + T.en.tags[k]; }).join(' ');
    var c = catOf[it.id];
    return {
      it: it,
      hay: fold([it.name.tr, it.name.en, it.desc.tr, it.desc.en, c.name.tr, c.name.en, tagWords].join(' '))
    };
  });

  function renderSearch(qRaw) {
    var q = fold(qRaw.trim());
    var out = $('#searchResults');
    if (!q) {
      var pop = items.filter(function (it) { return it.tags.indexOf('popular') > -1 || it.tags.indexOf('chef') > -1; }).slice(0, 6);
      out.innerHTML = '<div class="search-suggest">' + t('suggestions').map(function (s) {
        return '<button type="button" data-suggest="' + esc(s) + '">' + esc(s) + '</button>';
      }).join('') + '</div>' +
        '<p class="search-meta">' + esc(t('searchPopular')) + '</p>' +
        '<div class="items">' + pop.map(function (it) { return itemHTML(it); }).join('') + '</div>';
    } else {
      var words = q.split(/\s+/).filter(Boolean);
      var res = searchIndex.filter(function (r) {
        return words.every(function (w) { return r.hay.indexOf(w) > -1; });
      }).map(function (r) { return r.it; });
      out.innerHTML = res.length
        ? '<p class="search-meta" aria-live="polite">' + esc(t('searchCount')(res.length)) + '</p><div class="items">' +
          res.map(function (it) { return itemHTML(it, { q: words[0] }); }).join('') + '</div>'
        : '<div class="empty">' + icon('search') + '<p aria-live="polite">' + esc(t('searchNone')) + '</p></div>';
    }
    markLoadedImages(out);
  }

  var searchTimer;
  $('#searchInput').addEventListener('input', function () {
    var v = this.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () { renderSearch(v); }, 90);
  });
  $('#searchResults').addEventListener('click', function (e) {
    var s = e.target.closest('[data-suggest]');
    if (s) {
      var inp = $('#searchInput');
      inp.value = s.dataset.suggest;
      renderSearch(inp.value);
      inp.focus();
    }
  });
  $('#searchBtn').addEventListener('click', function () {
    $('#searchInput').value = '';
    renderSearch('');
    openLayer($('#searchSheet'), '#searchInput');
  });

  /* ------------------------------------------------------------------------
     Genel tıklama yönlendirmesi (ürün aç / hızlı ekle / kategori)
     ------------------------------------------------------------------------ */
  document.addEventListener('click', function (e) {
    var add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      var it = byId[add.dataset.add];
      if (!it || it.soldOut) return;
      if (add.hasAttribute('data-needs-sheet')) { openItem(it.id); return; }
      addToList(it.id, defaultSel(it), 1);
      add.classList.remove('is-added'); void add.offsetWidth; add.classList.add('is-added');
      vibrate(15);
      return;
    }
    var open = e.target.closest('[data-open]');
    if (open) { openItem(open.dataset.open); return; }

    var chip = e.target.closest('.chip');
    if (chip) {
      e.preventDefault();
      var sec = document.getElementById('sec-' + chip.dataset.cat);
      if (sec) {
        setActiveCat(chip.dataset.cat);
        spyLock = Date.now() + 900;
        scrollToEl(sec);
      }
    }
  });

  function scrollToEl(el) {
    el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  /* ------------------------------------------------------------------------
     Üst bar, dock ve kaydırma durumları
     ------------------------------------------------------------------------ */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var heroH = $('.hero').offsetHeight;
      var y = window.scrollY;
      $('#topbar').classList.toggle('is-solid', y > heroH - 90);
      var cb = $('#catbar');
      cb.classList.toggle('is-stuck', cb.getBoundingClientRect().top <= $('#topbar').offsetHeight + 1);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------------------------------------------------------------
     Açık / kapalı durumu (İstanbul saatiyle)
     ------------------------------------------------------------------------ */
  function istanbulNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Istanbul', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (type) { return parts.filter(function (p) { return p.type === type; })[0].value; };
      var day = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[get('weekday')];
      return { day: day, t: (+get('hour') % 24) + (+get('minute')) / 60 };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), t: d.getHours() + d.getMinutes() / 60 };
    }
  }
  var hoursOf = function (d) { return B.hours.filter(function (h) { return h.day === d; })[0]; };

  function renderStatus() {
    var now = istanbulNow();
    var today = hoursOf(now.day), yest = hoursOf((now.day + 6) % 7);
    var pill = $('#statusPill'), txt;
    pill.classList.remove('is-closed', 'is-soon');
    var closeAt = null;
    if (yest && yest.close > 24 && now.t < yest.close - 24) closeAt = yest.close - 24;
    else if (today && now.t >= today.open && now.t < today.close) closeAt = today.close;

    if (closeAt != null) {
      if (closeAt - now.t <= 0.5) { pill.classList.add('is-soon'); txt = t('closingSoon')(hhmm(closeAt)); }
      else txt = t('openNow')(hhmm(closeAt));
    } else {
      pill.classList.add('is-closed');
      if (today && now.t < today.open) txt = t('closedNow')(t('today'), hhmm(today.open));
      else txt = t('closedNow')(t('tomorrow'), hhmm(hoursOf((now.day + 1) % 7).open));
    }
    $('#statusText').textContent = txt;

    // Saat listesi (Pazartesi'den başlar)
    $('#hoursList').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (d) {
      var h = hoursOf(d);
      return '<li' + (d === now.day ? ' class="is-today"' : '') + '><span>' + esc(t('days')[d]) + '</span><span>' +
        hhmm(h.open) + ' – ' + hhmm(h.close) + '</span></li>';
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Statik metinler, dil ve tema
     ------------------------------------------------------------------------ */
  function applyStatic() {
    root.lang = lang;
    $$('[data-i18n]').forEach(function (el) { var v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.dataset.i18nPh)); });
    $('#catbar').setAttribute('aria-label', t('categories'));
    $('#langLabel').textContent = lang === 'tr' ? 'EN' : 'TR';
    $('#langBtn').setAttribute('aria-label', lang === 'tr' ? 'Switch to English' : 'Türkçeye geç');
    $('#heroCity').textContent = L(B.city);
    document.title = B.name + ' — ' + (lang === 'tr' ? 'Dijital Menü' : 'Digital Menu');

    var tp = $('#tablePill');
    tp.hidden = !table;
    if (table) $('#tableText').textContent = t('table')(table);

    $('#wifiSsid').textContent = B.wifi.ssid;
    $('#wifiPass').textContent = B.wifi.password;
    $('#addressText').textContent = B.address;
    $('#mapLink').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Moda, Kadıköy, İstanbul');
    $('#phoneLink').href = 'tel:' + B.phone.replace(/[^+\d]/g, '');
    $('#igLink').href = '#';
    $('#kitchenNote').textContent = t('kitchen')(B.kitchenCloses);

    var date = new Date(B.updated + 'T12:00:00');
    var dateStr = date.toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#legalList').innerHTML = t('legal').map(function (s) { return '<li>' + esc(s.replace('{date}', dateStr)) + '</li>'; }).join('');
  }

  $('#langBtn').addEventListener('click', function () {
    lang = lang === 'tr' ? 'en' : 'tr';
    store.set('lang', lang);
    applyStatic();
    renderMenu();
    renderStatus();
    updateDock();
    toast(lang === 'tr' ? 'Türkçe' : 'English', 'languages');
  });

  function setTheme(th) {
    root.dataset.theme = th;
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', th === 'light' ? '#f6f1e9' : '#0f0d0b');
  }
  $('#themeBtn').addEventListener('click', function () {
    var next = root.dataset.theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    store.set('theme', next);
  });

  $('#copyWifi').addEventListener('click', function () {
    var pw = B.wifi.password;
    var done = function () { toast(t('copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(pw).then(done, function () { fallbackCopy(pw); done(); });
    } else { fallbackCopy(pw); done(); }
  });
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
  }
  $('#igLink').addEventListener('click', function (e) { e.preventDefault(); toast(t('igDemo') + B.instagram, 'instagram'); });

  /* ------------------------------------------------------------------------
     Bildirim ve titreşim
     ------------------------------------------------------------------------ */
  var toastTimer;
  function toast(msg, ic) {
    var el = $('#toast');
    el.innerHTML = icon(ic || 'circle-check') + '<span>' + esc(msg) + '</span>';
    el.classList.remove('is-visible');
    void el.offsetWidth;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2600);
  }
  function vibrate(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  /* ------------------------------------------------------------------------
     Masaüstü vitrin QR'ı
     ------------------------------------------------------------------------ */
  function renderShowcaseQR() {
    var box = $('#showcaseQr');
    if (!box || !window.makeQR || !window.matchMedia('(min-width: 1100px)').matches || box.dataset.done) return;
    var url = location.origin + location.pathname.replace(/index\.html$/, '') + '?masa=7';
    box.innerHTML = window.makeQR(url, { fg: '#1e1712', eye: '#9a5f1c', margin: 0 });
    box.setAttribute('aria-label', 'QR: ' + url);
    box.dataset.done = '1';
  }
  window.addEventListener('resize', renderShowcaseQR);

  /* ------------------------------------------------------------------------
     Açılış
     ------------------------------------------------------------------------ */
  function finishIntro() {
    var intro = $('#intro');
    if (!root.classList.contains('intro-on')) return;
    intro.classList.add('is-done');
    setTimeout(function () { root.classList.remove('intro-on'); }, 650);
  }

  function init() {
    applyStatic();
    renderMenu();
    renderStatus();
    updateDock();
    renderShowcaseQR();
    onScroll();
    setInterval(renderStatus, 60000);

    var introOn = root.classList.contains('intro-on');
    if (introOn) {
      store.set('introSeen', 1, true);
      setTimeout(finishIntro, 1850);
      $('#intro').addEventListener('click', finishIntro);
    }
    setTimeout(function () { $('#dock').classList.add('is-visible'); }, introOn ? 2300 : 700);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
