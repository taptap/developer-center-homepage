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
  }
  function closeShell() {
    shell.className = 'mega-shell';
    markTrigger('');
  }
  function scheduleClose() {
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(closeShell, 140);
  }
  function cancelClose() {
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = null;
  }
  burger.onclick = function () {
    var open = nav.className.indexOf('is-open') !== -1;
    nav.className = open ? 'nav' : 'nav is-open';
    burger.setAttribute('aria-expanded', open ? 'false' : 'true');
    if (open) closeShell();
  };

  var groups = nav.getElementsByClassName('nav-group');
  var gi;
  for (gi = 0; gi < groups.length; gi++) {
    (function (group) {
      var trigger = group.getElementsByClassName('nav-trigger')[0];
      if (!trigger || trigger.tagName !== 'BUTTON') return;
      trigger.onmouseenter = function () {
        if (window.innerWidth <= 980) return;
        cancelClose();
        showMega(trigger.getAttribute('data-mega'), false);
      };
      trigger.onmouseleave = function () {
        if (window.innerWidth <= 980) return;
        scheduleClose();
      };
      trigger.onclick = function () {
        if (window.innerWidth > 980) return;
        var open = group.className.indexOf('is-open') !== -1 && shell.className.indexOf('is-on') !== -1;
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
    if (window.innerWidth <= 980) return;
    cancelClose();
  };
  shell.onmouseleave = function () {
    if (window.innerWidth <= 980) return;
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
  function syncMast() {
    if (!mast) return;
    var scroller = document.querySelector('.home');
    var raised = (scroller ? scroller.scrollTop : window.pageYOffset) > 20;
    var on = mast.className.indexOf('is-raised') !== -1;
    if (raised === on) return;
    if (raised) addNavClass(mast, 'is-raised');
    else removeNavClass(mast, 'is-raised');
  }
  (document.querySelector('.home') || window).addEventListener('scroll', syncMast);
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
  var currentPane = 'enable';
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
      showPane(currentPane === 'enable' ? 'manage' : 'enable');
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
  var copyTimer = 0;
  var tipTimer = 0;
  var viewBtn = document.getElementById('viewPrompt');
  function copyPrompt() {
    function done(ok) {
      if (!copyBtn) return;
      window.clearTimeout(copyTimer);
      window.clearTimeout(tipTimer);
      if (!ok) {
        copyBtn.classList.remove('is-copied');
        copyBtn.classList.add('is-apart');
        if (copyStatus) copyStatus.textContent = '复制失败';
        return;
      }
      var apart = copyBtn.classList.contains('is-apart');
      copyBtn.classList.remove('is-apart');
      if (copyStatus) copyStatus.textContent = '已复制 Prompt';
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
  var browserSlot = document.getElementById('browserSlot');
  var browserFrame = document.getElementById('browserFrame');
  function fitBrowser() {
    if (!browserSlot || !browserFrame) return;
    var avail = browserSlot.clientWidth;
    var design = 1160;
    var scale = avail / design;
    if (scale > 1) scale = 1;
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
        id: 'genshin',
        title: '原神',
        icon: asset('case-icon-4.png'),
        image: asset('case-4.webp'),
        category: '手机 / PC',
        tag: '版本更新即小首发',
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
    var folder = document.getElementById('showcaseFolder');
    var head = 0;
    var busy = false;
    var nodes = [];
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
      var stage = make('div', 'sc-stage');
      var bg = make('img', 'sc-bg');
      bg.src = item.image;
      bg.alt = '';
      var art = make('div', 'sc-art');
      var photo = make('img');
      photo.src = item.image;
      photo.alt = item.title + '游戏展示图';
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
      link.appendChild(document.createTextNode('在 TapTap 查看游戏 '));
      link.innerHTML +=
        '<svg class="pico" viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>';
      copy.appendChild(meta);
      copy.appendChild(title);
      copy.appendChild(desc);
      copy.appendChild(stat);
      copy.appendChild(link);
      stage.appendChild(bg);
      stage.appendChild(art);
      stage.appendChild(copy);
      card.appendChild(stage);
      return card;
    }
    function setTransform(node, value) {
      node.style.webkitTransform = value;
      node.style.transform = value;
    }
    function setTransition(node, animate) {
      var value = animate ? 'transform .55s cubic-bezier(.22,.61,.36,1), opacity .45s ease' : 'none';
      var prefixed = animate ? '-webkit-transform .55s cubic-bezier(.22,.61,.36,1), opacity .45s ease' : 'none';
      node.style.webkitTransition = prefixed;
      node.style.transition = value;
    }
    function setOrigin(node, which) {
      var value = which === 'center' ? '50% 50%' : '100% 50%';
      node.style.webkitTransformOrigin = value;
      node.style.transformOrigin = value;
    }
    function poseFor(slot) {
      var w = stack.clientWidth || 889;
      var step = 42;
      var scale = 1 - slot * 0.05;
      var tx = -step * slot - w * (1 - scale);
      return 'translate(' + tx + 'px,0) scale(' + scale + ')';
    }
    function folderPose() {
      var stackRect = stack.getBoundingClientRect();
      var slot = folder.parentNode.getBoundingClientRect();
      var dx = slot.left + slot.width / 2 - (stackRect.left + stackRect.width / 2);
      var dy = slot.top + slot.height / 2 - (stackRect.top + stackRect.height / 2);
      var fit = Math.min(slot.width / stackRect.width, slot.height / stackRect.height) * 0.9;
      return 'translate(' + dx + 'px,' + dy + 'px) scale(' + fit + ')';
    }
    function fitStack() {
      var w = stack.clientWidth;
      if (!w) return;
      stack.style.height = Math.round((w * 9) / 16) + 'px';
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
    }
    function layout(animate, skipIndex) {
      var i, rel, node;
      for (i = 0; i < nodes.length; i++) {
        if (i === skipIndex) continue;
        node = nodes[i];
        rel = (i - head + deck.length) % deck.length;
        setTransition(node, animate);
        setOrigin(node, 'right');
        if (rel < 4) {
          node.style.opacity = '1';
          node.style.zIndex = String(8 - rel);
          node.style.pointerEvents = rel === 0 ? 'auto' : 'none';
          node.className = rel === 0 ? 'sc-card is-front' : 'sc-card';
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
        setFolderOpen(false);
      }, 2000);
    }
    function fileFront() {
      if (busy || !stack || !folder) return;
      busy = true;
      holdFolderOpen();
      var frontIndex = head;
      var front = nodes[frontIndex];
      front.className = 'sc-card';
      front.style.pointerEvents = 'none';
      front.style.zIndex = '20';
      setOrigin(front, 'center');
      setTransition(front, true);
      setTransform(front, folderPose());
      head = (head + 1) % deck.length;
      layout(true, frontIndex);
      updateMeta();
      window.setTimeout(function () {
        busy = false;
        layout(false, -1);
        releaseFolderSoon();
      }, 580);
    }
    function stepBack() {
      if (busy || !stack || !folder) return;
      busy = true;
      holdFolderOpen();
      var incoming = (head + deck.length - 1) % deck.length;
      var node = nodes[incoming];
      setTransition(node, false);
      setOrigin(node, 'center');
      node.style.opacity = '1';
      node.style.zIndex = '20';
      node.style.pointerEvents = 'none';
      setTransform(node, folderPose());
      node.offsetWidth;
      head = incoming;
      layout(true, incoming);
      setTransition(node, true);
      setTransform(node, poseFor(0));
      node.className = 'sc-card is-front';
      node.style.pointerEvents = 'auto';
      updateMeta();
      window.setTimeout(function () {
        busy = false;
        layout(false, -1);
        releaseFolderSoon();
      }, 580);
    }
    var di;
    for (di = 0; di < deck.length; di++) {
      nodes.push(buildCard(deck[di]));
      stack.appendChild(nodes[di]);
    }
    fitStack();
    layout(false, -1);
    updateMeta();
    stack.addEventListener('click', function (event) {
      var node = event.target;
      if (node.closest && node.closest('a')) return;
      if (node.closest && node.closest('.sc-card.is-front')) fileFront();
    });
    if (folder) {
      folder.setAttribute('aria-pressed', 'false');
      folder.setAttribute('aria-label', '收进最上层的卡片');
      folder.addEventListener('click', fileFront);
    }
    showRoot.querySelector('[data-showcase-prev]').addEventListener('click', stepBack);
    showRoot.querySelector('[data-showcase-next]').addEventListener('click', fileFront);
    window.addEventListener('resize', function () {
      fitStack();
      if (!busy) layout(false, -1);
    });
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

  var copyIdea = document.getElementById('copyIdea');
  if (copyIdea)
    copyIdea.addEventListener('click', function () {
      var box = document.getElementById('promptBox');
      var text = box ? box.textContent.replace(/^\s+|\s+$/g, '') : '';
      function done(ok) {
        showToast(ok ? '已复制，粘贴到你的 AI Agent 即可' : '可在指令框中选择文字并复制');
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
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
      area.value = text;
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
  var waveNodes = document.querySelectorAll('.browser-wave');
  var waveIndex;
  for (waveIndex = 0; waveIndex < waveNodes.length; waveIndex++) {
    var options = {};
    var waveKey;
    for (waveKey in waveOptions) {
      if (waveOptions.hasOwnProperty(waveKey)) options[waveKey] = waveOptions[waveKey];
    }
    options.timeOffset = waveIndex === 0 ? 0 : 24;
    mountThreads(waveNodes[waveIndex], waveNodes[waveIndex].querySelector('canvas'), options);
  }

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
};
