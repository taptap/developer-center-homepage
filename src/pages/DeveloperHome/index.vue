<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { fetchMe } from '@/api/me';
import { LINKS } from '@/config/links';
import { trackPageView } from '@/track/page-view';
import FlowMap from './FlowMap.vue';
import { homeAssets } from './media';
import NavyPill from './NavyPill.vue';
import './lineart/kernel.js';
import './lineart/host.js';
import './lineart/bricks.js';
import './lineart/booth.js';
import './lineart/pads.js';
import './lineart/cartridges.js';
import './lineart/envelopes.js';
import './lineart/locks.js';
import './runtime/threads.js';
import './runtime/app.js';
import './styles.css';
defineOptions({ name: 'DeveloperHome' });
const links = LINKS;
const loggedIn = ref(false);
const userAvatar = ref('');
const userName = ref('');
const heroLayout = ref(5);
const boardLayout = computed(function () {
  return heroLayout.value === 4 || heroLayout.value === 5;
});
const nightLayout = computed(function () {
  return heroLayout.value === 5;
});
const splitHero = computed(function () {
  return heroLayout.value === 2;
});
const heroMapViewport = ref<HTMLElement | null>(null);
const heroMapScale = ref<HTMLElement | null>(null);
function fitHeroMap(retry?: boolean) {
  const viewport = heroMapViewport.value;
  const scaleEl = heroMapScale.value;
  if (!splitHero.value || !viewport || !scaleEl) return;
  const avail = viewport.clientWidth;
  if (!avail) {
    if (retry || !window.requestAnimationFrame) return;
    window.requestAnimationFrame(function () {
      fitHeroMap(true);
    });
    return;
  }
  const scale = avail / 840 > 1 ? 1 : avail / 850;
  scaleEl.style.transform = 'scale(' + scale + ')';
  viewport.style.height = Math.ceil(480 * scale) + 'px';
}
const userInitial = computed(function () {
  const name = userName.value || '';
  return name ? name.charAt(0) : '';
});
function loadCurrentUser() {
  if (window.__PRERENDER_INJECTED) return;
  void fetchMe().then(function (data) {
    const menu = data && data.menu;
    const user = data && data.user;
    if (!menu || !menu.length || !user) return;
    loggedIn.value = true;
    userAvatar.value = user.avatar || '';
    userName.value = user.name || '';
  });
}
onMounted(function () {
  const host = window as Window & {
    __HOME_ASSETS?: Record<string, string>;
    hlMount?: () => void;
    startDeveloperHome?: () => void;
  };
  host.__HOME_ASSETS = homeAssets;
  loadCurrentUser();
  trackPageView(document.title);
  if (host.hlMount) host.hlMount();
  if (host.startDeveloperHome) host.startDeveloperHome();
  window.addEventListener('resize', function () {
    fitHeroMap();
  });
});
watch(splitHero, function () {
  if (splitHero.value) {
    var manageTab = document.getElementById('tab-manage');
    if (manageTab) manageTab.click();
  }
  void nextTick(function () {
    if (splitHero.value) fitHeroMap();
    var host = window as Window & { bindDeveloperFlowLift?: () => void };
    if (host.bindDeveloperFlowLift) host.bindDeveloperFlowLift();
  });
});

const deckCopyLabel = ref('复制 Prompt 指令');
const deckCopied = ref(false);
const finaleCopied = ref(false);
let deckCopyTimer = 0;
let finaleCopyTimer = 0;
let deckToastTimer = 0;
let deckToastHideTimer = 0;

function deckPromptText() {
  var night = !!document.querySelector('.hero--night');
  var url = night ? links.agentPrompt : links.llmsPrompt;
  return '查阅 ' + url + '，根据我的想法或现有项目，帮我继续游戏开发与发布';
}
function showDeckToast() {
  const copyToast = document.getElementById('copyToast');
  if (!copyToast) return;
  window.clearTimeout(deckToastTimer);
  window.clearTimeout(deckToastHideTimer);
  copyToast.classList.remove('is-in');
  copyToast.classList.remove('is-out');
  void copyToast.offsetWidth;
  copyToast.classList.add('is-in');
  deckToastTimer = window.setTimeout(function () {
    copyToast.classList.remove('is-in');
    copyToast.classList.add('is-out');
    deckToastHideTimer = window.setTimeout(function () {
      copyToast.classList.remove('is-out');
    }, 320);
  }, 2420);
}
function markDeckCopied(ok) {
  window.clearTimeout(deckCopyTimer);
  var night = !!document.querySelector('.hero--night');
  deckCopied.value = !!ok;
  if (night) deckCopyLabel.value = ok ? '复制 Prompt 指令' : '复制失败';
  else deckCopyLabel.value = ok ? '已复制' : '复制失败';
  deckCopyTimer = window.setTimeout(
    function () {
      deckCopied.value = false;
      deckCopyLabel.value = '复制 Prompt 指令';
    },
    night ? 3000 : 1600,
  );
}

var deckSectionIds = ['publish', 'services', 'system', 'operate', 'showcase'];
function deckChipItem(node, root) {
  while (node && node !== root) {
    if (node.tagName === 'LI') return node;
    node = node.parentNode;
  }
  return null;
}
function scrollDeckChip(event) {
  if (!document.querySelector('.hero--night')) return;
  var item = deckChipItem(event.target, event.currentTarget);
  if (!item) return;
  var nodes = event.currentTarget.children;
  var visible: Element[] = [];
  var i;
  for (i = 0; i < nodes.length; i++) {
    if (window.getComputedStyle(nodes[i]).display === 'none') continue;
    visible.push(nodes[i]);
  }
  visible.sort(function (a, b) {
    return a.getBoundingClientRect().left - b.getBoundingClientRect().left;
  });
  var index = -1;
  for (i = 0; i < visible.length; i++) if (visible[i] === item) index = i;
  var id = deckSectionIds[index];
  var home = document.querySelector('.home');
  var target = id ? document.getElementById(id) : null;
  if (!home || !target) return;
  var top = home.scrollTop + target.getBoundingClientRect().top - home.getBoundingClientRect().top;
  var mast = document.getElementById('mast');
  if (mast) top = top - mast.offsetHeight - 12;
  if (top < 0) top = 0;
  if (typeof home.scrollTo === 'function') home.scrollTo({ top: top, behavior: 'smooth' });
  else home.scrollTop = top;
}
function onDeckChipKey(event) {
  var key = event.keyCode || event.which;
  if (key !== 13 && key !== 32) return;
  event.preventDefault();
  scrollDeckChip(event);
}
function writeClipboard(text, done) {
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
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.left = '0';
  ta.style.top = '0';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (err) {
    ok = false;
  }
  if (ta.parentNode) ta.parentNode.removeChild(ta);
  done(ok);
}
function copyDeckPrompt() {
  writeClipboard(deckPromptText(), function (ok) {
    markDeckCopied(ok);
    if (ok && !document.querySelector('.hero--night')) showDeckToast();
  });
}
function copyFinalePrompt() {
  writeClipboard(deckPromptText(), function (ok) {
    window.clearTimeout(finaleCopyTimer);
    finaleCopied.value = !!ok;
    if (!ok) return;
    finaleCopyTimer = window.setTimeout(function () {
      finaleCopied.value = false;
    }, 3000);
  });
}
const moneyCopied = ref(false);
const operateCopied = ref(false);
let moneyCopyTimer = 0;
let operateCopyTimer = 0;
function sectionPromptText(key) {
  var tail = key === 'money' ? '向我介绍TapTap的变现方案。' : '为版本更新和持续运营提供建议和规划方案。';
  return '查阅 ' + links.agentPrompt + '，根据我的想法或现有项目，' + tail;
}
function copySectionPrompt(key) {
  writeClipboard(sectionPromptText(key), function (ok) {
    var copied = key === 'money' ? moneyCopied : operateCopied;
    window.clearTimeout(key === 'money' ? moneyCopyTimer : operateCopyTimer);
    copied.value = !!ok;
    if (!ok) return;
    var timer = window.setTimeout(function () {
      copied.value = false;
    }, 3000);
    if (key === 'money') moneyCopyTimer = timer;
    else operateCopyTimer = timer;
  });
}
function fitDeckTools() {
  var bar = document.getElementById('promptDeckBar');
  var tools = document.getElementById('promptDeckTools');
  if (!bar || !tools) return;
  var actions = bar.getElementsByClassName('prompt-deck__actions')[0] as HTMLElement | undefined;
  var icons = tools.getElementsByTagName('svg');
  var i;
  for (i = 0; i < icons.length; i++) icons[i].style.display = '';
  var guard = 0;
  while (guard < icons.length) {
    var used = tools.offsetWidth + (actions ? actions.offsetWidth : 0);
    if (used <= bar.clientWidth + 1) break;
    var hide = -1;
    for (i = icons.length - 1; i >= 0; i--) {
      if (icons[i].style.display !== 'none') {
        hide = i;
        break;
      }
    }
    if (hide < 0) break;
    icons[hide].style.display = 'none';
    guard = guard + 1;
  }
}
onMounted(function () {
  if (window.__PRERENDER_INJECTED) return;
  fitDeckTools();
  window.addEventListener('resize', fitDeckTools);
});
watch(heroLayout, function () {
  void nextTick(function () {
    fitDeckTools();
    var host = window as Window & {
      refreshDeveloperBrowser?: () => void;
      refitDeveloperShowcase?: () => void;
    };
    function refreshBrowser() {
      if (host.refreshDeveloperBrowser) host.refreshDeveloperBrowser();
    }
    if (host.refitDeveloperShowcase) host.refitDeveloperShowcase();
    if (window.requestAnimationFrame) window.requestAnimationFrame(refreshBrowser);
    else refreshBrowser();
  });
});
onBeforeUnmount(function () {
  window.removeEventListener('resize', fitDeckTools);
  window.clearTimeout(deckCopyTimer);
  window.clearTimeout(deckToastTimer);
  window.clearTimeout(deckToastHideTimer);
  window.clearTimeout(moneyCopyTimer);
  window.clearTimeout(operateCopyTimer);
});
</script>

