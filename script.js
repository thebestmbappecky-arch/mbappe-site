/* =============================================================
 * script.js — 渲染 / 多语言切换 / 章节折叠 / 态度墙 / 图表降级
 * 依赖：data.js（必须先加载）
 * 图表：Chart.js 从 CDN 动态加载；失败或超时自动降级为数值条
 * ============================================================= */
(function () {
  'use strict';

  var D = window.MBAPPE;
  var LANGS = window.MBAPPE_LANGS || [];
  var LANG_INDEX = { 'zh-CN': 'cn', 'zh-TW': 'tw', 'en': 'en', 'fr': 'fr' };
  var KEY = {
    lang: 'mbappe.lang',
    tag: 'mbappe.selectedTag',
    count: 'mbappe.localCount',
    chapters: 'mbappe.openChapters'
  };
  var CHART_URL = 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js';
  var CHART_TIMEOUT = 7000;

  /* =========================================================
   * 【1】球迷留言（Giscus）配置
   * 三个值都从 https://giscus.app/zh-CN 的生成页复制，填完保存即可。
   * 留空 = 不显示评论区，页面上只显示一行提示，不会报错。
   * ========================================================= */
  var GISCUS = {
    repo: 'thebestmbappecky-arch/mbappe-comments',
    repoId: 'R_kgDOWCxADw',
    category: 'Announcements',
    categoryId: 'DIC_kwDOWCxAD84DMZSb'
  };

  /* =========================================================
   * 【2】实时数据（可选）配置
   * enabled 保持 false = 永远用 data.js 里的数字，一个请求都不发。
   * ========================================================= */
  var LIVE = {
    enabled: true,       // 打开：每次打开网页都读一次同目录的 live.json
    provider: 'json',
    jsonUrl: 'live.json', // 由 GitHub Actions 每天自动重写这个文件
    cacheMinutes: 30
  };

  if (!D) {
    if (window.console) { console.error('[mbappe] data.js 没有加载成功，页面无法渲染。'); }
    return;
  }

  var state = {
    lang: 'zh-CN',
    selectedTag: null,
    localCount: 0,
    openChapters: new Set(),
    honorsOpen: false,
    chart: null,
    chartLoading: false,
    chartFailed: false
  };
  var chapters = [];

  /* ---------------- 小工具 ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function tr(obj) {
    if (!obj) { return ''; }
    return obj[LANG_INDEX[state.lang]] || obj.cn || '';
  }
  function t(key) {
    var item = D.ui[key];
    if (!item) { return key; }
    return item[LANG_INDEX[state.lang]] || item.cn || key;
  }
  function esc(value) {
    return String(value === null || value === undefined ? '' : value).replace(
      /[&<>"']/g,
      function (ch) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
      }
    );
  }
  function html(list) { return list.join(''); }

  /* ---------------- localStorage 安全封装 ---------------- */
  var store = (function () {
    var ok = false;
    var mem = {};
    try {
      var probe = '__mbappe_probe__';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      ok = true;
    } catch (err) {
      ok = false;
    }
    return {
      get: function (key) {
        if (Object.prototype.hasOwnProperty.call(mem, key)) { return mem[key]; }
        try {
          if (ok) { return window.localStorage.getItem(key); }
        } catch (err) { /* 存储受限时使用当前页内状态。 */ }
        return null;
      },
      set: function (key, value) {
        var str = String(value);
        mem[key] = str;
        try {
          if (ok) { window.localStorage.setItem(key, str); }
        } catch (err) { /* 继续使用当前页的内存副本。 */ }
      }
    };
  })();

  /* ---------------- 语言 ---------------- */
  function isLang(code) {
    return Object.prototype.hasOwnProperty.call(LANG_INDEX, code);
  }

  function detectLang() {
    // 只认上次手动选过的语言；第一次来默认简体中文。
    var saved = store.get(KEY.lang);
    return isLang(saved) ? saved : 'zh-CN';
  }

  function buildLangSwitch() {
    var host = $('#langSwitch');
    if (!host) { return; }
    host.innerHTML = LANGS.map(function (lang) {
      return '<button type="button" class="lang-btn" data-lang="' + esc(lang.code) +
        '" lang="' + esc(lang.htmlLang) + '" aria-pressed="false" title="' + esc(lang.label) +
        '" aria-label="' + esc(lang.label) + '">' + esc(lang.short) + '</button>';
    }).join('');

    host.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('.lang-btn') : null;
      if (!btn) { return; }
      setLang(btn.getAttribute('data-lang'));
    });
  }

  function syncLangSwitch() {
    $all('.lang-btn').forEach(function (btn) {
      var isOn = btn.getAttribute('data-lang') === state.lang;
      btn.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      if (isOn) {
        btn.setAttribute('aria-current', 'true');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  function setLang(code) {
    if (!isLang(code) || code === state.lang) { return; }
    state.lang = code;
    store.set(KEY.lang, code);
    applyAll();
  }

  /* ---------------- 静态文案 ---------------- */
  function applyStatic() {
    document.documentElement.setAttribute('lang', state.lang);
    document.title = t('meta.title');

    var desc = document.querySelector('meta[name="description"]');
    if (desc) { desc.setAttribute('content', t('meta.desc')); }

    $all('[data-i18n]').forEach(function (el) {
      var text = t(el.getAttribute('data-i18n'));
      if (text) { el.textContent = text; }
    });

    $all('[data-i18n-aria]').forEach(function (el) {
      var text = t(el.getAttribute('data-i18n-aria'));
      if (text) { el.setAttribute('aria-label', text); }
    });
  }

  /* ---------------- 导航 ---------------- */
  function navIsOpen() {
    var menu = $('#navMenu');
    return !!menu && menu.classList.contains('is-open');
  }

  function setMenu(open) {
    var menu = $('#navMenu');
    var toggle = $('#navToggle');
    if (!menu || !toggle) { return; }
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
    toggle.setAttribute('data-i18n-aria', open ? 'nav.close' : 'nav.open');
  }

  function syncNav() {
    var toggle = $('#navToggle');
    if (!toggle) { return; }
    var open = navIsOpen();
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
  }

  function bindNav() {
    var toggle = $('#navToggle');
    var menu = $('#navMenu');
    if (!toggle || !menu) { return; }

    toggle.addEventListener('click', function () { setMenu(!navIsOpen()); });

    $all('.nav-link', menu).forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navIsOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!navIsOpen()) { return; }
      if (menu.contains(event.target) || toggle.contains(event.target)) { return; }
      setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080) { setMenu(false); }
    });
  }

  /* ---------------- 目录 ---------------- */
  function renderIndex() {
    var host = $('#indexGrid');
    if (!host) { return; }
    host.innerHTML = html(D.index.map(function (item) {
      return '<li class="index-item">' +
        '<a class="index-link" href="' + esc(item.href) + '">' +
        '<span class="index-n">' + esc(item.n) + '</span>' +
        '<span class="index-title">' + esc(tr(item.title)) + '</span>' +
        '<span class="index-desc">' + esc(tr(item.desc)) + '</span>' +
        '<span class="index-arrow" aria-hidden="true">&rarr;</span>' +
        '</a></li>';
    }));
  }

  /* ---------------- 章节折叠与锚点 ---------------- */
  function bindChapters() {
    var counts = {
      profile: D.profile.facts.length,
      career: D.clubs.length,
      seasons: D.seasons.length,
      national: D.national.tournaments.length,
      skills: D.skills.axes.length,
      stats: D.stats.length,
      moments: D.moments.length,
      culture: D.culture.items.length,
      spirit: D.spirit.items.length,
      wall: D.wall.tags.length
    };

    chapters = D.index.map(function (item) {
      var id = item.href.slice(1);
      var section = document.getElementById(id);
      var button = $('.chapter-toggle', section);
      var panel = document.getElementById(button.getAttribute('aria-controls'));
      button.disabled = false;
      button.addEventListener('click', function () {
        if (state.openChapters.has(id)) {
          state.openChapters.delete(id);
        } else {
          state.openChapters.add(id);
        }
        commitChapters();
      });
      return { id: id, item: item, button: button, panel: panel, count: counts[id] };
    });

    $('#expandChapters').addEventListener('click', function () {
      chapters.forEach(function (chapter) { state.openChapters.add(chapter.id); });
      commitChapters();
    });
    $('#collapseChapters').addEventListener('click', function () {
      state.openChapters.clear();
      commitChapters();
    });

    document.addEventListener('click', function (event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey || !event.target.closest) { return; }
      var link = event.target.closest('a[href^="#"]');
      if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) { return; }
      // 先让目标进入布局，再让浏览器完成原生锚点跳转。
      var jumped = revealChapterTarget(link.hash);
      // 同一个锚点再点一次时 hash 没变，浏览器不会重新滚动，这里手动补一次。
      if (jumped && window.location.hash === link.hash) {
        jumped.scrollIntoView({ block: 'start' });
      }
    });
    window.addEventListener('hashchange', syncHash);
  }

  function loadChapters() {
    var saved;
    try {
      saved = JSON.parse(store.get(KEY.chapters));
    } catch (err) {
      return;
    }
    if (!Array.isArray(saved)) { return; }
    chapters.forEach(function (chapter) {
      if (saved.indexOf(chapter.id) !== -1) { state.openChapters.add(chapter.id); }
    });
  }

  function renderChapterHeads() {
    chapters.forEach(function (chapter) {
      $('.chapter-title', chapter.button).textContent = tr(chapter.item.title);
      $('.chapter-sub', chapter.button).textContent = tr(chapter.item.desc);
      $('.chapter-count', chapter.button).textContent = tr(chapter.item.count).replace('{n}', chapter.count);
    });
  }

  function syncChapters() {
    chapters.forEach(function (chapter) {
      var open = state.openChapters.has(chapter.id);
      if (!open && !chapter.panel.hidden && chapter.panel.contains(document.activeElement)) {
        chapter.button.focus({ preventScroll: true });
      }
      chapter.button.setAttribute('aria-expanded', String(open));
      chapter.panel.hidden = !open;
    });
  }

  function hashTarget(hash) {
    if (!hash || hash === '#') { return null; }
    try {
      return document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch (err) {
      return null;
    }
  }

  function commitChapters() {
    var skillsWasHidden = $('#skillsPanel').hidden;
    syncChapters();
    store.set(KEY.chapters, JSON.stringify(Array.from(state.openChapters)));

    var target = hashTarget(window.location.hash);
    var section = target && target.closest('.chapter');
    if (section && !state.openChapters.has(section.id)) {
      // 手动收起当前锚点后，刷新应保持收起。
      try {
        window.history.replaceState(window.history.state, '', window.location.href.split('#')[0]);
      } catch (err) { /* 受限环境里仍可正常折叠。 */ }
    }

    if (skillsWasHidden) { ensureChart(); }
  }

  function revealChapterTarget(hash) {
    var target = hashTarget(hash);
    var section = target && target.closest('.chapter');
    if (!section) { return null; }
    if (!state.openChapters.has(section.id)) {
      state.openChapters.add(section.id);
      commitChapters();
    }
    if (!state.honorsOpen && $('#honorsPanel').contains(target)) {
      state.honorsOpen = true;
      syncHonors();
    }
    return target;
  }

  function syncHash() {
    var hash = window.location.hash;
    var target = revealChapterTarget(hash);
    if (target) {
      window.requestAnimationFrame(function () {
        if (window.location.hash === hash) { target.scrollIntoView({ block: 'start' }); }
      });
    }
  }

  /* ---------------- 01 人物 ---------------- */
  function renderProfile() {
    var p = D.profile;

    var name = $('#profileName');
    if (name) { name.textContent = tr(p.name); }

    var body = $('#profileBody');
    if (body) {
      body.innerHTML = html(p.paragraphs.map(function (para) {
        return '<p>' + esc(tr(para)) + '</p>';
      }));
    }

    var facts = $('#profileFacts');
    if (facts) {
      facts.innerHTML = html(p.facts.map(function (row) {
        return '<div class="fact-row"><dt>' + esc(tr(row.label)) + '</dt>' +
          '<dd>' + esc(tr(row.value)) + '</dd></div>';
      }));
    }

    var note = $('#profileNote');
    if (note) { note.textContent = tr(p.note); }

    var idol = $('#idolCard');
    if (idol) {
      idol.innerHTML =
        '<div class="idol-inner">' +
          '<p class="idol-kicker">' + esc(t('profile.idolTitle')) + '</p>' +
          '<p class="idol-name">' + esc(tr(p.idol.title)) + '</p>' +
          '<p class="idol-text">' + esc(tr(p.idol.text)) + '</p>' +
          '<p class="idol-note">' + esc(tr(p.idol.note)) + '</p>' +
        '</div>';
    }

    var family = $('#familyGrid');
    if (family) {
      family.innerHTML = html(p.family.map(function (member) {
        return '<article class="family-card">' +
          '<p class="family-role">' + esc(tr(member.role)) + '</p>' +
          '<h4 class="family-name">' + esc(member.name) + '</h4>' +
          '<p class="family-text">' + esc(tr(member.text)) + '</p>' +
          '</article>';
      }));
    }

    var early = $('#earlyGrid');
    if (early) {
      early.innerHTML = html(p.early.map(function (step) {
        return '<li class="early-card">' +
          '<div class="early-top">' +
            '<span class="early-age">' + esc(step.age) + '</span>' +
            '<span class="early-unit">' + esc(t('seasons.ageLabel')) + '</span>' +
            '<span class="early-year">' + esc(step.year) + '</span>' +
          '</div>' +
          '<p class="early-text">' + esc(tr(step.text)) + '</p>' +
          '</li>';
      }));
    }

    var life = $('#lifeGrid');
    if (life) {
      life.innerHTML = html(p.life.map(function (item) {
        return '<article class="life-card">' +
          '<p class="life-label">' + esc(tr(item.label)) + '</p>' +
          '<p class="life-text">' + esc(tr(item.text)) + '</p>' +
          '</article>';
      }));
    }
  }

  /* ---------------- 球衣号码 ---------------- */
  function shirtNumber(kind) {
    var track = D.numbers[kind];
    return track[track.length - 1].num;
  }

  function numberBadge(kind, number) {
    var label = t('numbers.' + kind + 'Label');
    var accessibleName = t('numbers.' + kind + 'Aria').replace('{n}', number);
    return '<span class="number-badge number-badge--' + esc(kind) + '" role="img" aria-label="' +
      esc(accessibleName) + '"><span class="number-badge-value">' + esc(number) + '</span>' +
      '<span class="number-badge-label">' + esc(label) + '</span></span>';
  }

  function renderNumbers() {
    $('#heroNumbers').innerHTML = numberBadge('club', shirtNumber('club')) +
      numberBadge('national', shirtNumber('national'));

    $('#numbersRail').innerHTML = html(['club', 'national'].map(function (kind) {
      return '<div class="number-track number-track--' + esc(kind) + '">' +
        '<h4 class="number-track-title">' + esc(t('numbers.' + kind + 'Track')) + '</h4>' +
        '<ol class="number-rail">' + html(D.numbers[kind].map(function (step) {
          return '<li class="num-step">' +
            '<span class="num-years">' + esc(step.years) + '</span>' +
            '<span class="num-club">' + esc(tr(step.team)) + '</span>' +
            numberBadge(kind, step.num) +
            '<span class="num-note">' + esc(tr(step.note)) + '</span>' +
            '</li>';
        })) + '</ol></div>';
    }));
  }

  /* ---------------- 02 生涯 ---------------- */
  function renderCareer() {
    var host = $('#careerList');
    if (host) {
      host.innerHTML = html(D.clubs.map(function (club) {
        var note = club.note
          ? '<div class="notes"><p class="notes-title">' + esc(t('moments.noteLabel')) +
            '</p><p class="notes-body">' + esc(tr(club.note)) + '</p></div>'
          : '';
        return '<article class="club" id="club-' + esc(club.id) + '">' +
          '<div class="club-side">' +
            '<p class="club-years">' + esc(club.years) + '</p>' +
            '<h3 class="club-name">' + esc(tr(club.name)) + '</h3>' +
            '<p class="club-status">' + esc(tr(club.status)) + '</p>' +
            '<p class="club-num">' + numberBadge('club', club.number) + '</p>' +
          '</div>' +
          '<div class="club-body">' +
            '<p class="club-lead">' + esc(tr(club.lead)) + '</p>' +
            '<ul class="club-points">' + html(club.points.map(function (point) {
              return '<li>' + esc(tr(point)) + '</li>';
            })) + '</ul>' +
            '<div class="match-box">' +
              '<p class="match-label"><span class="match-kicker">' + esc(t('seasons.matchLabel')) +
                '</span><span class="match-event">' + esc(tr(club.match.label)) + '</span></p>' +
              '<p class="match-text">' + esc(tr(club.match.text)) + '</p>' +
            '</div>' +
            note +
          '</div>' +
          '</article>';
      }));
    }

  }

  /* ---------------- 03 赛季 ---------------- */
  function renderSeasons() {
    var host = $('#seasonsList');
    if (!host) { return; }
    host.innerHTML = html(D.seasons.map(function (item) {
      var note = item.note
        ? '<div class="notes"><p class="notes-title">' + esc(t('moments.noteLabel')) +
          '</p><p class="notes-body">' + esc(tr(item.note)) + '</p></div>'
        : '';
      return '<li class="season-row">' +
        '<div class="season-rail">' +
          '<span class="season-years">' + esc(item.years) + '</span>' +
          '<span class="season-age">' + esc(item.age) + ' ' + esc(t('seasons.ageLabel')) + '</span>' +
        '</div>' +
        '<article class="season-card">' +
          '<div class="season-meta">' +
            '<span class="club-chip">' + esc(tr(item.club)) + '</span>' +
            numberBadge('club', item.number) +
          '</div>' +
          '<h3 class="season-headline">' + esc(tr(item.headline)) + '</h3>' +
          '<p class="season-body">' + esc(tr(item.body)) + '</p>' +
          '<div class="match-box">' +
            '<p class="match-label"><span class="match-kicker">' + esc(t('seasons.matchLabel')) +
              '</span><span class="match-event">' + esc(tr(item.match.label)) + '</span>' +
              (item.match.national ? numberBadge('national', shirtNumber('national')) : '') + '</p>' +
            '<p class="match-text">' + esc(tr(item.match.text)) + '</p>' +
          '</div>' +
          note +
        '</article>' +
        '</li>';
    }));
  }

  /* ---------------- 04 国家队 ---------------- */
  function renderNational() {
    var n = D.national;

    var intro = $('#nationalIntro');
    if (intro) { intro.textContent = tr(n.intro); }

    var facts = $('#nationalFacts');
    if (facts) {
      facts.innerHTML = html(n.facts.map(function (row) {
        return '<div class="strip-item"><dt>' + esc(tr(row.label)) + '</dt>' +
          '<dd>' + (row.shirtNumber ? numberBadge('national', shirtNumber('national')) : esc(tr(row.value))) + '</dd></div>';
      }));
    }

    var tours = $('#tourGrid');
    if (tours) {
      tours.innerHTML = html(n.tournaments.map(function (item) {
        return '<article class="tour-card">' +
          '<div class="tour-top"><span class="tour-year">' + esc(item.year) + '</span>' +
            '<span class="tour-result">' + esc(tr(item.result)) + '</span></div>' +
          '<h4 class="tour-name">' + esc(tr(item.name)) + '</h4>' +
          '<p class="tour-body">' + esc(tr(item.body)) + '</p>' +
          numberBadge('national', shirtNumber('national')) +
          '</article>';
      }));
    }

    var lead = $('#cupLead');
    if (lead) { lead.textContent = tr(n.cup.lead); }

    var path = $('#cupMatches');
    if (path) {
      path.innerHTML = html(n.cup.matches.map(function (m) {
        return '<li class="path-row">' +
          '<span class="path-round">' + esc(tr(m.round)) + '</span>' +
          '<span class="path-vs">' + esc(tr(m.vs)) + '</span>' +
          '<span class="path-score">' + esc(m.score) + '</span>' +
          '<span class="path-act">' + esc(tr(m.act)) + '</span>' +
          '</li>';
      }));
    }

    var power = $('#cupPower');
    if (power) { power.textContent = tr(n.cup.power); }

    var cupNote = $('#cupNote');
    if (cupNote) { cupNote.textContent = tr(n.cup.note); }
  }

  /* ---------------- 06 数据 ---------------- */
  function renderStats() {
    var host = $('#statsGrid');
    if (!host) { return; }
    host.innerHTML = html(D.stats.map(function (item) {
      var badge = item.badge && tr(item.badge)
        ? '<span class="stat-badge">' + esc(tr(item.badge)) + '</span>' : '';
      var unit = item.unit && tr(item.unit)
        ? '<span class="stat-unit">' + esc(tr(item.unit)) + '</span>' : '';
      return '<article class="stat-card">' +
        '<div class="stat-top"><span class="stat-kicker">' + esc(tr(item.kicker)) + '</span>' + badge + '</div>' +
        '<p class="stat-value">' + esc(item.value) + unit + '</p>' +
        '<h3 class="stat-title">' + esc(tr(item.title)) + '</h3>' +
        '<p class="stat-desc">' + esc(tr(item.desc)) + '</p>' +
        '</article>';
    }));
  }

  function renderHonors() {
    var list = $('#honorsList');
    var notes = $('#honorsNotes');

    if (list) {
      list.innerHTML = html(D.honors.items.map(function (item) {
        return '<li class="honor-item"><span class="honor-name">' + esc(tr(item.name)) +
          '</span><span class="honor-count">&times;' + esc(item.count) + '</span></li>';
      }));
    }

    if (notes) {
      notes.innerHTML = html(D.honors.items.map(function (item) {
        return '<li><strong>' + esc(tr(item.name)) + ' &times;' + esc(item.count) + '</strong>' +
          '<span>' + esc(tr(item.gloss)) + '</span></li>';
      }));
    }

    var total = $('#honorsTotal');
    if (total) { total.textContent = String(D.honors.total); }

    syncHonors();
  }

  function syncHonors() {
    var btn = $('#honorsToggle');
    var panel = $('#honorsPanel');
    if (!btn || !panel) { return; }
    var label = btn.querySelector('[data-role="honors-label"]');
    if (label) { label.textContent = t(state.honorsOpen ? 'honors.close' : 'honors.open'); }
    btn.setAttribute('aria-expanded', state.honorsOpen ? 'true' : 'false');
    panel.hidden = !state.honorsOpen;
  }

  function bindHonors() {
    var btn = $('#honorsToggle');
    if (!btn) { return; }
    btn.addEventListener('click', function () {
      state.honorsOpen = !state.honorsOpen;
      syncHonors();
    });
  }

  /* ---------------- 07 名场面 ---------------- */
  function renderTimeline() {
    var host = $('#timelineList');
    if (!host) { return; }
    host.innerHTML = html(D.moments.map(function (item) {
      return '<li class="tl-item">' +
        '<div class="tl-head"><span class="tl-year">' + esc(item.year) + '</span>' +
        '<span class="tl-stage">' + esc(tr(item.stage)) + '</span></div>' +
        '<div class="tl-card">' +
        '<h3 class="tl-title">' + esc(tr(item.title)) + '</h3>' +
        '<p class="tl-desc">' + esc(tr(item.desc)) + '</p>' +
        '<div class="tl-note"><span class="tl-note-label">' + esc(t('moments.noteLabel')) + '</span>' +
        '<p>' + esc(tr(item.note)) + '</p></div>' +
        '</div></li>';
    }));
  }

  /* ---------------- 08 姆总 ---------------- */
  function renderCulture() {
    var host = $('#cultureGrid');
    if (host) {
      host.innerHTML = html(D.culture.items.map(function (item) {
        return '<article class="culture-card">' +
          '<span class="culture-tag">' + esc(tr(item.tag)) + '</span>' +
          '<blockquote>' + esc(tr(item.quote)) + '</blockquote>' +
          '</article>';
      }));
    }
    var note = $('#cultureNote');
    if (note) { note.textContent = tr(D.culture.note); }
  }

  /* ---------------- 09 精神 ---------------- */
  function renderSpirit() {
    var host = $('#spiritGrid');
    if (host) {
      host.innerHTML = html(D.spirit.items.map(function (item, index) {
        return '<li class="spirit-card">' +
          '<span class="spirit-n">' + esc(String(index + 1).padStart(2, '0')) + '</span>' +
          '<h3 class="spirit-title">' + esc(tr(item.title)) + '</h3>' +
          '<p class="spirit-text">' + esc(tr(item.text)) + '</p>' +
          '</li>';
      }));
    }
    var quote = $('#spiritQuote');
    if (quote) { quote.textContent = tr(D.spirit.quote); }
  }

  /* ---------------- 10 态度墙 ---------------- */
  function tagById(id) {
    for (var i = 0; i < D.wall.tags.length; i += 1) {
      if (D.wall.tags[i].id === id) { return D.wall.tags[i]; }
    }
    return null;
  }

  function wallCounts() {
    var counts = {};
    D.wall.tags.forEach(function (tag) {
      var extra = state.selectedTag === tag.id ? 1 : 0;
      counts[tag.id] = Math.max(0, Number(tag.base) + extra);
    });
    return counts;
  }

  function renderWall() {
    var host = $('#wallTags');
    if (!host) { return; }

    var counts = wallCounts();
    var active = document.activeElement;
    var focusedTag = host.contains(active) ? active.getAttribute('data-tag') : null;

    host.innerHTML = html(D.wall.tags.map(function (tag) {
      var on = state.selectedTag === tag.id;
      return '<button type="button" class="wall-tag' + (on ? ' is-on' : '') + '"' +
        ' data-tag="' + esc(tag.id) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="wall-tag-label">' + esc(tr(tag.label)) + '</span>' +
        '<span class="wall-tag-count">' + esc(counts[tag.id]) + '</span>' +
        '</button>';
    }));
    if (tagById(focusedTag)) {
      $all('[data-tag]', host).find(function (button) {
        return button.getAttribute('data-tag') === focusedTag;
      }).focus({ preventScroll: true });
    }

    var counter = $('#wallCounter');
    if (counter) {
      var total = 2026 + state.localCount;
      var parts = t('wall.counter').split('{n}');
      counter.innerHTML = esc(parts[0]) + '<strong class="wall-num">' + esc(total) + '</strong>' + esc(parts[1] || '');
    }

    var status = $('#wallStatus');
    if (status) {
      status.textContent = state.selectedTag ? t('wall.statusOn') : t('wall.statusOff');
    }
  }

  function persistWall() {
    store.set(KEY.tag, state.selectedTag || '');
    store.set(KEY.count, state.localCount);
  }

  function toggleTag(id) {
    if (!tagById(id)) { return; }

    state.selectedTag = state.selectedTag === id ? null : id;
    state.localCount = state.selectedTag ? 1 : 0;

    persistWall();
    renderWall();
  }

  function loadWall() {
    var savedTag = store.get(KEY.tag);
    state.selectedTag = tagById(savedTag) ? savedTag : null;
    state.localCount = state.selectedTag ? 1 : 0;
  }

  function bindWall() {
    var host = $('#wallTags');
    if (!host) { return; }
    host.addEventListener('click', function (event) {
      var btn = event.target.closest ? event.target.closest('[data-tag]') : null;
      if (!btn || !host.contains(btn)) { return; }
      toggleTag(btn.getAttribute('data-tag'));
    });
  }

  /* ---------------- 05 技术：图表 ---------------- */
  function renderBars(showNote) {
    var host = $('#fallbackList');
    var note = $('#radarFallbackNote');
    if (note) { note.hidden = !showNote; }
    if (!host) { return; }
    host.innerHTML = html(D.skills.axes.map(function (axis) {
      var value = Math.max(0, Math.min(100, Number(axis.value) || 0));
      return '<li class="fb-row">' +
        '<span class="fb-label">' + esc(tr(axis.label)) + '</span>' +
        '<span class="fb-track"><span class="fb-bar" style="width:' + esc(value) + '%"></span></span>' +
        '<span class="fb-val">' + esc(value) + '</span>' +
        '</li>';
    }));
  }

  function showFallback() {
    var box = $('#radarBox');
    var fallback = $('#radarFallback');
    if (box) { box.hidden = true; }
    if (fallback) { fallback.hidden = false; }
    if (state.chart) {
      try { state.chart.destroy(); } catch (err) { /* 出错的图表已从页面隐藏。 */ }
      state.chart = null;
    }
    renderBars(true);
  }

  function renderRadar() {
    var box = $('#radarBox');
    var canvas = $('#radarCanvas');
    var fallback = $('#radarFallback');
    if (!box || !canvas) { return; }

    var labels = D.skills.axes.map(function (axis) { return tr(axis.label); });
    var values = D.skills.axes.map(function (axis) { return Number(axis.value) || 0; });
    var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var family = window.getComputedStyle(document.body).fontFamily;

    try {
      if (state.chart) {
        state.chart.data.labels = labels;
        state.chart.data.datasets[0].label = t('skills.chartLabel');
        state.chart.resize();
        state.chart.update('none');
        return;
      }
      box.hidden = false;
      if (fallback) { fallback.hidden = true; }

      state.chart = new window.Chart(canvas.getContext('2d'), {
        type: 'radar',
        data: {
          labels: labels,
          datasets: [{
            label: t('skills.chartLabel'),
            data: values,
            fill: true,
            backgroundColor: 'rgba(212, 175, 55, 0.20)',
            borderColor: '#d4af37',
            borderWidth: 2,
            pointBackgroundColor: '#f5f5f5',
            pointBorderColor: '#d4af37',
            pointBorderWidth: 2,
            pointRadius: 4,
            pointHoverRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          animation: reduced ? false : { duration: 700 },
          layout: { padding: 6 },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#15151d',
              borderColor: 'rgba(212, 175, 55, 0.5)',
              borderWidth: 1,
              titleColor: '#f5f5f5',
              bodyColor: '#e4e4e7',
              padding: 10,
              displayColors: false,
              callbacks: {
                label: function (ctx) { return ctx.formattedValue + ' / 100'; }
              }
            }
          },
          scales: {
            r: {
              min: 0,
              max: 100,
              beginAtZero: true,
              angleLines: { color: 'rgba(245, 245, 245, 0.12)' },
              grid: { color: 'rgba(245, 245, 245, 0.12)' },
              ticks: { display: false, stepSize: 20 },
              pointLabels: {
                color: '#e4e4e7',
                font: { size: 13, family: family, weight: '600' }
              }
            }
          }
        }
      });
    } catch (err) {
      state.chartFailed = true;
      showFallback();
    }
  }

  function loadChartLibrary() {
    if (state.chartLoading) { return; }
    state.chartLoading = true;

    var script = document.createElement('script');
    script.src = CHART_URL;
    script.async = true;

    function finishLoad(loaded) {
      window.clearTimeout(timer);
      script.onload = script.onerror = null;
      state.chartLoading = false;
      if (!loaded) {
        state.chartFailed = true;
        script.remove();
        showFallback();
      } else if (state.openChapters.has('skills')) {
        renderRadar();
      }
    }

    var timer = window.setTimeout(function () { finishLoad(false); }, CHART_TIMEOUT);
    script.onload = function () { finishLoad(typeof window.Chart === 'function'); };
    script.onerror = function () { finishLoad(false); };
    document.head.appendChild(script);
  }

  function ensureChart() {
    if (!state.openChapters.has('skills') || state.chartFailed) { return; }
    if (typeof window.Chart === 'function') {
      renderRadar();
      return;
    }
    loadChartLibrary();
  }

  /* ---------------- 球迷留言（Giscus） ---------------- */
  var TALK_TEXT = {
    eyebrow: { cn: '留言', tw: '留言', en: 'Comments', fr: 'Commentaires' },
    title: { cn: '球迷留言板', tw: '球迷留言板', en: 'Leave a message', fr: 'Laissez un message' },
    desc: {
      cn: '用 GitHub 账号留言，不用注册新账号；评论存在 GitHub，不会丢。',
      tw: '用 GitHub 帳號留言，不用註冊新帳號；評論存在 GitHub，不會丟。',
      en: 'Sign in with GitHub to comment — no new account needed, and the thread lives on GitHub.',
      fr: 'Connectez-vous avec GitHub pour commenter : pas de nouveau compte, et le fil vit sur GitHub.'
    },
    hint: {
      cn: '评论还没配置好：把 Giscus 的仓库名和两个 ID 填进 script.js，这里就会出现评论框。',
      tw: '評論還沒配置好：把 Giscus 的倉庫名和兩個 ID 填進 script.js，這裡就會出現評論框。',
      en: 'Comments are not configured yet: fill in the Giscus repo and IDs in script.js and the thread appears here.',
      fr: 'Commentaires non configurés : renseignez le dépôt et les identifiants Giscus dans script.js.'
    }
  };

  var giscusMountedLang = null;

  function renderTalk() {
    [['#talkEyebrow', 'eyebrow'], ['#talkTitle', 'title'], ['#talkDesc', 'desc']].forEach(function (pair) {
      var el = $(pair[0]);
      if (el) { el.textContent = tr(TALK_TEXT[pair[1]]); }
    });
  }

  function giscusLang() {
    if (state.lang === 'zh-TW') { return 'zh-TW'; }
    if (state.lang === 'en') { return 'en'; }
    if (state.lang === 'fr') { return 'fr'; }
    return 'zh-CN';
  }

  function giscusReady() {
    return !!(GISCUS.repo && GISCUS.repoId && GISCUS.categoryId);
  }

  function mountGiscus() {
    var host = $('#giscusMount');
    var hint = $('#talkHint');
    if (!host) { return; }

    if (!giscusReady()) {
      if (hint) {
        hint.hidden = false;
        hint.textContent = tr(TALK_TEXT.hint);
      }
      return;
    }
    if (hint) { hint.hidden = true; }

    var lang = giscusLang();
    if (giscusMountedLang === lang && host.getAttribute('data-mounted') === '1') { return; }

    host.innerHTML = '';
    var script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.setAttribute('data-repo', GISCUS.repo);
    script.setAttribute('data-repo-id', GISCUS.repoId);
    script.setAttribute('data-category', GISCUS.category);
    script.setAttribute('data-category-id', GISCUS.categoryId);
    script.setAttribute('data-mapping', 'pathname');
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'top');
    script.setAttribute('data-theme', 'transparent_dark');
    script.setAttribute('data-lang', lang);
    script.setAttribute('data-loading', 'lazy');
    host.appendChild(script);
    host.setAttribute('data-mounted', '1');
    giscusMountedLang = lang;
  }

  /* ---------------- 实时数据（可选） ---------------- */
  var LIVE_TEXT = {
    on: {
      cn: '数据源：{src} · 更新于 {date} · 本站缓存 {min} 分钟',
      tw: '資料來源：{src} · 更新於 {date} · 本站快取 {min} 分鐘',
      en: 'Source: {src} · updated {date} · cached for {min} min',
      fr: 'Source : {src} · mis à jour le {date} · cache {min} min'
    },
    off: {
      cn: '实时数据这次没取到，下面显示的仍是站内数据。',
      tw: '即時資料這次沒取到，下面顯示的仍是站內資料。',
      en: 'Live data was not available this time — the figures below are the site’s own.',
      fr: 'Données en direct indisponibles — les chiffres ci-dessous sont ceux du site.'
    }
  };

  function liveNote(text, warn) {
    var el = $('#liveNote');
    if (!el) { return; }
    if (!text) {
      el.hidden = true;
      el.textContent = '';
      return;
    }
    el.hidden = false;
    el.textContent = text;
    el.style.color = warn ? 'var(--gold)' : '';
  }

  function readLiveCache(key) {
    try {
      var raw = store.get(key);
      if (!raw) { return null; }
      var obj = JSON.parse(raw);
      if (!obj || !obj.t || !obj.values) { return null; }
      if (Date.now() - obj.t > LIVE.cacheMinutes * 60000) { return null; }
      return obj;
    } catch (err) {
      return null;
    }
  }

  function fetchJSON(url, opts, ms) {
    return new Promise(function (resolve, reject) {
      var ctrl = window.AbortController ? new window.AbortController() : null;
      var timer = window.setTimeout(function () {
        if (ctrl) { try { ctrl.abort(); } catch (err) { /* 忽略 */ } }
        reject(new Error('timeout'));
      }, ms || 6000);

      var options = opts || {};
      if (ctrl) { options.signal = ctrl.signal; }

      window.fetch(url, options).then(function (res) {
        window.clearTimeout(timer);
        if (!res.ok) { throw new Error('HTTP ' + res.status); }
        return res.json();
      }).then(resolve).catch(function (err) {
        window.clearTimeout(timer);
        reject(err);
      });
    });
  }

  function normalizeJson(data) {
    if (!data || typeof data !== 'object') { return null; }
    var values = {};
    Object.keys(data).forEach(function (key) {
      if (key === 'source' || key === 'updated') { return; }
      var num = Number(data[key]);
      if (isFinite(num)) { values[key] = num; }
    });
    if (!Object.keys(values).length) { return null; }
    return {
      values: values,
      source: typeof data.source === 'string' ? data.source : 'JSON',
      updated: typeof data.updated === 'string' ? data.updated : ''
    };
  }

  function normalizeApiFootball(data) {
    var rows = data && data.response && data.response[0] && data.response[0].statistics;
    if (!rows || !rows.length) { return null; }
    var total = 0;
    var any = false;
    rows.forEach(function (row) {
      if (row && row.goals && typeof row.goals.total === 'number') {
        total += row.goals.total;
        any = true;
      }
    });
    if (!any) { return null; }
    return { values: { year: total }, source: 'API-Football' };
  }

  function applyLive(payload) {
    var values = (payload && payload.values) || {};
    var changed = 0;

    D.stats.forEach(function (item) {
      var num = values[item.id];
      if (typeof num === 'number' && isFinite(num) && num >= 0 && num <= 500) {
        if (String(num) !== String(item.value)) { changed += 1; }
        item.value = String(num);
      }
    });

    if (changed) { renderStats(); }

    var date = payload.updated || new Date().toISOString().slice(0, 10);
    var text = tr(LIVE_TEXT.on)
      .replace('{src}', payload.source || 'API')
      .replace('{date}', date)
      .replace('{min}', String(LIVE.cacheMinutes));
    liveNote(text, false);
  }

  function fetchLiveStats() {
    if (!LIVE.enabled) { return; }

    var url;
    var opts = {};
    if (LIVE.provider === 'json') {
      if (!LIVE.jsonUrl) { return; }
      url = LIVE.jsonUrl;
    } else if (LIVE.provider === 'api-football') {
      if (!LIVE.apiKey) { return; }
      url = 'https://api-football-v1.p.rapidapi.com/v3/players?id=' +
        encodeURIComponent(LIVE.playerId) + '&season=' + encodeURIComponent(LIVE.season);
      opts = {
        headers: {
          'x-rapidapi-key': LIVE.apiKey,
          'x-rapidapi-host': 'api-football-v1.p.rapidapi.com'
        }
      };
    } else {
      return;
    }

    var cacheKey = 'mbappe.live.' + LIVE.provider;
    var cached = readLiveCache(cacheKey);
    if (cached) { applyLive(cached); return; }

    fetchJSON(url, opts, 6000).then(function (data) {
      var payload = LIVE.provider === 'json' ? normalizeJson(data) : normalizeApiFootball(data);
      if (!payload) { throw new Error('empty payload'); }
      payload.t = Date.now();
      if (!payload.updated) { payload.updated = new Date().toISOString().slice(0, 10); }
      store.set(cacheKey, JSON.stringify(payload));
      applyLive(payload);
    }).catch(function () {
      liveNote(tr(LIVE_TEXT.off), true);
    });
  }

  /* ---------------- 总入口 ---------------- */
  function applyAll() {
    applyStatic();
    syncLangSwitch();
    syncNav();
    renderIndex();
    renderChapterHeads();
    renderProfile();
    renderNumbers();
    renderCareer();
    renderSeasons();
    renderNational();
    renderStats();
    renderHonors();
    renderTimeline();
    renderCulture();
    renderSpirit();
    renderWall();
    renderTalk();
    mountGiscus();
    renderBars(state.chartFailed);
    syncChapters();
    ensureChart();
  }

  function init() {
    state.lang = detectLang();
    loadWall();
    buildLangSwitch();
    bindNav();
    bindChapters();
    loadChapters();
    bindHonors();
    bindWall();
    applyAll();
    fetchLiveStats();
    $('#chapterActions').hidden = false;
    document.documentElement.classList.add('chapters-ready');
    syncHash();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
