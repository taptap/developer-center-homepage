window.startDeveloperHome = function () {
  function asset(file) {
    var map = window.__HOME_ASSETS || {};
    return map[file] || file;
  }
  var cases = [
    {
      name: '心动小镇',
      label: '手机 / PC · 生活模拟',
      desc: '选择 TapTap 独家发行，没有采用传统分发渠道。围绕不同发行阶段，结合账号登录、测试招募、更新唤起、礼包和社区互动，推进曝光与玩家留存。',
      stat: '1438',
      unit: '万+',
      statLabel: 'TapTap 上线两周下载量',
      image: asset('case-1.webp'),
      icon: asset('case-icon-1.png'),
      url: 'https://www.taptap.cn/app/45213',
    },
    {
      name: 'Phigros',
      label: '节奏音游 · 手机',
      desc: '由大学生团队起步，在 TapTap 依靠玩家口碑持续更新。经过多年运营，游戏仍保持在热门榜前列。',
      image: asset('case-2.webp'),
      icon: asset('case-icon-2.png'),
      url: 'https://www.taptap.cn/app/165287',
    },
    {
      name: '泰拉瑞亚',
      label: '手机 · 沙盒冒险',
      desc: '以买断制销售游戏，平台不参与分成；定价、限时优惠、销售统计和正版验证均有相应支持。',
      image: asset('case-3.webp'),
      icon: asset('case-icon-3.png'),
      url: 'https://www.taptap.cn/app/194610',
    },
    {
      name: '原神',
      label: '手机 / PC · 开放世界冒险',
      desc: '围绕新版本用品牌专题提前预热，再结合更新唤起与上线通知带动老玩家回流，让每轮更新成为新的发行节点。',
      image: asset('case-4.webp'),
      icon: asset('case-icon-4.png'),
      url: 'https://www.taptap.cn/app/168332',
    },
    {
      name: '异环',
      label: '手机 / PC · 开放世界 RPG',
      desc: 'Windows 版本与游戏首发同步上线，打通 PC 下载流程，并通过多端曝光帮助游戏获得更多玩家。',
      image: asset('case-yihuan.jpg'),
      icon: asset('case-icon-yihuan.png'),
      url: 'https://www.taptap.cn/app/714119',
    },
    {
      name: '翡翠经营模拟器',
      label: 'TapTap 制造 · 模拟经营',
      desc: '个人开发者用 TapTap 制造从零完成游戏并发布到 TapTap。作品凭借品质持续吸引玩家，曾连续多日位居热门榜首。',
      image: asset('case-6.webp'),
      icon: asset('case-icon-6.png'),
      url: 'https://www.taptap.cn/app/860950',
    },
    {
      name: '心动的公寓',
      label: 'H5 · 模拟经营',
      desc: '个人开发者借助 AI 完成的 H5 作品，接入 TapTap 游戏服务后实现上架与变现，并积累了一批真实的早期玩家。',
      image: asset('case-5.webp'),
      icon: asset('case-icon-5.jpg'),
      url: 'https://www.taptap.cn/app/928422',
    },
  ];
  var picks = document.getElementById('picks');
  var story = document.getElementById('story');
  function paint(index) {
    var item = cases[index];
    var buttons = picks.getElementsByTagName('button');
    var i;
    for (i = 0; i < buttons.length; i++) {
      buttons[i].className = i === index ? 'pick is-on' : 'pick';
      buttons[i].setAttribute('aria-selected', i === index ? 'true' : 'false');
    }
    var stat = '';
    if (item.stat)
      stat =
        '<div class="stat"><b>' + item.stat + '</b><em>' + item.unit + '</em><span>' + item.statLabel + '</span></div>';
    story.innerHTML =
      '<div class="story__copy"><small>' +
      item.label +
      '</small><h3>' +
      item.name +
      '</h3><p>' +
      item.desc +
      '</p>' +
      stat +
      '<a href="' +
      item.url +
      '" target="_blank" rel="noopener noreferrer">在 TapTap 查看游戏</a></div>' +
      '<div class="story__photo" style="background-image:url(' +
      item.image +
      ')" role="img" aria-label="' +
      item.name +
      '"></div>';
  }
  if (picks && story) {
    var n;
    for (n = 0; n < cases.length; n++) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'pick';
      button.setAttribute('role', 'tab');
      button.setAttribute('data-index', String(n));
      button.innerHTML = '<img src="' + cases[n].icon + '" alt=""><span>' + cases[n].name + '</span>';
      button.onclick = function () {
        paint(parseInt(this.getAttribute('data-index'), 10));
      };
      picks.appendChild(button);
    }
    paint(0);
  }

  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  var shell = document.getElementById('megaShell');
  var frame = document.getElementById('megaFrame');
  var track = document.getElementById('megaTrack');
  var closeTimer = null;
  function paneById(id) {
    var panes = track.getElementsByClassName('mega-panel');
    var i;
    for (i = 0; i < panes.length; i++) {
      if (panes[i].id === 'mega-' + id) return panes[i];
    }
    return null;
  }
  function markTrigger(id) {
    var buttons = nav.getElementsByClassName('nav-trigger');
    var i;
    for (i = 0; i < buttons.length; i++) {
      if (buttons[i].tagName !== 'BUTTON') continue;
      var on = buttons[i].getAttribute('data-mega') === id;
      if (on) addNavClass(buttons[i].parentNode, 'is-open');
      else removeNavClass(buttons[i].parentNode, 'is-open');
      buttons[i].setAttribute('aria-expanded', on ? 'true' : 'false');
    }
  }
  function showMega(id, instant) {
    var panes = track.getElementsByClassName('mega-panel');
    var pane = paneById(id);
    var i;
    if (!pane) return;
    var was = shell.className.indexOf('is-on') !== -1;
    if (!was) shell.className = 'mega-shell is-on';
    for (i = 0; i < panes.length; i++) {
      if (panes[i].className.indexOf('is-active') !== -1) removeNavClass(panes[i], 'is-active');
    }
    addNavClass(pane, 'is-active');
    var x = 0;
    var tx = 0;
    var tw = pane.offsetWidth;
    var th = pane.offsetHeight;
    for (i = 0; i < panes.length; i++) {
      if (panes[i] === pane) tx = x;
      x += panes[i].offsetWidth;
    }
    if (!was || instant) {
      frame.style.webkitTransition = 'none';
      frame.style.transition = 'none';
      track.style.webkitTransition = 'none';
      track.style.transition = 'none';
    }
    frame.style.width = tw + 'px';
    frame.style.height = th + 'px';
    track.style.webkitTransform = 'translateX(' + -tx + 'px)';
    track.style.transform = 'translateX(' + -tx + 'px)';
    if (!was || instant) {
      frame.offsetWidth;
      frame.style.webkitTransition = '';
      frame.style.transition = '';
      track.style.webkitTransition = '';
      track.style.transition = '';
    }
    markTrigger(id);
    showShare(id);
    syncMegaFocus();
  }
  function syncMegaFocus() {
    if (!track) return;
    var panes = track.getElementsByClassName('mega-panel');
    var shares = document.getElementsByClassName('mega-aside');
    var open = shell.className.indexOf('is-on') !== -1;
    var i;
    var node;
    var active;
    for (i = 0; i < panes.length; i++) {
      node = panes[i];
      active = open && node.className.indexOf('is-active') !== -1;
      if (active) node.removeAttribute('inert');
      else node.setAttribute('inert', '');
    }
    for (i = 0; i < shares.length; i++) {
      node = shares[i];
      active = open && node.className.indexOf('is-on') !== -1;
      if (active) node.removeAttribute('inert');
      else node.setAttribute('inert', '');
    }
  }
  function showShare(id) {
    var share = document.getElementById('megaShare');
    var items;
    var i;
    var on;
    if (!share) return;
    items = share.getElementsByClassName('mega-aside');
    for (i = 0; i < items.length; i++) {
      on = items[i].getAttribute('data-share') === id;
      if (on) addNavClass(items[i], 'is-on');
      else removeNavClass(items[i], 'is-on');
    }
  }
  function closeShell() {
    shell.className = 'mega-shell';
    markTrigger('');
    showShare('');
    syncMegaFocus();
  }
  function scheduleClose() {
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(closeShell, 140);
  }
  function cancelClose() {
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = null;
  }

  var menuCloseTimer = 0;
  var mobileNav = null;
  function trimNavText(value) {
    return String(value || '').replace(/^\s+|\s+$/g, '');
  }
  function chevronNav(dir) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('class', 'mnav__chev');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', dir === 'left' ? 'M10.5 3.5 6 8l4.5 4.5' : 'M5.5 3.5 10 8l-4.5 4.5');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }
  function arrowNav() {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    svg.setAttribute('viewBox', '0 0 16 16');
    svg.setAttribute('class', 'mnav__chev');
    svg.setAttribute('aria-hidden', 'true');
    path.setAttribute('d', 'M5 11 L11 5 M6.5 5 H11 V9.5');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(path);
    return svg;
  }
  function navLinkByLabel(label) {
    var nodes = document.getElementsByClassName('mega-link');
    var i;
    var strong;
    for (i = 0; i < nodes.length; i++) {
      strong = nodes[i].getElementsByTagName('strong')[0];
      if (strong && trimNavText(strong.textContent) === label) return nodes[i];
    }
    return null;
  }
  function appendMobileLink(parent, anchor, seen) {
    var href = anchor.getAttribute('href');
    var strong = anchor.getElementsByTagName('strong')[0];
    var small = anchor.getElementsByTagName('small')[0];
    var title = strong ? trimNavText(strong.textContent) : trimNavText(anchor.textContent);
    if (!href || !title || seen[title]) return false;
    seen[title] = 1;
    var link = document.createElement('a');
    link.className = 'mnav__link';
    link.href = href;
    if (anchor.getAttribute('target')) {
      link.target = anchor.getAttribute('target');
      link.rel = anchor.getAttribute('rel') || 'noopener noreferrer';
    }
    var icon = anchor.getElementsByClassName('icon-regular')[0];
    var ico;
    var copy;
    var titleEl;
    var desc;
    if (icon) {
      ico = document.createElement('span');
      ico.className = 'mnav__link-ico';
      ico.setAttribute('aria-hidden', 'true');
      ico.appendChild(icon.cloneNode(true));
      link.appendChild(ico);
    }
    copy = document.createElement('span');
    copy.className = 'mnav__link-copy';
    titleEl = document.createElement('strong');
    titleEl.appendChild(document.createTextNode(title));
    copy.appendChild(titleEl);
    if (small && trimNavText(small.textContent)) {
      desc = document.createElement('small');
      desc.appendChild(document.createTextNode(trimNavText(small.textContent)));
      copy.appendChild(desc);
    }
    link.appendChild(copy);
    parent.appendChild(link);
    return true;
  }
  function fillMobileSection(view, id) {
    var src = document.getElementById('mega-' + id);
    var host = view.getElementsByClassName('mnav__groups')[0];
    var seen = {};
    var i;
    var j;
    if (!src || !host || view.getAttribute('data-ready') === '1') return;
    view.setAttribute('data-ready', '1');
    var overview = src.getElementsByClassName('mega-overview')[0];
    if (overview) {
      var lead = document.createElement('div');
      lead.className = 'mnav__group';
      if (appendMobileLink(lead, overview, seen)) host.appendChild(lead);
    }
    var cols = src.getElementsByClassName('mega-column');
    for (i = 0; i < cols.length; i++) {
      var group = document.createElement('div');
      group.className = 'mnav__group';
      var heading = cols[i].getElementsByTagName('h3')[0];
      if (heading) {
        var h3 = document.createElement('h3');
        h3.appendChild(document.createTextNode(trimNavText(heading.textContent)));
        group.appendChild(h3);
      }
      var links = cols[i].getElementsByClassName('mega-link');
      var count = 0;
      for (j = 0; j < links.length; j++) {
        if (appendMobileLink(group, links[j], seen)) count += 1;
      }
      if (count) host.appendChild(group);
    }
    var aside = src.getElementsByClassName('mega-aside')[0];
    if (!aside) {
      var share = document.getElementById('megaShare');
      var items;
      if (share) {
        items = share.getElementsByClassName('mega-aside');
        for (j = 0; j < items.length; j++) {
          if (items[j].getAttribute('data-share') === id) aside = items[j];
        }
      }
    }
    if (!aside) return;
    var extra = document.createElement('div');
    extra.className = 'mnav__group';
    var anchors = aside.getElementsByTagName('a');
    var added = 0;
    for (j = 0; j < anchors.length; j++) {
      if (appendMobileLink(extra, anchors[j], seen)) added += 1;
    }
    if (added) host.appendChild(extra);
  }
  function ensureMobileNav() {
    var mastEl;
    var stage;
    var root;
    var board;
    var rows;
    var foot;
    var cta;
    var consoleBtn;
    var docs;
    var overviewIcon;
    var featured;
    var sections;
    var i;
    var source;
    var small;
    var trigger;
    var row;
    var label;
    var view;
    var back;
    var title;
    var groups;
    if (mobileNav) return mobileNav;
    mastEl = document.getElementById('mast');
    mobileNav = document.createElement('div');
    mobileNav.className = 'mnav';
    mobileNav.id = 'mnav';
    mobileNav.setAttribute('role', 'dialog');
    mobileNav.setAttribute('aria-modal', 'true');
    mobileNav.setAttribute('aria-label', '菜单');
    mobileNav.setAttribute('aria-hidden', 'true');
    stage = document.createElement('div');
    stage.className = 'mnav__stage';
    root = document.createElement('div');
    root.className = 'mnav__view';
    root.setAttribute('data-view', 'root');
    docs = mastEl.getElementsByClassName('docs-direct')[0];
    rows = document.createElement('div');
    rows.className = 'mnav__rows';
    sections = [
      ['products', 'trigger-products'],
      ['developers', 'trigger-developers'],
      ['business', 'trigger-business'],
    ];
    stage.appendChild(root);
    for (i = 0; i < sections.length; i++) {
      trigger = document.getElementById(sections[i][1]);
      row = document.createElement('button');
      row.type = 'button';
      row.className = 'mnav__row';
      row.setAttribute('data-view', sections[i][0]);
      label = document.createElement('span');
      label.appendChild(document.createTextNode(trigger ? trimNavText(trigger.textContent) : ''));
      row.appendChild(label);
      row.appendChild(chevronNav('right'));
      row.onclick = function () {
        showMobileView(this.getAttribute('data-view'), false, false);
      };
      rows.appendChild(row);
      view = document.createElement('div');
      view.className = 'mnav__view';
      view.setAttribute('data-view', sections[i][0]);
      view.setAttribute('data-title', trigger ? trimNavText(trigger.textContent) : '');
      groups = document.createElement('div');
      groups.className = 'mnav__groups';
      view.appendChild(groups);
      stage.appendChild(view);
    }
    if (docs) {
      row = document.createElement('a');
      row.className = 'mnav__row';
      row.href = docs.getAttribute('href');
      label = document.createElement('span');
      label.appendChild(document.createTextNode('文档中心'));
      row.appendChild(label);
      row.appendChild(arrowNav());
      rows.appendChild(row);
    }
    root.appendChild(rows);
    foot = document.createElement('div');
    foot.className = 'mnav__foot';
    cta = document.createElement('a');
    cta.className = 'btn btn--navy';
    consoleBtn = mastEl.getElementsByClassName('btn')[0];
    cta.href = consoleBtn ? consoleBtn.getAttribute('href') : '#';
    cta.appendChild(document.createTextNode('进入控制台'));
    foot.appendChild(cta);
    var sub = document.createElement('div');
    var subBack = document.createElement('button');
    var subTitle = document.createElement('div');
    sub.className = 'mnav__subhead';
    sub.id = 'mnavSubhead';
    sub.setAttribute('aria-hidden', 'true');
    subBack.type = 'button';
    subBack.className = 'mnav__subback';
    subBack.setAttribute('aria-label', '返回');
    subBack.appendChild(chevronNav('left'));
    subBack.onclick = function () {
      showMobileView('root', true, false);
    };
    subTitle.className = 'mnav__subtitle';
    subTitle.id = 'mnavSubTitle';
    sub.appendChild(subBack);
    sub.appendChild(subTitle);
    mobileNav.appendChild(stage);
    mobileNav.appendChild(foot);
    document.body.appendChild(sub);
    document.body.appendChild(mobileNav);
    mobileNav.addEventListener('click', function (event) {
      var node = event.target;
      while (node && node !== mobileNav && node.tagName !== 'A') node = node.parentNode;
      if (!node || node === mobileNav || node.tagName !== 'A') return;
      closeMobileNav(true);
    });
    return mobileNav;
  }
  function showMobileView(name, back, rise) {
    var navEl = ensureMobileNav();
    var views = navEl.getElementsByClassName('mnav__view');
    var stage = navEl.getElementsByClassName('mnav__stage')[0];
    var mastEl = document.getElementById('mast');
    var sub = document.getElementById('mnavSubhead');
    var subTitle = document.getElementById('mnavSubTitle');
    var active = null;
    var i;
    if (rise) navEl.classList.add('is-rise');
    else navEl.classList.remove('is-rise');
    for (i = 0; i < views.length; i++) {
      views[i].classList.remove('is-active');
      views[i].classList.remove('is-back');
      if (views[i].getAttribute('data-view') !== name) continue;
      if (name !== 'root') fillMobileSection(views[i], name);
      views[i].classList.add('is-active');
      if (back) views[i].classList.add('is-back');
      active = views[i];
    }
    if (stage) stage.scrollTop = 0;
    if (name === 'root') {
      removeNavClass(mastEl, 'is-sub');
      if (sub) {
        sub.classList.remove('is-on');
        sub.setAttribute('aria-hidden', 'true');
      }
    } else {
      addNavClass(mastEl, 'is-sub');
      if (sub) {
        sub.classList.add('is-on');
        sub.setAttribute('aria-hidden', 'false');
        sub.style.height = mastEl ? mastEl.offsetHeight + 'px' : '56px';
      }
      if (subTitle && active) subTitle.textContent = active.getAttribute('data-title') || '';
    }
  }
  function placeMobileNav() {
    var mastEl = document.getElementById('mast');
    if (!mobileNav || !mastEl) return;
    mobileNav.style.top = mastEl.offsetHeight + 'px';
    var sub = document.getElementById('mnavSubhead');
    if (sub) sub.style.height = mastEl.offsetHeight + 'px';
  }
  function syncMobileTheme() {
    if (!mobileNav) return;
    mobileNav.classList.remove('is-dark');
  }
  function finishMobileClose() {
    var mastEl = document.getElementById('mast');
    var home = document.querySelector('.home');
    menuCloseTimer = 0;
    if (mobileNav) {
      mobileNav.classList.remove('is-shown');
      mobileNav.classList.remove('is-shut');
      mobileNav.classList.remove('is-rise');
      mobileNav.setAttribute('aria-hidden', 'true');
    }
    removeNavClass(mastEl, 'is-menu');
    removeNavClass(mastEl, 'is-closing');
    if (mobileNav) showMobileView('root', false, false);
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', '打开菜单');
    if (home) home.style.overflow = '';
  }
  function closeMobileNav(instant) {
    var mastEl = document.getElementById('mast');
    var reduce = false;
    if (!mastEl || mastEl.className.indexOf('is-menu') === -1) return;
    if (window.matchMedia) reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (instant || reduce) {
      if (menuCloseTimer) window.clearTimeout(menuCloseTimer);
      finishMobileClose();
      return;
    }
    if (mobileNav) mobileNav.classList.add('is-shut');
    addNavClass(mastEl, 'is-closing');
    if (menuCloseTimer) window.clearTimeout(menuCloseTimer);
    menuCloseTimer = window.setTimeout(finishMobileClose, 460);
  }
  function openMobileNav() {
    var mastEl = document.getElementById('mast');
    var home = document.querySelector('.home');
    if (menuCloseTimer) {
      window.clearTimeout(menuCloseTimer);
      menuCloseTimer = 0;
    }
    syncMast();
    closeShell();
    ensureMobileNav();
    showMobileView('root', false, true);
    syncMobileTheme();
    addNavClass(mastEl, 'is-menu');
    removeNavClass(mastEl, 'is-closing');
    placeMobileNav();
    mobileNav.classList.remove('is-shut');
    mobileNav.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', '关闭菜单');
    if (home) home.style.overflow = 'hidden';
    mobileNav.offsetHeight;
    mobileNav.classList.add('is-shown');
  }
  burger.onclick = function () {
    var mastEl = document.getElementById('mast');
    if (window.innerWidth > 768) return;
    if (mastEl && mastEl.className.indexOf('is-menu') !== -1) closeMobileNav(false);
    else openMobileNav();
  };
  document.addEventListener('keydown', function (event) {
    var key = event.keyCode || event.which;
    if (key !== 27) return;
    closeMobileNav(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 768) closeMobileNav(true);
    else {
      closeShell();
      placeMobileNav();
    }
  });

  var groups = nav.getElementsByClassName('nav-group');
  var gi;
  for (gi = 0; gi < groups.length; gi++) {
    (function (group) {
      var trigger = group.getElementsByClassName('nav-trigger')[0];
      if (!trigger || trigger.tagName !== 'BUTTON') return;
      trigger.onmouseenter = function () {
        if (window.innerWidth <= 768) return;
        cancelClose();
        showMega(trigger.getAttribute('data-mega'), false);
      };
      trigger.onmouseleave = function () {
        if (window.innerWidth <= 768) return;
        scheduleClose();
      };
      trigger.onclick = function () {
        var open = group.className.indexOf('is-open') !== -1 && shell.className.indexOf('is-on') !== -1;
        if (window.innerWidth > 768) {
          if (open) closeShell();
          else {
            cancelClose();
            showMega(trigger.getAttribute('data-mega'), false);
          }
          return;
        }
        var all = nav.getElementsByClassName('nav-group');
        var k;
        var b;
        for (k = 0; k < all.length; k++) {
          all[k].className = 'nav-group';
          b = all[k].getElementsByClassName('nav-trigger')[0];
          if (b && b.tagName === 'BUTTON') b.setAttribute('aria-expanded', 'false');
        }
        if (!open) {
          group.className = 'nav-group is-open';
          trigger.setAttribute('aria-expanded', 'true');
          showMega(trigger.getAttribute('data-mega'), true);
        } else {
          closeShell();
        }
      };
    })(groups[gi]);
  }

  function navGroupOf(node) {
    while (node && node !== nav) {
      if (node.className && String(node.className).indexOf('nav-group') !== -1) return node;
      node = node.parentNode;
    }
    return null;
  }
  function addNavClass(el, name) {
    if (!el || String(el.className).indexOf(name) !== -1) return;
    el.className += (el.className ? ' ' : '') + name;
  }
  function removeNavClass(el, name) {
    if (!el) return;
    var parts = String(el.className).split(' ');
    var next = [];
    var i;
    for (i = 0; i < parts.length; i++) if (parts[i] && parts[i] !== name) next.push(parts[i]);
    el.className = next.join(' ');
  }
  function suppressGroup(group) {
    addNavClass(group, 'is-suppress');
    var active = document.activeElement;
    if (active && active.blur && nav.contains && nav.contains(active)) active.blur();
  }
  var leaveGroups = nav.getElementsByClassName('nav-group');
  var lg;
  for (lg = 0; lg < leaveGroups.length; lg++) {
    leaveGroups[lg].onmouseleave = function () {
      removeNavClass(this, 'is-suppress');
    };
  }
  nav.onmousedown = function () {
    nav.setAttribute('data-pointer', '1');
  };
  nav.onclick = function (event) {
    var node = event.target;
    while (node && node !== nav && node.tagName !== 'A') node = node.parentNode;
    if (!node || node === nav || node.tagName !== 'A' || !node.getAttribute('href')) return;
    window.setTimeout(closeShell, 0);
  };
  document.addEventListener(
    'mousedown',
    function () {
      document.documentElement.className = document.documentElement.className
        .replace(' is-keyboard', '')
        .replace('is-keyboard', '');
    },
    true,
  );
  document.addEventListener(
    'keydown',
    function (event) {
      var key = event.keyCode || event.which;
      if (key !== 9) return;
      if (document.documentElement.className.indexOf('is-keyboard') === -1) {
        document.documentElement.className += (document.documentElement.className ? ' ' : '') + 'is-keyboard';
      }
    },
    true,
  );
  shell.onmouseenter = function () {
    if (window.innerWidth <= 768) return;
    cancelClose();
  };
  shell.onmouseleave = function () {
    if (window.innerWidth <= 768) return;
    scheduleClose();
  };
  shell.onclick = function (event) {
    var node = event.target;
    while (node && node !== shell && node.tagName !== 'A') node = node.parentNode;
    if (!node || node === shell || node.tagName !== 'A' || !node.getAttribute('href')) return;
    window.setTimeout(closeShell, 0);
  };
  nav.addEventListener('keydown', function () {
    nav.removeAttribute('data-pointer');
  });

  var mast = document.getElementById('mast');
  function mastNight(raised) {
    if (!mast) return;
    var night = false;
    if (raised && document.querySelector('.dc.dc--night')) {
      var capsule = mast.getElementsByClassName('mast__inner')[0] || mast;
      var box = capsule.getBoundingClientRect();
      var mid = box.top + box.height / 2;
      var card = document.getElementById('skill');
      var system = document.getElementById('system');
      var showcase = document.getElementById('showcase');
      var finale = document.querySelector('.finale');
      if (card && card.getBoundingClientRect().top > 0) night = true;
      if (system && showcase && mid >= system.getBoundingClientRect().top && mid < showcase.getBoundingClientRect().top)
        night = true;
      if (finale && mid >= finale.getBoundingClientRect().top) night = true;
    }
    if (night) addNavClass(mast, 'is-night');
    else removeNavClass(mast, 'is-night');
  }
  function syncMast() {
    if (!mast) return;
    var scroller = document.querySelector('.home');
    var raised = (scroller ? scroller.scrollTop : window.pageYOffset) > 20;
    if (raised) addNavClass(mast, 'is-raised');
    else removeNavClass(mast, 'is-raised');
    mastNight(raised);
  }
  (document.querySelector('.home') || window).addEventListener('scroll', syncMast);
  window.addEventListener('resize', syncMast);
  var dcRoot = document.querySelector('.dc');
  if (dcRoot && window.MutationObserver) {
    new MutationObserver(syncMast).observe(dcRoot, { attributes: true, attributeFilter: ['class'] });
  }
  if (window.requestAnimationFrame) window.requestAnimationFrame(syncMast);
  else syncMast();

  var contact = document.getElementById('contact');
  var contactBtn = document.getElementById('contactBtn');
  contactBtn.onclick = function (event) {
    event.stopPropagation();
    var open = contact.className.indexOf('is-open') !== -1;
    contact.className = open ? 'contact' : 'contact is-open';
    contactBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
  };
  document.addEventListener('click', function (event) {
    var node = event.target;
    if (contact.contains && contact.contains(node)) return;
    contact.className = 'contact';
    contactBtn.setAttribute('aria-expanded', 'false');
  });

  var tabButtons = document.querySelectorAll('.browser__tabs button');
  var views = document.querySelectorAll('.browser__view');
  var currentPane = 'manage';
  var leaveTimer = 0;
  function showPane(name) {
    var i;
    if (!name || name === currentPane) return;
    window.clearTimeout(leaveTimer);
    for (i = 0; i < tabButtons.length; i++) {
      var on = tabButtons[i].getAttribute('data-pane') === name;
      tabButtons[i].className = on ? 'is-on' : '';
      tabButtons[i].setAttribute('aria-selected', on ? 'true' : 'false');
      tabButtons[i].setAttribute('tabindex', on ? '0' : '-1');
    }
    for (i = 0; i < views.length; i++) {
      var view = views[i];
      if (view.getAttribute('data-pane') === name) {
        view.className = 'browser__view is-on is-enter';
        view.setAttribute('aria-hidden', 'false');
      } else if (view.getAttribute('data-pane') === currentPane) {
        view.className = 'browser__view is-leave';
        view.setAttribute('aria-hidden', 'true');
      } else {
        view.className = 'browser__view';
        view.setAttribute('aria-hidden', 'true');
      }
    }
    currentPane = name;
    var browser = document.querySelector('.browser');
    if (browser && browser.classList) {
      if (name === 'manage') browser.classList.add('is-manage');
      else browser.classList.remove('is-manage');
    }
    leaveTimer = window.setTimeout(function () {
      var j;
      for (j = 0; j < views.length; j++) {
        if (views[j].className.indexOf('is-leave') !== -1) views[j].className = 'browser__view';
        else if (views[j].className.indexOf('is-enter') !== -1) views[j].className = 'browser__view is-on';
      }
    }, 480);
  }
  var t;
  for (t = 0; t < tabButtons.length; t++) {
    tabButtons[t].onclick = function () {
      showPane(this.getAttribute('data-pane'));
      armAuto();
    };
    tabButtons[t].onkeydown = function (event) {
      var key = event.keyCode || event.which;
      var buttons = document.querySelectorAll('.browser__tabs button');
      var idx = 0;
      var i;
      var next = -1;
      for (i = 0; i < buttons.length; i++) if (buttons[i] === this) idx = i;
      if (key === 39) next = (idx + 1) % buttons.length;
      else if (key === 37) next = (idx - 1 + buttons.length) % buttons.length;
      else if (key === 36) next = 0;
      else if (key === 35) next = buttons.length - 1;
      else return;
      event.preventDefault();
      buttons[next].focus();
      showPane(buttons[next].getAttribute('data-pane'));
      armAuto();
    };
  }
  var autoTimer = 0;
  var autoPaused = false;
  var autoStarted = false;
  var browserSlot = document.getElementById('browserSlot');
  function armAuto() {
    window.clearInterval(autoTimer);
    autoTimer = 0;
    if (!autoStarted) return;
    autoTimer = window.setInterval(function () {
      if (autoPaused) return;
      if (currentPane !== 'manage') showPane('manage');
    }, 5000);
  }
  function browserMid() {
    if (!browserSlot || !browserSlot.getBoundingClientRect) return null;
    var rect = browserSlot.getBoundingClientRect();
    if (!rect || !rect.height) return null;
    return rect.top + rect.height / 2;
  }
  var lastBrowserMid = browserMid();
  function maybeStartAuto() {
    if (autoStarted) return;
    var mid = browserMid();
    var viewH = window.innerHeight || document.documentElement.clientHeight || 0;
    if (mid === null || !viewH) return;
    var center = viewH / 2;
    var tolerance = viewH * 0.12;
    if (tolerance < 72) tolerance = 72;
    var inBand = Math.abs(mid - center) <= tolerance;
    var crossed = lastBrowserMid !== null && (lastBrowserMid - center) * (mid - center) <= 0;
    lastBrowserMid = mid;
    if (!inBand && !crossed) return;
    autoStarted = true;
    armAuto();
  }
  if (browserSlot) {
    browserSlot.onmouseenter = function () {
      autoPaused = true;
    };
    browserSlot.onmouseleave = function () {
      autoPaused = false;
      armAuto();
    };
    browserSlot.addEventListener('focusin', function () {
      autoPaused = true;
    });
    browserSlot.addEventListener('focusout', function () {
      autoPaused = false;
      armAuto();
    });
  }
  (document.querySelector('.home') || window).addEventListener('scroll', maybeStartAuto);

  var promptBox = document.getElementById('promptBox');
  var promptText = promptBox ? promptBox.textContent : '';
  var copyBtn = document.getElementById('copyPrompt');
  var copyStatus = document.getElementById('copyStatus');
  var copyPlain = document.getElementById('copyPromptPlain');
  var copyPlainLabel = copyPlain ? copyPlain.querySelector('.hero-copy__label') : null;
  var copyPlainDefault = copyPlainLabel ? copyPlainLabel.textContent : '复制 Prompt';
  var copyTimer = 0;
  var tipTimer = 0;
  var copyPlainTimer = 0;
  function setPlainCopied(ok) {
    if (!copyPlain) return;
    window.clearTimeout(copyPlainTimer);
    if (copyPlainLabel) copyPlainLabel.textContent = ok ? '已复制' : '复制失败';
    if (ok) copyPlain.classList.add('is-copied');
    else copyPlain.classList.remove('is-copied');
    copyPlainTimer = window.setTimeout(function () {
      copyPlain.classList.remove('is-copied');
      if (copyPlainLabel) copyPlainLabel.textContent = copyPlainDefault;
    }, 1600);
  }
  var viewBtn = document.getElementById('viewPrompt');
  var copyToast = document.getElementById('copyToast');
  var copyToastTimer = 0;
  var copyToastHideTimer = 0;
  function showCopyToast() {
    if (!copyToast) copyToast = document.getElementById('copyToast');
    if (!copyToast) return;
    window.clearTimeout(copyToastTimer);
    window.clearTimeout(copyToastHideTimer);
    copyToast.classList.remove('is-in');
    copyToast.classList.remove('is-out');
    void copyToast.offsetWidth;
    copyToast.classList.add('is-in');
    copyToastTimer = window.setTimeout(function () {
      copyToast.classList.remove('is-in');
      copyToast.classList.add('is-out');
      copyToastHideTimer = window.setTimeout(function () {
        copyToast.classList.remove('is-out');
      }, 320);
    }, 2420);
  }
  function copyPrompt() {
    function done(ok) {
      if (ok) showCopyToast();
      if (!copyBtn && !copyPlain) return;
      window.clearTimeout(copyTimer);
      window.clearTimeout(tipTimer);
      if (!ok) {
        if (copyBtn) {
          copyBtn.classList.remove('is-copied');
          copyBtn.classList.add('is-apart');
        }
        if (copyStatus) copyStatus.textContent = '复制失败';
        setPlainCopied(false);
        return;
      }
      var apart = copyBtn.classList.contains('is-apart');
      copyBtn.classList.remove('is-apart');
      if (copyStatus) copyStatus.textContent = '已复制 Prompt';
      setPlainCopied(true);
      if (apart) {
        copyBtn.classList.remove('is-copied');
        var wait = 420;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) wait = 0;
        tipTimer = window.setTimeout(function () {
          if (!copyBtn.classList.contains('is-apart')) copyBtn.classList.add('is-copied');
        }, wait);
      }
      copyTimer = window.setTimeout(function () {
        copyBtn.classList.remove('is-copied');
        copyBtn.classList.add('is-apart');
        if (copyStatus) copyStatus.textContent = '';
      }, 3600);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(promptText).then(
        function () {
          done(true);
        },
        function () {
          done(false);
        },
      );
      return;
    }
    var ta = document.createElement('textarea');
    ta.value = promptText;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '0';
    ta.style.top = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {}
    ta.parentNode.removeChild(ta);
    done(ok);
  }
  if (copyBtn) copyBtn.onclick = copyPrompt;
  if (copyPlain) copyPlain.onclick = copyPrompt;
  document.addEventListener('click', function (event) {
    var node = event.target;
    if (node && node.closest) node = node.closest('#copyPromptStudio');
    if (!node) return;
    copyPrompt();
  });
  var ideaBtns = document.querySelectorAll("[data-action='preview-idea']");
  var ib;
  for (ib = 0; ib < ideaBtns.length; ib++) {
    ideaBtns[ib].onclick = function () {
      var button = this;
      var label = button.textContent;
      function done(ok) {
        button.textContent = ok ? '已复制' : label;
        if (ok)
          window.setTimeout(function () {
            button.textContent = label;
          }, 1600);
      }
      if (!promptText) {
        done(false);
        return;
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(promptText).then(
          function () {
            done(true);
          },
          function () {
            done(false);
          },
        );
        return;
      }
      var ta = document.createElement('textarea');
      ta.value = promptText;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '0';
      ta.style.top = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (err) {}
      ta.parentNode.removeChild(ta);
      done(ok);
    };
  }
  if (viewBtn)
    viewBtn.onclick = function () {
      if (!promptBox) return;
      if (promptBox.hasAttribute('hidden')) promptBox.removeAttribute('hidden');
      else promptBox.setAttribute('hidden', '');
    };

  function bindWireLift() {
    var nodes = document.querySelectorAll('.flow-node--side');
    var all = document.querySelectorAll('.flow__wires path');
    var curves = [];
    var i;
    for (i = 0; i < all.length; i++) {
      var raw = all[i].getAttribute('d') || '';
      if (raw.indexOf(' C ') !== -1) curves.push(all[i]);
    }
    if (!nodes.length || curves.length < nodes.length * 2) return;
    var lift = 8;
    var dur = 280;
    var bases = [];
    for (i = 0; i < curves.length; i++) {
      var found = (curves[i].getAttribute('d') || '').match(/-?\d+(?:\.\d+)?/g) || [];
      var parsed = [];
      var n;
      for (n = 0; n < found.length; n++) parsed.push(parseFloat(found[n]));
      bases.push(parsed);
    }
    var jobs = [];
    function tileOf(node) {
      var spans = node.getElementsByTagName('span');
      var s;
      for (s = 0; s < spans.length; s++) {
        if (spans[s].className.indexOf('flow-tile') !== -1) return spans[s];
      }
      return null;
    }
    function apply(index, amount) {
      var pair = [index * 2, index * 2 + 1];
      var p;
      for (p = 0; p < pair.length; p++) {
        var src = bases[pair[p]];
        var y2 = src[5] - lift * amount;
        var yEnd = src[7] - lift * amount;
        curves[pair[p]].setAttribute(
          'd',
          'M ' +
            src[0] +
            ' ' +
            src[1] +
            ' C ' +
            src[2] +
            ' ' +
            src[3] +
            ', ' +
            src[4] +
            ' ' +
            y2 +
            ', ' +
            src[6] +
            ' ' +
            yEnd,
        );
      }
      var tile = tileOf(nodes[index]);
      if (!tile) return;
      var transform = 'translateY(' + -lift * amount + 'px) scale(' + (1 + 0.1 * amount) + ')';
      tile.style.webkitTransform = transform;
      tile.style.transform = transform;
      tile.style.boxShadow = '0 ' + 8 * amount + 'px ' + 18 * amount + 'px rgba(0,0,0,' + 0.1 * amount + ')';
    }
    function run(index, target) {
      var job = jobs[index];
      if (!job) job = jobs[index] = { value: 0, id: 0 };
      if (job.id) cancelAnimationFrame(job.id);
      var from = job.value;
      var start = 0;
      function step(ts) {
        if (!start) start = ts;
        var t = (ts - start) / dur;
        if (t < 0) t = 0;
        if (t > 1) t = 1;
        var eased = 1 - Math.pow(1 - t, 3);
        job.value = from + (target - from) * eased;
        apply(index, job.value);
        if (t < 1) job.id = requestAnimationFrame(step);
        else job.id = 0;
      }
      job.id = requestAnimationFrame(step);
    }
    for (i = 0; i < nodes.length; i++) {
      (function (index, node) {
        node.onmouseenter = function () {
          run(index, 1);
        };
        node.onmouseleave = function () {
          run(index, 0);
        };
      })(i, nodes[i]);
    }
  }
  bindWireLift();
  window.bindDeveloperFlowLift = bindWireLift;

  function bindHeroWires() {
    var hero = document.querySelector('.hero');
    var svg = document.querySelector('.hero-wires');
    if (!hero || !svg) return;
    var leftPath = svg.querySelector("[data-wire='left']");
    var rightPath = svg.querySelector("[data-wire='right']");
    var last = '';
    function round(n) {
      return Math.round(n * 10) / 10;
    }
    function anchor(name) {
      var node = document.querySelector("[data-wire-anchor='" + name + "']");
      if (!node || !node.getBoundingClientRect) return null;
      var rect = node.getBoundingClientRect();
      if (rect.width < 0.5 && rect.height < 0.5) return null;
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }
    function nub(selector, edge) {
      var node = document.querySelector(selector);
      if (!node) return null;
      var rect = node.getBoundingClientRect();
      return { x: edge === 'left' ? rect.left : rect.right, y: rect.top + rect.height / 2 };
    }
    function local(pt) {
      var rect = hero.getBoundingClientRect();
      return { x: pt.x - rect.left, y: pt.y - rect.top };
    }
    function curve(from, to) {
      var dx = to.x - from.x;
      var sag = 120;
      var c1x = from.x + dx * 0.46;
      var c1y = to.y + sag * 0.35;
      var c2x = to.x - dx * 0.12;
      var c2y = to.y + sag;
      return (
        'M ' +
        round(from.x) +
        ' ' +
        round(from.y) +
        ' C ' +
        round(c1x) +
        ' ' +
        round(c1y) +
        ', ' +
        round(c2x) +
        ' ' +
        round(c2y) +
        ', ' +
        round(to.x) +
        ' ' +
        round(to.y)
      );
    }
    function curveLeft(from, to) {
      var dx = to.x - from.x;
      var dy = to.y - from.y;
      var c1x = from.x + dx * 0.46;
      var c1y = from.y + dy * 0.62;
      var c2x = to.x - dx * 0.42;
      var c2y = to.y;
      return (
        'M ' +
        round(from.x) +
        ' ' +
        round(from.y) +
        ' C ' +
        round(c1x) +
        ' ' +
        round(c1y) +
        ', ' +
        round(c2x) +
        ' ' +
        round(c2y) +
        ', ' +
        round(to.x) +
        ' ' +
        round(to.y)
      );
    }
    function frame() {
      var w = hero.clientWidth;
      var h = hero.clientHeight;
      var leftFrom = anchor('left');
      var rightFrom = anchor('right');
      var leftTo = nub('.plug__head', 'left');
      var rightTo = nub('.plug__socket', 'right');
      if (leftFrom && rightFrom && leftTo && rightTo && w && h) {
        var a = local(leftFrom);
        var b = local(leftTo);
        var c = local(rightFrom);
        var d = local(rightTo);
        var key =
          w +
          'x' +
          h +
          '|' +
          round(a.x) +
          ',' +
          round(a.y) +
          ',' +
          round(b.x) +
          ',' +
          round(b.y) +
          ',' +
          round(c.x) +
          ',' +
          round(c.y) +
          ',' +
          round(d.x) +
          ',' +
          round(d.y);
        if (key !== last) {
          svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
          leftPath.setAttribute('d', curveLeft(a, b));
          rightPath.setAttribute('d', curveLeft(c, d));
          last = key;
        }
      }
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }
  bindHeroWires();

  function bindStudioWires() {
    var hero = document.querySelector('.hero');
    var svg = document.querySelector('.studio-wires');
    if (!hero || !svg) return;
    var leftPath = svg.querySelector("[data-studio-wire='left']");
    var rightPath = svg.querySelector("[data-studio-wire='right']");
    var downPath = svg.querySelector("[data-studio-wire='down']");
    var leftBeam = svg.querySelector("[data-studio-beam='left']");
    var rightBeam = svg.querySelector("[data-studio-beam='right']");
    var downBeam = svg.querySelector("[data-studio-beam='down']");
    var last = '';
    function round(n) {
      return Math.round(n * 10) / 10;
    }
    function local(rect, x, y) {
      var heroRect = hero.getBoundingClientRect();
      return { x: x - heroRect.left, y: y - heroRect.top };
    }
    function placeInHero(el) {
      var x = 0;
      var y = 0;
      var node = el;
      while (node && node !== hero) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent;
      }
      return {
        left: x,
        top: y,
        width: el.offsetWidth,
        height: el.offsetHeight,
        bottom: y + el.offsetHeight,
      };
    }
    function frame() {
      if (!hero.classList.contains('hero--studio')) {
        window.requestAnimationFrame(frame);
        return;
      }
      var leftAnchor = document.querySelector("[data-wire-anchor='left']");
      var rightAnchor = document.querySelector("[data-wire-anchor='right']");
      var choices = document.querySelectorAll('.studio-choice');
      var leftTile = choices[0] ? choices[0].querySelector('.studio-tile') : null;
      var rightTile = choices[1] ? choices[1].querySelector('.studio-tile') : null;
      var button = document.querySelector('.studio-launch');
      if (!leftAnchor || !rightAnchor || !leftTile || !rightTile || !button) {
        window.requestAnimationFrame(frame);
        return;
      }
      var leftFrom = leftAnchor.getBoundingClientRect();
      var rightFrom = rightAnchor.getBoundingClientRect();
      var leftBox = leftTile.getBoundingClientRect();
      var rightBox = rightTile.getBoundingClientRect();
      var buttonBox = button.getBoundingClientRect();
      var a = local(leftFrom, leftFrom.left, leftFrom.top + leftFrom.height / 2);
      var b = local(leftBox, leftBox.left + leftBox.width / 2, leftBox.top + leftBox.height / 2);
      var c = local(buttonBox, buttonBox.left + 18, buttonBox.top + buttonBox.height / 2);
      var d = local(rightFrom, rightFrom.right, rightFrom.top + rightFrom.height / 2);
      var e = local(rightBox, rightBox.left + rightBox.width / 2, rightBox.top + rightBox.height / 2);
      var f = local(buttonBox, buttonBox.right - 18, buttonBox.top + buttonBox.height / 2);
      var endKey = '';
      if (hero.classList.contains('hero--board') && hero.classList.contains('hero--night')) {
        var cardNow = document.querySelector('.prompt-deck__card');
        var headNow = document.querySelector('#publish h2');
        if (cardNow && headNow) {
          var cardNowBox = placeInHero(cardNow);
          var headNowBox = placeInHero(headNow);
          endKey =
            '|' +
            round(cardNowBox.bottom) +
            ',' +
            round(headNowBox.top) +
            ',' +
            round(cardNowBox.left + cardNowBox.width / 2);
        }
      }
      var key =
        [a, b, c, d, e, f]
          .map(function (pt) {
            return round(pt.x) + ',' + round(pt.y);
          })
          .join('|') + endKey;
      var viewBox = '0 0 ' + hero.clientWidth + ' ' + hero.clientHeight;
      if (svg.getAttribute('viewBox') !== viewBox) svg.setAttribute('viewBox', viewBox);
      if (key !== last) {
        if (hero.classList.contains('hero--board')) {
          var boardY = b.y;
          var leftFig = document.querySelector('.hl-fig--left');
          var rightFig = document.querySelector('.hl-fig--right');
          var services = document.querySelector('.prompt-deck__card') || document.querySelector('.studio-services ul');
          var leftEdge = leftFig ? leftFig.getBoundingClientRect() : leftFrom;
          var rightEdge = rightFig ? rightFig.getBoundingClientRect() : rightFrom;
          var tileMid = leftBox.top + leftBox.height / 2;
          function inkX(fig, side) {
            var svg = fig.querySelector('svg');
            var ctm = svg && svg.getScreenCTM();
            if (!ctm) return null;
            var edge = side === 'right' ? -Infinity : Infinity;
            var nodes = svg.querySelectorAll('path,ellipse,circle');
            var i;
            for (i = 0; i < nodes.length; i++) {
              var node = nodes[i];
              if (node.style.strokeWidth === '1.5') continue;
              var b = node.getBBox();
              if (!b.width && !b.height) continue;
              var p1 = new DOMPoint(b.x, b.y).matrixTransform(ctm);
              var p2 = new DOMPoint(b.x + b.width, b.y + b.height).matrixTransform(ctm);
              var minX = Math.min(p1.x, p2.x);
              var maxX = Math.max(p1.x, p2.x);
              if (!isFinite(minX) || !isFinite(maxX)) continue;
              if (side === 'right' && maxX > edge) edge = maxX;
              if (side === 'left' && minX < edge) edge = minX;
            }
            return isFinite(edge) ? edge : null;
          }
          var leftInk = leftFig ? inkX(leftFig, 'right') : leftEdge.right;
          var rightInk = rightFig ? inkX(rightFig, 'left') : rightEdge.left;
          var leftOuter = typeof leftInk === 'number' && isFinite(leftInk) ? leftInk + 14 : null;
          var rightOuter = typeof rightInk === 'number' && isFinite(rightInk) ? rightInk - 14 : null;
          if (leftOuter === null || rightOuter === null) {
            leftPath.setAttribute('d', '');
            rightPath.setAttribute('d', '');
            if (leftBeam) leftBeam.setAttribute('d', '');
            if (rightBeam) rightBeam.setAttribute('d', '');
          } else {
            var fromLeft = local(leftEdge, leftOuter, tileMid);
            var toLeft = local(leftBox, leftBox.left, tileMid);
            var fromRight = local(rightBox, rightBox.right, tileMid);
            var toRight = local(rightEdge, rightOuter, tileMid);
            leftPath.setAttribute(
              'd',
              'M ' + round(fromLeft.x) + ' ' + round(fromLeft.y) + ' L ' + round(toLeft.x) + ' ' + round(toLeft.y),
            );
            rightPath.setAttribute(
              'd',
              'M ' + round(fromRight.x) + ' ' + round(fromRight.y) + ' L ' + round(toRight.x) + ' ' + round(toRight.y),
            );
            if (leftBeam)
              leftBeam.setAttribute(
                'd',
                'M ' + round(fromLeft.x) + ' ' + round(fromLeft.y) + ' L ' + round(toLeft.x) + ' ' + round(toLeft.y),
              );
            if (rightBeam)
              rightBeam.setAttribute(
                'd',
                'M ' +
                  round(toRight.x) +
                  ' ' +
                  round(toRight.y) +
                  ' L ' +
                  round(fromRight.x) +
                  ' ' +
                  round(fromRight.y),
              );
          }
          if (downPath && services) {
            var servicesBox = services.getBoundingClientRect();
            var times = document.querySelector('.studio-times');
            var timesBox = times ? times.getBoundingClientRect() : buttonBox;
            var downFrom = local(timesBox, timesBox.left + timesBox.width / 2, timesBox.bottom + 24);
            var downTo = local(servicesBox, servicesBox.left + servicesBox.width / 2, servicesBox.top);
            var extendSvg = document.querySelector('.studio-wires--extend');
            var extendPath = extendSvg && extendSvg.querySelector("[data-studio-wire='down-extend']");
            var extendBeam = extendSvg && extendSvg.querySelector("[data-studio-beam='down-extend']");
            var endHalo = extendSvg && extendSvg.querySelector("[data-studio-end='halo']");
            var endCore = extendSvg && extendSvg.querySelector("[data-studio-end='core']");
            if (hero.classList.contains('hero--night')) {
              var heading = document.querySelector('#publish h2');
              if (heading && extendSvg) {
                var cardPlace = placeInHero(services);
                var headPlace = placeInHero(heading);
                var endY = cardPlace.bottom + (headPlace.top - cardPlace.bottom) * 0.42;
                var outFrom = { x: cardPlace.left + cardPlace.width / 2, y: cardPlace.bottom - 1 };
                var endPt = { x: cardPlace.left + cardPlace.width / 2, y: endY };
                var outD =
                  'M ' + round(outFrom.x) + ' ' + round(outFrom.y) + ' L ' + round(endPt.x) + ' ' + round(endPt.y);
                extendSvg.setAttribute('viewBox', viewBox);
                if (extendPath) extendPath.setAttribute('d', outD);
                if (extendBeam) extendBeam.setAttribute('d', outD);
                if (endHalo) {
                  endHalo.setAttribute('cx', String(round(endPt.x)));
                  endHalo.setAttribute('cy', String(round(endPt.y)));
                }
                if (endCore) {
                  endCore.setAttribute('cx', String(round(endPt.x)));
                  endCore.setAttribute('cy', String(round(endPt.y)));
                }
              }
            } else if (extendPath) {
              extendPath.setAttribute('d', '');
              if (extendBeam) extendBeam.setAttribute('d', '');
            }
            downPath.setAttribute(
              'd',
              'M ' + round(downFrom.x) + ' ' + round(downFrom.y) + ' L ' + round(downTo.x) + ' ' + round(downTo.y),
            );
            if (downBeam)
              downBeam.setAttribute(
                'd',
                'M ' + round(downFrom.x) + ' ' + round(downFrom.y) + ' L ' + round(downTo.x) + ' ' + round(downTo.y),
              );
          }
        } else {
          leftPath.setAttribute(
            'd',
            'M ' +
              round(a.x) +
              ' ' +
              round(a.y) +
              ' C ' +
              round(a.x + (b.x - a.x) * 0.42) +
              ' ' +
              round(a.y + 46) +
              ', ' +
              round(b.x - 42) +
              ' ' +
              round(b.y) +
              ', ' +
              round(b.x) +
              ' ' +
              round(b.y) +
              ' L ' +
              round(c.x) +
              ' ' +
              round(c.y),
          );
          rightPath.setAttribute(
            'd',
            'M ' +
              round(d.x) +
              ' ' +
              round(d.y) +
              ' C ' +
              round(d.x - (d.x - e.x) * 0.42) +
              ' ' +
              round(d.y + 46) +
              ', ' +
              round(e.x + 42) +
              ' ' +
              round(e.y) +
              ', ' +
              round(e.x) +
              ' ' +
              round(e.y) +
              ' L ' +
              round(f.x) +
              ' ' +
              round(f.y),
          );
          if (downPath) downPath.setAttribute('d', '');
          if (leftBeam) leftBeam.setAttribute('d', '');
          if (rightBeam) rightBeam.setAttribute('d', '');
          if (downBeam) downBeam.setAttribute('d', '');
        }
        last = key;
      }
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }
  bindStudioWires();
  function bindHeroGlow() {
    function place() {
      var hero = document.querySelector('.hero--night');
      var glow = hero && hero.getElementsByClassName('hero-glow')[0];
      var title = hero && hero.getElementsByTagName('h1')[0];
      if (!glow || !title) return;
      var titleBox = title.getBoundingClientRect();
      var half = glow.offsetHeight / 2;
      if (!titleBox.height || !half) return;
      var heroBox = hero.getBoundingClientRect();
      var next = Math.round((titleBox.bottom - heroBox.top - 80 - half) * 10) / 10 + 'px';
      if (glow.style.top !== next) glow.style.top = next;
    }
    function frame() {
      place();
      window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
    var heroRoot = document.getElementById('top');
    if (heroRoot && window.MutationObserver) {
      new MutationObserver(place).observe(heroRoot, {
        attributes: true,
        attributeFilter: ['class'],
        childList: true,
      });
    }
  }
  bindHeroGlow();
  function fitBrowser() {
    var browserSlot = document.getElementById('browserSlot');
    var browserFrame = document.getElementById('browserFrame');
    if (!browserSlot || !browserFrame) return;
    var avail = browserSlot.clientWidth;
    if (!avail) return;
    var design = 1160;
    var scale = avail / design;
    browserFrame.style.webkitTransform = 'scale(' + scale + ')';
    browserFrame.style.transform = 'scale(' + scale + ')';
    browserSlot.style.height = Math.ceil(browserFrame.offsetHeight * scale) + 'px';
    if (!autoStarted) lastBrowserMid = browserMid();
  }
  fitBrowser();
  window.addEventListener('resize', fitBrowser);

  var showRoot = document.getElementById('showcase');
  var showPanel = document.getElementById('showcase-panel');
  if (showRoot) {
    var showItems = [
      {
        id: 'heartopia',
        title: '心动小镇',
        icon: asset('case-icon-1.png'),
        image: asset('case-1.webp'),
        category: '手机 / PC',
        tag: '全链路深度发行',
        description:
          '选择 TapTap 独家发行，没有采用传统分发渠道。围绕不同发行阶段，结合账号登录、测试招募、更新唤起、礼包和社区互动，推进曝光与玩家留存。',
        url: 'https://www.taptap.cn/app/45213',
        metric: '1438',
        unit: '万+',
        metricLabel: 'TapTap 上线两周下载量',
      },
      {
        id: 'terraria',
        title: '泰拉瑞亚',
        icon: asset('case-icon-3.png'),
        image: asset('case-3.webp'),
        category: '手机游戏',
        tag: '买断制售卖',
        description: '以买断制销售游戏，平台不参与分成；定价、限时优惠、销售统计和正版验证均有相应支持。',
        url: 'https://www.taptap.cn/app/194610',
        metric: '476',
        unit: '万+',
        metricLabel: 'TapTap 累计售出份数',
      },
      {
        id: 'phigros',
        title: 'Phigros',
        icon: asset('case-icon-2.png'),
        image: asset('case-2.webp'),
        category: '手机游戏',
        tag: '小团队长期经营',
        description: '由大学生团队起步，在 TapTap 依靠玩家口碑持续更新。经过多年运营，游戏仍保持在热门榜前列。',
        url: 'https://www.taptap.cn/app/165287',
        metric: '37.7',
        unit: '万+',
        metricLabel: '上线 5 年后单周试玩用户数',
      },
      {
        id: 'genshin',
        title: '原神',
        icon: asset('case-icon-4.png'),
        image: asset('case-4.webp'),
        category: '手机 / PC',
        tag: '版本更新等同首发',
        description:
          '围绕新版本用品牌专题提前预热，再结合更新唤起与上线通知带动老玩家回流，让每轮更新成为新的发行节点。',
        url: 'https://www.taptap.cn/app/168332',
        metric: '100',
        unit: '万+',
        metricLabel: '新版本单日 TapTap 玩家更新数',
      },
      {
        id: 'yihuan',
        title: '异环',
        icon: asset('case-icon-yihuan.png'),
        image: asset('case-yihuan.jpg'),
        category: '手机 / PC',
        tag: 'PC 端同步发行',
        description: 'Windows 版本与游戏首发同步上线，打通 PC 下载流程，并通过多端曝光帮助游戏获得更多玩家。',
        url: 'https://www.taptap.cn/app/714119',
        metric: '60',
        unit: '万+',
        metricLabel: 'Windows 端下载量',
      },
      {
        id: 'jade',
        title: '翡翠经营模拟器',
        icon: asset('case-icon-6.png'),
        image: asset('case-6.webp'),
        category: 'Maker 游戏',
        tag: 'TapTap 制造原生作品',
        description:
          '个人开发者用 TapTap 制造从零完成游戏并发布到 TapTap。作品凭借品质持续吸引玩家，曾连续多日位居热门榜首。',
        url: 'https://www.taptap.cn/app/860950',
        metric: '100',
        unit: '万+',
        metricLabel: 'TapTap 上线 3 个月累计热度',
      },
      {
        id: 'apartment',
        title: '心动的公寓',
        icon: asset('case-icon-5.jpg'),
        image: asset('case-5.webp'),
        category: 'H5 游戏',
        tag: '个人 H5 作品',
        description:
          '个人开发者借助 AI 完成的 H5 作品，接入 TapTap 游戏服务后实现上架与变现，并积累了一批真实的早期玩家。',
        url: 'https://www.taptap.cn/app/928422',
        metric: '160',
        unit: '+',
        metricLabel: 'TapTap 上线 2 周获得真实玩家评价',
      },
    ];
    var deck = showItems.slice(0, 6);
    var stack = document.getElementById('scStack');
    var picks = document.getElementById('scPicks');
    var folder = document.getElementById('showcaseFolder');
    var head = 0;
    var busy = false;
    var nodes = [];
    var flowPlates = [];
    var flowClipBox = null;
    function showPad(n) {
      return n < 10 ? '0' + n : String(n);
    }
    function make(tag, className) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      return node;
    }
    function buildCard(item) {
      var card = make('article', 'sc-card');
      card.setAttribute('data-sc', item.id);
      var stage = make('div', 'sc-stage');
      var bg = make('img', 'sc-bg');
      bg.alt = '';
      var art = make('div', 'sc-art');
      var photo = make('img');
      photo.alt = item.title + '游戏展示图';
      bg.src = item.image;
      photo.src = item.image;
      art.appendChild(photo);
      var copy = make('div', 'sc-copy');
      var meta = make('div', 'sc-meta');
      var label = make('span', 'sc-label');
      label.textContent = item.category;
      var tag = make('span', 'sc-tag');
      tag.textContent = item.tag;
      meta.appendChild(label);
      meta.appendChild(tag);
      var title = make('h3', 'sc-title');
      title.textContent = item.title;
      var desc = make('p', 'sc-desc');
      desc.textContent = item.description;
      var stat = make('div', 'sc-stat');
      var number = make('div', 'sc-stat-number');
      var strong = make('strong');
      strong.textContent = item.metric;
      var unit = make('span');
      unit.textContent = item.unit;
      number.appendChild(strong);
      number.appendChild(unit);
      var caption = make('span', 'sc-stat-caption');
      caption.textContent = item.metricLabel;
      stat.appendChild(number);
      stat.appendChild(caption);
      var link = make('a', 'sc-link');
      link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.setAttribute('aria-label', '在 TapTap 查看' + item.title);
      link.appendChild(document.createTextNode('查看游戏'));
      link.innerHTML +=
        '<svg class="pico" viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"/></svg>';
      copy.appendChild(title);
      copy.appendChild(desc);
      copy.appendChild(stat);
      var veil = make('div', 'sc-veil');
      var wash = make('div', 'sc-wash');
      wash.setAttribute('aria-hidden', 'true');
      stage.appendChild(bg);
      stage.appendChild(art);
      stage.appendChild(wash);
      stage.appendChild(copy);
      stage.appendChild(meta);
      stage.appendChild(link);
      stage.appendChild(veil);
      card.appendChild(stage);
      var fixedShade = {
        heartopia: '#4A6DA1',
        phigros: '#153150',
        terraria: '#4A2959',
        genshin: '#1B506F',
        yihuan: '#2C2D5A',
      };
      if (fixedShade[item.id]) {
        var hex = fixedShade[item.id];
        stage.style.setProperty(
          '--sc-shade',
          parseInt(hex.slice(1, 3), 16) + ', ' + parseInt(hex.slice(3, 5), 16) + ', ' + parseInt(hex.slice(5, 7), 16),
        );
        stage.style.setProperty('--sc-left', hex);
      } else
        (function (image, node) {
          function readShade() {
            try {
              var canvas = document.createElement('canvas');
              var sample = 16;
              canvas.width = sample;
              canvas.height = sample;
              var ctx = canvas.getContext('2d');
              ctx.drawImage(image, 0, 0, sample, sample);
              var data = ctx.getImageData(0, 0, sample, sample).data;
              var red = 0;
              var green = 0;
              var blue = 0;
              var count = 0;
              var p;
              for (p = 0; p < data.length; p += 4) {
                if (data[p + 3] < 24) continue;
                red += data[p];
                green += data[p + 1];
                blue += data[p + 2];
                count += 1;
              }
              if (!count) return;
              var depth = 0.4;
              var shadeRed = Math.round((red / count) * depth);
              var shadeGreen = Math.round((green / count) * depth);
              var shadeBlue = Math.round((blue / count) * depth);
              node.style.setProperty('--sc-shade', shadeRed + ', ' + shadeGreen + ', ' + shadeBlue);
              node.style.setProperty(
                '--sc-left',
                'rgba(' + shadeRed + ', ' + shadeGreen + ', ' + shadeBlue + ', 0.92)',
              );
              noteShade(node);
            } catch (err) {}
          }
          if (image.complete && image.naturalWidth) readShade();
          else image.addEventListener('load', readShade);
        })(photo, stage);
      return card;
    }
    function setTransform(node, value) {
      node.style.webkitTransform = value;
      node.style.transform = value;
    }
    var motionMs = 550;
    var motionFastMs = 260;
    function transitionValue(animate, ms) {
      if (!animate) return 'none';
      var duration = (typeof ms === 'number' ? ms : motionMs) / 1000;
      var fade = Math.min(0.45, duration);
      return 'transform ' + duration + 's cubic-bezier(.22,.61,.36,1), opacity ' + fade + 's ease';
    }
    function setTransition(node, animate, ms) {
      var value = transitionValue(animate, ms);
      var prefixed = value.replace('transform ', '-webkit-transform ');
      node.style.webkitTransition = prefixed;
      node.style.transition = value;
    }
    function liftStack(on) {
      if (!stack || !stack.classList) return;
      if (on) stack.classList.add('is-lifted');
      else stack.classList.remove('is-lifted');
    }
    function stackIsVertical() {
      return window.innerWidth < 960;
    }
    function showcaseFlows() {
      return showRoot.className.indexOf('mod-show--flow') !== -1;
    }
    function stackPeeksTop() {
      return showcaseFlows() || stackIsVertical();
    }
    function setOrigin(node, which) {
      var value = '50% 50%';
      if (which !== 'center') value = stackPeeksTop() ? '50% 100%' : '100% 50%';
      node.style.webkitTransformOrigin = value;
      node.style.transformOrigin = value;
    }
    var flowLaidTight = false;
    function poseFor(slot) {
      var vertical = stackPeeksTop();
      var size = vertical ? stack.clientHeight || 500 : stack.clientWidth || 889;
      var step = vertical ? 14 : 42;
      var scale = 1 - slot * 0.05;
      var shift = -step * slot - size * (1 - scale);
      if (vertical && showcaseFlows() && stackHovering) shift += 2 * slot - 6;
      if (vertical) return 'translate(0,' + shift + 'px) scale(' + scale + ')';
      return 'translate(' + shift + 'px,0) scale(' + scale + ')';
    }
    function placeFlowHover(animate) {
      var front;
      var p;
      var ms;
      if (!showcaseFlows() || busy || !nodes.length) return;
      if (!!stackHovering === flowLaidTight) return;
      ms = motionFastMs;
      front = nodes[head];
      ensureFlowPlates();
      setTransition(front, animate, ms);
      for (p = 0; p < flowPlates.length; p++) setPlateMotion(flowPlates[p], animate, ms);
      if (animate) front.offsetWidth;
      setTransform(front, poseFor(0));
      for (p = 0; p < flowPlates.length; p++) setTransform(flowPlates[p], poseFor(p + 1));
      flowLaidTight = !!stackHovering;
    }
    function folderPose() {
      var stackRect = stack.getBoundingClientRect();
      var slot = folder.parentNode.getBoundingClientRect();
      var dx = slot.left + slot.width / 2 - (stackRect.left + stackRect.width / 2);
      var dy = slot.top + slot.height / 2 - (stackRect.top + stackRect.height / 2);
      if (showcaseFlows()) dy += 18;
      var fit = Math.min(slot.width / stackRect.width, slot.height / stackRect.height) * 0.9;
      return 'translate(' + dx + 'px,' + dy + 'px) scale(' + fit + ')';
    }
    function folderFit() {
      var stackRect = stack.getBoundingClientRect();
      var slot = folder.parentNode.getBoundingClientRect();
      if (!stackRect.width || !stackRect.height || !slot.width || !slot.height) return 1;
      return Math.min(slot.width / stackRect.width, slot.height / stackRect.height) * 0.9;
    }
    function folderScale() {
      if (!window.getComputedStyle) return 1;
      var value = window.getComputedStyle(folder).transform;
      if (!value || value === 'none') return 1;
      var open = value.indexOf('matrix(');
      if (open < 0) return 1;
      var scale = parseFloat(value.slice(open + 7));
      return scale || 1;
    }
    function tuckedRadius() {
      var fit = folderFit();
      if (!fit || fit >= 1) return '';
      var sheet = 14;
      var sample = folder.parentNode.getElementsByClassName('sc-folder__sheet')[0];
      if (sample && window.getComputedStyle) {
        var parsed = parseFloat(window.getComputedStyle(sample).borderTopLeftRadius);
        if (parsed) sheet = parsed;
      }
      return (sheet * folderScale()) / fit + 'px';
    }
    function setStageRadius(node, radius, animate, ms) {
      var stage = node.getElementsByClassName('sc-stage')[0];
      if (!stage) return;
      var duration = (typeof ms === 'number' ? ms : motionMs) / 1000;
      var timing = animate ? 'border-radius ' + duration + 's cubic-bezier(.22,.61,.36,1)' : 'none';
      stage.style.webkitTransition = timing;
      stage.style.transition = timing;
      stage.style.borderRadius = radius;
    }
    function setFlowShadow(node, on, animate, ms) {
      var stage;
      var duration;
      var ease;
      var prev;
      var parts;
      var i;
      var piece;
      var timing;
      var value;
      if (!node || !showcaseFlows()) return;
      stage = node.getElementsByClassName('sc-stage')[0];
      if (!stage) return;
      duration = (typeof ms === 'number' ? ms : motionMs) / 1000;
      ease = duration + 's cubic-bezier(.22,.61,.36,1)';
      prev = stage.style.transition || '';
      parts = [];
      if (animate && prev && prev !== 'none') {
        prev = prev.split(',');
        for (i = 0; i < prev.length; i++) {
          piece = prev[i].replace(/^\s+|\s+$/g, '');
          if (!piece || piece.indexOf('box-shadow') !== -1) continue;
          parts.push(piece);
        }
      }
      if (animate) parts.push('box-shadow ' + ease);
      timing = parts.length ? parts.join(', ') : 'none';
      stage.style.webkitTransition = timing.replace(/box-shadow/g, '-webkit-box-shadow');
      stage.style.transition = timing;
      value = 'none';
      stage.style.webkitBoxShadow = value;
      stage.style.boxShadow = value;
    }
    function clearStageShadow(node) {
      var stage = node.getElementsByClassName('sc-stage')[0];
      if (!stage) return;
      if (stage.style.transition && stage.style.transition.indexOf('box-shadow') !== -1) {
        stage.style.webkitTransition = 'none';
        stage.style.transition = 'none';
      }
      stage.style.webkitBoxShadow = '';
      stage.style.boxShadow = '';
    }
    function clearStageRadius(node) {
      var stage = node.getElementsByClassName('sc-stage')[0];
      var prev;
      var bits;
      var i;
      var piece;
      var parts;
      var timing;
      if (!stage) return;
      prev = stage.style.transition || '';
      parts = [];
      if (prev && prev !== 'none') {
        bits = prev.split(',');
        for (i = 0; i < bits.length; i++) {
          piece = bits[i].replace(/^\s+|\s+$/g, '');
          if (!piece || piece.indexOf('border-radius') !== -1) continue;
          parts.push(piece);
        }
      }
      timing = parts.length ? parts.join(', ') : 'none';
      stage.style.webkitTransition = timing.replace(/box-shadow/g, '-webkit-box-shadow');
      stage.style.transition = timing;
      stage.style.borderRadius = '';
    }
    function flowTitleWidth(heading) {
      var cs;
      var probe;
      var lines;
      var line;
      var nodes;
      var i;
      var node;
      var text;
      var max;
      if (!heading || !window.getComputedStyle) return 0;
      cs = window.getComputedStyle(heading);
      probe = document.createElement('span');
      probe.style.position = 'absolute';
      probe.style.left = '-9999px';
      probe.style.top = '0';
      probe.style.whiteSpace = 'nowrap';
      probe.style.fontFamily = cs.fontFamily;
      probe.style.fontSize = cs.fontSize;
      probe.style.fontWeight = cs.fontWeight;
      probe.style.fontStyle = cs.fontStyle;
      probe.style.letterSpacing = cs.letterSpacing;
      document.body.appendChild(probe);
      lines = ['', ''];
      line = 0;
      nodes = heading.childNodes;
      for (i = 0; i < nodes.length; i++) {
        node = nodes[i];
        if (node.nodeType === 1 && String(node.tagName).toUpperCase() === 'BR') {
          line = line + 1;
          if (line > 1) line = 1;
          continue;
        }
        text = node.textContent || '';
        lines[line] += text;
      }
      max = 0;
      for (i = 0; i < lines.length; i++) {
        if (!lines[i]) continue;
        probe.textContent = lines[i];
        if (probe.offsetWidth > max) max = probe.offsetWidth;
      }
      document.body.removeChild(probe);
      return max;
    }
    function clearFlowHead() {
      var head = showRoot.querySelector('.show-head');
      var heading;
      var titleBox;
      if (!head) return;
      if (head.classList) head.classList.remove('is-stack');
      heading = head.querySelector('h2');
      titleBox = heading ? heading.parentNode : null;
      if (titleBox) titleBox.style.minWidth = '';
    }
    function stageRow() {
      var node = stack;
      while (node) {
        if (node.className && node.className.indexOf('sc-stage-row') !== -1) return node;
        node = node.parentNode;
      }
      return null;
    }
    function placeFlowFrame(row) {
      var frame = row.getElementsByClassName('sc-flow-frame')[0];
      var wrap = folder ? folder.parentNode : null;
      if (!showcaseFlows()) {
        if (!frame) return;
        if (stack.parentNode === frame) row.insertBefore(stack, frame);
        if (wrap && wrap.parentNode === frame) row.appendChild(wrap);
        if (frame.parentNode) frame.parentNode.removeChild(frame);
        return;
      }
      if (!frame) {
        frame = document.createElement('div');
        frame.className = 'sc-flow-frame';
        row.appendChild(frame);
      }
      if (stack.parentNode !== frame) frame.appendChild(stack);
      if (wrap && wrap.parentNode !== frame) frame.appendChild(wrap);
    }
    function placeShowcasePicks() {
      var head = showRoot.querySelector('.show-head');
      var row = stageRow();
      if (!picks || !head || !row) return;
      if (showcaseFlows()) {
        if (picks.parentNode !== head) head.appendChild(picks);
      } else if (picks.parentNode !== row) row.appendChild(picks);
    }
    function placeFlowFolder() {
      var row = stageRow();
      var wrap = folder ? folder.parentNode : null;
      var side = showRoot.querySelector('.sc-side');
      var lid = showRoot.querySelector('.sc-folder__lid');
      if (!row || !wrap || !side || !lid) return;
      if (lid.className.indexOf('is-flow-lid') >= 0) lid.className = lid.className.replace(' is-flow-lid', '');
      if (lid.parentNode !== wrap) wrap.appendChild(lid);
      if (showcaseFlows()) placeFlowFrame(row);
      else {
        placeFlowFrame(row);
        if (wrap.parentNode !== side) side.appendChild(wrap);
      }
    }
    function resetFlowBg(row) {
      var bg = row.getElementsByClassName('sc-flow-bg')[0];
      if (!bg) return;
      bg.style.left = '';
      bg.style.marginLeft = '';
      row.style.minHeight = '';
    }
    function placeFlowBg(row, bgW, scale) {
      var bg = row.getElementsByClassName('sc-flow-bg')[0];
      var widthPx;
      var rowRect;
      var shift;
      var fit;
      var baseW;
      var ratioH;
      if (!bg) return;
      fit = scale || 1;
      baseW = bgW || 1800;
      widthPx = Math.round(baseW * fit);
      rowRect = row.getBoundingClientRect();
      shift = Math.round(window.innerWidth / 2 - (rowRect.left + rowRect.width / 2));
      bg.style.left = '50%';
      bg.style.width = widthPx + 'px';
      bg.style.marginLeft = shift - Math.round(widthPx / 2) - 4 + 'px';
      ratioH = 935;
      if (bg.naturalWidth) ratioH = Math.round((baseW * bg.naturalHeight) / bg.naturalWidth);
      bg.style.height = Math.round((ratioH - 80) * fit) + 'px';
    }
    function placeFlowMeta(portrait) {
      var cards = stack.getElementsByClassName('sc-card');
      var i;
      var meta;
      var copy;
      var stage;
      var link;
      for (i = 0; i < cards.length; i++) {
        meta = cards[i].getElementsByClassName('sc-meta')[0];
        copy = cards[i].getElementsByClassName('sc-copy')[0];
        stage = cards[i].getElementsByClassName('sc-stage')[0];
        if (!meta || !copy || !stage) continue;
        if (portrait) {
          if (meta.parentNode !== copy) copy.insertBefore(meta, copy.firstChild);
          meta.style.opacity = '';
          meta.style.webkitTransition = '';
          meta.style.transition = '';
        } else if (meta.parentNode === copy) {
          link = stage.getElementsByClassName('sc-link')[0];
          if (link) stage.insertBefore(meta, link);
          else stage.appendChild(meta);
        }
      }
    }
    function fitFlowStack() {
      var row = stageRow();
      if (!row) return;
      var width = row.clientWidth;
      if (!width) return;
      placeFlowBg(row);
      var portrait = window.innerWidth < 768;
      var designW = 960;
      var designH = 495;
      var stackW = designW;
      if (stackW > width) stackW = width;
      var h = Math.round((stackW * designH) / designW);
      if (portrait) {
        stackW = width;
        var photoH = Math.round((stackW * 9) / 16);
        h = photoH + 208;
        stack.style.setProperty('--sc-photo-h', photoH + 'px');
        stack.style.setProperty('--sc-copy-top', photoH - 48 + 'px');
      }
      if (stack.classList) {
        if (portrait) {
          stack.classList.add('is-portrait');
          stack.classList.remove('is-wide');
        } else {
          stack.classList.remove('is-portrait');
          stack.classList.remove('is-wide');
        }
      }
      placeFlowMeta(portrait);
      var bottomRoom = 220;
      var topRoom = 56;
      if (window.getComputedStyle) {
        var parsed = parseFloat(window.getComputedStyle(stack).bottom);
        if (parsed > 0) bottomRoom = parsed;
      }
      if (stack.parentNode && stack.parentNode.className.indexOf('sc-flow-frame') !== -1) bottomRoom -= 8;
      var need = h + topRoom + bottomRoom;
      var rowH = need;
      var bgW = 1800;
      placeFlowBg(row, bgW, portrait ? 0.736 : 1);
      row.style.minHeight = rowH + 'px';
      stack.style.webkitFlex = '0 0 auto';
      stack.style.flex = '0 0 auto';
      stack.style.width = stackW + 'px';
      stack.style.height = h + 'px';
      stack.style.marginLeft = '-' + Math.round(stackW / 2) + 'px';
      row.style.paddingTop = '0px';
      if (!picks) return;
      picks.style.display = '';
      picks.style.height = 'auto';
      picks.style.marginLeft = '';
      var buttons = picks.getElementsByTagName('button');
      var n = buttons.length;
      var gap = 4;
      var size = 94;
      var head = showRoot.querySelector('.show-head');
      var narrowPicks = window.innerWidth < 980;
      picks.style.width = 'auto';
      var room = head ? head.clientWidth : width;
      var picksNeed = n * size + (n > 1 ? gap * (n - 1) : 0);
      if (room > 0 && picksNeed > room) {
        if (narrowPicks && n > 1) {
          picks.style.width = '100%';
          size = (room - gap * (n - 1)) / n;
        } else {
          size = Math.floor((room - gap * (n - 1)) / n);
        }
        if (size < 1) size = 1;
        picksNeed = n * size + (n > 1 ? gap * (n - 1) : 0);
      }
      var pickScale = size / 94;
      picks.style.setProperty('--sc-pick-radius', 22 * pickScale + 'px');
      picks.style.setProperty('--sc-pick-radius-on', 27 * pickScale + 'px');
      picks.style.setProperty('--sc-pick-img-radius', 18 * pickScale + 'px');
      var bi;
      for (bi = 0; bi < n; bi++) {
        buttons[bi].style.width = size + 'px';
        buttons[bi].style.height = size + 'px';
        buttons[bi].style.marginTop = '0px';
        buttons[bi].style.marginBottom = '0px';
        buttons[bi].style.marginLeft = bi === 0 ? '0px' : gap + 'px';
        buttons[bi].style.webkitFlex = '0 0 auto';
        buttons[bi].style.flex = '0 0 auto';
      }
      var heading = head ? head.querySelector('h2') : null;
      var titleBox = heading ? heading.parentNode : null;
      var titleMin = flowTitleWidth(heading);
      var picksNeed = n * size + (n > 1 ? gap * (n - 1) : 0);
      var stacked = false;
      if (titleBox) titleBox.style.minWidth = titleMin ? Math.ceil(titleMin) + 'px' : '';
      if (head && titleMin) stacked = head.clientWidth < titleMin + picksNeed;
      if (head && head.classList) {
        if (stacked) head.classList.add('is-stack');
        else head.classList.remove('is-stack');
      }
    }
    function fitStack() {
      placeShowcasePicks();
      placeFlowFolder();
      if (showcaseFlows()) {
        fitFlowStack();
        return;
      }
      placeFlowMeta(false);
      clearFlowHead();
      var row = stageRow();
      if (!row) return;
      resetFlowBg(row);
      var vertical = stackIsVertical();
      var sidePeek = 126;
      var gutter = 44;
      var buttons = picks ? picks.getElementsByTagName('button') : [];
      var n = buttons.length;
      var showPicks = !vertical && n > 1;
      if (picks) picks.style.display = showPicks ? '' : 'none';
      row.style.paddingTop = vertical ? '42px' : '0px';
      var rowW = row.clientWidth;
      var stackW = rowW;
      var size = 0;
      if (showPicks) {
        var factor = 1 + 3 / (8 * n);
        var base = rowW - sidePeek - gutter - 64 / 3;
        var estimate = (base * 9) / 16 / factor;
        size = (2 * estimate) / (3 * n) + 64 / 3;
        stackW = rowW - sidePeek - gutter - size;
      }
      if (stackW < 240) stackW = rowW;
      var h = Math.round((stackW * 9) / 16);
      stack.style.webkitFlex = '0 0 auto';
      stack.style.flex = '0 0 auto';
      stack.style.marginLeft = showPicks ? sidePeek + 'px' : '0px';
      stack.style.width = Math.round(stackW) + 'px';
      stack.style.height = h + 'px';
      if (!showPicks) return;
      var oldGap = (h - n * 64) / (n - 1);
      if (oldGap < 0) oldGap = 0;
      var gap = oldGap / 3;
      size = (h - (n - 1) * gap) / n;
      picks.style.width = size + 'px';
      picks.style.height = h + 'px';
      picks.style.marginLeft = gutter + 'px';
      var bi;
      for (bi = 0; bi < n; bi++) {
        buttons[bi].style.width = size + 'px';
        buttons[bi].style.height = size + 'px';
        buttons[bi].style.marginTop = '0px';
        buttons[bi].style.marginLeft = '0px';
        buttons[bi].style.marginBottom = bi === n - 1 ? '0px' : gap + 'px';
      }
    }
    function updateMeta() {
      var item = deck[head];
      var current = showRoot.querySelector('[data-showcase-current]');
      var total = showRoot.querySelector('[data-showcase-total]');
      var announce = showRoot.querySelector('[data-showcase-announce]');
      if (current) current.textContent = showPad(head + 1);
      if (total) total.textContent = showPad(deck.length);
      if (announce) announce.textContent = '正在展示：' + item.title;
      showRoot.setAttribute('data-showcase-active', item.id);
      if (picks) {
        var pickButtons = picks.getElementsByTagName('button');
        var pi;
        for (pi = 0; pi < pickButtons.length; pi++) {
          var on = pi === head;
          pickButtons[pi].className = on ? 'sc-pick is-on' : 'sc-pick';
          pickButtons[pi].setAttribute('aria-pressed', on ? 'true' : 'false');
          pickButtons[pi].style.borderColor = on
            ? pickButtons[pi].getAttribute('data-tone') || '#d7dbe0'
            : 'transparent';
        }
      }
    }
    function parseColor(value) {
      var hex = value ? /^#([0-9a-fA-F]{6})$/.exec(value.trim()) : null;
      if (hex) {
        return [parseInt(hex[1].slice(0, 2), 16), parseInt(hex[1].slice(2, 4), 16), parseInt(hex[1].slice(4, 6), 16)];
      }
      var rgb = value ? /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(value) : null;
      if (!rgb) return null;
      return [parseInt(rgb[1], 10), parseInt(rgb[2], 10), parseInt(rgb[3], 10)];
    }
    function mixGray(rgb, amount) {
      var keep = 1 - amount;
      return [
        Math.round(rgb[0] * keep + 243 * amount),
        Math.round(rgb[1] * keep + 244 * amount),
        Math.round(rgb[2] * keep + 246 * amount),
      ];
    }
    function rgbText(rgb) {
      return 'rgb(' + rgb[0] + ', ' + rgb[1] + ', ' + rgb[2] + ')';
    }
    function plateColor(rgb, depth) {
      var amount = depth * 0.3;
      if (amount > 0.9) amount = 0.9;
      return mixGray(rgb, amount);
    }
    var plateShades = {
      heartopia: ['#7d96bb', '#afbed4', '#e2e7ee'],
      terraria: ['#7d6688', '#afa3b7', '#e2e0e6'],
      phigros: ['#586c82', '#9aa6b4', '#dde1e5'],
      genshin: ['#5c8198', '#9db2c0', '#dde4e9'],
      yihuan: ['#686989', '#a3a4b8', '#dfe0e6'],
      jade: ['#585b56', '#9a9d9b', '#dddedf'],
    };
    function plateFill(node, depth) {
      var id = node && node.getAttribute ? node.getAttribute('data-sc') : '';
      var row = id && plateShades[id];
      if (row && row[depth - 1]) return row[depth - 1];
      return rgbText(plateColor(cardLeft(node), depth));
    }
    function cardLeft(node) {
      var stage = node.getElementsByClassName('sc-stage')[0];
      var value = stage ? stage.style.getPropertyValue('--sc-left') : '';
      return parseColor(value) || [8, 14, 27];
    }
    function cardWash(node) {
      return node.getElementsByClassName('sc-wash')[0];
    }
    function setWashInstant(node, opacity, color) {
      var wash = cardWash(node);
      if (!wash) return;
      wash.style.webkitTransition = 'none';
      wash.style.transition = 'none';
      if (color) wash.style.backgroundColor = color;
      wash.style.opacity = String(opacity);
    }
    function fadeWash(node, opacity, ms) {
      var wash = cardWash(node);
      if (!wash) return;
      var seconds = ms / 1000;
      var timing = 'opacity ' + seconds + 's ease';
      wash.style.webkitTransition = timing;
      wash.style.transition = timing;
      wash.style.opacity = String(opacity);
    }
    function setInfoOpacity(node, opacity, animate, ms) {
      var names = showcaseFlows() ? ['sc-title', 'sc-desc', 'sc-stat', 'sc-link'] : ['sc-copy', 'sc-meta', 'sc-link'];
      var duration = (typeof ms === 'number' ? ms : 360) / 1000;
      var timing = animate ? 'opacity ' + duration + 's ease' : 'none';
      var i;
      var part;
      var meta;
      var copy;
      for (i = 0; i < names.length; i++) {
        part = node.getElementsByClassName(names[i])[0];
        if (!part) continue;
        if (opacity === '') {
          part.style.webkitTransition = '';
          part.style.transition = '';
          part.style.opacity = '';
          continue;
        }
        part.style.webkitTransition = timing;
        part.style.transition = timing;
        part.style.opacity = String(opacity);
      }
      if (!showcaseFlows()) return;
      meta = node.getElementsByClassName('sc-meta')[0];
      copy = node.getElementsByClassName('sc-copy')[0];
      if (opacity === '') {
        if (meta) {
          meta.style.webkitTransition = '';
          meta.style.transition = '';
          meta.style.opacity = '';
        }
        if (copy) {
          copy.style.webkitTransition = '';
          copy.style.transition = '';
          copy.style.opacity = '';
        }
        return;
      }
      if (copy) {
        copy.style.webkitTransition = 'none';
        copy.style.transition = 'none';
        copy.style.opacity = '1';
      }
      if (!meta) return;
      if (opacity === 0 || opacity === '0') {
        meta.style.webkitTransition = timing;
        meta.style.transition = timing;
        meta.style.opacity = '0';
        return;
      }
      meta.style.webkitTransition = 'none';
      meta.style.transition = 'none';
      meta.style.opacity = '1';
    }
    function warmFlowTagBlur(card) {
      var meta = card.getElementsByClassName('sc-meta')[0];
      var tags;
      var i;
      if (!meta) return;
      tags = meta.getElementsByTagName('span');
      for (i = 0; i < tags.length; i++) {
        tags[i].style.webkitTransform = 'translate3d(0,0,0)';
        tags[i].style.transform = 'translate3d(0,0,0)';
      }
      meta.style.webkitTransition = 'none';
      meta.style.transition = 'none';
      meta.style.opacity = '1';
      meta.offsetWidth;
    }
    function ensureFlowPlates() {
      var i;
      var plate;
      if (flowPlates.length || !stack) return;
      if (!flowClipBox) {
        flowClipBox = make('div', 'sc-flow-clip');
        flowClipBox.setAttribute('aria-hidden', 'true');
        stack.insertBefore(flowClipBox, stack.firstChild);
      }
      for (i = 0; i < 3; i++) {
        plate = make('div', 'sc-plate');
        plate.setAttribute('aria-hidden', 'true');
        flowClipBox.appendChild(plate);
        flowPlates.push(plate);
      }
    }
    function setPlateMotion(node, animate, ms) {
      var duration;
      var fade;
      var value;
      if (!animate) {
        node.style.webkitTransition = 'none';
        node.style.transition = 'none';
        return;
      }
      duration = (typeof ms === 'number' ? ms : motionMs) / 1000;
      value =
        'transform ' +
        duration +
        's cubic-bezier(.22,.61,.36,1), background-color ' +
        duration +
        's cubic-bezier(.22,.61,.36,1), opacity ' +
        duration +
        's cubic-bezier(.22,.61,.36,1)';
      node.style.webkitTransition = value.replace('transform ', '-webkit-transform ');
      node.style.transition = value;
    }
    function setFlowClip() {
      if (!stack || !stack.style) return;
      stack.style.webkitClipPath = '';
      stack.style.clipPath = '';
    }
    function placeFlowPlates(rgb, animate, ms) {
      var p;
      ensureFlowPlates();
      for (p = 0; p < flowPlates.length; p++) {
        setPlateMotion(flowPlates[p], animate, ms);
        setOrigin(flowPlates[p], 'right');
        flowPlates[p].style.opacity = p === flowPlates.length - 1 ? '0.6' : '1';
        flowPlates[p].style.zIndex = String(7 - p);
        flowPlates[p].style.backgroundColor = plateFill(nodes[head], p + 1);
        setTransform(flowPlates[p], poseFor(p + 1));
      }
    }
    function noteShade(stage) {
      var frontStage;
      if (!showcaseFlows() || busy || !nodes.length) return;
      frontStage = nodes[head].getElementsByClassName('sc-stage')[0];
      if (frontStage !== stage) return;
      placeFlowPlates(cardLeft(nodes[head]), false);
    }
    function layoutFlow(animate, skipIndex, ms) {
      var i;
      var node;
      var rel;
      setFlowClip(true);
      ensureFlowPlates();
      for (i = 0; i < nodes.length; i++) {
        if (i === skipIndex) continue;
        if (nodes[i].getAttribute('data-filing') === '1') continue;
        node = nodes[i];
        rel = (i - head + deck.length) % deck.length;
        setTransition(node, animate, ms);
        setOrigin(node, 'right');
        setWashInstant(node, 0);
        setInfoOpacity(node, '', false);
        if (rel === 0) {
          node.style.opacity = '1';
          node.style.zIndex = '8';
          node.style.pointerEvents = 'auto';
          node.className = 'sc-card is-front';
          setTransform(node, poseFor(0));
          setFlowShadow(node, true, false);
        } else {
          node.style.opacity = '0';
          node.style.zIndex = '0';
          node.style.pointerEvents = 'none';
          node.className = 'sc-card';
          setTransform(node, poseFor(4));
          setFlowShadow(node, false, false);
        }
      }
      placeFlowPlates(cardLeft(nodes[head]), animate, ms);
      flowLaidTight = !!stackHovering;
    }
    function fileFrontFlow(duration, nextIndex) {
      var frontIndex = head;
      var incomingIndex = nextIndex >= 0 ? nextIndex : (frontIndex + 1) % deck.length;
      var front;
      var incoming;
      var fromRgb;
      var toRgb;
      var fadeMs;
      var back;
      var mid;
      var rear;
      if (incomingIndex === frontIndex) return;
      flowLaidTight = !!stackHovering;
      front = nodes[frontIndex];
      incoming = nodes[incomingIndex];
      fromRgb = cardLeft(front);
      toRgb = cardLeft(incoming);
      fadeMs = duration;
      busy = true;
      liftStack(true);
      stack.offsetWidth;
      holdFolderOpen();
      ensureFlowPlates();
      front.className = 'sc-card';
      front.style.pointerEvents = 'none';
      front.style.zIndex = '30';
      setOrigin(front, 'center');
      setTransition(front, true, duration);
      setStageRadius(front, tuckedRadius(), true, duration);
      setFlowShadow(front, false, false);
      setTransform(front, folderPose());
      setTransition(incoming, false);
      setOrigin(incoming, 'right');
      incoming.className = 'sc-card';
      incoming.style.pointerEvents = 'none';
      incoming.style.opacity = '1';
      incoming.style.zIndex = '8';
      setTransform(incoming, poseFor(1));
      setWashInstant(incoming, 1, plateFill(front, 1));
      setInfoOpacity(incoming, 0, false);
      setFlowShadow(incoming, false, false);
      back = flowPlates[0];
      mid = flowPlates[1];
      rear = flowPlates[2];
      setPlateMotion(back, false);
      back.style.opacity = '1';
      back.style.zIndex = '4';
      back.style.backgroundColor = plateFill(incoming, 3);
      setOrigin(back, 'right');
      setTransform(back, poseFor(4));
      warmFlowTagBlur(incoming);
      incoming.offsetWidth;
      var incomingWash = cardWash(incoming);
      if (incomingWash) incomingWash.offsetWidth;
      back.offsetWidth;
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          setTransition(incoming, true, duration);
          setTransform(incoming, poseFor(0));
          fadeWash(incoming, 0, fadeMs);
          setInfoOpacity(incoming, 1, true, fadeMs);
          setPlateMotion(mid, true, duration);
          mid.style.zIndex = '7';
          mid.style.opacity = '1';
          mid.style.backgroundColor = plateFill(incoming, 1);
          setOrigin(mid, 'right');
          setTransform(mid, poseFor(1));
          setPlateMotion(rear, true, duration);
          rear.style.zIndex = '6';
          rear.style.opacity = '1';
          rear.style.backgroundColor = plateFill(incoming, 2);
          setOrigin(rear, 'right');
          setTransform(rear, poseFor(2));
          setPlateMotion(back, true, duration);
          back.style.zIndex = '5';
          back.style.opacity = '0.6';
          setOrigin(back, 'right');
          setTransform(back, poseFor(3));
          flowPlates = [mid, rear, back];
          head = incomingIndex;
          updateMeta();
          window.setTimeout(function () {
            settleFlowCards(front, incoming);
          }, duration + 40);
        });
      });
    }
    function settleFlowCards(front, incoming) {
      busy = false;
      clearStageRadius(front);
      clearStageRadius(incoming);
      incoming.className = 'sc-card is-front';
      incoming.style.pointerEvents = 'auto';
      incoming.style.zIndex = '8';
      setInfoOpacity(incoming, '', false);
      setWashInstant(incoming, 0);
      setTransition(front, false);
      front.className = 'sc-card';
      front.style.opacity = '0';
      front.style.pointerEvents = 'none';
      front.style.zIndex = '0';
      setInfoOpacity(front, '', false);
      setWashInstant(front, 0);
      setFlowShadow(incoming, true, false);
      setFlowShadow(front, false, false);
      liftStack(false);
      releaseFolderSoon();
      if (stackHovering !== flowLaidTight) placeFlowHover(true);
    }
    function layout(animate, skipIndex, ms) {
      if (folder) {
        folder.setAttribute('aria-label', showcaseFlows() ? '取出上一张卡片' : '收进最上层的卡片');
      }
      if (showcaseFlows()) {
        layoutFlow(animate, skipIndex, ms);
        return;
      }
      setFlowClip(false);
      var i, rel, node;
      for (i = 0; i < nodes.length; i++) clearStageShadow(nodes[i]);
      for (i = 0; i < nodes.length; i++) {
        if (i === skipIndex) continue;
        if (nodes[i].getAttribute('data-filing') === '1') continue;
        node = nodes[i];
        rel = (i - head + deck.length) % deck.length;
        setTransition(node, animate, ms);
        setOrigin(node, 'right');
        if (rel < 4) {
          node.style.opacity = '1';
          node.style.zIndex = String(8 - rel);
          node.style.pointerEvents = rel === 0 ? 'auto' : 'none';
          node.className = rel === 0 ? 'sc-card is-front' : 'sc-card is-back';
          var veilNode = node.getElementsByClassName('sc-veil')[0];
          if (veilNode) veilNode.style.opacity = rel === 0 ? '0' : String(rel * 0.3);
          setTransform(node, poseFor(rel));
        } else {
          node.style.opacity = '0';
          node.style.zIndex = '0';
          node.style.pointerEvents = 'none';
          node.className = 'sc-card';
          setTransform(node, poseFor(4));
        }
      }
    }
    var folderCloseTimer = 0;
    function setFolderOpen(on) {
      var wrap = folder ? folder.parentNode : null;
      if (!wrap || !wrap.classList) return;
      if (on) wrap.classList.add('is-open');
      else wrap.classList.remove('is-open');
    }
    function holdFolderOpen() {
      if (folderCloseTimer) {
        window.clearTimeout(folderCloseTimer);
        folderCloseTimer = 0;
      }
      setFolderOpen(true);
    }
    function releaseFolderSoon() {
      if (folderCloseTimer) window.clearTimeout(folderCloseTimer);
      folderCloseTimer = window.setTimeout(function () {
        folderCloseTimer = 0;
        if (stackHovering) return;
        setFolderOpen(false);
      }, 2000);
    }
    function fileFront(ms, done, nextHead) {
      if (busy || !stack || !folder) return;
      if (showcaseFlows()) {
        fileFrontFlow(typeof ms === 'number' ? ms : motionMs, typeof nextHead === 'number' ? nextHead : -1);
        return;
      }
      busy = true;
      liftStack(true);
      stack.offsetWidth;
      holdFolderOpen();
      var duration = typeof ms === 'number' ? ms : motionMs;
      var frontIndex = head;
      var front = nodes[frontIndex];
      front.className = 'sc-card';
      front.style.pointerEvents = 'none';
      front.style.zIndex = '30';
      setOrigin(front, 'center');
      setTransition(front, true, duration);
      if (showcaseFlows()) setStageRadius(front, tuckedRadius(), true, duration);
      setTransform(front, folderPose());
      head = (head + 1) % deck.length;
      layout(true, frontIndex, duration);
      updateMeta();
      window.setTimeout(function () {
        busy = false;
        if (showcaseFlows()) clearStageRadius(front);
        layout(false, -1);
        if (done) done();
        else {
          liftStack(false);
          releaseFolderSoon();
        }
      }, duration + 40);
    }
    function fileBackFlow(duration) {
      var frontIndex = head;
      var incomingIndex = (frontIndex + deck.length - 1) % deck.length;
      var front;
      var incoming;
      var toRgb;
      var fadeMs;
      var nearPlate;
      var midPlate;
      var farPlate;
      if (incomingIndex === frontIndex) return;
      flowLaidTight = !!stackHovering;
      front = nodes[frontIndex];
      incoming = nodes[incomingIndex];
      toRgb = cardLeft(incoming);
      fadeMs = duration;
      busy = true;
      liftStack(true);
      stack.offsetWidth;
      holdFolderOpen();
      ensureFlowPlates();
      nearPlate = flowPlates[0];
      midPlate = flowPlates[1];
      farPlate = flowPlates[2];
      setTransition(incoming, false);
      setOrigin(incoming, 'center');
      incoming.className = 'sc-card';
      incoming.style.opacity = '1';
      incoming.style.zIndex = '30';
      incoming.style.pointerEvents = 'none';
      setTransform(incoming, folderPose());
      setStageRadius(incoming, tuckedRadius(), false);
      setFlowShadow(incoming, false, false);
      setWashInstant(incoming, 0);
      setInfoOpacity(incoming, 0, false);
      setTransition(front, false);
      setOrigin(front, 'right');
      front.className = 'sc-card';
      front.style.pointerEvents = 'none';
      front.style.zIndex = '8';
      setWashInstant(front, 0, plateFill(incoming, 1));
      setInfoOpacity(front, 1, false);
      incoming.offsetWidth;
      var frontWash = cardWash(front);
      if (frontWash) frontWash.offsetWidth;
      setTransition(incoming, true, duration);
      setStageRadius(incoming, '24px', true, duration);
      setTransform(incoming, poseFor(0));
      setInfoOpacity(incoming, 1, true, fadeMs);
      setTransition(front, true, duration);
      setFlowShadow(front, false, false);
      setTransform(front, poseFor(1));
      fadeWash(front, 1, fadeMs);
      setInfoOpacity(front, 0, true, fadeMs);
      setPlateMotion(nearPlate, true, duration);
      nearPlate.style.zIndex = '6';
      nearPlate.style.opacity = '1';
      nearPlate.style.backgroundColor = plateFill(incoming, 2);
      setOrigin(nearPlate, 'right');
      setTransform(nearPlate, poseFor(2));
      setPlateMotion(midPlate, true, duration);
      midPlate.style.zIndex = '5';
      midPlate.style.opacity = '0.6';
      midPlate.style.backgroundColor = plateFill(incoming, 3);
      setOrigin(midPlate, 'right');
      setTransform(midPlate, poseFor(3));
      setPlateMotion(farPlate, true, duration);
      farPlate.style.zIndex = '4';
      farPlate.style.opacity = '1';
      setOrigin(farPlate, 'right');
      setTransform(farPlate, poseFor(4));
      flowPlates = [farPlate, nearPlate, midPlate];
      head = incomingIndex;
      updateMeta();
      window.setTimeout(function () {
        var parked = front.style.transform || poseFor(1);
        setPlateMotion(farPlate, false);
        farPlate.style.opacity = '1';
        farPlate.style.zIndex = '7';
        farPlate.style.backgroundColor = plateFill(incoming, 1);
        setOrigin(farPlate, 'right');
        setTransform(farPlate, parked);
        farPlate.offsetWidth;
        settleFlowCards(front, incoming);
      }, duration + 40);
    }
    function stepBack() {
      if (busy || !stack || !folder) return;
      if (showcaseFlows()) {
        fileBackFlow(motionMs);
        return;
      }
      busy = true;
      liftStack(true);
      holdFolderOpen();
      var incoming = (head + deck.length - 1) % deck.length;
      var node = nodes[incoming];
      setTransition(node, false);
      setOrigin(node, 'center');
      node.style.opacity = '1';
      node.style.zIndex = '30';
      node.style.pointerEvents = 'none';
      setTransform(node, folderPose());
      if (showcaseFlows()) {
        setStageRadius(node, tuckedRadius(), false);
        setWashInstant(node, 0);
        setInfoOpacity(node, '', false);
      }
      node.offsetWidth;
      head = incoming;
      layout(true, incoming, motionMs);
      setTransition(node, true, motionMs);
      if (showcaseFlows()) setStageRadius(node, '24px', true, motionMs);
      setTransform(node, poseFor(0));
      node.className = 'sc-card is-front';
      node.style.pointerEvents = 'auto';
      updateMeta();
      window.setTimeout(function () {
        busy = false;
        if (showcaseFlows()) clearStageRadius(node);
        layout(false, -1);
        liftStack(false);
        releaseFolderSoon();
      }, motionMs + 40);
    }
    function fileMany(steps) {
      if (busy || !stack || !folder) return;
      busy = true;
      liftStack(true);
      stack.offsetWidth;
      holdFolderOpen();
      var fileMs = 400;
      var prepMs = 120;
      var pending = steps;
      var order = 0;
      function finishAll() {
        var j;
        for (j = 0; j < nodes.length; j++) {
          nodes[j].removeAttribute('data-filing');
          if (showcaseFlows()) clearStageRadius(nodes[j]);
        }
        busy = false;
        layout(false, -1);
        liftStack(false);
        releaseFolderSoon();
      }
      function finishOne() {
        pending -= 1;
        if (pending <= 0) finishAll();
      }
      function step(left) {
        if (left <= 0) return;
        var front = nodes[head];
        var pose = folderPose();
        front.setAttribute('data-filing', '1');
        front.className = 'sc-card';
        front.style.pointerEvents = 'none';
        front.style.opacity = '1';
        front.style.zIndex = String(30 + order);
        order += 1;
        setOrigin(front, 'center');
        setTransition(front, true, fileMs);
        if (showcaseFlows()) setStageRadius(front, tuckedRadius(), true, fileMs);
        setTransform(front, pose);
        head = (head + 1) % deck.length;
        updateMeta();
        layout(true, -1, prepMs);
        window.setTimeout(finishOne, fileMs + 30);
        if (left > 1)
          window.setTimeout(function () {
            step(left - 1);
          }, prepMs);
      }
      step(steps);
    }
    function showAt(index) {
      if (busy || index === head || index < 0 || index >= deck.length) return;
      if (showcaseFlows()) {
        fileFront(motionMs, null, index);
        return;
      }
      var steps = (index - head + deck.length) % deck.length;
      if (steps > 1) {
        fileMany(steps);
        return;
      }
      fileFront(motionMs);
    }
    var di;
    for (di = 0; di < deck.length; di++) {
      nodes.push(buildCard(deck[di]));
      stack.appendChild(nodes[di]);
      if (picks) {
        var pick = make('button', di === 0 ? 'sc-pick is-on' : 'sc-pick');
        pick.type = 'button';
        pick.setAttribute('aria-label', deck[di].title);
        pick.setAttribute('aria-pressed', di === 0 ? 'true' : 'false');
        var icon = make('img');
        icon.src = deck[di].icon;
        icon.alt = '';
        icon.width = 52;
        icon.height = 52;
        pick.appendChild(icon);
        (function (image, button) {
          function readTone() {
            try {
              var canvas = document.createElement('canvas');
              var sample = 12;
              canvas.width = sample;
              canvas.height = sample;
              var ctx = canvas.getContext('2d');
              ctx.drawImage(image, 0, 0, sample, sample);
              var data = ctx.getImageData(0, 0, sample, sample).data;
              var red = 0;
              var green = 0;
              var blue = 0;
              var count = 0;
              var p;
              for (p = 0; p < data.length; p += 4) {
                if (data[p + 3] < 24) continue;
                red += data[p];
                green += data[p + 1];
                blue += data[p + 2];
                count += 1;
              }
              if (!count) return;
              var color =
                'rgb(' +
                Math.round(red / count) +
                ',' +
                Math.round(green / count) +
                ',' +
                Math.round(blue / count) +
                ')';
              button.setAttribute('data-tone', color);
              if (button.className.indexOf('is-on') !== -1) button.style.borderColor = color;
            } catch (err) {}
          }
          if (image.complete && image.naturalWidth) readTone();
          else image.onload = readTone;
        })(icon, pick);
        (function (index) {
          pick.addEventListener('click', function () {
            showAt(index);
          });
        })(di);
        picks.appendChild(pick);
      }
    }
    fitStack();
    layout(false, -1);
    updateMeta();
    var stackHovering = false;
    stack.addEventListener('mouseenter', function () {
      if (!showcaseFlows()) return;
      stackHovering = true;
      setFolderOpen(true);
      placeFlowHover(true);
    });
    stack.addEventListener('mouseleave', function () {
      if (!showcaseFlows()) return;
      stackHovering = false;
      if (!folderCloseTimer) setFolderOpen(false);
      placeFlowHover(true);
    });
    stack.addEventListener('click', function (event) {
      var node = event.target;
      if (node.closest && node.closest('a')) return;
      if (node.closest && node.closest('.sc-card.is-front')) fileFront();
    });
    if (folder) {
      folder.setAttribute('aria-pressed', 'false');
      folder.setAttribute('aria-label', showcaseFlows() ? '取出上一张卡片' : '收进最上层的卡片');
      folder.addEventListener('click', function () {
        if (showcaseFlows()) stepBack();
        else fileFront();
      });
    }
    showRoot.querySelector('[data-showcase-prev]').addEventListener('click', stepBack);
    showRoot.querySelector('[data-showcase-next]').addEventListener('click', fileFront);
    window.addEventListener('resize', function () {
      fitStack();
      if (!busy) layout(false, -1);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        fitStack();
        if (!busy) layout(false, -1);
      });
    }
    var flowBg = showRoot.querySelector('.sc-flow-bg');
    if (flowBg) {
      flowBg.addEventListener('load', function () {
        fitStack();
        if (!busy) layout(false, -1);
      });
    }
    window.refitDeveloperShowcase = function () {
      fitStack();
      if (!busy) layout(false, -1);
    };
  }

  var taskMap = {
    monetize: {
      title: '为游戏选择变现方式',
      intro: '提供游戏形态和玩法，让 AI Agent 帮你选择。',
      text: '请根据我的游戏形态与玩法，比较广告、内购和买断，帮助选择并接入合适的变现方式。缺少信息时请问我。\n\n参考文档：https://developer.taptap.cn/docs/',
    },
    operate: {
      title: '和 AI 一起安排运营',
      intro: '提供游戏链接、当前阶段和最想解决的问题。',
      text: '请结合我的游戏阶段、玩家反馈和已有数据，提出下一步 TapTap 运营建议。对外发布内容前让我确认。\n\n参考文档：https://developer.taptap.cn/docs/',
    },
  };
  var promptDialog = document.getElementById('promptDialog');
  var promptCopy = document.getElementById('promptCopy');
  var currentTaskText = '';
  function showToast(text) {
    var toast = document.getElementById('modToast');
    if (!toast) return;
    toast.textContent = text;
    toast.className = 'mod-toast is-on';
    setTimeout(function () {
      toast.className = 'mod-toast';
    }, 2400);
  }
  function openTask(key) {
    var task = taskMap[key];
    if (!task || !promptDialog) return;
    currentTaskText = task.text;
    document.getElementById('promptTitle').textContent = task.title;
    document.getElementById('promptIntro').textContent = task.intro;
    document.getElementById('promptFull').textContent = task.text;
    if (promptDialog.showModal) promptDialog.showModal();
  }
  document.addEventListener('click', function (event) {
    var node = event.target;
    if (node.closest) node = node.closest('[data-task],[data-close]');
    if (!node || !node.getAttribute) return;
    if (node.getAttribute('data-task')) openTask(node.getAttribute('data-task'));
    if (node.hasAttribute('data-close') && promptDialog && promptDialog.close) promptDialog.close();
  });
  if (promptCopy)
    promptCopy.addEventListener('click', function () {
      function done(ok) {
        showToast(ok ? '已复制，粘贴到你的 AI Agent 即可' : '可在指令框中选择文字并复制');
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(currentTaskText).then(
          function () {
            done(true);
          },
          function () {
            done(false);
          },
        );
        return;
      }
      var area = document.createElement('textarea');
      area.value = currentTaskText;
      document.body.appendChild(area);
      area.select();
      try {
        done(document.execCommand('copy'));
      } catch (err) {
        done(false);
      }
      area.parentNode.removeChild(area);
    });

  var waveOptions = {
    color: '#2cffe2',
    accent: '#b0baff',
    split: 0,
    angle: 0,
    taper: 0,
    fray: 0,
    enableMouseInteraction: false,
    opacity: 0.85,
    speed: 0.3,
    brightness: 1.2,
    lineCount: 100,
    softness: 0.4,
    amplitude: 1.15,
    thickness: 0.5,
    waves: 0.35,
    distance: 0.92,
    fan: 1,
    headroom: 0.32,
  };
  function mountBrowserWaves() {
    var waveNodes = document.querySelectorAll('.browser-wave');
    var waveIndex;
    for (waveIndex = 0; waveIndex < waveNodes.length; waveIndex++) {
      if (waveNodes[waveIndex].getAttribute('data-wave') === 'on') continue;
      waveNodes[waveIndex].setAttribute('data-wave', 'on');
      var options = {};
      var waveKey;
      for (waveKey in waveOptions) {
        if (waveOptions.hasOwnProperty(waveKey)) options[waveKey] = waveOptions[waveKey];
      }
      options.timeOffset = waveIndex === 0 ? 0 : 24;
      mountThreads(waveNodes[waveIndex], waveNodes[waveIndex].querySelector('canvas'), options);
    }
  }
  mountBrowserWaves();
  window.refreshDeveloperBrowser = function () {
    mountBrowserWaves();
    fitBrowser();
    var slot = document.getElementById('browserSlot');
    if (slot && !slot.clientWidth && window.requestAnimationFrame) {
      window.requestAnimationFrame(function () {
        mountBrowserWaves();
        fitBrowser();
      });
    }
  };

  var rhythmCols = document.querySelectorAll('.rhythm__col');
  var rhythmIndex = 0;
  var rhythmTimer = 0;
  function rhythmSelect(index) {
    var i;
    for (i = 0; i < rhythmCols.length; i++) {
      if (i === index) rhythmCols[i].classList.add('is-on');
      else rhythmCols[i].classList.remove('is-on');
    }
    rhythmIndex = index;
  }
  function rhythmArm() {
    if (rhythmTimer) clearTimeout(rhythmTimer);
    rhythmTimer = setTimeout(function () {
      rhythmSelect((rhythmIndex + 1) % rhythmCols.length);
      rhythmArm();
    }, 3000);
  }
  if (rhythmCols.length) {
    rhythmSelect(0);
    rhythmArm();
    var rhythmI;
    for (rhythmI = 0; rhythmI < rhythmCols.length; rhythmI++) {
      (function (index) {
        rhythmCols[index].addEventListener('mouseenter', function () {
          if (rhythmTimer) clearTimeout(rhythmTimer);
          rhythmTimer = 0;
          rhythmSelect(index);
        });
        rhythmCols[index].addEventListener('mouseleave', function () {
          rhythmArm();
        });
      })(rhythmI);
    }
  }

  var litTile = null;
  function tileOf(node) {
    while (node && node !== document) {
      if (node.classList && node.classList.contains('studio-tile')) return node;
      node = node.parentNode;
    }
    return null;
  }
  function stageForTile(tile) {
    var tiles = document.querySelectorAll('.studio-flow .studio-tile');
    var name = '';
    if (tiles[0] === tile) name = 'bricks';
    else if (tiles[1] === tile) name = 'booth';
    if (!name) return null;
    return document.querySelector('[data-hl="' + name + '"]');
  }
  function lightStage(stage, on) {
    if (!stage) return;
    var ev = new PointerEvent(on ? 'pointermove' : 'pointerleave', {
      bubbles: true,
      pointerType: 'mouse',
      clientX: 1,
      clientY: 1,
    });
    stage.dispatchEvent(ev);
  }
  document.addEventListener('mouseover', function (event) {
    var tile = tileOf(event.target);
    if (tile === litTile) return;
    if (litTile) lightStage(stageForTile(litTile), false);
    litTile = tile;
    if (tile) lightStage(stageForTile(tile), true);
  });
  document.addEventListener('mouseout', function (event) {
    if (!litTile) return;
    var to = event.relatedTarget;
    if (to && litTile.contains(to)) return;
    lightStage(stageForTile(litTile), false);
    litTile = null;
  });

  function mountGrowthCurve() {
    var root = document.querySelector('.growth-curve');
    var plate = document.querySelector('.mod-plate');
    var money = document.querySelector('.mod-money');
    var growthMod = document.querySelector('.mod-growth');
    var svg = root && root.querySelector('.growth-curve__svg');
    var tip = root && root.querySelector('.growth-tip');
    var dateEl = root && root.querySelector('.growth-tip__date');
    var copyEl = root && root.querySelector('.growth-tip__copy');
    var iconPath = root && root.querySelector('.growth-tip__icon path');
    if (!root || !plate || !money || !svg || !tip || !dateEl || !copyEl || !iconPath) return;
    plate.appendChild(tip);

    var NS = 'http://www.w3.org/2000/svg';
    var growth = [
      2, 3.2, 4.4, 5.6, 6.8, 8, 9.2, 10.4, 11.6, 12.8, 14, 15.5, 18, 21, 24, 27, 30, 33, 36, 38.5, 41, 43, 45, 50, 56,
      62, 68, 73, 77, 81, 84, 86, 87.5, 88.5, 89, 83, 76, 71, 76, 81, 85, 89, 92, 94, 95, 96,
    ];
    var series = [
      { date: '2025-11-01', downloads: 5178081 },
      { date: '2025-12-01', downloads: 5489688 },
      { date: '2026-01-01', downloads: 6231227 },
      { date: '2026-02-01', downloads: 6834898 },
      { date: '2026-03-01', downloads: 9175239 },
      { date: '2026-04-01', downloads: 10302338 },
      { date: '2026-05-01', downloads: 14020027 },
      { date: '2026-06-01', downloads: 15071325 },
      { date: '2026-07-01', downloads: 16325897 },
      { date: '2026-08-01', downloads: 18316515 },
      { date: '2026-09-01', downloads: 22714261 },
      { date: '2026-10-01', downloads: 25570691 },
    ];
    var months = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];
    var points = [];
    var active = -1;
    var built = false;
    var area;
    var line;
    var cursor;
    var endDot;
    var activeDot;
    var curveOffset = 0;
    function svgEl(name, attrs) {
      var node = document.createElementNS(NS, name);
      var key;
      for (key in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, key)) node.setAttribute(key, attrs[key]);
      }
      return node;
    }
    function num(value) {
      return Math.round(value * 100) / 100;
    }
    function fmtDate(iso) {
      var parts = iso.split('-');
      return months[Number(parts[1]) - 1] + ' ' + parts[0];
    }
    function fmtNum(value) {
      return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }
    function monotone(pts) {
      var count = pts.length;
      var dx = [];
      var slope = [];
      var tangent = [];
      var i;
      for (i = 0; i < count - 1; i++) {
        dx[i] = pts[i + 1].x - pts[i].x;
        slope[i] = (pts[i + 1].y - pts[i].y) / dx[i];
      }
      tangent[0] = slope[0];
      tangent[count - 1] = slope[count - 2];
      for (i = 1; i < count - 1; i++) {
        if (slope[i - 1] * slope[i] <= 0) tangent[i] = 0;
        else tangent[i] = (slope[i - 1] + slope[i]) / 2;
      }
      for (i = 0; i < count - 1; i++) {
        if (Math.abs(slope[i]) < 1e-6) {
          tangent[i] = 0;
          tangent[i + 1] = 0;
        } else {
          var a = tangent[i] / slope[i];
          var b = tangent[i + 1] / slope[i];
          var hypot = a * a + b * b;
          if (hypot > 9) {
            var scale = 3 / Math.sqrt(hypot);
            tangent[i] = scale * a * slope[i];
            tangent[i + 1] = scale * b * slope[i];
          }
        }
      }
      var d = 'M' + num(pts[0].x) + ',' + num(pts[0].y);
      for (i = 0; i < count - 1; i++) {
        var dx3 = dx[i] / 3;
        d += 'C' + num(pts[i].x + dx3) + ',' + num(pts[i].y + tangent[i] * dx3);
        d += ' ' + num(pts[i + 1].x - dx3) + ',' + num(pts[i + 1].y - tangent[i + 1] * dx3);
        d += ' ' + num(pts[i + 1].x) + ',' + num(pts[i + 1].y);
      }
      return d;
    }
    function build(height) {
      var defs = svgEl('defs');
      var guide = svgEl('linearGradient', {
        id: 'gc-guide',
        gradientUnits: 'userSpaceOnUse',
        x1: '0',
        x2: '0',
        y1: '16',
        y2: String(height),
      });
      guide.appendChild(svgEl('stop', { offset: '0', 'stop-color': '#8ce8c9', 'stop-opacity': '0' }));
      guide.appendChild(svgEl('stop', { offset: '0.2', 'stop-color': '#8ce8c9', 'stop-opacity': '0.08' }));
      guide.appendChild(svgEl('stop', { offset: '0.65', 'stop-color': '#8ce8c9', 'stop-opacity': '0.24' }));
      guide.appendChild(svgEl('stop', { offset: '1', 'stop-color': '#8ce8c9', 'stop-opacity': '0.5' }));
      var base = svgEl('linearGradient', { id: 'gc-base', x1: '0', y1: '0', x2: '1', y2: '1' });
      base.appendChild(svgEl('stop', { offset: '0', 'stop-color': 'rgba(184,245,232,0.115)' }));
      base.appendChild(svgEl('stop', { offset: '1', 'stop-color': 'rgba(0,201,182,0.294)' }));
      var highlight = svgEl('radialGradient', { id: 'gc-highlight', cx: '70%', cy: '30%', r: '85%' });
      highlight.appendChild(svgEl('stop', { offset: '0', 'stop-color': '#c8f6ec', 'stop-opacity': '0.256' }));
      highlight.appendChild(svgEl('stop', { offset: '1', 'stop-color': '#c8f6ec', 'stop-opacity': '0' }));
      var fade = svgEl('linearGradient', { id: 'gc-fade', x1: '0', x2: '0', y1: '0', y2: '1' });
      fade.appendChild(svgEl('stop', { offset: '0', 'stop-color': '#ffffff', 'stop-opacity': '0' }));
      fade.appendChild(svgEl('stop', { offset: '0.3', 'stop-color': '#ffffff', 'stop-opacity': '0.08' }));
      fade.appendChild(svgEl('stop', { offset: '0.7', 'stop-color': '#ffffff', 'stop-opacity': '0.45' }));
      fade.appendChild(svgEl('stop', { offset: '1', 'stop-color': '#ffffff', 'stop-opacity': '0.5' }));
      var mask = svgEl('mask', {
        id: 'gc-mask',
        maskUnits: 'userSpaceOnUse',
        x: '0',
        y: '0',
        width: '1000',
        height: '400',
      });
      mask.appendChild(svgEl('rect', { x: '0', y: '0', width: '1000', height: '400', fill: 'url(#gc-fade)' }));
      var pattern = svgEl('pattern', {
        id: 'gc-fill',
        patternUnits: 'objectBoundingBox',
        preserveAspectRatio: 'none',
        viewBox: '0 0 1000 400',
        width: '1',
        height: '1',
      });
      var masked = svgEl('g', { mask: 'url(#gc-mask)' });
      masked.appendChild(svgEl('rect', { x: '0', y: '0', width: '1000', height: '400', fill: 'url(#gc-base)' }));
      masked.appendChild(svgEl('rect', { x: '0', y: '0', width: '1000', height: '400', fill: 'url(#gc-highlight)' }));
      pattern.appendChild(masked);
      var lineGrad = svgEl('linearGradient', {
        id: 'gc-line',
        gradientUnits: 'userSpaceOnUse',
        x1: '0',
        y1: '0',
        x2: '1',
        y2: '0',
      });
      lineGrad.appendChild(svgEl('stop', { offset: '0', 'stop-color': '#8ce8c9', 'stop-opacity': '0.22' }));
      lineGrad.appendChild(svgEl('stop', { offset: '0.55', 'stop-color': '#5ad8c4', 'stop-opacity': '0.62' }));
      lineGrad.appendChild(svgEl('stop', { offset: '1', 'stop-color': '#00c9b6', 'stop-opacity': '1' }));
      defs.appendChild(guide);
      defs.appendChild(base);
      defs.appendChild(highlight);
      defs.appendChild(fade);
      defs.appendChild(mask);
      defs.appendChild(pattern);
      defs.appendChild(lineGrad);
      area = svgEl('path', { class: 'growth-curve__area', fill: 'url(#gc-fill)' });
      line = svgEl('path', {
        class: 'growth-curve__line',
        fill: 'none',
        stroke: 'url(#gc-line)',
        'stroke-width': '1.25',
      });
      cursor = svgEl('line', {
        class: 'growth-curve__cursor',
        x1: '0',
        y1: '16',
        x2: '0',
        y2: String(height),
        stroke: 'url(#gc-guide)',
        'stroke-width': '1',
        'stroke-linecap': 'round',
        visibility: 'hidden',
      });
      endDot = svgEl('circle', {
        class: 'growth-curve__end growth-curve__active',
        r: '7',
        fill: '#00d9c5',
        stroke: '#1b203b',
        'stroke-width': '4',
      });
      activeDot = svgEl('circle', {
        class: 'growth-curve__active',
        r: '7',
        fill: '#00d9c5',
        stroke: '#1b203b',
        'stroke-width': '4',
        visibility: 'hidden',
      });
      svg.appendChild(defs);
      svg.appendChild(area);
      svg.appendChild(line);
      svg.appendChild(cursor);
      svg.appendChild(endDot);
      svg.appendChild(activeDot);
      built = true;
    }
    function hide() {
      active = -1;
      if (cursor) cursor.setAttribute('visibility', 'hidden');
      if (activeDot) activeDot.setAttribute('visibility', 'hidden');
      tip.className = 'growth-tip';
    }
    var stages = [
      {
        name: '预约与首曝',
        copy: '建立预约页，提前积累关注。上线时通知预约玩家。',
        icon: 'M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-38.34-85.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35A8,8,0,0,1,169.66,122.34Z',
      },
      {
        name: '测试与反馈',
        copy: '分阶段招募玩家，验证玩法，并看清反馈。',
        icon: 'M221.69,199.77,160,96.92V40h8a8,8,0,0,0,0-16H88a8,8,0,0,0,0,16h8V96.92L34.31,199.77A16,16,0,0,0,48,224H208a16,16,0,0,0,13.72-24.23ZM110.86,103.25A7.93,7.93,0,0,0,112,99.14V40h32V99.14a7.93,7.93,0,0,0,1.14,4.11L183.36,167c-12,2.37-29.07,1.37-51.75-10.11-15.91-8.05-31.05-12.32-45.22-12.81ZM48,208l28.54-47.58c14.25-1.74,30.31,1.85,47.82,10.72,19,9.61,35,12.88,48,12.88a69.89,69.89,0,0,0,19.55-2.7L208,208Z',
      },
      {
        name: '首发与活动',
        copy: '推送首发通知，激活预约玩家，冲高曝光。',
        icon: 'M223.85,47.12a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.41,27.07L132.69,64H74.36A15.91,15.91,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A15.91,15.91,0,0,0,192,181.64V123.31l4.77-4.77C223.45,91.86,224.6,59.71,223.85,47.12ZM74.36,80h42.33L77.16,119.52,40,114.34Zm74.41-9.45a76.65,76.65,0,0,1,59.11-22.47,76.46,76.46,0,0,1-22.42,59.16L128,164.68,91.32,128ZM176,181.64,141.67,216l-5.19-37.17L176,139.31Zm-74.16,9.5C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Z',
      },
      {
        name: '更新与社区',
        copy: '用更新、社区和合适的变现，让收益持续发生。',
        icon: 'M216,40H136V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H79.36L57.75,219a8,8,0,0,0,12.5,10l29.59-37h56.32l29.59,37a8,8,0,1,0,12.5-10l-21.61-27H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,136H40V56H216V176ZM104,120v24a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm32-16v40a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32-16v56a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Z',
      },
    ];
    function show(index) {
      if (!points.length) return;
      if (index < 0) index = 0;
      if (index > points.length - 1) index = points.length - 1;
      active = index;
      var pt = points[index];
      var stageRatio = root.clientWidth ? pt.x / root.clientWidth : 0;
      var stageIndex = 3;
      if (stageRatio < 0.31) stageIndex = 0;
      else if (stageRatio < 0.65) stageIndex = 1;
      else if (stageRatio < 0.8) stageIndex = 2;
      var stage = stages[stageIndex];
      cursor.setAttribute('visibility', 'visible');
      cursor.setAttribute('x1', String(pt.x));
      cursor.setAttribute('x2', String(pt.x));
      activeDot.setAttribute('visibility', 'visible');
      activeDot.setAttribute('cx', String(pt.x));
      activeDot.setAttribute('cy', String(pt.y));
      iconPath.setAttribute('d', stage.icon);
      dateEl.textContent = stage.name;
      copyEl.textContent = stage.copy;
      tip.setAttribute('data-stage', String(stageIndex));
      tip.className = 'growth-tip is-on';
      var width = root.clientWidth;
      var height = root.clientHeight;
      var tipWidth = tip.offsetWidth;
      var tipHeight = tip.offsetHeight;
      var left = pt.x + curveOffset + 16;
      var top = pt.y - tipHeight / 2;
      if (left + tipWidth > width - 8) left = pt.x - 16 - tipWidth;
      if (left < 8) left = 8;
      if (top < 8) top = 8;
      if (top + tipHeight > height - 8) top = height - tipHeight - 8;
      tip.style.left = left + 'px';
      tip.style.top = root.offsetTop + top + 'px';
    }
    function markActive() {
      var rect = root.getBoundingClientRect();
      var view = window.innerHeight || document.documentElement.clientHeight;
      var visible = Math.min(rect.bottom, view) - Math.max(rect.top, 0);
      if (rect.height && visible / rect.height >= 0.15) root.setAttribute('data-active', 'true');
    }
    function layout() {
      if (!document.querySelector('.dc.dc--night')) {
        hide();
        if (growthMod) growthMod.style.marginTop = '';
        return;
      }
      var width = root.clientWidth;
      if (!width) return;
      var curveWidth = width < 560 ? 560 : width;
      curveOffset = (width - curveWidth) / 2;
      var sizeWidth = curveWidth;
      if (sizeWidth > 1280) sizeWidth = 1280;
      if (sizeWidth < 640) sizeWidth = 640;
      var scale = sizeWidth / 1440;
      var baseHeight = 400 * scale;
      var plot = 384 * scale;
      if (growthMod) growthMod.style.marginTop = 240 * scale + 'px';
      var srcW = 3852.5;
      var srcH = 570.9992065429688;
      var cubics = [
        [167, 563.6658730506897, 537.3000030517578, 544.1992073059082, 682.5, 524.9992065429688],
        [864, 500.99920654296875, 897.5, 553.9992065429688, 1055, 539.4992065429688],
        [1212.5, 524.9992065429688, 1250.7882995605469, 428.1511878967285, 1360, 365.4989318847656],
        [1455, 310.9996032714844, 1493.3277740478516, 516.6343765258789, 1660.5, 436.9996032714844],
        [1935.4961301, 305.999206543, 2144.4861301, 355.374206543, 2384.9961301, 336.500206543],
        [2607.9961301, 319.000206543, 2636.9961301, 130.000206543, 2725.4961301, 53.500206543],
        [2780.9461301, 5.573206543, 2840.6061301, 121.047206543, 2910.4961301, -2.999793457],
        [3072.4961301, -290.499793457, 3107.9961301, -33.999793457, 3205.4961301, -22.999793457],
        [3302.9961301, -11.999793457, 3318.4261301, -145.546793457, 3481.9961301, -175.999793457],
        [3669.9961301, -210.999793457, 3693.6961301, -202.157793457, 3851.9961301, -376.999793457],
      ];
      var peak = cubics[cubics.length - 1][5];
      var extra = (-peak / srcH) * plot;
      var dotOuter = 9;
      var glowRoom = 16;
      var topPad = 16 * scale;
      var topRoom = dotOuter + glowRoom - topPad;
      if (topRoom < 0) topRoom = 0;
      var height = baseHeight + extra + topRoom;
      var drop = 50;
      if (width <= 980) drop += 80;
      else drop += 60;
      drop -= 40;
      root.style.height = height + 'px';
      root.style.top =
        money.offsetTop +
        money.offsetHeight -
        baseHeight / 2 -
        20 * scale -
        extra +
        80 * scale -
        80 +
        drop -
        topRoom +
        'px';
      if (!built) build(height);
      var guide = svg.querySelector('#gc-guide');
      if (guide) guide.setAttribute('y2', String(height));
      var lineGradEl = svg.querySelector('#gc-line');
      if (lineGradEl) lineGradEl.setAttribute('x2', String(curveWidth));
      if (cursor) cursor.setAttribute('y2', String(height));
      svg.setAttribute('width', String(curveWidth));
      svg.setAttribute('height', String(height));
      svg.setAttribute('viewBox', '0 0 ' + curveWidth + ' ' + height);
      svg.style.width = curveWidth + 'px';
      svg.style.marginLeft = curveOffset + 'px';
      var drawWidth = curveWidth - 8 - dotOuter - glowRoom;
      function mapX(x) {
        return (x / srcW) * drawWidth;
      }
      function mapY(y) {
        return topPad + topRoom + extra + (y / srcH) * plot;
      }
      function bez(a, b, c, d, t) {
        var u = 1 - t;
        return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
      }
      var sx = 0;
      var sy = srcH;
      var d = 'M' + num(mapX(sx)) + ',' + num(mapY(sy));
      points = [];
      points.push({ x: mapX(sx), y: mapY(sy) });
      var i;
      var k;
      for (i = 0; i < cubics.length; i++) {
        var c = cubics[i];
        d += 'C' + num(mapX(c[0])) + ',' + num(mapY(c[1]));
        d += ' ' + num(mapX(c[2])) + ',' + num(mapY(c[3]));
        d += ' ' + num(mapX(c[4])) + ',' + num(mapY(c[5]));
        for (k = 1; k <= 12; k++) {
          var t = k / 12;
          points.push({
            x: bez(sx, c[0], c[2], c[4], t),
            y: bez(sy, c[1], c[3], c[5], t),
          });
          points[points.length - 1].x = mapX(points[points.length - 1].x);
          points[points.length - 1].y = mapY(points[points.length - 1].y);
        }
        sx = c[4];
        sy = c[5];
      }
      var cap = mapY(peak);
      var areaD =
        d + 'L' + num(points[points.length - 1].x) + ',' + num(cap) + 'L' + num(points[0].x) + ',' + num(cap) + 'Z';
      line.setAttribute('d', d);
      area.setAttribute('d', areaD);
      endDot.setAttribute('cx', String(points[points.length - 1].x));
      endDot.setAttribute('cy', String(points[points.length - 1].y));
      markActive();
      if (active >= 0) show(active);
    }

    plate.addEventListener('mousemove', function (event) {
      if (!document.querySelector('.dc.dc--night') || !points.length) return;
      var rect = root.getBoundingClientRect();
      if (
        event.clientY < rect.top ||
        event.clientY > rect.bottom ||
        event.clientX < rect.left ||
        event.clientX > rect.right
      ) {
        if (document.activeElement !== svg) hide();
        return;
      }
      var hoverX = event.clientX - rect.left - curveOffset;
      var hoverIndex = 0;
      var hoverDist = Math.abs(points[0].x - hoverX);
      var hoverI;
      for (hoverI = 1; hoverI < points.length; hoverI++) {
        var nextDist = Math.abs(points[hoverI].x - hoverX);
        if (nextDist <= hoverDist) {
          hoverDist = nextDist;
          hoverIndex = hoverI;
        }
      }
      show(hoverIndex);
    });
    plate.addEventListener('mouseleave', function () {
      if (document.activeElement === svg) return;
      hide();
    });
    svg.addEventListener('keydown', function (event) {
      var key = event.key || '';
      var code = event.keyCode;
      var dir = 0;
      if (key === 'ArrowLeft' || code === 37) dir = -1;
      else if (key === 'ArrowRight' || code === 39) dir = 1;
      else return;
      event.preventDefault();
      if (!points.length) return;
      show((active < 0 ? points.length - 1 : active) + dir);
    });
    svg.addEventListener('blur', hide);
    window.addEventListener('resize', layout);
    if (window.MutationObserver) {
      var dc = document.querySelector('.dc');
      if (dc) new MutationObserver(layout).observe(dc, { attributes: true, attributeFilter: ['class'] });
    }
    layout();
  }
  mountGrowthCurve();
  mountHeroDots();
  mountFinaleWaves();
  mountFinaleParticles();
};
function canvasBlurWorks() {
  var canvas = document.createElement('canvas');
  var ctx = canvas.getContext && canvas.getContext('2d');
  var pixel;
  if (!ctx || ctx.filter === undefined) return false;
  canvas.width = 16;
  canvas.height = 16;
  try {
    ctx.filter = 'blur(8px)';
  } catch (err) {
    return false;
  }
  if (!ctx.filter) return false;
  ctx.fillStyle = '#fff';
  ctx.fillRect(7, 7, 2, 2);
  try {
    pixel = ctx.getImageData(0, 8, 1, 1).data;
  } catch (err) {
    return false;
  }
  return pixel[3] > 0;
}
function mountFinaleWaves() {
  var root = document.querySelector('.finale');
  var layer = root && root.getElementsByClassName('finale-waves')[0];
  if (!root || !layer) return;
  var filterBlur = canvasBlurWorks();
  var passes = [
    { blur: 30, canvas: null, ctx: null },
    { blur: 2, canvas: null, ctx: null },
    { blur: 15, canvas: null, ctx: null },
    { blur: 2, canvas: null, ctx: null },
  ];
  var noise = makeNoise3D();
  var colors = [
    { color: '#00d9c5', alpha: 0.378 },
    { color: '#0da8ab', alpha: 0.72 },
    { color: '#1bd3e7', alpha: 0.27 },
    { color: '#26edcf', alpha: 0.2 },
  ];
  var nt = 0;
  var frame = 0;
  var running = true;
  var reduced = false;
  var passCount = filterBlur ? 1 : passes.length;
  var passIndex;
  if (window.matchMedia) {
    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced = !!(motion && motion.matches);
  }
  for (passIndex = 0; passIndex < passCount; passIndex++) {
    var canvas = document.createElement('canvas');
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.className = filterBlur ? 'finale-wave' : 'finale-wave finale-wave--' + passes[passIndex].blur;
    layer.appendChild(canvas);
    if (filterBlur) {
      var share;
      for (share = 0; share < passes.length; share++) {
        passes[share].canvas = canvas;
        passes[share].ctx = ctx;
      }
      break;
    }
    passes[passIndex].canvas = canvas;
    passes[passIndex].ctx = ctx;
  }
  function drawWidth() {
    var view = root.clientWidth || 1;
    return view <= 560 ? 560 : view;
  }
  function waveCenter() {
    var title = root.getElementsByTagName('h2')[0];
    if (!title) return (root.clientHeight || 1) * 0.42;
    var rootBox = root.getBoundingClientRect();
    var titleBox = title.getBoundingClientRect();
    return titleBox.top + titleBox.height / 2 - rootBox.top + 136;
  }
  function eachCanvas(fn) {
    var seen = [];
    var i;
    for (i = 0; i < passes.length; i++) {
      if (!passes[i].canvas || seen.indexOf(passes[i].canvas) >= 0) continue;
      seen.push(passes[i].canvas);
      fn(passes[i]);
    }
  }
  function resize() {
    var ratio = window.devicePixelRatio || 1;
    var w = drawWidth();
    var h = root.clientHeight || 1;
    if (ratio > 2) ratio = 2;
    layer.style.width = w + 'px';
    layer.style.height = h + 'px';
    layer.style.marginLeft = -w / 2 + 'px';
    eachCanvas(function (pass) {
      pass.canvas.width = Math.floor(w * ratio);
      pass.canvas.height = Math.floor(h * ratio);
      pass.canvas.style.width = w + 'px';
      pass.canvas.style.height = h + 'px';
      pass.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    });
    placeWaves();
  }
  function drawWave(ctx, index, color, alpha, edgeHalf, centerHalf, amplitude, delay, pull) {
    var w = drawWidth();
    var centerY = waveCenter();
    var pts = [];
    var mid = w / 2;
    var x;
    var y;
    var time = nt - (delay || 0);
    var wave;
    var thin;
    if (!amplitude) amplitude = 100;
    ctx.globalAlpha = alpha;
    for (x = 0; x <= w; x += 6) {
      wave = noise(x / 900, 0.32 * index, time) * amplitude;
      if (pull) {
        thin = noise(x / 900, 0.32 * colors.length, nt) * 50;
        wave += (thin - wave) * pull;
      }
      y = wave + centerY;
      var dist = mid ? Math.abs(x - mid) / mid : 0;
      if (dist > 1) dist = 1;
      var fade = 1 - dist;
      pts.push({ x: x, y: y, half: edgeHalf + (centerHalf - edgeHalf) * fade * fade });
    }
    if (!pts.length) return;
    var last = pts[pts.length - 1];
    if (last.x < w) pts.push({ x: w, y: last.y, half: edgeHalf });
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y - pts[0].half);
    var p;
    for (p = 1; p < pts.length; p++) ctx.lineTo(pts[p].x, pts[p].y - pts[p].half);
    for (p = pts.length - 1; p >= 0; p--) ctx.lineTo(pts[p].x, pts[p].y + pts[p].half);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  function placeWaves() {
    var view = root.clientWidth || 1;
    var scroller = document.querySelector('.home');
    var docs = document.querySelector('.mod-docs');
    var shift = view <= 560 ? -40 : 0;
    if (view > 560 && scroller) {
      var scrollerBox = scroller.getBoundingClientRect();
      var finaleBox = root.getBoundingClientRect();
      var scrollTop = scroller.scrollTop;
      var viewH = scroller.clientHeight || 1;
      var maxScroll = scroller.scrollHeight - viewH;
      var finaleTop = finaleBox.top - scrollerBox.top + scrollTop;
      var enter = finaleTop - viewH;
      var span = maxScroll - enter;
      var progress = 1;
      var lift = waveCenter();
      var docsBox;
      var docsCenter;
      if (span > 1) {
        progress = (scrollTop - enter) / span;
        if (progress < 0) progress = 0;
        if (progress > 1) progress = 1;
      }
      if (docs) {
        docsBox = docs.getBoundingClientRect();
        docsCenter = docsBox.top - scrollerBox.top + scrollTop + docsBox.height / 2;
        lift = finaleTop + waveCenter() - docsCenter;
      }
      if (lift < 0) lift = 0;
      shift = -lift * 0.5 * (1 - progress);
    }
    layer.style.webkitTransform = 'translateY(' + shift + 'px)';
    layer.style.transform = 'translateY(' + shift + 'px)';
  }
  function passCtx(index) {
    var pass = passes[index];
    if (filterBlur && pass.ctx.filter !== undefined) pass.ctx.filter = 'blur(' + pass.blur + 'px)';
    return pass.ctx;
  }
  function draw() {
    var w = drawWidth();
    var h = root.clientHeight;
    var i;
    eachCanvas(function (pass) {
      if (filterBlur && pass.ctx.filter !== undefined) pass.ctx.filter = 'none';
      pass.ctx.clearRect(0, 0, w, h);
    });
    if (!reduced) nt += 0.0011;
    var soft = passCtx(0);
    for (i = 0; i < colors.length; i++) drawWave(soft, i, colors[i].color, colors[i].alpha, 1.5, 25, i < 3 ? 75 : 100);
    drawWave(passCtx(1), colors.length, '#26edcf', 0.8, 0, 1, 50);
    drawWave(passCtx(2), colors.length + 1, '#26edcf', 1, 0.5, 5, 100, 0, 0.35);
    var crisp = passCtx(3);
    drawWave(crisp, colors.length, '#26edcf', 0.3, 0, 1, 50, 0.12);
    drawWave(crisp, colors.length, '#26edcf', 0.22, 0, 1, 50, 0.24);
    eachCanvas(function (pass) {
      pass.ctx.globalAlpha = 1;
      if (filterBlur && pass.ctx.filter !== undefined) pass.ctx.filter = 'none';
    });
    placeWaves();
  }
  function loop() {
    if (!running) return;
    draw();
    if (!reduced) frame = window.requestAnimationFrame(loop);
  }
  resize();
  loop();
  window.addEventListener('resize', function () {
    resize();
    if (reduced) draw();
  });
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (entries) {
      var seen = entries[0] && entries[0].isIntersecting;
      if (seen && !running && !reduced) {
        running = true;
        loop();
      } else if (!seen) {
        running = false;
        if (frame) window.cancelAnimationFrame(frame);
      }
    }).observe(root);
  }
}
function mountFinaleParticles() {
  var root = document.querySelector('.finale');
  var layer = root && root.getElementsByClassName('finale-particles')[0];
  if (!root || !layer) return;
  var travel = 2000;
  var counts = [
    Math.round(Math.round(Math.round((700 * 2) / 3) / 2) / 2),
    Math.round(Math.round((200 * 2) / 3) / 2),
    Math.round(Math.round(Math.round((100 * 2) / 3) / 2) / 2),
  ];
  var colors = ['0,217,197', '13,168,171', '27,211,231', '38,237,207'];
  var alphaBands = [
    [35, 50],
    [23, 34],
    [10, 22],
  ];
  var fields = layer.getElementsByClassName('finale-starfield');
  var hazes = layer.getElementsByClassName('finale-hazes')[0];
  var movers = [];
  var i;
  var n;
  function randomSpan(min, max) {
    return Math.round((min + Math.random() * (max - min)) * 10) / 10;
  }
  function spreadDuration(index, count, min, max) {
    var t = count <= 1 ? 0.5 : index / (count - 1);
    var jitter = (Math.random() - 0.5) * ((max - min) / Math.max(count, 1));
    var value = min + t * (max - min) + jitter;
    if (value < min) value = min;
    if (value > max) value = max;
    return Math.round(value * 10) / 10;
  }
  function addPair(parent, className, y, background, duration) {
    var node = document.createElement('div');
    var clone;
    var delay = -randomSpan(0, duration);
    node.className = className;
    node.style.top = y + 'px';
    if (background) node.style.background = background;
    node.style.webkitAnimationDuration = duration + 's';
    node.style.animationDuration = duration + 's';
    node.style.webkitAnimationDelay = delay + 's';
    node.style.animationDelay = delay + 's';
    clone = node.cloneNode(false);
    clone.style.top = y + travel + 'px';
    parent.appendChild(node);
    parent.appendChild(clone);
    return [node, clone];
  }
  var specs = [
    { field: fields[0], count: counts[0], className: 'finale-mote', band: alphaBands[0], min: 45, max: 320 },
    {
      field: fields[1],
      count: counts[1],
      className: 'finale-mote finale-mote--md',
      band: alphaBands[1],
      min: 55,
      max: 380,
    },
    {
      field: fields[2],
      count: counts[2],
      className: 'finale-mote finale-mote--lg',
      band: alphaBands[2],
      min: 75,
      max: 460,
    },
  ];
  for (i = 0; i < specs.length; i++) {
    if (!specs[i].field) continue;
    for (n = 0; n < specs[i].count; n++) {
      var alpha = (specs[i].band[0] + Math.floor(Math.random() * (specs[i].band[1] - specs[i].band[0] + 1))) / 100;
      var background = 'rgba(' + colors[Math.floor(Math.random() * colors.length)] + ',' + alpha + ')';
      movers.push({
        x: Math.random(),
        kind: 'mote',
        nodes: addPair(
          specs[i].field,
          specs[i].className,
          Math.floor(Math.random() * travel),
          background,
          randomSpan(specs[i].min, specs[i].max),
        ),
      });
    }
  }
  if (hazes) {
    for (n = 0; n < 10; n++) {
      movers.push({
        x: Math.random(),
        kind: 'haze',
        nodes: addPair(hazes, 'finale-haze', Math.floor(Math.random() * travel), '', spreadDuration(n, 10, 220, 360)),
      });
    }
  }
  function paint() {
    var view = root.clientWidth || 1;
    var width = view <= 560 ? 560 : view;
    var g;
    var m;
    var left;
    var hide;
    var moteIndex = 0;
    if (view <= 560) {
      layer.style.left = '50%';
      layer.style.right = 'auto';
      layer.style.width = '560px';
      layer.style.marginLeft = '-280px';
    } else {
      layer.style.left = '';
      layer.style.right = '';
      layer.style.width = '';
      layer.style.marginLeft = '';
    }
    for (g = 0; g < movers.length; g++) {
      hide = false;
      if (view <= 560 && movers[g].kind === 'haze') hide = true;
      if (movers[g].kind === 'mote') {
        if (view <= 560 && moteIndex % 2 === 1) hide = true;
        moteIndex += 1;
      }
      left = Math.round(movers[g].x * width) + 'px';
      for (m = 0; m < movers[g].nodes.length; m++) {
        movers[g].nodes[m].style.left = left;
        movers[g].nodes[m].style.display = hide ? 'none' : '';
      }
    }
  }
  var reduced = false;
  if (window.matchMedia) {
    var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced = !!(motion && motion.matches);
  }
  if (reduced) layer.classList.add('is-static');
  paint();
  window.addEventListener('resize', paint);
  if (window.IntersectionObserver && !reduced) {
    new IntersectionObserver(function (entries) {
      var seen = entries[0] && entries[0].isIntersecting;
      if (seen) layer.classList.remove('is-paused');
      else layer.classList.add('is-paused');
    }).observe(root);
  }
}
function makeNoise3D() {
  var F3 = 1 / 3;
  var G3 = 1 / 6;
  var grad3 = [
    [1, 1, 0],
    [-1, 1, 0],
    [1, -1, 0],
    [-1, -1, 0],
    [1, 0, 1],
    [-1, 0, 1],
    [1, 0, -1],
    [-1, 0, -1],
    [0, 1, 1],
    [0, -1, 1],
    [0, 1, -1],
    [0, -1, -1],
  ];
  var p = [];
  var perm = [];
  var permMod12 = [];
  var i;
  var j;
  var swap;
  for (i = 0; i < 256; i++) p[i] = i;
  for (i = 255; i > 0; i--) {
    j = Math.floor(Math.random() * (i + 1));
    swap = p[i];
    p[i] = p[j];
    p[j] = swap;
  }
  for (i = 0; i < 512; i++) {
    perm[i] = p[i & 255];
    permMod12[i] = perm[i] % 12;
  }
  function dot(gi, x, y, z) {
    var g = grad3[gi];
    return g[0] * x + g[1] * y + g[2] * z;
  }
  function contrib(x, y, z, gi) {
    var t = 0.6 - x * x - y * y - z * z;
    if (t < 0) return 0;
    t *= t;
    return t * t * dot(gi, x, y, z);
  }
  return function (xin, yin, zin) {
    var s = (xin + yin + zin) * F3;
    var i0 = Math.floor(xin + s);
    var j0 = Math.floor(yin + s);
    var k0 = Math.floor(zin + s);
    var t = (i0 + j0 + k0) * G3;
    var x0 = xin - (i0 - t);
    var y0 = yin - (j0 - t);
    var z0 = zin - (k0 - t);
    var i1;
    var j1;
    var k1;
    var i2;
    var j2;
    var k2;
    if (x0 >= y0) {
      if (y0 >= z0) {
        i1 = 1;
        j1 = 0;
        k1 = 0;
        i2 = 1;
        j2 = 1;
        k2 = 0;
      } else if (x0 >= z0) {
        i1 = 1;
        j1 = 0;
        k1 = 0;
        i2 = 1;
        j2 = 0;
        k2 = 1;
      } else {
        i1 = 0;
        j1 = 0;
        k1 = 1;
        i2 = 1;
        j2 = 0;
        k2 = 1;
      }
    } else if (y0 < z0) {
      i1 = 0;
      j1 = 0;
      k1 = 1;
      i2 = 0;
      j2 = 1;
      k2 = 1;
    } else if (x0 < z0) {
      i1 = 0;
      j1 = 1;
      k1 = 0;
      i2 = 0;
      j2 = 1;
      k2 = 1;
    } else {
      i1 = 0;
      j1 = 1;
      k1 = 0;
      i2 = 1;
      j2 = 1;
      k2 = 0;
    }
    var x1 = x0 - i1 + G3;
    var y1 = y0 - j1 + G3;
    var z1 = z0 - k1 + G3;
    var x2 = x0 - i2 + 2 * G3;
    var y2 = y0 - j2 + 2 * G3;
    var z2 = z0 - k2 + 2 * G3;
    var x3 = x0 - 1 + 3 * G3;
    var y3 = y0 - 1 + 3 * G3;
    var z3 = z0 - 1 + 3 * G3;
    var ii = i0 & 255;
    var jj = j0 & 255;
    var kk = k0 & 255;
    return (
      32 *
      (contrib(x0, y0, z0, permMod12[ii + perm[jj + perm[kk]]]) +
        contrib(x1, y1, z1, permMod12[ii + i1 + perm[jj + j1 + perm[kk + k1]]]) +
        contrib(x2, y2, z2, permMod12[ii + i2 + perm[jj + j2 + perm[kk + k2]]]) +
        contrib(x3, y3, z3, permMod12[ii + 1 + perm[jj + 1 + perm[kk + 1]]]))
    );
  };
}
function mountHeroDots() {
  var hero = document.querySelector('.hero');
  var field = hero && hero.querySelector('.hero__dot-field');
  var dotFrame = 0;
  var dotX = -999;
  var dotY = -999;
  if (!hero || !field) return;
  function paintDotHighlight() {
    dotFrame = 0;
    field.style.setProperty('--mouse-x', dotX + 'px');
    field.style.setProperty('--mouse-y', dotY + 'px');
  }
  hero.addEventListener('mousemove', function (event) {
    var rect = hero.getBoundingClientRect();
    dotX = event.clientX - rect.left;
    dotY = event.clientY - rect.top;
    if (dotFrame) return;
    dotFrame = window.requestAnimationFrame(paintDotHighlight);
  });
  hero.addEventListener('mouseleave', function () {
    dotX = -999;
    dotY = -999;
    if (!dotFrame) dotFrame = window.requestAnimationFrame(paintDotHighlight);
  });
  function placeSideDots() {
    var deck = hero.querySelector('.prompt-deck');
    if (!deck) return;
    var heroRect = hero.getBoundingClientRect();
    var deckRect = deck.getBoundingClientRect();
    var curveTop = deckRect.top - heroRect.top - heroRect.width * 0.036;
    var y = heroRect.height * 0.58;
    var limit = curveTop - 120;
    if (y > limit) y = limit;
    if (y < 160) y = 160;
    field.style.setProperty('--side-dot-y', Math.round(y) + 'px');
  }
  placeSideDots();
  window.addEventListener('resize', placeSideDots);
  if (window.ResizeObserver) new ResizeObserver(placeSideDots).observe(hero);
}