<template>
  <div class="dc" :class="{ 'dc--night': nightLayout }">
    <header class="mast" id="mast">
      <div class="mast__fade" aria-hidden="true"></div>
      <div class="wrap mast__inner">
        <a class="brand" href="#top" aria-label="TapTap 开发者服务首页"
          ><img
            class="brand__logo brand__logo--day"
            :src="homeAssets['logo-taptap.svg']"
            alt="TapTap 开发者服务"
            width="172"
            height="21" /><img
            class="brand__logo brand__logo--night"
            :src="homeAssets['logo-taptap-on-dark.svg']"
            alt=""
            width="172"
            height="21"
        /></a>
        <nav class="nav" id="nav" aria-label="主导航">
          <div class="nav-group">
            <button
              class="nav-trigger"
              id="trigger-products"
              aria-expanded="false"
              aria-controls="mega-products"
              data-mega="products"
            >
              产品与服务<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" /></svg>
            </button>
          </div>
          <div class="nav-group">
            <button
              class="nav-trigger"
              id="trigger-developers"
              aria-expanded="false"
              aria-controls="mega-developers"
              data-mega="developers"
            >
              开发者<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" /></svg>
            </button>
          </div>
          <div class="nav-group">
            <button
              class="nav-trigger"
              id="trigger-business"
              aria-expanded="false"
              aria-controls="mega-business"
              data-mega="business"
            >
              商业化与增长<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 4.5 3 3 3-3" /></svg>
            </button>
          </div>
          <a class="nav-trigger docs-direct" :href="links.docs">文档中心</a>
        </nav>
        <div class="tools">
          <a class="btn btn--navy" :href="links.console">进入控制台</a>
          <a
            id="account"
            class="account"
            :class="{ 'is-in': loggedIn, 'has-photo': loggedIn && userAvatar }"
            :href="loggedIn ? links.console : links.login"
            :aria-label="loggedIn ? '已登录，进入控制台' : '登录'"
          >
            <svg
              class="account__icon account__icon--line"
              width="26"
              height="26"
              viewBox="0 0 256 256"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"
              />
            </svg>
            <svg
              class="account__icon account__icon--fill"
              width="26"
              height="26"
              viewBox="0 0 256 256"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z"
              />
            </svg>
            <span v-if="!loggedIn" class="account__tip">登录账号</span>
            <img
              v-if="loggedIn && userAvatar"
              class="account__photo"
              :src="userAvatar"
              :alt="userName"
              width="36"
              height="36"
            /><span v-else-if="loggedIn" class="account__mono">{{ userInitial }}</span>
          </a>
          <button
            class="burger"
            id="burger"
            type="button"
            aria-label="打开菜单"
            aria-expanded="false"
            aria-controls="mnav"
          >
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <div class="mega-shell" id="megaShell">
        <div class="mega-shell__frame" id="megaFrame">
          <div class="mega-shell__track" id="megaTrack">
            <div class="mega-panel" id="mega-products" inert aria-labelledby="trigger-products">
              <div class="mega-grid">
                <div class="mega-main">
                  <a class="mega-overview" :href="links.docs"
                    ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z"
                      /></svg
                    ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z"
                      /></svg
                    ><span><strong>产品与服务总览</strong></span></a
                  >
                  <div class="mega-cols">
                    <div class="mega-column">
                      <h3>发布游戏</h3>
                      <a class="mega-link" :href="links.docsCreateGame"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM72,64H184V192H72Zm8-32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM80,32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z"
                          /></svg
                        ><span><strong>手机游戏</strong><small>移动端游戏的发布与管理</small></span></a
                      ><a class="mega-link" :href="links.docsPcStore"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M208,40H48A24,24,0,0,0,24,64V176a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V64A24,24,0,0,0,208,40Zm8,136a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8Zm-48,48a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,224Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M232,64V176a24,24,0,0,1-24,24H48a24,24,0,0,1-24-24V64A24,24,0,0,1,48,40H208A24,24,0,0,1,232,64ZM160,216H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Z"
                          /></svg
                        ><span><strong>PC 游戏</strong><small>PC 版本的发布与更新</small></span></a
                      ><a class="mega-link" :href="links.maker"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,120,47.65,76,128,32l80.35,44Zm8,99.64V133.83l80-43.78v85.76Z"
                          /></svg
                        ><span><strong>Maker 游戏</strong><small>Maker 作品的发布与运营</small></span></a
                      ><a class="mega-link" :href="links.miniMcp"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V88H40V56Zm0,144H40V104H216v96Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V88H40V56Z"
                          /></svg
                        ><span><strong>H5 游戏</strong><small>H5 游戏的发布与分发</small></span></a
                      ><a class="mega-link" :href="links.miniIntro"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M247.44,173.75a.68.68,0,0,0,0-.14L231.05,89.44c0-.06,0-.12,0-.18A60.08,60.08,0,0,0,172,40H83.89a59.88,59.88,0,0,0-59,49.52L8.58,173.61a.68.68,0,0,0,0,.14,36,36,0,0,0,60.9,31.71l.35-.37L109.52,160h37l39.71,45.09c.11.13.23.25.35.37A36.08,36.08,0,0,0,212,216a36,36,0,0,0,35.43-42.25ZM104,112H96v8a8,8,0,0,1-16,0v-8H72a8,8,0,0,1,0-16h8V88a8,8,0,0,1,16,0v8h8a8,8,0,0,1,0,16Zm40-8a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H152A8,8,0,0,1,144,104Zm84.37,87.47a19.84,19.84,0,0,1-12.9,8.23A20.09,20.09,0,0,1,198,194.31L167.8,160H172a60,60,0,0,0,51-28.38l8.74,45A19.82,19.82,0,0,1,228.37,191.47Z"
                          /></svg
                        ><span><strong>小游戏</strong><small>小游戏的测试与上线</small></span></a
                      >
                    </div>
                    <div class="mega-column">
                      <h3>游戏服务</h3>
                      <a class="mega-link" :href="links.docsTapLogin"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M141.66,133.66l-40,40A8,8,0,0,1,88,168V136H24a8,8,0,0,1,0-16H88V88a8,8,0,0,1,13.66-5.66l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"
                          /></svg
                        ><span><strong>TapTap 登录</strong><small>连接 TapTap 玩家账号</small></span></a
                      ><a class="mega-link" :href="links.docsCloudSave"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M160.06,40A88.1,88.1,0,0,0,81.29,88.67h0A87.48,87.48,0,0,0,72,127.73,8.18,8.18,0,0,1,64.57,136,8,8,0,0,1,56,128a103.66,103.66,0,0,1,5.34-32.92,4,4,0,0,0-4.75-5.18A64.09,64.09,0,0,0,8,152c0,35.19,29.75,64,65,64H160a88.09,88.09,0,0,0,87.93-91.48C246.11,77.54,207.07,40,160.06,40Z"
                          /></svg
                        ><span><strong>云存档</strong><small>保存与同步游戏进度</small></span></a
                      ><a class="mega-link" :href="links.docsAchievement"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M216,96A88,88,0,1,0,72,163.83V240a8,8,0,0,0,11.58,7.16L128,225l44.43,22.21A8.07,8.07,0,0,0,176,248a8,8,0,0,0,8-8V163.83A87.85,87.85,0,0,0,216,96ZM56,96a72,72,0,1,1,72,72A72.08,72.08,0,0,1,56,96ZM168,227.06l-36.43-18.21a8,8,0,0,0-7.16,0L88,227.06V174.37a87.89,87.89,0,0,0,80,0ZM128,152A56,56,0,1,0,72,96,56.06,56.06,0,0,0,128,152Zm0-96A40,40,0,1,1,88,96,40,40,0,0,1,128,56Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M216,96A88,88,0,1,0,72,163.83V240a8,8,0,0,0,11.58,7.16L128,225l44.43,22.21A8.07,8.07,0,0,0,176,248a8,8,0,0,0,8-8V163.83A87.85,87.85,0,0,0,216,96ZM56,96a72,72,0,1,1,72,72A72.08,72.08,0,0,1,56,96Zm16,0a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"
                          /></svg
                        ><span><strong>成就系统</strong><small>记录挑战与成长</small></span></a
                      ><a class="mega-link" :href="links.docsLeaderboard"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M112.41,102.53a8,8,0,0,1,5.06-10.12l12-4A8,8,0,0,1,140,96v40a8,8,0,0,1-16,0V107.1l-1.47.49A8,8,0,0,1,112.41,102.53ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16h8V104A16,16,0,0,1,40,88H80V56A16,16,0,0,1,96,40h64a16,16,0,0,1,16,16v72h40a16,16,0,0,1,16,16v56h8A8,8,0,0,1,248,208Zm-72-64v56h40V144ZM96,200h64V56H96Zm-56,0H80V104H40Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M240,200h-8V144a16,16,0,0,0-16-16H176V56a16,16,0,0,0-16-16H96A16,16,0,0,0,80,56V88H40a16,16,0,0,0-16,16v96H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM80,200H40V104H80Zm60-64a8,8,0,0,1-16,0V107.1l-1.47.49a8,8,0,0,1-5.06-15.18l12-4A8,8,0,0,1,140,96Zm76,64H176V144h40Z"
                          /></svg
                        ><span><strong>排行榜</strong><small>激发挑战与竞争</small></span></a
                      ><a class="mega-link" :href="links.docsBattle"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z"
                          /></svg
                        ><span><strong>多人联机</strong><small>丰富合作与对战体验</small></span></a
                      ><a class="mega-link" :href="links.docsEmbeddedMoments"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86Zm-16.25,1.47L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z"
                          /></svg
                        ><span><strong>社区与分享</strong><small>连接交流、内容与口碑</small></span></a
                      ><a class="mega-link" :href="links.docsTapdb"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0v94.37L90.73,98a8,8,0,0,1,10.07-.38l58.81,44.11L218.73,90a8,8,0,1,1,10.54,12l-64,56a8,8,0,0,1-10.07.38L96.39,114.29,40,163.63V200H224A8,8,0,0,1,232,208Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,176a8,8,0,0,1,0,16H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v62.92l34.88-29.07a8,8,0,0,1,9.56-.51l43,28.69,43.41-36.18a8,8,0,0,1,10.24,12.3l-48,40a8,8,0,0,1-9.56.51l-43-28.69L64,155.75V176Z"
                          /></svg
                        ><span><strong>TapDB 数据分析</strong><small>洞察游戏内行为与留存</small></span></a
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="mega-panel" id="mega-developers" inert aria-labelledby="trigger-developers">
              <div class="mega-grid">
                <div class="mega-main">
                  <a class="mega-overview" :href="links.docsSdk"
                    ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"
                      /></svg
                    ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM92.8,145.6a8,8,0,1,1-9.6,12.8l-32-24a8,8,0,0,1,0-12.8l32-24a8,8,0,0,1,9.6,12.8L69.33,128Zm58.89-71.4-32,112a8,8,0,1,1-15.38-4.4l32-112a8,8,0,0,1,15.38,4.4Zm53.11,60.2-32,24a8,8,0,0,1-9.6-12.8L186.67,128,163.2,110.4a8,8,0,1,1,9.6-12.8l32,24a8,8,0,0,1,0,12.8Z"
                      /></svg
                    ><span><strong>开发者总览</strong></span></a
                  >
                  <div class="mega-cols">
                    <div class="mega-column">
                      <h3>开发接入</h3>
                      <a class="mega-link" :href="links.docsSdk"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M223.85,47.12a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.41,27.07L132.69,64H74.36A15.91,15.91,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A15.91,15.91,0,0,0,192,181.64V123.31l4.77-4.77C223.45,91.86,224.6,59.71,223.85,47.12ZM74.36,80h42.33L77.16,119.52,40,114.34Zm74.41-9.45a76.65,76.65,0,0,1,59.11-22.47,76.46,76.46,0,0,1-22.42,59.16L128,164.68,91.32,128ZM176,181.64,141.67,216l-5.19-37.17L176,139.31Zm-74.16,9.5C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M101.85,191.14C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Zm122-144a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.4,27.07h0L88,108.7A8,8,0,0,1,76.67,97.39l26.56-26.57A4,4,0,0,0,100.41,64H74.35A15.9,15.9,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A16,16,0,0,0,192,181.65V155.59a4,4,0,0,0-6.83-2.82l-26.57,26.56a8,8,0,0,1-11.71-.42,8.2,8.2,0,0,1,.6-11.1l49.27-49.27h0C223.45,91.86,224.6,59.71,223.85,47.12Z"
                          /></svg
                        ><span><strong>开发快速开始</strong><small>从配置到首次接入</small></span></a
                      ><a class="mega-link" :href="links.docsSdk"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z"
                          /></svg
                        ><span><strong>SDK 集成</strong><small>按平台与引擎选择 SDK</small></span></a
                      ><a class="mega-link" :href="links.docsSdkApi"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M43.18,128a29.78,29.78,0,0,1,8,10.26c4.8,9.9,4.8,22,4.8,33.74,0,24.31,1,36,24,36a8,8,0,0,1,0,16c-17.48,0-29.32-6.14-35.2-18.26-4.8-9.9-4.8-22-4.8-33.74,0-24.31-1-36-24-36a8,8,0,0,1,0-16c23,0,24-11.69,24-36,0-11.72,0-23.84,4.8-33.74C50.68,38.14,62.52,32,80,32a8,8,0,0,1,0,16C57,48,56,59.69,56,84c0,11.72,0,23.84-4.8,33.74A29.78,29.78,0,0,1,43.18,128ZM240,120c-23,0-24-11.69-24-36,0-11.72,0-23.84-4.8-33.74C205.32,38.14,193.48,32,176,32a8,8,0,0,0,0,16c23,0,24,11.69,24,36,0,11.72,0,23.84,4.8,33.74a29.78,29.78,0,0,0,8,10.26,29.78,29.78,0,0,0-8,10.26c-4.8,9.9-4.8,22-4.8,33.74,0,24.31-1,36-24,36a8,8,0,0,0,0,16c17.48,0,29.32-6.14,35.2-18.26,4.8-9.9,4.8-22,4.8-33.74,0-24.31,1-36,24-36a8,8,0,0,0,0-16Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM88,155.84c.29,14.26.41,20.16,16,20.16a8,8,0,0,1,0,16c-31.27,0-31.72-22.43-32-35.84C71.71,141.9,71.59,136,56,136a8,8,0,0,1,0-16c15.59,0,15.71-5.9,16-20.16C72.28,86.43,72.73,64,104,64a8,8,0,0,1,0,16c-15.59,0-15.71,5.9-16,20.16-.17,8.31-.41,20.09-8,27.84C87.59,135.75,87.83,147.53,88,155.84ZM200,136c-15.59,0-15.71,5.9-16,20.16-.28,13.41-.73,35.84-32,35.84a8,8,0,0,1,0-16c15.59,0,15.71-5.9,16-20.16.17-8.31.41-20.09,8-27.84-7.6-7.75-7.84-19.53-8-27.84C167.71,85.9,167.59,80,152,80a8,8,0,0,1,0-16c31.27,0,31.72,22.43,32,35.84.29,14.26.41,20.16,16,20.16a8,8,0,0,1,0,16Z"
                          /></svg
                        ><span><strong>API</strong><small>按服务查阅接口与调用说明</small></span></a
                      ><a class="mega-link" :href="links.miniDoc"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M247.44,173.75a.68.68,0,0,0,0-.14L231.05,89.44c0-.06,0-.12,0-.18A60.08,60.08,0,0,0,172,40H83.89a59.88,59.88,0,0,0-59,49.52L8.58,173.61a.68.68,0,0,0,0,.14,36,36,0,0,0,60.9,31.71l.35-.37L109.52,160h37l39.71,45.09c.11.13.23.25.35.37A36.08,36.08,0,0,0,212,216a36,36,0,0,0,35.43-42.25ZM104,112H96v8a8,8,0,0,1-16,0v-8H72a8,8,0,0,1,0-16h8V88a8,8,0,0,1,16,0v8h8a8,8,0,0,1,0,16Zm40-8a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H152A8,8,0,0,1,144,104Zm84.37,87.47a19.84,19.84,0,0,1-12.9,8.23A20.09,20.09,0,0,1,198,194.31L167.8,160H172a60,60,0,0,0,51-28.38l8.74,45A19.82,19.82,0,0,1,228.37,191.47Z"
                          /></svg
                        ><span><strong>小游戏设计与开发</strong><small>独立的设计、适配与开发文档</small></span></a
                      ><a class="mega-link" :href="links.docsTapDownload"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z"
                          /></svg
                        ><span><strong>SDK 下载</strong><small>获取 SDK、示例与开发资源</small></span></a
                      >
                    </div>
                    <div class="mega-column">
                      <h3>Agent 工具</h3>
                      <a class="mega-link" :href="links.cli"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M128,128a8,8,0,0,1-3,6.25l-40,32a8,8,0,1,1-10-12.5L107.19,128,75,102.25a8,8,0,1,1,10-12.5l40,32A8,8,0,0,1,128,128Zm48,24H136a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm56-96V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm-91,94.25-40,32a8,8,0,1,1-10-12.5L107.19,128,75,102.25a8,8,0,1,1,10-12.5l40,32a8,8,0,0,1,0,12.5ZM176,168H136a8,8,0,0,1,0-16h40a8,8,0,0,1,0,16Z"
                          /></svg
                        ><span><strong>TapTap CLI</strong><small>让 AI Agent 管理游戏与发布</small></span></a
                      ><a class="mega-link" :href="links.makerMcp"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"
                          /></svg
                        ><span><strong>Maker CLI 与 MCP</strong><small>连接 Maker 项目与开发工具</small></span></a
                      ><a class="mega-link" :href="links.miniMcp"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm78.36,64H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM216,128a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM128,43a115.27,115.27,0,0,1,26,45H102A115.11,115.11,0,0,1,128,43ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48Zm50.35,61.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z"
                          /></svg
                        ><span><strong>H5 MCP</strong><small>协助 H5 项目接入与部署</small></span></a
                      ><a class="mega-link" :href="links.cliSkillEdit"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M178.34,165.66,160,147.31V208a8,8,0,0,1-16,0V147.31l-18.34,18.35a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32ZM160,40A88.08,88.08,0,0,0,81.29,88.68,64,64,0,1,0,72,216h40a8,8,0,0,0,0-16H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.12A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,100.8,66,8,8,0,0,0,3.2,15.34,7.9,7.9,0,0,0,3.2-.68A88,88,0,0,0,160,40Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M247.93,124.52C246.11,77.54,207.07,40,160.06,40A88.1,88.1,0,0,0,81.29,88.67h0A87.48,87.48,0,0,0,72,127.73,8.18,8.18,0,0,1,64.57,136,8,8,0,0,1,56,128a103.66,103.66,0,0,1,5.34-32.92,4,4,0,0,0-4.75-5.18A64.09,64.09,0,0,0,8,152c0,35.19,29.75,64,65,64H160A88.09,88.09,0,0,0,247.93,124.52Zm-50.27,9.14a8,8,0,0,1-11.32,0L168,115.31V176a8,8,0,0,1-16,0V115.31l-18.34,18.35a8,8,0,0,1-11.32-11.32l32-32a8,8,0,0,1,11.32,0l32,32A8,8,0,0,1,197.66,133.66Z"
                          /></svg
                        ><span><strong>版本上传与发布</strong><small>衔接构建、上传与发布</small></span></a
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="mega-panel" id="mega-business" inert aria-labelledby="trigger-business">
              <div class="mega-grid">
                <div class="mega-main">
                  <div class="mega-cols">
                    <div class="mega-column">
                      <h3>商业化</h3>
                      <a class="mega-link" :href="links.dirichletDocs"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M248,120a48.05,48.05,0,0,0-48-48H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48.07,48.07,0,0,0,248,120ZM48,199.93V40h0c42.81,35.91,86.63,45,104,47.24v65.48C134.65,155,90.84,164.07,48,199.93Zm131,8,0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M200,72H160.2c-2.91-.17-53.62-3.74-101.91-44.24A16,16,0,0,0,32,40V200a16,16,0,0,0,26.29,12.25c37.77-31.68,77-40.76,93.71-43.3v31.72A16,16,0,0,0,159.12,214l11,7.33A16,16,0,0,0,194.5,212l11.77-44.36A48,48,0,0,0,200,72ZM179,207.89l0,.11-11-7.33V168h21.6ZM200,152H168V88h32a32,32,0,1,1,0,64Z"
                          /></svg
                        ><span><strong>广告变现</strong><small>了解广告场景、运营与收益</small></span></a
                      ><a class="mega-link" :href="links.miniAd"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z"
                          /></svg
                        ><span><strong>广告接入指南</strong><small>为 Maker 与 H5 游戏接入广告</small></span></a
                      ><a class="mega-link" :href="links.docsIap"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M230.14,58.87A8,8,0,0,0,224,56H62.68L56.6,22.57A8,8,0,0,0,48.73,16H24a8,8,0,0,0,0,16h18L67.56,172.29a24,24,0,0,0,5.33,11.27,28,28,0,1,0,44.4,8.44h45.42A27.75,27.75,0,0,0,160,204a28,28,0,1,0,28-28H91.17a8,8,0,0,1-7.87-6.57L80.13,152h116a24,24,0,0,0,23.61-19.71l12.16-66.86A8,8,0,0,0,230.14,58.87ZM104,204a12,12,0,1,1-12-12A12,12,0,0,1,104,204Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,200,204Zm4-74.57A8,8,0,0,1,196.1,136H77.22L65.59,72H214.41Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M230.14,58.87A8,8,0,0,0,224,56H62.68L56.6,22.57A8,8,0,0,0,48.73,16H24a8,8,0,0,0,0,16h18L67.56,172.29a24,24,0,0,0,5.33,11.27,28,28,0,1,0,44.4,8.44h45.42A27.75,27.75,0,0,0,160,204a28,28,0,1,0,28-28H91.17a8,8,0,0,1-7.87-6.57L80.13,152h116a24,24,0,0,0,23.61-19.71l12.16-66.86A8,8,0,0,0,230.14,58.87ZM104,204a12,12,0,1,1-12-12A12,12,0,0,1,104,204Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,200,204Z"
                          /></svg
                        ><span><strong>游戏内购</strong><small>管理商品、支付与订单</small></span></a
                      ><a class="mega-link" :href="links.docsIapServer"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM92.8,145.6a8,8,0,1,1-9.6,12.8l-32-24a8,8,0,0,1,0-12.8l32-24a8,8,0,0,1,9.6,12.8L69.33,128Zm58.89-71.4-32,112a8,8,0,1,1-15.38-4.4l32-112a8,8,0,0,1,15.38,4.4Zm53.11,60.2-32,24a8,8,0,0,1-9.6-12.8L186.67,128,163.2,110.4a8,8,0,1,1,9.6-12.8l32,24a8,8,0,0,1,0,12.8Z"
                          /></svg
                        ><span><strong>内购服务端接入</strong><small>实现支付校验与订单处理</small></span></a
                      ><a class="mega-link" :href="links.docsBuyout"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.34,44-29.77,16.3-80.35-44ZM128,120,47.66,76l33.9-18.56,80.34,44ZM40,90l80,43.78v85.79L40,175.82Zm176,85.78h0l-80,43.79V133.82l32-17.51V152a8,8,0,0,0,16,0V107.55L216,90v85.77Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32l80.35,44L178.57,92.29l-80.35-44Zm0,88L47.65,76,81.56,57.43l80.35,44Zm88,55.85h0l-80,43.79V133.83l32-17.51V152a8,8,0,0,0,16,0V107.56l32-17.51v85.76Z"
                          /></svg
                        ><span><strong>买断与 DLC</strong><small>销售游戏本体与扩展内容</small></span></a
                      ><a class="mega-link" :href="links.docsCopyrightServer"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"
                          /></svg
                        ><span><strong>正版验证 API</strong><small>校验玩家的购买与使用权限</small></span></a
                      >
                    </div>
                    <div class="mega-column">
                      <h3>运营增长</h3>
                      <a class="mega-link" :href="links.docsReserve"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216Z"
                          /></svg
                        ><span><strong>预约与预热</strong><small>积累关注，为上线做准备</small></span></a
                      ><a class="mega-link" :href="links.docsTest"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M247.44,173.75a.68.68,0,0,0,0-.14L231.05,89.44c0-.06,0-.12,0-.18A60.08,60.08,0,0,0,172,40H83.89a59.88,59.88,0,0,0-59,49.52L8.58,173.61a.68.68,0,0,0,0,.14,36,36,0,0,0,60.9,31.71l.35-.37L109.52,160h37l39.71,45.09c.11.13.23.25.35.37A36.08,36.08,0,0,0,212,216a36,36,0,0,0,35.43-42.25ZM104,112H96v8a8,8,0,0,1-16,0v-8H72a8,8,0,0,1,0-16h8V88a8,8,0,0,1,16,0v8h8a8,8,0,0,1,0,16Zm40-8a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H152A8,8,0,0,1,144,104Zm84.37,87.47a19.84,19.84,0,0,1-12.9,8.23A20.09,20.09,0,0,1,198,194.31L167.8,160H172a60,60,0,0,0,51-28.38l8.74,45A19.82,19.82,0,0,1,228.37,191.47Z"
                          /></svg
                        ><span><strong>测试与招募</strong><small>邀请玩家体验，收集反馈</small></span></a
                      ><a class="mega-link" :href="links.docsEvents"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M152,224a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,224ZM128,112a12,12,0,1,0-12-12A12,12,0,0,0,128,112Zm95.62,43.83-12.36,55.63a16,16,0,0,1-25.51,9.11L158.51,200h-61L70.25,220.57a16,16,0,0,1-25.51-9.11L32.38,155.83a16.09,16.09,0,0,1,3.32-13.71l28.56-34.26a123.07,123.07,0,0,1,8.57-36.67c12.9-32.34,36-52.63,45.37-59.85a16,16,0,0,1,19.6,0c9.34,7.22,32.47,27.51,45.37,59.85a123.07,123.07,0,0,1,8.57,36.67l28.56,34.26A16.09,16.09,0,0,1,223.62,155.83ZM99.43,184h57.14c21.12-37.54,25.07-73.48,11.74-106.88C156.55,47.64,134.49,29,128,24c-6.51,5-28.57,23.64-40.33,53.12C74.36,110.52,78.31,146.46,99.43,184Zm-15,5.85Q68.28,160.5,64.83,132.16L48,152.36,60.36,208l.18-.13ZM208,152.36l-16.83-20.2q-3.42,28.28-19.56,57.69l23.85,18,.18.13Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M152,224a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,224Zm71.62-68.17-12.36,55.63a16,16,0,0,1-25.51,9.11L158.51,200h-61L70.25,220.57a16,16,0,0,1-25.51-9.11L32.38,155.83a16.09,16.09,0,0,1,3.32-13.71l28.56-34.26a123.07,123.07,0,0,1,8.57-36.67c12.9-32.34,36-52.63,45.37-59.85a16,16,0,0,1,19.6,0c9.34,7.22,32.47,27.51,45.37,59.85a123.07,123.07,0,0,1,8.57,36.67l28.56,34.26A16.09,16.09,0,0,1,223.62,155.83Zm-139.23,34Q68.28,160.5,64.83,132.16L48,152.36,60.36,208l.18-.13ZM140,100a12,12,0,1,0-12,12A12,12,0,0,0,140,100Zm68,52.36-16.83-20.2q-3.42,28.28-19.56,57.69l23.85,18,.18.13Z"
                          /></svg
                        ><span><strong>首发与活动曝光</strong><small>安排首发，参与平台活动</small></span></a
                      ><a class="mega-link" :href="links.docsCommunity"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1-7.37-4.89,8,8,0,0,1,0-6.22A8,8,0,0,1,192,112a24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.84,8,57,57,0,0,0-98.16,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M64.12,147.8a4,4,0,0,1-4,4.2H16a8,8,0,0,1-7.8-6.17,8.35,8.35,0,0,1,1.62-6.93A67.79,67.79,0,0,1,37,117.51a40,40,0,1,1,66.46-35.8,3.94,3.94,0,0,1-2.27,4.18A64.08,64.08,0,0,0,64,144C64,145.28,64,146.54,64.12,147.8Zm182-8.91A67.76,67.76,0,0,0,219,117.51a40,40,0,1,0-66.46-35.8,3.94,3.94,0,0,0,2.27,4.18A64.08,64.08,0,0,1,192,144c0,1.28,0,2.54-.12,3.8a4,4,0,0,0,4,4.2H240a8,8,0,0,0,7.8-6.17A8.33,8.33,0,0,0,246.17,138.89Zm-89,43.18a48,48,0,1,0-58.37,0A72.13,72.13,0,0,0,65.07,212,8,8,0,0,0,72,224H184a8,8,0,0,0,6.93-12A72.15,72.15,0,0,0,157.19,182.07Z"
                          /></svg
                        ><span><strong>社区与玩家经营</strong><small>分享进展，回应玩家声音</small></span></a
                      ><a class="mega-link" :href="links.docsLongTerm"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M42.76,50A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,218.76,50c-28,24.23-51.72,12.49-79.21-1.12C111.07,34.76,78.78,18.79,42.76,50ZM216,172.25c-26.79,21.16-49.87,9.74-76.45-3.41-25-12.35-52.81-26.13-83.55-8.4V59.79c26.79-21.16,49.87-9.75,76.45,3.4,25,12.35,52.82,26.13,83.55,8.4Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M232,56V176a8,8,0,0,1-2.76,6c-15.28,13.23-29.89,18-43.82,18-18.91,0-36.57-8.74-53-16.85C105.87,170,82.79,158.61,56,179.77V224a8,8,0,0,1-16,0V56a8,8,0,0,1,2.77-6h0c36-31.18,68.31-15.21,96.79-1.12C167,62.46,190.79,74.2,218.76,50A8,8,0,0,1,232,56Z"
                          /></svg
                        ><span><strong>版本与长期运营</strong><small>持续更新，保持玩家关注</small></span></a
                      ><a class="mega-link" :href="links.docsMetrics"
                        ><svg class="icon icon-regular" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"
                          /></svg
                        ><svg class="icon icon-fill" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                          <path
                            d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z"
                          /></svg
                        ><span><strong>商店数据指标</strong><small>了解曝光、下载与转化</small></span></a
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="mega-share" id="megaShare">
            <aside class="mega-aside" data-share="products" inert>
              <div class="mega-feature">
                <h3>让你的游戏，<br />走向更多玩家。</h3>
                <p>了解发布流程，选择适合游戏的服务。</p>
                <a class="mega-feature-link" :href="links.docsCreateGame"
                  >查看发布指南<svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                    <path
                      d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                    /></svg
                ></a>
              </div>
              <div class="mega-extra">
                <a class="" :href="links.docsSdk"
                  >游戏服务总览
                  <span class="mega-arrow-wrap"
                    ><svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg></span></a
                ><a class="" :href="links.docsAccount"
                  >开发者账号与团队
                  <span class="mega-arrow-wrap"
                    ><svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg></span
                ></a>
              </div>
            </aside>
            <aside class="mega-aside" data-share="developers" inert>
              <div class="mega-feature">
                <h3>与 AI Agent，<br />一起开发。</h3>
                <p>复制 Prompt，把项目和任务交给你常用的 AI Agent。</p>
                <button data-action="preview-idea">
                  复制 Prompt<svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                    <path
                      d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                    />
                  </svg>
                </button>
              </div>
              <div class="mega-extra">
                <a class="" :href="links.cli"
                  >Agent 工具总览
                  <span class="mega-arrow-wrap"
                    ><svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg></span></a
                ><a class="" :href="links.docsSdkUpgrade"
                  >TapSDK 版本升级
                  <span class="mega-arrow-wrap"
                    ><svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg></span></a
                ><a class="" :href="links.cliSkillDoc" target="_blank" rel="noopener"
                  >CLI Skill
                  <span class="mega-arrow-wrap"
                    ><svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg></span></a
                ><a class="" :href="links.docsLlms" target="_blank" rel="noopener"
                  >llms.txt
                  <span class="mega-arrow-wrap"
                    ><svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg></span
                ></a>
              </div>
            </aside>
            <aside class="mega-aside" data-share="business" inert>
              <div class="mega-feature">
                <h3>让好作品，<br />持续成长。</h3>
                <p>从预约到上线，找到当前阶段的运营重点。</p>
                <a class="mega-feature-link" :href="links.docsLongTerm"
                  >查看运营指南<svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                    <path
                      d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                    /></svg
                ></a>
              </div>
              <div class="mega-extra">
                <a class="" :href="links.docsTaptapAd"
                  >推广与获客
                  <span class="mega-arrow-wrap"
                    ><svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg></span></a
                ><a class="" :href="links.docsMetrics"
                  >商店数据指标
                  <span class="mega-arrow-wrap"
                    ><svg class="mega-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg></span
                ></a>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </header>
    <main id="main">
      <section
        class="hero"
        id="top"
        :class="{
          'hero--split': heroLayout === 2,
          'hero--studio': heroLayout === 3 || boardLayout,
          'hero--board': boardLayout,
          'hero--night': nightLayout,
        }"
      >
        <div v-if="nightLayout" class="hero-glow" aria-hidden="true"></div>
        <div v-if="nightLayout" class="hero__dot-field" aria-hidden="true"></div>
        <div class="hero-art">
          <div class="hero-art__stage">
            <figure class="hl-fig hl-fig--side hl-fig--left">
              <div class="hl-ratio">
                <div
                  class="hl-slot"
                  data-hl="bricks"
                  role="img"
                  aria-label="三块积木。指针下的那块会升起，扣在底座上的那块会跟着底座走。"
                ></div>
              </div>
            </figure>
            <figure class="hl-fig hl-fig--side hl-fig--right">
              <div class="hl-ratio">
                <div
                  class="hl-slot"
                  data-hl="booth"
                  role="img"
                  aria-label="手柄台连着右后方的魔方台。魔方轻轻悬浮，指针靠近时两块变成绿色。"
                ></div>
              </div>
            </figure>
          </div>
        </div>
        <svg v-show="heroLayout !== 3" class="hero-wires" aria-hidden="true">
          <path class="hero-wire" data-wire="left"></path>
          <path class="hero-wire" data-wire="right"></path>
        </svg>
        <svg v-show="heroLayout === 3 || boardLayout" class="studio-wires" aria-hidden="true">
          <path data-studio-wire="left"></path>
          <path data-studio-wire="right"></path>
          <path data-studio-wire="down"></path>
          <path class="studio-wire-beam" data-studio-beam="left" pathLength="100"></path>
          <path class="studio-wire-beam" data-studio-beam="right" pathLength="100"></path>
          <path class="studio-wire-beam" data-studio-beam="down" pathLength="100"></path>
        </svg>
        <div class="wrap hero__center">
          <div class="hero__copy">
            <a class="pill" :href="links.docs"
              ><svg
                class="pill__atom"
                viewBox="0 0 256 256"
                width="20"
                height="20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M196.12,128c24.65-34.61,37.22-70.38,19.74-87.86S162.61,35.23,128,59.88C93.39,35.23,57.62,22.66,40.14,40.14S35.23,93.39,59.88,128c-24.65,34.61-37.22,70.38-19.74,87.86h0c5.63,5.63,13.15,8.14,21.91,8.14,18.48,0,42.48-11.17,66-27.88C151.47,212.83,175.47,224,194,224c8.76,0,16.29-2.52,21.91-8.14h0C233.34,198.38,220.77,162.61,196.12,128Zm8.43-76.55c7.64,7.64,2.48,32.4-18.52,63.28a300.33,300.33,0,0,0-21.19-23.57A300.33,300.33,0,0,0,141.27,70C172.15,49,196.91,43.8,204.55,51.45ZM176.29,128a289.14,289.14,0,0,1-22.76,25.53A289.14,289.14,0,0,1,128,176.29a289.14,289.14,0,0,1-25.53-22.76A289.14,289.14,0,0,1,79.71,128,298.62,298.62,0,0,1,128,79.71a289.14,289.14,0,0,1,25.53,22.76A289.14,289.14,0,0,1,176.29,128ZM51.45,51.45c2.2-2.21,5.83-3.35,10.62-3.35C73.89,48.1,92.76,55,114.72,70A304,304,0,0,0,91.16,91.16,300.33,300.33,0,0,0,70,114.73C49,83.85,43.81,59.09,51.45,51.45Zm0,153.1C43.81,196.91,49,172.15,70,141.27a300.33,300.33,0,0,0,21.19,23.57A304.18,304.18,0,0,0,114.73,186C83.85,207,59.09,212.2,51.45,204.55Zm153.1,0c-7.64,7.65-32.4,2.48-63.28-18.52a304.18,304.18,0,0,0,23.57-21.19A300.33,300.33,0,0,0,186,141.27C207,172.15,212.19,196.91,204.55,204.55ZM140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Z"
                /></svg
              ><span>面向游戏开发者的一站式服务</span
              ><svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path
                  d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,0,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"
                /></svg
            ></a>
            <h1>
              <span class="hero-line">专注游戏<span class="hero-accent">创作</span></span
              ><span class="hero-line"><span class="hero-accent">连接</span>更多玩家</span>
            </h1>
            <div class="hero__leads">
              <p>让游戏开发更轻松，让好作品走向更大舞台。</p>
              <p v-if="heroLayout === 1">在 TapTap，激发创意、连接玩家、积累口碑、扩大收益。</p>
              <p v-else>在 TapTap，连接玩家、积累口碑、创造收益。</p>
            </div>
            <div v-if="heroLayout === 3 || boardLayout" class="studio-flow">
              <div class="studio-choice">
                <span class="studio-tile studio-tile--ai" aria-hidden="true"
                  ><span class="studio-tile__face"
                    ><svg viewBox="0 0 120 120" width="35" height="35">
                      <path
                        d="M97.133 53.4287C101.985 53.4287 106.449 53.706 109.069 55.8438C111.688 57.9821 111.458 60.5589 111.458 63.334L111.552 91.7637C111.552 96.4923 107.912 100.44 103.153 100.899L91.7678 102.048C89.575 102.231 87.6615 100.532 87.6613 98.375V66.0254C87.6613 61.8477 87.1011 59.5061 85.8879 58.3125C85.7014 58.129 85.5608 57.9912 85.3742 57.8994C84.815 57.5321 84.722 56.7979 85.2346 56.3848C87.7075 54.4567 92.1405 53.4288 97.133 53.4287Z"
                        fill="#4A546B"
                      />
                      <path
                        d="M44.8244 21.3565C51.4183 21.098 55.8724 24.3252 57.7082 29.5176L79.1262 90.1299C79.136 90.1532 79.7242 91.5518 80.2053 92.1328C80.6903 92.7184 81.1245 92.8512 81.5744 92.9756C82.6183 93.2643 82.5907 94.435 81.7375 95.3438C80.884 96.2528 77.8169 98.876 69.3254 99.1963C62.9047 99.587 57.411 95.4601 55.4572 89.4375L54.6213 86.8604L30.8362 88.4756L29.7981 91.7871C28.0644 97.3441 27.5133 100.596 21.4963 100.911L9.64572 101.822C6.73163 102.046 4.64272 99.2901 5.59885 96.4824L28.925 27.9912C28.9316 27.9744 29.2601 27.1222 28.674 26.1319C28.4177 25.6988 27.8861 25.0834 27.3654 24.5254C26.8015 23.9207 27.0891 22.9508 27.9055 22.8203C28.8492 22.6702 30.2041 22.4736 32.0901 22.2373C36.7229 21.6569 44.7528 21.3591 44.8244 21.3565ZM42.7844 54.3418C42.0368 54.3812 41.3735 54.8837 41.1526 55.5723L35.9719 72.0928L49.5197 71.1338L44.4162 55.4014C44.1952 54.7358 43.5322 54.3026 42.7844 54.3418Z"
                        fill="#4A546B"
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                      />
                      <path
                        d="M95.6604 10.1104C96.425 8.09214 99.2796 8.09209 100.044 10.1104L103.952 20.4278C104.403 21.6168 105.317 22.572 106.485 23.0742L115.112 26.7832C117.003 27.5962 117.003 30.2769 115.112 31.0899L106.485 34.7989C105.316 35.3011 104.403 36.2562 103.952 37.4453L100.044 47.7627C99.2795 49.7806 96.4251 49.7806 95.6604 47.7627L91.7522 37.4453C91.3018 36.2561 90.3872 35.3011 89.219 34.7989L80.592 31.0899C78.7013 30.2768 78.7014 27.5964 80.592 26.7832L89.219 23.0742C90.3872 22.5721 91.3017 21.6169 91.7522 20.4278L95.6604 10.1104Z"
                        fill="#4A546B"
                      /></svg></span></span
                ><span class="studio-choice__label">AI Agent</span>
              </div>
              <span v-if="boardLayout" class="studio-times" aria-hidden="true">×</span>
              <div class="studio-choice">
                <span class="studio-tile studio-tile--game" aria-hidden="true"
                  ><span class="studio-tile__face"
                    ><svg viewBox="0 0 256 256" width="38" height="38" fill="#4A546B">
                      <path
                        d="M247.44,173.75a.68.68,0,0,0,0-.14L231.05,89.44c0-.06,0-.12,0-.18A60.08,60.08,0,0,0,172,40H83.89a59.88,59.88,0,0,0-59,49.52L8.58,173.61a.68.68,0,0,0,0,.14,36,36,0,0,0,60.9,31.71l.35-.37L109.52,160h37l39.71,45.09c.11.13.23.25.35.37A36.08,36.08,0,0,0,212,216a36,36,0,0,0,35.43-42.25ZM104,112H96v8a8,8,0,0,1-16,0v-8H72a8,8,0,0,1,0-16h8V88a8,8,0,0,1,16,0v8h8a8,8,0,0,1,0,16Zm40-8a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H152A8,8,0,0,1,144,104Zm84.37,87.47a19.84,19.84,0,0,1-12.9,8.23A20.09,20.09,0,0,1,198,194.31L167.8,160H172a60,60,0,0,0,51-28.38l8.74,45A19.82,19.82,0,0,1,228.37,191.47Z"
                      /></svg></span></span
                ><span class="studio-choice__label">你的游戏</span>
              </div>
              <a class="studio-launch" :href="links.console"
                ><span class="studio-launch__fill"
                  ><span>在</span
                  ><span class="studio-launch__logo"
                    ><svg viewBox="0 0 431 117" width="71" height="19" aria-hidden="true">
                      <g fill="#fff">
                        <path
                          d="M107.555 62.0318C107.555 68.0198 104.713 70.8143 102.347 72.0887C101.056 72.7796 99.7042 73.0252 98.5212 73.0252C97.0617 73.0252 95.8173 72.6721 95.1413 72.3497C92.3451 71.0292 90.8242 68.6494 90.3632 64.8416C90.0099 61.9243 89.718 54.4162 94.8033 47.6451C97.8452 43.607 102.301 40.8894 105.727 41.0736C106.741 41.1197 107.57 41.9949 107.57 43.0236V62.0472L107.555 62.0318ZM136.684 82.8364C135.301 81.4699 134.687 78.7369 134.687 73.9311V33.934C134.687 29.5121 131.384 26.5641 124.578 24.9212C120.23 23.8772 114.975 23.0481 109.199 23.0481C100.979 23.0481 91.6845 24.7216 82.4664 29.7885C73.2484 34.8553 66.4731 43.4381 63.8613 53.3261C62.7705 57.4717 59.9897 71.8737 69.9606 83.1896C75.261 89.2083 83.3575 92.709 91.6384 92.5708C100.38 92.4173 107.785 88.1028 111.104 84.8017C114.069 87.8572 118.309 89.1623 123.84 89.1623C129.371 89.1623 134.579 87.2584 137.375 85.032C137.959 84.5714 137.867 83.6963 137.237 83.297C137.037 83.1589 136.838 83.0053 136.669 82.8364"
                        />
                        <path
                          d="M184.938 65.857C181.896 69.8951 177.44 72.6128 174.014 72.4285C172.985 72.3825 172.155 71.5073 172.155 70.4786V51.455C172.155 45.467 174.997 42.6725 177.379 41.3982C178.669 40.7072 180.021 40.4616 181.22 40.4616C182.679 40.4616 183.924 40.8147 184.6 41.1371C187.396 42.4576 188.917 44.8374 189.378 48.6452C189.746 51.5625 190.023 59.0706 184.938 65.8417M188.072 20.916C179.345 21.4687 171.925 25.3993 168.606 28.6851C165.641 25.6296 161.416 24.3245 155.87 24.3245C150.324 24.3245 145.131 26.2284 142.335 28.4548C141.751 28.9154 141.858 29.7906 142.473 30.1898C142.673 30.3279 142.872 30.4815 143.057 30.6504C144.44 32.0169 145.054 34.7499 145.054 39.5557V79.5528C145.054 79.5528 145.054 79.691 145.054 79.7524V112.257C145.054 114.775 147.22 116.725 149.725 116.479L162.63 115.174C168.038 114.621 172.17 110.061 172.17 104.626V87.9668C178.838 90.2545 190.53 89.5943 199.671 84.205C207.491 79.5835 213.851 71.8451 216.386 61.1434C217.37 56.9824 219.751 40.6919 209.765 29.376C204.464 23.3572 196.721 20.3632 188.087 20.916"
                        />
                        <path
                          d="M78.0415 15.9545V4.46977C78.0415 1.96707 75.8752 0.00176058 73.371 0.247424L27.3882 4.86897C27.3882 4.86897 24.9915 5.08393 22.6563 5.25282C18.4774 5.54455 15.3433 5.63667 12.9927 4.60795C11.6253 4.00915 9.79708 2.68871 8.89064 0.615922C8.58337 -0.0596527 7.69229 -0.213196 7.18529 0.324193C4.49669 3.14932 1.82346 7.41773 0.778742 11.3791C-0.358152 15.6935 -0.680784 21.4205 2.85281 25.689C5.4185 28.7905 9.88926 31.4467 19.5221 30.4794C21.8113 30.2491 24.2233 30.0034 25.606 29.8652C26.2206 29.8038 26.7583 30.2951 26.7583 30.9093V88.6095C26.7583 91.1122 28.9246 93.0775 31.4288 92.8319L45.7629 91.3732C51.1708 90.8205 55.3036 86.2757 55.3036 80.8251V27.8078C55.3036 27.2704 55.7184 26.8098 56.2561 26.7637L69.4687 25.4279C74.3389 24.9366 78.0568 20.8371 78.0568 15.9392"
                        />
                        <path
                          d="M320.753 62.0318C320.753 68.0198 317.911 70.8143 315.545 72.0887C314.254 72.7796 312.902 73.0252 311.719 73.0252C310.26 73.0252 309.015 72.6721 308.339 72.3497C305.543 71.0292 304.022 68.6494 303.561 64.8416C303.208 61.9243 302.916 54.4162 308.001 47.6451C311.043 43.607 315.499 40.8894 318.925 41.0736C319.939 41.1197 320.768 41.9949 320.768 43.0236V62.0472L320.753 62.0318ZM349.882 82.8364C348.499 81.4699 347.885 78.7369 347.885 73.9311V33.934C347.885 29.5121 344.582 26.5641 337.776 24.9212C333.428 23.8772 328.174 23.0481 322.397 23.0481C314.162 23.0481 304.883 24.7216 295.665 29.7885C286.446 34.8553 279.671 43.4381 277.059 53.3261C275.969 57.4717 273.188 71.8737 283.174 83.1896C288.474 89.2083 296.571 92.709 304.852 92.5708C313.594 92.4173 320.999 88.1028 324.317 84.8017C327.282 87.8572 331.523 89.1623 337.054 89.1623C342.584 89.1623 347.793 87.2584 350.589 85.032C351.173 84.5714 351.08 83.6963 350.451 83.297C350.251 83.1589 350.051 83.0053 349.882 82.8364Z"
                        />
                        <path
                          d="M398.139 65.857C395.097 69.8951 390.642 72.6128 387.216 72.4285C386.186 72.3825 385.357 71.5073 385.357 70.4786V51.455C385.357 45.467 388.199 42.6725 390.58 41.3982C391.871 40.7072 393.223 40.4616 394.421 40.4616C395.881 40.4616 397.125 40.8147 397.801 41.1371C400.597 42.4576 402.118 44.8374 402.579 48.6452C402.948 51.5625 403.224 59.0706 398.139 65.8417M401.273 20.916C392.547 21.4687 385.126 25.3993 381.808 28.6851C378.843 25.6296 374.618 24.3245 369.072 24.3245C363.525 24.3245 358.332 26.2284 355.536 28.4548C354.953 28.9154 355.06 29.7906 355.675 30.1898C355.874 30.3279 356.074 30.4815 356.243 30.6504C357.626 32.0169 358.24 34.7499 358.24 39.5557V79.5528C358.24 79.5528 358.24 79.691 358.24 79.7524V112.257C358.24 114.775 360.407 116.725 362.911 116.479L375.816 115.174C381.224 114.621 385.357 110.061 385.357 104.626V87.9668C392.024 90.2545 403.716 89.5943 412.857 84.205C420.677 79.5835 427.038 71.8451 429.573 61.1434C430.556 56.9824 432.937 40.6919 422.951 29.376C417.651 23.3572 409.908 20.3632 401.273 20.916Z"
                        />
                        <path
                          d="M291.239 15.9545V4.46977C291.239 1.96707 289.072 0.00176058 286.568 0.247424L240.585 4.86897C240.585 4.86897 238.189 5.08393 235.853 5.25282C231.675 5.54455 228.54 5.63667 226.19 4.60795C224.822 4.00915 222.994 2.68871 222.088 0.615922C221.781 -0.0596527 220.889 -0.213196 220.382 0.324193C217.694 3.14932 215.021 7.41773 213.976 11.3791C212.839 15.6935 212.516 21.4205 216.05 25.689C218.616 28.7905 223.086 31.4467 232.719 30.4794C235.008 30.2491 237.42 30.0034 238.803 29.8652C239.418 29.8038 239.955 30.2951 239.955 30.9093V88.6095C239.955 91.1122 242.122 93.0775 244.626 92.8319L258.96 91.3732C264.368 90.8205 268.501 86.2757 268.501 80.8251V27.8078C268.501 27.2704 268.916 26.8098 269.453 26.7637L282.666 25.4279C287.536 24.9366 291.254 20.8371 291.254 15.9392"
                        />
                      </g></svg></span
                  ><span>发布游戏</span></span
                ></a
              >
              <svg class="studio-arrows" viewBox="0 0 34 30" width="28" height="24" aria-hidden="true">
                <path
                  d="M8 4 17 15 8 26"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M17 6 25 15 17 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div v-else class="hero__actions">
              <a class="btn btn--navy hero-btn" :href="links.console"
                ><span class="hero-btn__main"
                  ><svg
                    class="hero-ico"
                    viewBox="0 0 256 256"
                    width="22"
                    height="22"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M227.85,46.89a20,20,0,0,0-18.74-18.74c-13.13-.77-46.65.42-74.48,28.24L131,60H74.36a19.83,19.83,0,0,0-14.14,5.86L25.87,100.19a20,20,0,0,0,11.35,33.95l37.14,5.18,42.32,42.32,5.19,37.18A19.88,19.88,0,0,0,135.34,235a20.13,20.13,0,0,0,6.37,1,19.9,19.9,0,0,0,14.1-5.87l34.34-34.35A19.85,19.85,0,0,0,196,181.64V125l3.6-3.59C227.43,93.54,228.62,60,227.85,46.89ZM76,84h31L75.75,115.28l-27.23-3.8ZM151.6,73.37A72.27,72.27,0,0,1,204,52a72.17,72.17,0,0,1-21.38,52.41L128,159,97,128ZM172,180l-27.49,27.49-3.8-27.23L172,149Zm-72,22c-8.71,11.85-26.19,26-60,26a12,12,0,0,1-12-12c0-33.84,14.12-51.32,26-60A12,12,0,1,1,68.18,175.3C62.3,179.63,55.51,187.8,53,203c15.21-2.51,23.37-9.3,27.7-15.18A12,12,0,1,1,100,202Z"
                    /></svg
                  >发布游戏</span
                ><svg
                  class="hero-btn__arrow"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 12h15m-6-6 6 6-6 6"></path></svg
              ></a>
              <button class="btn hero-copy" type="button" id="copyPromptPlain">
                <svg class="pico" viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path
                    d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H184V88a8,8,0,0,0-8-8H96V48H208Z"
                  />
                </svg>
                <span class="hero-copy__label">复制 Prompt</span>
              </button>
              <button class="plug is-apart" type="button" id="copyPrompt" aria-label="复制 Prompt">
                <span class="plug__stage">
                  <span class="plug__socket plug__move plug__right">
                    <span class="plug__socket-art">
                      <svg
                        class="plug__union plug__shape"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlns:xlink="http://www.w3.org/1999/xlink"
                        viewBox="0 0 120 60"
                        width="120"
                        height="60"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <g id="Union">
                          <use xlink:href="#stroke0_0_15" fill="white" />
                          <mask id="stroke1_0_15" fill="white">
                            <use xlink:href="#stroke0_0_15" />
                          </mask>
                          <path
                            d="M9.80487 0C7.35788 6.6963e-05 5.50394 0.977692 4.24529 3.61111C2.98665 6.24453 0 13.1244 0 30.4266C0 47.7288 2.46608 53.3333 3.67925 56.1111C4.89243 58.8889 7.35788 59.9999 9.80487 60H78.3474C83.559 60 88.5687 57.9879 92.3287 54.3848L98.1176 48.6368C98.8375 47.9219 99.8085 47.5236 100.823 47.53C104.058 47.5503 111.203 47.5944 112.075 47.5944C113.208 47.5944 120 46.56 120 30C120 13.44 112.896 12.48 112.075 12.48C111.437 12.48 103.608 12.48 100.159 12.48C99.1265 12.48 98.1402 12.0611 97.4222 11.319L92.4226 6.15234C88.6179 2.22053 83.3766 0 77.9009 0H9.80487Z"
                            stroke-width="2"
                            class="plug__outline"
                            mask="url(#stroke1_0_15)"
                          />
                        </g>
                        <defs>
                          <path
                            id="stroke0_0_15"
                            d="M9.80487 0C7.35788 6.6963e-05 5.50394 0.977692 4.24529 3.61111C2.98665 6.24453 0 13.1244 0 30.4266C0 47.7288 2.46608 53.3333 3.67925 56.1111C4.89243 58.8889 7.35788 59.9999 9.80487 60H78.3474C83.559 60 88.5686 57.9879 92.3287 54.3848L98.1176 48.6368C98.8375 47.9219 99.8085 47.5236 100.823 47.53C104.058 47.5503 111.203 47.5944 112.075 47.5944C113.208 47.5944 120 46.56 120 30C120 13.44 112.896 12.48 112.075 12.48C111.437 12.48 103.608 12.48 100.159 12.48C99.1265 12.48 98.1402 12.0611 97.4222 11.319L92.4226 6.15234C88.6179 2.22053 83.3766 0 77.9009 0H9.80487Z"
                          />
                        </defs>
                      </svg>
                      <img class="plug__cap" :src="homeAssets['socket-cap.svg']" alt="" width="12" height="54" />
                      <img
                        class="plug__hole plug__hole--a"
                        :src="homeAssets['socket-hole.svg']"
                        alt=""
                        width="4"
                        height="12"
                      />
                      <img
                        class="plug__hole plug__hole--b"
                        :src="homeAssets['socket-hole.svg']"
                        alt=""
                        width="4"
                        height="12"
                      />
                      <span class="plug__prompt"><span class="plug__label">Prompt</span></span>
                      <img
                        class="plug__seam plug__seam--socket"
                        :src="homeAssets['socket-seam.svg']"
                        alt=""
                        width="3"
                        height="31"
                      />
                    </span>
                  </span>
                  <span class="plug__pins plug__move plug__left" aria-hidden="true"><span></span><span></span></span>
                  <span class="plug__mask plug__move plug__right"
                    ><img :src="homeAssets['socket-mask.svg']" alt="" width="29" height="60"
                  /></span>
                  <span class="plug__head plug__move plug__left">
                    <svg
                      class="plug__union plug__shape"
                      xmlns="http://www.w3.org/2000/svg"
                      xmlns:xlink="http://www.w3.org/1999/xlink"
                      viewBox="0 0 120 60"
                      width="120"
                      height="60"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <g id="Union">
                        <use xlink:href="#stroke0_0_19" fill="white" />
                        <mask id="stroke1_0_19" fill="white">
                          <use xlink:href="#stroke0_0_19" />
                        </mask>
                        <path
                          d="M110.195 0C112.642 6.6963e-05 114.496 0.977692 115.755 3.61111C117.013 6.24453 120 13.1244 120 30.4266C120 47.7288 117.534 53.3333 116.321 56.1111C115.108 58.8889 112.642 59.9999 110.195 60H41.6526C36.441 60 31.4314 57.9879 27.6713 54.3848L21.8824 48.6368C21.1625 47.9219 20.1915 47.5236 19.177 47.53C15.9421 47.5503 8.79671 47.5944 7.92453 47.5944C6.79245 47.5944 0 46.56 0 30C0 13.44 7.10421 12.48 7.92453 12.48C8.56252 12.48 16.392 12.48 19.8409 12.48C20.8735 12.48 21.8598 12.0611 22.5778 11.319L27.5774 6.15234C31.3821 2.22053 36.6234 0 42.0991 0H110.195Z"
                          stroke-width="2"
                          class="plug__outline"
                          mask="url(#stroke1_0_19)"
                        />
                      </g>
                      <defs>
                        <path
                          id="stroke0_0_19"
                          d="M110.195 0C112.642 6.6963e-05 114.496 0.977692 115.755 3.61111C117.013 6.24453 120 13.1244 120 30.4266C120 47.7288 117.534 53.3333 116.321 56.1111C115.108 58.8889 112.642 59.9999 110.195 60H41.6526C36.441 60 31.4314 57.9879 27.6713 54.3848L21.8824 48.6368C21.1625 47.9219 20.1915 47.5236 19.177 47.53C15.9421 47.5503 8.79671 47.5944 7.92453 47.5944C6.79245 47.5944 0 46.56 0 30C0 13.44 7.10421 12.48 7.92453 12.48C8.56252 12.48 16.392 12.48 19.8409 12.48C20.8735 12.48 21.8598 12.0611 22.5778 11.319L27.5774 6.15234C31.3821 2.22053 36.6234 0 42.0991 0H110.195Z"
                        />
                      </defs>
                    </svg>
                    <img class="plug__slit" :src="homeAssets['ellipse-slit.svg']" alt="" width="5" height="23" />
                    <img
                      class="plug__seam plug__seam--plug"
                      :src="homeAssets['seam-plug.svg']"
                      alt=""
                      width="3"
                      height="31"
                    />
                    <span class="plug__copy">复制</span>
                    <span class="plug__dot" aria-hidden="true"></span>
                    <img class="plug__ring" :src="homeAssets['ring.svg']" alt="" width="22" height="22" />
                  </span>
                </span>
                <span class="plug__tip" aria-hidden="true"
                  ><span class="plug__tip-body"
                    >已复制<svg viewBox="0 0 256 256" width="13" height="13" fill="none" aria-hidden="true">
                      <polyline
                        points="40 144 96 200 216 80"
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="16"
                      /></svg></span
                ></span>
                <span class="plug__status" id="copyStatus" aria-live="polite"></span>
              </button>
            </div>
            <p class="hero-helper">
              复制 Prompt，让 AI Agent 帮你接入与发布。<button type="button" id="viewPrompt">
                查看 Prompt
                <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                  <path
                    d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,0,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"
                  />
                </svg>
              </button>
            </p>
            <pre class="prompt-box" id="promptBox" hidden>
请根据我的想法或现有项目，帮我继续游戏开发与发布。

先查阅 TapTap 已发布的文档，再按项目需要继续：
{{ links.llmsTxt }}</pre>
          </div>
          <div v-if="splitHero" class="hero__map">
            <div class="hero__map-viewport" ref="heroMapViewport">
              <div class="hero__map-scale" ref="heroMapScale">
                <FlowMap id-prefix="hero-" compact />
              </div>
            </div>
          </div>
        </div>
        <div v-if="boardLayout" class="wrap studio-services prompt-deck">
          <div class="prompt-deck__card" id="skill">
            <div class="prompt-deck__intro">
              <p class="prompt-deck__lead">一句话，接入TapTap生态全部赋能：</p>
              <ul class="prompt-deck__chips" @click="scrollDeckChip" @keydown="onDeckChipKey">
                <li :tabindex="nightLayout ? 0 : -1">
                  <svg viewBox="0 0 256 256" aria-hidden="true">
                    <path
                      d="M223.85,47.12a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.41,27.07L132.69,64H74.36A15.91,15.91,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A15.91,15.91,0,0,0,192,181.64V123.31l4.77-4.77C223.45,91.86,224.6,59.71,223.85,47.12ZM74.36,80h42.33L77.16,119.52,40,114.34Zm74.41-9.45a76.65,76.65,0,0,1,59.11-22.47,76.46,76.46,0,0,1-22.42,59.16L128,164.68,91.32,128ZM176,181.64,141.67,216l-5.19-37.17L176,139.31Zm-74.16,9.5C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Z"
                    /></svg
                  ><span>发布与测试</span>
                </li>
                <li :tabindex="nightLayout ? 0 : -1">
                  <svg viewBox="0 0 256 256" aria-hidden="true">
                    <path
                      d="M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.12A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z"
                    /></svg
                  ><span>云存档</span>
                </li>
                <li :tabindex="nightLayout ? 0 : -1">
                  <svg viewBox="0 0 256 256" aria-hidden="true">
                    <path
                      d="M216,56H176V48a24,24,0,0,0-24-24H104A24,24,0,0,0,80,48v8H40A16,16,0,0,0,24,72V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V72A16,16,0,0,0,216,56ZM96,48a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96ZM216,72v41.61A184,184,0,0,1,128,136a184.07,184.07,0,0,1-88-22.38V72Zm0,128H40V131.64A200.19,200.19,0,0,0,128,152a200.25,200.25,0,0,0,88-20.37V200ZM104,112a8,8,0,0,1,8-8h32a8,8,0,0,1,0,16H112A8,8,0,0,1,104,112Z"
                    /></svg
                  ><span>商业化</span>
                </li>
                <li :tabindex="nightLayout ? 0 : -1">
                  <svg viewBox="0 0 256 256" aria-hidden="true">
                    <path
                      d="M80,40a40,40,0,1,0,40,40A40,40,0,0,0,80,40Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,80,104Zm96,16a40,40,0,1,0-40-40A40,40,0,0,0,176,120Zm0-64a24,24,0,1,1-24,24A24,24,0,0,1,176,56ZM80,136a40,40,0,1,0,40,40A40,40,0,0,0,80,136Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,80,200Zm136-24a8,8,0,0,1-8,8H184v24a8,8,0,0,1-16,0V184H144a8,8,0,0,1,0-16h24V144a8,8,0,0,1,16,0v24h24A8,8,0,0,1,216,176Z"
                    /></svg
                  ><span>技术服务</span>
                </li>
                <li :tabindex="nightLayout ? 0 : -1">
                  <svg viewBox="0 0 256 256" aria-hidden="true">
                    <path
                      d="M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"
                    /></svg
                  ><span>运营增长</span>
                </li>
                <li :tabindex="nightLayout ? 0 : -1">
                  <svg viewBox="0 0 256 256" aria-hidden="true">
                    <path
                      d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"
                    /></svg
                  ><span>社区互动</span>
                </li>
              </ul>
            </div>
            <div class="prompt-deck__panel">
              <div class="prompt-deck__main">
                <p class="prompt-deck__line">
                  查阅
                  <a
                    class="prompt-deck__url"
                    :href="nightLayout ? links.agentPrompt : links.llmsPrompt"
                    target="_blank"
                    rel="noopener noreferrer"
                    >{{ nightLayout ? links.agentPrompt : links.llmsPrompt }}</a
                  >，<br class="prompt-deck__break" />根据我的想法或现有项目，帮我继续游戏开发与发布
                </p>
              </div>
              <div class="prompt-deck__bar" id="promptDeckBar">
                <div class="prompt-deck__tools" id="promptDeckTools" aria-hidden="true">
                  <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
                    <path
                      id="Vector"
                      d="M14 2.625C11.7502 2.625 9.551 3.29213 7.68039 4.54203C5.80978 5.79193 4.35182 7.56847 3.49087 9.64698C2.62992 11.7255 2.40466 14.0126 2.84357 16.2192C3.28247 18.4257 4.36584 20.4525 5.95666 22.0433C7.54748 23.6342 9.57431 24.7175 11.7808 25.1564C13.9874 25.5953 16.2745 25.3701 18.353 24.5091C20.4315 23.6482 22.2081 22.1902 23.458 20.3196C24.7079 18.449 25.375 16.2498 25.375 14C25.3718 10.9841 24.1724 8.09271 22.0398 5.96018C19.9073 3.82764 17.0159 2.62818 14 2.625ZM14 23.625C12.0964 23.625 10.2355 23.0605 8.65264 22.0029C7.06981 20.9453 5.83615 19.4421 5.10766 17.6833C4.37917 15.9246 4.18856 13.9893 4.55994 12.1223C4.93132 10.2552 5.84802 8.54018 7.1941 7.1941C8.54018 5.84802 10.2552 4.93132 12.1223 4.55994C13.9893 4.18856 15.9246 4.37917 17.6833 5.10766C19.4421 5.83615 20.9453 7.06981 22.0029 8.65264C23.0605 10.2355 23.625 12.0964 23.625 14C23.6221 16.5518 22.6071 18.9983 20.8027 20.8027C18.9983 22.6071 16.5518 23.6221 14 23.625ZM19.25 14C19.25 14.2321 19.1578 14.4546 18.9937 14.6187C18.8296 14.7828 18.6071 14.875 18.375 14.875H14.875V18.375C14.875 18.6071 14.7828 18.8296 14.6187 18.9937C14.4546 19.1578 14.2321 19.25 14 19.25C13.7679 19.25 13.5454 19.1578 13.3813 18.9937C13.2172 18.8296 13.125 18.6071 13.125 18.375V14.875H9.625C9.39294 14.875 9.17038 14.7828 9.00628 14.6187C8.84219 14.4546 8.75 14.2321 8.75 14C8.75 13.7679 8.84219 13.5454 9.00628 13.3813C9.17038 13.2172 9.39294 13.125 9.625 13.125H13.125V9.625C13.125 9.39294 13.2172 9.17038 13.3813 9.00628C13.5454 8.84219 13.7679 8.75 14 8.75C14.2321 8.75 14.4546 8.84219 14.6187 9.00628C14.7828 9.17038 14.875 9.39294 14.875 9.625V13.125H18.375C18.6071 13.125 18.8296 13.2172 18.9937 13.3813C19.1578 13.5454 19.25 13.7679 19.25 14Z"
                      fill="#B6B9BE"
                    />
                  </svg>
                  <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
                    <path
                      id="Vector"
                      d="M14 19.25C15.3919 19.2486 16.7265 18.695 17.7107 17.7107C18.695 16.7265 19.2486 15.3919 19.25 14V7C19.25 5.60761 18.6969 4.27226 17.7123 3.28769C16.7277 2.30312 15.3924 1.75 14 1.75C12.6076 1.75 11.2723 2.30312 10.2877 3.28769C9.30312 4.27226 8.75 5.60761 8.75 7V14C8.75145 15.3919 9.30504 16.7265 10.2893 17.7107C11.2735 18.695 12.6081 19.2486 14 19.25ZM10.5 7C10.5 6.07174 10.8687 5.1815 11.5251 4.52513C12.1815 3.86875 13.0717 3.5 14 3.5C14.9283 3.5 15.8185 3.86875 16.4749 4.52513C17.1313 5.1815 17.5 6.07174 17.5 7V14C17.5 14.9283 17.1313 15.8185 16.4749 16.4749C15.8185 17.1313 14.9283 17.5 14 17.5C13.0717 17.5 12.1815 17.1313 11.5251 16.4749C10.8687 15.8185 10.5 14.9283 10.5 14V7ZM14.875 22.7063V26.25C14.875 26.4821 14.7828 26.7046 14.6187 26.8687C14.4546 27.0328 14.2321 27.125 14 27.125C13.7679 27.125 13.5454 27.0328 13.3813 26.8687C13.2172 26.7046 13.125 26.4821 13.125 26.25V22.7063C10.9677 22.4867 8.96849 21.4751 7.51389 19.8669C6.05929 18.2588 5.25266 16.1684 5.25 14C5.25 13.7679 5.34219 13.5454 5.50628 13.3813C5.67038 13.2172 5.89294 13.125 6.125 13.125C6.35706 13.125 6.57962 13.2172 6.74372 13.3813C6.90781 13.5454 7 13.7679 7 14C7 15.8565 7.7375 17.637 9.05025 18.9497C10.363 20.2625 12.1435 21 14 21C15.8565 21 17.637 20.2625 18.9497 18.9497C20.2625 17.637 21 15.8565 21 14C21 13.7679 21.0922 13.5454 21.2563 13.3813C21.4204 13.2172 21.6429 13.125 21.875 13.125C22.1071 13.125 22.3296 13.2172 22.4937 13.3813C22.6578 13.5454 22.75 13.7679 22.75 14C22.7473 16.1684 21.9407 18.2588 20.4861 19.8669C19.0315 21.4751 17.0323 22.4867 14.875 22.7063Z"
                      fill="#B6B9BE"
                    />
                  </svg>
                  <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden="true">
                    <path
                      id="Vector"
                      d="M23.602 12.9248C23.5689 12.7846 23.5016 12.6547 23.4062 12.5467C23.3108 12.4387 23.1902 12.356 23.0552 12.3058L16.7541 9.94219L18.3575 1.92172C18.3938 1.73537 18.3685 1.54226 18.2855 1.37154C18.2024 1.20082 18.066 1.06175 17.897 0.97532C17.728 0.888886 17.5354 0.859778 17.3484 0.892387C17.1613 0.924997 16.99 1.01755 16.8602 1.15609L4.61016 14.2811C4.51066 14.3859 4.43869 14.5138 4.40066 14.6532C4.36264 14.7927 4.35975 14.9393 4.39224 15.0802C4.42474 15.221 4.49162 15.3516 4.58691 15.4603C4.68219 15.5689 4.80291 15.6523 4.93828 15.703L11.2416 18.0666L9.6425 26.0783C9.60619 26.2646 9.63148 26.4577 9.71455 26.6285C9.79762 26.7992 9.93396 26.9382 10.103 27.0247C10.272 27.1111 10.4646 27.1402 10.6516 27.1076C10.8387 27.075 11.01 26.9824 11.1398 26.8439L23.3898 13.7189C23.4875 13.614 23.558 13.4868 23.595 13.3483C23.632 13.2099 23.6344 13.0645 23.602 12.9248ZM11.9623 23.4062L13.1075 17.6772C13.1485 17.474 13.116 17.2629 13.0159 17.0814C12.9157 16.8999 12.7544 16.7599 12.5606 16.6862L6.78125 14.5152L16.0366 4.59922L14.8925 10.3283C14.8515 10.5315 14.884 10.7426 14.9841 10.9241C15.0843 11.1056 15.2456 11.2456 15.4394 11.3192L21.2144 13.4848L11.9623 23.4062Z"
                      fill="#B6B9BE"
                    />
                  </svg>
                </div>
                <div class="prompt-deck__actions">
                  <button class="prompt-deck__send" type="button" aria-label="复制 Prompt 指令" @click="copyDeckPrompt">
                    <svg class="prompt-deck__send-line" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                      <path
                        d="M21.7378 10.6873L5.98779 1.69765C5.72212 1.54809 5.41719 1.48304 5.11362 1.51115C4.81005 1.53927 4.52226 1.65922 4.28857 1.85502C4.05489 2.05082 3.88643 2.31318 3.80561 2.60715C3.7248 2.90111 3.73548 3.21272 3.83623 3.50046L6.70779 11.9998L3.83623 20.5001C3.75631 20.7263 3.73181 20.9684 3.76479 21.206C3.79776 21.4436 3.88725 21.6699 4.02573 21.8658C4.16422 22.0616 4.34767 22.2215 4.56069 22.3318C4.77371 22.4421 5.01008 22.4997 5.24998 22.4998C5.5106 22.4993 5.76668 22.4315 5.99341 22.303L21.7359 13.2983C21.9681 13.1682 22.1615 12.9787 22.2963 12.7492C22.4311 12.5197 22.5024 12.2585 22.5028 11.9923C22.5033 11.7262 22.433 11.4647 22.299 11.2347C22.1651 11.0047 21.9723 10.8145 21.7406 10.6836L21.7378 10.6873ZM5.24998 20.9998C5.25038 20.9961 5.25038 20.9923 5.24998 20.9886L8.0381 12.7498H13.5C13.6989 12.7498 13.8897 12.6708 14.0303 12.5302C14.171 12.3895 14.25 12.1987 14.25 11.9998C14.25 11.8009 14.171 11.6102 14.0303 11.4695C13.8897 11.3289 13.6989 11.2498 13.5 11.2498H8.0381L5.2556 3.01484C5.25468 3.00953 5.25277 3.00444 5.24998 2.99984L21 11.9839L5.24998 20.9998Z"
                        fill="#22263F"
                        fill-opacity="0.4"
                      />
                    </svg>
                    <svg class="prompt-deck__send-fill" viewBox="0 0 256 256" width="26" height="26" aria-hidden="true">
                      <path
                        d="M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z"
                        fill="#22263F"
                      />
                    </svg>
                  </button>
                  <button
                    class="prompt-deck__copy"
                    :class="{ 'is-copied': deckCopied }"
                    type="button"
                    @click="copyDeckPrompt"
                  >
                    <span class="prompt-deck__copy-ico">
                      <svg class="prompt-deck__copy-mark" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                        <path
                          d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"
                        />
                      </svg>
                      <svg class="prompt-deck__copy-check" viewBox="0 0 256 256" aria-hidden="true">
                        <path fill="currentColor" d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Z" />
                        <path
                          fill="none"
                          stroke="#00c9b6"
                          stroke-width="20"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M172 104 L118 158 L88 128"
                        />
                      </svg>
                    </span>
                    <span class="prompt-deck__copy-words">
                      <span class="prompt-deck__copy-idle">{{ nightLayout ? '复制指令' : deckCopyLabel }}</span>
                      <span class="prompt-deck__copy-done">{{ nightLayout ? '已复制' : '已复制指令' }}</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="wrap cap-row">
          <ul class="caps">
            <li>
              <span class="caps__ico" aria-hidden="true"
                ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
                  <path
                    d="M223.85,47.12a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.41,27.07L132.69,64H74.36A15.91,15.91,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A15.91,15.91,0,0,0,192,181.64V123.31l4.77-4.77C223.45,91.86,224.6,59.71,223.85,47.12ZM74.36,80h42.33L77.16,119.52,40,114.34Zm74.41-9.45a76.65,76.65,0,0,1,59.11-22.47,76.46,76.46,0,0,1-22.42,59.16L128,164.68,91.32,128ZM176,181.64,141.67,216l-5.19-37.17L176,139.31Zm-74.16,9.5C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Z"
                  /></svg
              ></span>
              <strong>发布与测试</strong>
              <p>抢先试玩，从容上线</p>
            </li>
            <li>
              <span class="caps__ico" aria-hidden="true"
                ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
                  <path
                    d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"
                  /></svg
              ></span>
              <strong>TapTap 登录</strong>
              <p>一键登录，轻松开玩</p>
            </li>
            <li>
              <span class="caps__ico" aria-hidden="true"
                ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
                  <path
                    d="M160,40A88.09,88.09,0,0,0,81.29,88.67,64,64,0,1,0,72,216h88a88,88,0,0,0,0-176Zm0,160H72a48,48,0,0,1,0-96c1.1,0,2.2,0,3.29.11A88,88,0,0,0,72,128a8,8,0,0,0,16,0,72,72,0,1,1,72,72Z"
                  /></svg
              ></span>
              <strong>云存档</strong>
              <p>进度随行，精彩继续</p>
            </li>
            <li>
              <span class="caps__ico" aria-hidden="true"
                ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
                  <path
                    d="M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm0,16V88H32V64Zm0,128H32V104H224v88Zm-16-24a8,8,0,0,1-8,8H168a8,8,0,0,1,0-16h32A8,8,0,0,1,208,168Zm-64,0a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h16A8,8,0,0,1,144,168Z"
                  /></svg
              ></span>
              <strong>广告与内购</strong>
              <p>多元变现，收获回报</p>
            </li>
            <li>
              <span class="caps__ico" aria-hidden="true"
                ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
                  <path
                    d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"
                  /></svg
              ></span>
              <strong>社区互动</strong>
              <p>玩家相聚，口碑相传</p>
            </li>
          </ul>
        </div>

        <svg v-show="nightLayout" class="studio-wires studio-wires--extend" aria-hidden="true">
          <path data-studio-wire="down-extend"></path>
          <path class="studio-wire-beam" data-studio-beam="down-extend" pathLength="100"></path>
          <circle class="studio-wire-end__halo" data-studio-end="halo" r="18"></circle>
          <circle class="studio-wire-end" data-studio-end="core" r="6"></circle>
        </svg>

        <section class="band" id="publish">
          <div class="wrap">
            <div class="split rhythm">
              <div class="copy">
                <p class="mod-kicker">AT YOUR PACE</p>
                <h2>按你的<span>节奏，</span><br />把游戏带给玩家。</h2>
                <p>
                  从预约、测试到正式上架，让 TapTap 玩家参与游戏的成长。<span class="rhythm__break"
                    >资料、版本和后续更新都在开发者中心完成。</span
                  >
                </p>
                <NavyPill :href="links.console">进入控制台</NavyPill>
              </div>
              <div class="rhythm__art">
                <div class="rhythm__stage">
                  <figure class="hl-fig hl-fig--in">
                    <div class="hl-ratio">
                      <div
                        class="hl-slot"
                        data-hl="pads"
                        role="img"
                        aria-label="五块圆角平台。指针所在的一块会升到两倍高。"
                      ></div>
                    </div>
                  </figure>
                </div>
                <div class="rhythm__names">
                  <p class="rhythm__names-title">全部发布形态</p>
                  <div class="rhythm__names-body">
                    <span class="rhythm__names-track" aria-hidden="true"></span>
                    <span class="rhythm__names-mark" aria-hidden="true"></span>
                    <a :href="links.publishH5" target="_blank" rel="noopener noreferrer"
                      >H5游戏<svg
                        class="rhythm__name-arrow"
                        viewBox="0 0 256 256"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"
                        /></svg
                    ></a>
                    <a :href="links.publishMinigame" target="_blank" rel="noopener noreferrer"
                      >小游戏<svg
                        class="rhythm__name-arrow"
                        viewBox="0 0 256 256"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"
                        /></svg
                    ></a>
                    <a class="is-on" :href="links.publishMaker" target="_blank" rel="noopener noreferrer"
                      >Maker游戏<svg
                        class="rhythm__name-arrow"
                        viewBox="0 0 256 256"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"
                        /></svg
                    ></a>
                    <a :href="links.publishPc" target="_blank" rel="noopener noreferrer"
                      >PC游戏<svg
                        class="rhythm__name-arrow"
                        viewBox="0 0 256 256"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"
                        /></svg
                    ></a>
                    <a :href="links.publishMobile" target="_blank" rel="noopener noreferrer"
                      >手机游戏<svg
                        class="rhythm__name-arrow"
                        viewBox="0 0 256 256"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"
                        /></svg
                    ></a>
                  </div>
                </div>
              </div>
            </div>
            <div class="rhythm__cols">
              <a class="rhythm__col is-on" :href="links.docsCreateGame">
                <span class="rhythm__rail"
                  ><span class="rhythm__ico"
                    ><svg
                      class="rhythm__glyph rhythm__glyph--line"
                      width="34"
                      height="34"
                      viewBox="0 0 256 256"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M238.76,51.73A8,8,0,0,0,232,48H40a8,8,0,0,0-5.66,13.66L76.69,104,34.34,146.34A8,8,0,0,0,40,160H173.62l-28.84,60.56a8,8,0,1,0,14.44,6.88l80-168A8,8,0,0,0,238.76,51.73ZM181.23,144H59.31l34.35-34.34a8,8,0,0,0,0-11.32L59.31,64h160Z"
                      /></svg
                    ><svg
                      class="rhythm__glyph rhythm__glyph--fill"
                      width="34"
                      height="34"
                      viewBox="0 0 256 256"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M239.22,59.44l-45.63,95.82a3.54,3.54,0,0,1-.16.34l-34.21,71.84a8,8,0,1,1-14.44-6.88L173.62,160H40a8,8,0,0,1-5.66-13.66L76.69,104,34.34,61.66A8,8,0,0,1,40,48H232a8,8,0,0,1,7.22,11.44Z"
                      /></svg></span
                  ><span class="rhythm__dot"></span
                ></span>
                <span class="rhythm__kicker">01 / PUBLISH</span>
                <strong>发布与版本管理</strong>
                <p>在开发者中心管理游戏资料与版本，<br />完成首次上架和后续更新。</p>
                <span class="rhythm__more"
                  >了解游戏上架<svg
                    class="rhythm__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 256 256"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"
                    /></svg
                ></span>
              </a>
              <a class="rhythm__col" :href="links.docsTest">
                <span class="rhythm__rail"
                  ><span class="rhythm__ico"
                    ><svg
                      class="rhythm__glyph rhythm__glyph--line"
                      width="34"
                      height="34"
                      viewBox="0 0 256 256"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-38.34-85.66a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35A8,8,0,0,1,169.66,122.34Z"
                      /></svg
                    ><svg
                      class="rhythm__glyph rhythm__glyph--fill"
                      width="34"
                      height="34"
                      viewBox="0 0 256 256"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM169.66,133.66l-48,48a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L116,164.69l42.34-42.35a8,8,0,0,1,11.32,11.32ZM48,80V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80Z"
                      /></svg></span
                  ><span class="rhythm__dot"></span
                ></span>
                <span class="rhythm__kicker">02 / PLAYTEST</span>
                <strong>预约与游戏测试</strong>
                <p>通过预约与测试积累玩家关注，<br />在正式发布前收集反馈、完善体验。</p>
                <span class="rhythm__more"
                  >了解游戏测试<svg
                    class="rhythm__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 256 256"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"
                    /></svg
                ></span>
              </a>
              <a class="rhythm__col" :href="links.docsLongTerm">
                <span class="rhythm__rail"
                  ><span class="rhythm__ico"
                    ><svg
                      class="rhythm__glyph rhythm__glyph--line"
                      width="34"
                      height="34"
                      viewBox="0 0 256 256"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M216,40H136V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H79.36L57.75,219a8,8,0,0,0,12.5,10l29.59-37h56.32l29.59,37a8,8,0,1,0,12.5-10l-21.61-27H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,136H40V56H216V176ZM104,120v24a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm32-16v40a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32-16v56a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Z"
                      /></svg
                    ><svg
                      class="rhythm__glyph rhythm__glyph--fill"
                      width="34"
                      height="34"
                      viewBox="0 0 256 256"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M216,40H136V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V176a16,16,0,0,0,16,16H79.36L57.75,219a8,8,0,0,0,12.5,10l29.59-37h56.32l29.59,37a8,8,0,1,0,12.5-10l-21.61-27H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM104,144a8,8,0,0,1-16,0V120a8,8,0,0,1,16,0Zm32,0a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,0a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Z"
                      /></svg></span
                  ><span class="rhythm__dot"></span
                ></span>
                <span class="rhythm__kicker">03 / GROW</span>
                <strong>持续运营与增长</strong>
                <p>在 TapTap 社区分享进展、回应反馈，<br />让玩家持续了解你的游戏。</p>
                <span class="rhythm__more"
                  >了解运营指南<svg
                    class="rhythm__arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 256 256"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"
                    /></svg
                ></span>
              </a>
            </div>
          </div>
        </section>

        <div v-if="!nightLayout" class="browser-band">
          <div class="browser-wave browser-wave--left" aria-hidden="true">
            <canvas class="browser-wave__canvas"></canvas>
          </div>
          <div class="browser-wave browser-wave--right" aria-hidden="true">
            <canvas class="browser-wave__canvas"></canvas>
          </div>
          <div class="wrap browser-wrap">
            <div class="browser-slot" id="browserSlot">
              <div class="browser__tabs" role="tablist" aria-label="预览内容">
                <button
                  type="button"
                  class="is-on"
                  id="tab-manage"
                  data-pane="manage"
                  role="tab"
                  aria-selected="true"
                  aria-controls="view-manage"
                  tabindex="0"
                >
                  运维与监控
                </button>
              </div>
              <div class="browser" id="browserFrame">
                <div class="browser__bar" aria-hidden="true"><i></i><i></i><i></i></div>
                <div class="browser__stage">
                  <div
                    class="browser__view is-on"
                    id="view-manage"
                    data-pane="manage"
                    role="tabpanel"
                    aria-labelledby="tab-manage"
                  >
                    <div class="pane-tip pane-tip--data" role="status">
                      实时跟踪并监控数据<br />全方位运营维护和版本管理
                    </div>
                    <div class="console">
                      <section class="console__game" aria-label="游戏信息">
                        <div class="console__idcol">
                          <img class="console__face" :src="homeAssets['game-tile.png']" alt="" width="72" height="72" />
                          <div class="console__who">
                            <strong>你的游戏</strong>
                            <div class="console__status"><span class="console__live">已上线</span></div>
                          </div>
                        </div>
                        <div class="console__fact console__fact--score">
                          <span>评分</span>
                          <div class="console__fact-body">
                            <strong class="console__scoreline"
                              ><svg viewBox="0 0 256 256" width="16" height="16" fill="currentColor" aria-hidden="true">
                                <path
                                  d="M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z"
                                /></svg
                              >8.0<small>共 3,460 条评价</small></strong
                            >
                          </div>
                        </div>
                        <div class="console__fact">
                          <span>版本与资料</span>
                          <div class="console__fact-body">
                            <strong class="console__degree">16 / 20 完成度</strong>
                            <i class="console__bar" aria-hidden="true"><i style="width: 80%"></i></i>
                          </div>
                        </div>
                        <div class="console__fact">
                          <span>包体与测试</span>
                          <div class="console__fact-body">
                            <strong class="console__oneline">版本 V-1.48.5 移动端 / PC</strong>
                          </div>
                        </div>
                      </section>
                      <section class="console__metrics" aria-label="数据表现">
                        <div class="console__metric"><span>浏览量</span><strong>9,320,486</strong></div>
                        <div class="console__metric"><span>下载请求量</span><strong>2,143,517</strong></div>
                        <div class="console__metric"><span>预约量</span><strong>93,274</strong></div>
                        <div class="console__metric"><span>广告下载 / 预约量</span><strong>14,386</strong></div>
                      </section>
                      <div class="console__grid">
                        <section class="console__card" aria-label="曝光量">
                          <div class="console__card-head">
                            <p class="console__title">曝光量</p>
                            <span class="console__legend console__legend--area"><i></i>近 30 天</span>
                          </div>
                          <p class="console__figure">8,210,639</p>
                          <div class="console__chart">
                            <div class="console__yscale console__yscale--line" aria-hidden="true">
                              <span style="top: 8%">40万</span><span style="top: 32%">30万</span
                              ><span style="top: 56%">20万</span><span style="top: 80%">10万</span>
                            </div>
                            <div class="console__chart-main">
                              <div class="console__chart-svg">
                                <svg viewBox="0 0 320 100" preserveAspectRatio="none" aria-hidden="true">
                                  <line
                                    x1="0"
                                    y1="8"
                                    x2="308"
                                    y2="8"
                                    stroke="#ece8f6"
                                    stroke-width="1"
                                    vector-effect="non-scaling-stroke"
                                  ></line>
                                  <line
                                    x1="0"
                                    y1="32"
                                    x2="308"
                                    y2="32"
                                    stroke="#ece8f6"
                                    stroke-width="1"
                                    vector-effect="non-scaling-stroke"
                                  ></line>
                                  <line
                                    x1="0"
                                    y1="56"
                                    x2="308"
                                    y2="56"
                                    stroke="#ece8f6"
                                    stroke-width="1"
                                    vector-effect="non-scaling-stroke"
                                  ></line>
                                  <line
                                    x1="0"
                                    y1="80"
                                    x2="308"
                                    y2="80"
                                    stroke="#ece8f6"
                                    stroke-width="1"
                                    vector-effect="non-scaling-stroke"
                                  ></line>
                                  <path
                                    d="M0,46 C28,40 46,22 70,28 C94,34 108,62 134,56 C160,50 176,24 202,30 C228,36 244,58 268,44 C286,34 296,22 304,16 L304,96 L0,96 Z"
                                    fill="#8b6cf5"
                                    fill-opacity="0.28"
                                  ></path>
                                  <path
                                    d="M0,46 C28,40 46,22 70,28 C94,34 108,62 134,56 C160,50 176,24 202,30 C228,36 244,58 268,44 C286,34 296,22 304,16"
                                    fill="none"
                                    stroke="#8b6cf5"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    vector-effect="non-scaling-stroke"
                                  ></path>
                                </svg>
                                <i class="console__dot" aria-hidden="true"></i>
                              </div>
                              <div class="console__axis" aria-hidden="true">
                                <span>10-20</span><span>10-28</span><span>11-06</span><span>11-18</span>
                              </div>
                            </div>
                          </div>
                        </section>
                        <section class="console__card" aria-label="下载量">
                          <div class="console__card-head">
                            <p class="console__title">下载量</p>
                            <span class="console__legend console__legend--mix"><i></i>近 5 天累积</span>
                          </div>
                          <p class="console__figure">521,748</p>
                          <div class="console__chart">
                            <div class="console__yscale console__yscale--bars" aria-hidden="true">
                              <span style="top: 0">20万</span><span style="top: 25%">15万</span
                              ><span style="top: 50%">10万</span><span style="top: 75%">5万</span>
                            </div>
                            <div class="console__cols">
                              <div class="console__col">
                                <div class="console__track"><i style="height: 30%"></i></div>
                                <span>11-11</span>
                              </div>
                              <div class="console__col">
                                <div class="console__track"><i style="height: 60%"></i></div>
                                <span>11-12</span>
                              </div>
                              <div class="console__col">
                                <div class="console__track"><i style="height: 40%"></i></div>
                                <span>11-13</span>
                              </div>
                              <div class="console__col">
                                <div class="console__track"><i style="height: 50%"></i></div>
                                <span>11-14</span>
                              </div>
                              <div class="console__col">
                                <div class="console__track"><i style="height: 80%"></i></div>
                                <span>11-15</span>
                              </div>
                            </div>
                          </div>
                        </section>
                        <section class="console__card console__card--sheet" aria-label="数据明细">
                          <div class="console__card-head"><p class="console__title">数据明细</p></div>
                          <table class="console__table console__table--wide">
                            <thead>
                              <tr>
                                <th scope="col">类型</th>
                                <th scope="col">11-12</th>
                                <th scope="col">11-11</th>
                                <th scope="col">11-10</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th scope="row">新增设备</th>
                                <td class="is-up">38,095</td>
                                <td>79,494</td>
                                <td>70,797</td>
                              </tr>
                              <tr>
                                <th scope="row">转化设备</th>
                                <td class="is-up">37,772</td>
                                <td>79,302</td>
                                <td>70,609</td>
                              </tr>
                              <tr>
                                <th scope="row">转化率</th>
                                <td class="is-up">99.15%</td>
                                <td>99.76%</td>
                                <td>99.74%</td>
                              </tr>
                              <tr>
                                <th scope="row">新增账号</th>
                                <td class="is-up">81,268</td>
                                <td>160,253</td>
                                <td>135,641</td>
                              </tr>
                              <tr>
                                <th scope="row">次日留存率</th>
                                <td>-</td>
                                <td class="is-down">14.73%</td>
                                <td>23.09%</td>
                              </tr>
                            </tbody>
                          </table>
                        </section>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="feats" id="services">
        <div class="wrap">
          <p class="eyebrow">ECOSYSTEM</p>
          <h2 class="feats__title">让开发更<span>高效，</span><br />让游戏更<span>出彩。</span></h2>
          <div class="feats__grid">
            <a class="feat" :href="links.docsTapLogin">
              <span class="feat__head"
                ><svg class="feat__ico" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                  <path
                    d="M141.66,133.66l-40,40a8,8,0,0,1-11.32-11.32L116.69,136H24a8,8,0,0,1,0-16h92.69L90.34,93.66a8,8,0,0,1,11.32-11.32l40,40A8,8,0,0,1,141.66,133.66ZM200,32H136a8,8,0,0,0,0,16h56V208H136a8,8,0,0,0,0,16h64a8,8,0,0,0,8-8V40A8,8,0,0,0,200,32Z"
                  /></svg
                ><strong>TapTap 登录</strong></span
              >
              <p>一键授权，轻松开玩。成熟的账号服务，让你省心接入，让玩家便捷登录。</p>
              <span class="feat__more"
                >查看文档
                <svg
                  class="feat__arrow"
                  viewBox="0 0 256 256"
                  width="14"
                  height="14"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                  /></svg
              ></span>
            </a>
            <a class="feat" :href="links.docsCloudSave">
              <span class="feat__head"
                ><svg class="feat__ico" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                  <path
                    d="M248,128a87.34,87.34,0,0,1-17.6,52.81,8,8,0,1,1-12.8-9.62A71.34,71.34,0,0,0,232,128a72,72,0,0,0-144,0,8,8,0,0,1-16,0,88,88,0,0,1,3.29-23.88C74.2,104,73.1,104,72,104a48,48,0,0,0,0,96H96a8,8,0,0,1,0,16H72A64,64,0,1,1,81.29,88.68,88,88,0,0,1,248,128Zm-69.66,42.34L160,188.69V128a8,8,0,0,0-16,0v60.69l-18.34-18.35a8,8,0,0,0-11.32,11.32l32,32a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Z"
                  /></svg
                ><strong>云存档</strong></span
              >
              <p>换台设备，精彩继续。云端保存游戏进度，让每一段冒险都能接续。</p>
              <span class="feat__more"
                >查看文档
                <svg
                  class="feat__arrow"
                  viewBox="0 0 256 256"
                  width="14"
                  height="14"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                  /></svg
              ></span>
            </a>
            <a class="feat" :href="links.docsAchievement">
              <span class="feat__head"
                ><svg class="feat__ico" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                  <path
                    d="M232,64H208V48a8,8,0,0,0-8-8H56a8,8,0,0,0-8,8V64H24A16,16,0,0,0,8,80V96a40,40,0,0,0,40,40h3.65A80.13,80.13,0,0,0,120,191.61V216H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16H136V191.58c31.94-3.23,58.44-25.64,68.08-55.58H208a40,40,0,0,0,40-40V80A16,16,0,0,0,232,64ZM48,120A24,24,0,0,1,24,96V80H48v32q0,4,.39,8Zm144-8.9c0,35.52-29,64.64-64,64.9a64,64,0,0,1-64-64V56H192ZM232,96a24,24,0,0,1-24,24h-.5a81.81,81.81,0,0,0,.5-8.9V80h24Z"
                  /></svg
                ><strong>成就系统</strong></span
              >
              <p>点燃玩家的挑战欲。用成就记录突破，激发探索与挑战的动力，让游戏更耐玩。</p>
              <span class="feat__more"
                >查看文档
                <svg
                  class="feat__arrow"
                  viewBox="0 0 256 256"
                  width="14"
                  height="14"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                  /></svg
              ></span>
            </a>
            <a class="feat" :href="links.docsBattle">
              <span class="feat__head"
                ><svg class="feat__ico" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                  <path
                    d="M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z"
                  /></svg
                ><strong>多人联机</strong></span
              >
              <p>让好玩，变成一起玩。接入多人联机，释放合作与对战的乐趣。</p>
              <span class="feat__more"
                >查看文档
                <svg
                  class="feat__arrow"
                  viewBox="0 0 256 256"
                  width="14"
                  height="14"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                  /></svg
              ></span>
            </a>
            <a class="feat" :href="links.docsTapdb">
              <span class="feat__head"
                ><svg class="feat__ico" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                  <path
                    d="M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1-8-8V48a8,8,0,0,1,16,0V156.69l50.34-50.35a8,8,0,0,1,11.32,0L128,132.69,180.69,80H160a8,8,0,0,1,0-16h40a8,8,0,0,1,8,8v40a8,8,0,0,1-16,0V91.31l-58.34,58.35a8,8,0,0,1-11.32,0L96,123.31l-56,56V200H224A8,8,0,0,1,232,208Z"
                  /></svg
                ><strong>TapDB 数据分析</strong></span
              >
              <p>看懂玩家，找准增长方向。洞察行为与留存，让每一次优化都有据可依。</p>
              <span class="feat__more"
                >查看文档
                <svg
                  class="feat__arrow"
                  viewBox="0 0 256 256"
                  width="14"
                  height="14"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                  /></svg
              ></span>
            </a>
            <a class="feat" :href="links.docsEmbeddedMoments">
              <span class="feat__head"
                ><svg class="feat__ico" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                  <path
                    d="M168,112a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,112Zm-8,24H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm72-8A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z"
                  /></svg
                ><strong>社区与分享</strong></span
              >
              <p>让玩家成为游戏的传播者。连接 TapTap 社区，用精彩分享和真实讨论，为游戏积累口碑。</p>
              <span class="feat__more"
                >查看文档
                <svg
                  class="feat__arrow"
                  viewBox="0 0 256 256"
                  width="14"
                  height="14"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                  /></svg
              ></span>
            </a>
          </div>
          <div class="feats__actions">
            <NavyPill :href="links.docsSdk">查看全部服务文档</NavyPill>
          </div>
        </div>
      </section>

      <div class="mod-plate">
        <div v-if="nightLayout" class="night-dots" aria-hidden="true"></div>
        <section class="mod-money" id="system">
          <div class="wrap">
            <header class="mod-head">
              <p class="mod-kicker">MAKE IT SUSTAINABLE</p>
              <h2 class="mod-title">好游戏，<br />也值得一份<span>回报。</span></h2>
              <p class="mod-lead">广告、内购与买断，按游戏形态选择适合的变现方式。</p>
            </header>
            <div class="money-grid">
              <article>
                <div class="money-top">
                  <span>01 / ADS</span
                  ><svg class="pico" viewBox="0 0 22 22" width="40" height="40" fill="currentColor" aria-hidden="true">
                    <path
                      d="M15.2017 18.6554C15.7538 18.6554 16.2014 19.1034 16.2017 19.6554C16.2017 20.2077 15.7539 20.6554 15.2017 20.6554H6.79834C6.2461 20.6554 5.79834 20.2077 5.79834 19.6554C5.7986 19.1034 6.24626 18.6555 6.79834 18.6554H15.2017Z"
                    />
                    <path
                      fill-rule="evenodd"
                      d="M11.0601 13.4474H9.36865L9.15869 12.6095H7.41553L7.20654 13.4474H5.57178L7.38721 7.50505H9.24561L11.0601 13.4474ZM7.74854 11.2795H8.82568L8.30518 9.16326H8.27588L7.74854 11.2795Z"
                    />
                    <path
                      fill-rule="evenodd"
                      d="M13.8179 7.50505C15.5578 7.50518 16.4281 8.4952 16.4282 10.4758C16.4282 12.4566 15.5579 13.4473 13.8179 13.4474H11.6626V7.50505H13.8179ZM13.2612 12.0226H13.7886C14.4586 12.0226 14.7934 11.5934 14.7935 10.7355V10.217C14.7934 9.359 14.4586 8.92986 13.7886 8.92986H13.2612V12.0226Z"
                    />
                    <path
                      fill-rule="evenodd"
                      d="M7.14209 1.48064C7.59757 1.16863 8.22049 1.28516 8.53271 1.74041L9.60986 3.31365C9.66066 3.38784 9.69956 3.46706 9.72803 3.54802H12.2729C12.3014 3.4675 12.3396 3.38844 12.3901 3.31462L13.4673 1.74138C13.7795 1.28618 14.4024 1.16962 14.8579 1.48162C15.3133 1.79367 15.4294 2.41669 15.1177 2.87224L14.6548 3.54802H17.0288C18.6854 3.54829 20.0288 4.89134 20.0288 6.54802V14.4025C20.0288 16.0075 18.768 17.3181 17.1831 17.3986L17.0288 17.4025H4.97217L4.81787 17.3986C3.23272 17.3183 1.97119 16.0076 1.97119 14.4025V6.54802C1.9712 4.89118 3.31532 3.54802 4.97217 3.54802H7.34619L6.88232 2.87127C6.57056 2.41572 6.68671 1.79271 7.14209 1.48064ZM4.97217 5.04802C4.14375 5.04802 3.47218 5.7196 3.47217 6.54802V14.4025C3.47217 15.2309 4.14374 15.9025 4.97217 15.9025H17.0288C17.857 15.9023 18.5288 15.2308 18.5288 14.4025V6.54802C18.5288 5.71976 17.857 5.04829 17.0288 5.04802H4.97217Z"
                    />
                  </svg>
                </div>
                <div class="money-body">
                  <div class="money-copy">
                    <h3>广告变现</h3>
                    <p>在合适的场景接入广告，<br />兼顾体验与收益。</p>
                    <span class="money-scope">按作品形态接入</span>
                  </div>
                  <div class="money-links">
                    <a :href="links.miniAd"
                      >Maker / H5 广告指南
                      <svg
                        class="pico"
                        viewBox="0 0 256 256"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                        /></svg></a
                    ><a :href="links.dirichletDocs"
                      >APK / 小游戏广告联盟
                      <svg
                        class="pico"
                        viewBox="0 0 256 256"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                        /></svg
                    ></a>
                  </div>
                </div>
              </article>
              <article>
                <div class="money-top">
                  <span>02 / IAP</span
                  ><svg
                    class="pico"
                    viewBox="0 0 256 256"
                    width="40"
                    height="40"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z"
                    />
                  </svg>
                </div>
                <div class="money-body">
                  <div class="money-copy">
                    <h3>游戏内购</h3>
                    <p>销售游戏道具与商品，<br />管理支付、订单和结算。</p>
                    <span class="money-scope">Android · TapTap IAP</span>
                  </div>
                  <div class="money-links">
                    <a :href="links.docsIap"
                      >查看内购服务
                      <svg
                        class="pico"
                        viewBox="0 0 256 256"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                        /></svg
                    ></a>
                  </div>
                </div>
              </article>
              <article>
                <div class="money-top">
                  <span>03 / PREMIUM</span
                  ><svg
                    class="pico"
                    viewBox="0 0 256 256"
                    width="40"
                    height="40"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z"
                    />
                  </svg>
                </div>
                <div class="money-body">
                  <div class="money-copy">
                    <h3>买断与 DLC</h3>
                    <p>付费购买或试玩后解锁，<br />也可以提供新的章节与内容。</p>
                    <span class="money-scope">Android · PC</span>
                  </div>
                  <div class="money-links">
                    <a :href="links.docsBuyout"
                      >买断发行
                      <svg
                        class="pico"
                        viewBox="0 0 256 256"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                        /></svg></a
                    ><a :href="links.docsDlc"
                      >DLC 商品指南
                      <svg
                        class="pico"
                        viewBox="0 0 256 256"
                        width="14"
                        height="14"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                        /></svg
                    ></a>
                  </div>
                </div>
              </article>
            </div>
            <div class="money-foot">
              <p>开通条件与支持范围，详见对应文档。</p>
              <button
                type="button"
                class="navy-pill navy-pill--prompt money-ai"
                :class="{ 'is-copied': moneyCopied }"
                @click="copySectionPrompt('money')"
              >
                <span class="navy-pill__idle" :aria-hidden="moneyCopied ? 'true' : 'false'">
                  <svg
                    class="navy-pill__spark"
                    viewBox="0 0 256 256"
                    width="18"
                    height="18"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"
                    />
                  </svg>
                  让 AI 帮我选择与接入
                </span>
                <span class="navy-pill__done" :aria-hidden="moneyCopied ? 'false' : 'true'">
                  <svg
                    class="navy-pill__check"
                    viewBox="0 0 256 256"
                    width="18"
                    height="18"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"
                    />
                  </svg>
                  <span>已复制指令</span>
                </span>
              </button>
            </div>
          </div>
        </section>

        <div class="growth-curve" data-active="false">
          <svg
            class="growth-curve__svg"
            focusable="true"
            tabindex="0"
            role="img"
            aria-label="沿曲线查看预约、测试、首发和运营四个阶段。"
          ></svg>
          <div class="growth-tip" role="tooltip">
            <p class="growth-tip__title">
              <svg
                class="growth-tip__icon"
                viewBox="0 0 256 256"
                width="20"
                height="20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path></path>
              </svg>
              <span class="growth-tip__date"></span>
            </p>
            <p class="growth-tip__copy"></p>
          </div>
        </div>
        <section class="mod-growth" id="operate">
          <div class="wrap">
            <div class="growth-grid">
              <div>
                <p class="mod-kicker">MEET YOUR PLAYERS</p>
                <h2 class="mod-title"><span>倾听</span>玩家的声音，<br />找到下一步方向。</h2>
                <p class="growth-intro">把社区反馈与游戏数据结合起来，<br />为版本更新和持续运营提供依据。</p>
                <button
                  type="button"
                  class="navy-pill navy-pill--prompt"
                  :class="{ 'is-copied': operateCopied }"
                  @click="copySectionPrompt('operate')"
                >
                  <span class="navy-pill__idle" :aria-hidden="operateCopied ? 'true' : 'false'">
                    <svg
                      class="navy-pill__spark"
                      viewBox="0 0 256 256"
                      width="18"
                      height="18"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"
                      />
                    </svg>
                    和 AI 一起安排下一步
                  </span>
                  <span class="navy-pill__done" :aria-hidden="operateCopied ? 'false' : 'true'">
                    <svg
                      class="navy-pill__check"
                      viewBox="0 0 256 256"
                      width="18"
                      height="18"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z"
                      />
                    </svg>
                    <span>已复制指令</span>
                  </span>
                </button>
                <div class="growth-more">
                  <a :href="links.adPlatform" target="_blank" rel="noopener">广告推广</a>
                  <a :href="links.resExchange" target="_blank" rel="noopener">资源置换</a>
                  <a :href="links.contentMarketing" target="_blank" rel="noopener">内容营销</a>
                </div>
              </div>
              <div class="growth-side">
                <div class="growth-list">
                  <a :href="links.docsReserve"
                    ><small>01</small><span><strong>预约与首曝</strong><em>积累玩家关注，为测试与上线预热。</em></span
                    ><svg
                      class="pico"
                      viewBox="0 0 256 256"
                      width="18"
                      height="18"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg
                  ></a>
                  <a :href="links.docsTest"
                    ><small>02</small><span><strong>测试与反馈</strong><em>招募玩家体验，发现问题、验证玩法。</em></span
                    ><svg
                      class="pico"
                      viewBox="0 0 256 256"
                      width="18"
                      height="18"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg
                  ></a>
                  <a :href="links.docsEvents"
                    ><small>03</small><span><strong>首发与活动</strong><em>结合上线节奏，用活动介绍你的游戏。</em></span
                    ><svg
                      class="pico"
                      viewBox="0 0 256 256"
                      width="18"
                      height="18"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg
                  ></a>
                  <a :href="links.docsLongTerm"
                    ><small>04</small
                    ><span><strong>更新与社区</strong><em>发布更新、回应反馈，与玩家保持联系。</em></span
                    ><svg
                      class="pico"
                      viewBox="0 0 256 256"
                      width="18"
                      height="18"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                      /></svg
                  ></a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section
        class="mod-show"
        :class="{ 'mod-show--flow': heroLayout === 5 }"
        id="showcase"
        data-showcase-active="heartopia"
        aria-labelledby="showcase-heading"
      >
        <div class="wrap">
          <div class="sc-pocket">
            <div class="sc-stage-row">
              <img class="sc-flow-bg" :src="homeAssets['BG-flow.png']" alt="" width="2771" height="1440" />
              <div class="sc-stack" id="scStack"></div>
              <div class="sc-picks" id="scPicks" aria-label="选择展示的游戏"></div>
            </div>
            <div class="sc-base">
              <header class="show-head">
                <div>
                  <p class="mod-kicker">GAME SHOWCASE</p>
                  <h2 class="mod-title" id="showcase-heading">不同的创作，<br />同样值得<span>被看见。</span></h2>
                  <p class="show-lead">从个人作品到长线大作，一起看看这些游戏。</p>
                </div>
              </header>
              <div class="sc-side">
                <div class="sc-footer">
                  <div class="sc-pagination">
                    <span class="sc-counter"
                      ><strong data-showcase-current>01</strong><span> / </span
                      ><span data-showcase-total>06</span></span
                    ><span class="sc-controls"
                      ><button class="sc-control" type="button" aria-label="上一个游戏" data-showcase-prev>
                        <svg
                          class="pico"
                          viewBox="0 0 256 256"
                          width="18"
                          height="18"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"
                          />
                        </svg></button
                      ><button class="sc-control" type="button" aria-label="下一个游戏" data-showcase-next>
                        <svg
                          class="pico"
                          viewBox="0 0 256 256"
                          width="18"
                          height="18"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path
                            d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"
                          />
                        </svg></button
                    ></span>
                  </div>
                </div>
                <div class="sc-folder-wrap">
                  <button
                    type="button"
                    class="sc-folder"
                    id="showcaseFolder"
                    aria-pressed="false"
                    aria-label="把心动小镇卡片收进文件夹"
                  >
                    <span class="sc-folder__back"></span>
                    <span class="sc-folder__sheet sc-folder__sheet--a"></span>
                    <span class="sc-folder__sheet sc-folder__sheet--b"></span>
                    <span class="sc-folder__sheet sc-folder__sheet--c"></span>
                  </button>
                  <span class="sc-folder__lid" aria-hidden="true"
                    ><span class="sc-folder__front"
                      ><img
                        class="sc-folder__logo"
                        :src="homeAssets['taptap-wordmark.png']"
                        alt=""
                        width="148"
                        height="40" /></span
                  ></span>
                </div>
              </div>
            </div>
          </div>

          <p class="sc-sr" role="status" aria-live="polite" data-showcase-announce></p>
        </div>
      </section>

      <section class="mod-docs" id="resources">
        <div class="wrap">
          <header class="docs-head">
            <p class="mod-kicker">DEVELOPER RESOURCES</p>
            <h2 class="mod-title">开发者资源</h2>
            <p class="mod-lead">完整的生态资源整合，帮你找到工具、解决问题、全面助力</p>
          </header>
          <div class="res-rail">
            <a :href="links.docsSdk"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z"
                />
              </svg>
              <span class="res-name">TapSDK</span>
              <span class="res-desc">登录 / 内购 / 云存档</span></a
            >
            <a :href="links.cli"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M128,128a8,8,0,0,1-3,6.25l-40,32a8,8,0,1,1-10-12.5L107.19,128,75,102.25a8,8,0,1,1,10-12.5l40,32A8,8,0,0,1,128,128Zm48,24H136a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm56-96V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Z"
                />
              </svg>
              <span class="res-name">TapTap CLI</span>
              <span class="res-desc">资料 / 版本 / 数据</span></a
            >
            <a :href="links.makerMcp"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"
                />
              </svg>
              <span class="res-name">TapTap制造 MCP</span>
              <span class="res-desc">本地开发 / 构建 / 生成</span></a
            >
            <a :href="links.miniMcp"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"
                />
              </svg>
              <span class="res-name">H5 MCP</span>
              <span class="res-desc">上传 / 排行榜 / 联机</span></a
            >
            <a :href="links.forum" target="_blank" rel="noopener"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M168,112a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,112Zm-8,24H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm72-8A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z"
                />
              </svg>
              <span class="res-name">开发者论坛</span>
              <span class="res-desc">问答 / 讨论 / 反馈</span></a
            >
          </div>
          <div class="docs-actions">
            <NavyPill :href="links.docs">查看全部文档</NavyPill>
          </div>
        </div>
      </section>
      <div class="finale">
        <canvas class="finale-waves" aria-hidden="true"></canvas>
        <div class="finale-particles" aria-hidden="true">
          <div class="finale-hazes"></div>
          <div class="finale-starfield finale-starfield--sm"></div>
          <div class="finale-starfield finale-starfield--md"></div>
          <div class="finale-starfield finale-starfield--lg"></div>
        </div>
        <section class="end">
          <div class="wrap">
            <p class="end-kicker">YOUR NEXT GAME STARTS HERE</p>
            <h2>下一个好玩的想法<br /><span>现在就开始</span></h2>
            <button type="button" class="end-copy" :class="{ 'is-copied': finaleCopied }" @click="copyFinalePrompt">
              <span class="end-copy__glow" aria-hidden="true">
                <span class="end-copy__orb end-copy__orb--1"></span>
                <span class="end-copy__orb end-copy__orb--2"></span>
                <span class="end-copy__orb end-copy__orb--3"></span>
                <span class="end-copy__orb end-copy__orb--4"></span>
                <span class="end-copy__orb end-copy__orb--5"></span>
                <span class="end-copy__orb end-copy__orb--6"></span>
                <span class="end-copy__orb end-copy__orb--7"></span>
                <span class="end-copy__orb end-copy__orb--8"></span>
                <span class="end-copy__orb end-copy__orb--9"></span>
                <span class="end-copy__orb end-copy__orb--10"></span>
                <span class="end-copy__orb end-copy__orb--11"></span>
                <span class="end-copy__orb end-copy__orb--12"></span>
              </span>
              <span class="end-copy__idle" :aria-hidden="finaleCopied ? 'true' : 'false'">
                <svg class="pico" viewBox="0 0 256 256" width="18" height="18" fill="#fff" aria-hidden="true">
                  <path
                    d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"
                  />
                </svg>
                <span>复制指令给 AI Agent</span>
              </span>
              <span class="end-copy__done" :aria-hidden="finaleCopied ? 'false' : 'true'">
                <svg class="pico" viewBox="0 0 256 256" width="18" height="18" aria-hidden="true">
                  <path fill="#fff" d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Z" />
                  <path
                    fill="none"
                    stroke="#00c9b6"
                    stroke-width="20"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M172 104 L118 158 L88 128"
                  />
                </svg>
                <span>已复制指令</span>
              </span>
            </button>
          </div>
        </section>
        <footer class="foot">
          <div class="wrap">
            <div class="foot__bar">
              <div class="foot__brand">
                <a href="#top" aria-label="TapTap 开发者服务首页"
                  ><img :src="homeAssets['logo-taptap-on-dark.svg']" alt="TapTap 开发者服务" width="172" height="21"
                /></a>
                <span class="foot__split" aria-hidden="true"></span>
                <span class="foot__copy">© TapTap Developer Services</span>
              </div>
              <nav class="foot__nav" aria-label="页脚导航">
                <a :href="links.terms" target="_blank" rel="noopener noreferrer">服务协议</a>
                <a :href="links.privacy" target="_blank" rel="noopener noreferrer">隐私政策</a>
                <span class="contact" id="contact"
                  ><button type="button" id="contactBtn" aria-expanded="false">联系我们</button>
                  <div class="panel">
                    <strong>联系或关注我们</strong>
                    <p>商务合作：<a :href="links.mailBusiness">cooperation@taptap.com</a></p>
                    <p>运营邮箱：<a :href="links.mailOperation">operation@taptap.com</a></p>
                  </div></span
                >
                <a :href="links.docs">文档中心</a>
              </nav>
            </div>
            <div class="legal">
              <div>易玩（上海）网络科技有限公司　上海市静安区灵石路 718 号 B1 北楼　©2026 TapTap</div>
              <div>
                <a :href="links.icp" target="_blank" rel="nofollow noopener noreferrer">沪ICP备16012525号</a>
                <a :href="links.icpLicense" target="_blank" rel="nofollow noopener noreferrer"
                  >沪网文(2019)3544-255号</a
                >
                <a :href="links.icpLicense" target="_blank" rel="nofollow noopener noreferrer"
                  >经营许可证编号: 沪B2-20170322</a
                >
                <a :href="links.police" target="_blank" rel="nofollow noopener noreferrer"
                  ><img :src="homeAssets['network_security@2x.png']" alt="" />沪公网安备 31010402003255 号</a
                >
                <a :href="links.antiSpam" target="_blank" rel="nofollow noopener noreferrer"
                  ><img :src="homeAssets['internet_reporting@2x.png']" alt="" />上海互联网举报中心</a
                >
                <a :href="links.reportCenter" target="_blank" rel="nofollow noopener noreferrer"
                  ><img :src="homeAssets['report_harmful_information@2x.png']" alt="" />网上有害信息举报专区</a
                >
              </div>
            </div>
          </div>
        </footer>
      </div>
    </main>
    <div class="layout-switch" role="group" aria-label="切换首页布局">
      <button
        v-for="(layoutNumber, index) in [5, 4, 2, 1]"
        :key="layoutNumber"
        type="button"
        :class="{ 'is-on': heroLayout === layoutNumber }"
        :aria-pressed="heroLayout === layoutNumber ? 'true' : 'false'"
        @click="heroLayout = layoutNumber"
      >
        {{ index + 1 }}
      </button>
    </div>
    <div class="copy-toast" id="copyToast" role="status" aria-live="polite">
      <svg viewBox="0 0 256 256" width="20" height="20" aria-hidden="true">
        <path fill="currentColor" d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Z" />
        <path
          fill="none"
          stroke="#00c9b6"
          stroke-width="20"
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M172 104 L118 158 L88 128"
        />
      </svg>
      <span>已复制到剪贴板</span>
    </div>
  </div>
</template>
