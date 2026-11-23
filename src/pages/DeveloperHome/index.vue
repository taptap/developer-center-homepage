<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { fetchMe } from '@/api/me';
import { LINKS } from '@/config/links';
import { trackPageView } from '@/track/page-view';
import { homeAssets } from './media';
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
});
</script>
<template>
  <div class="dc">
    <a class="skip" href="#main">跳到主要内容</a>
    <header class="mast" id="mast">
      <div class="mast__fade" aria-hidden="true"></div>
      <div class="wrap mast__inner">
        <a class="brand" href="#top" aria-label="TapTap 开发者服务首页"
          ><img :src="homeAssets['logo-taptap.svg']" alt="TapTap 开发者服务" width="172" height="21"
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
          <a
            id="account"
            class="account"
            :class="{ 'is-in': loggedIn, 'has-photo': loggedIn && userAvatar }"
            :href="loggedIn ? links.console : links.login"
            :aria-label="loggedIn ? '已登录，进入控制台' : '登录'"
          >
            <svg width="24" height="24" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
              <path
                d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"
              />
            </svg>
            <img
              v-if="loggedIn && userAvatar"
              class="account__photo"
              :src="userAvatar"
              :alt="userName"
              width="36"
              height="36"
            /><span v-else-if="loggedIn" class="account__mono">{{ userInitial }}</span>
            <span v-else class="account__label">登录</span>
          </a>
          <a class="btn btn--navy" :href="links.console">进入控制台</a>
          <button class="burger" id="burger" type="button" aria-label="打开菜单" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <div class="mega-shell" id="megaShell">
        <div class="mega-shell__frame" id="megaFrame">
          <div class="mega-shell__track" id="megaTrack">
            <div class="mega-panel" id="mega-products" aria-labelledby="trigger-products">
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
                <aside class="mega-aside">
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
              </div>
            </div>
            <div class="mega-panel" id="mega-developers" aria-labelledby="trigger-developers">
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
                <aside class="mega-aside">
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
              </div>
            </div>
            <div class="mega-panel" id="mega-business" aria-labelledby="trigger-business">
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
                <aside class="mega-aside">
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
        </div>
      </div>
    </header>
    <main id="main">
      <section class="hero" id="top">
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
        <svg class="hero-wires" aria-hidden="true">
          <path class="hero-wire" data-wire="left"></path>
          <path class="hero-wire" data-wire="right"></path>
        </svg>
        <div class="wrap hero__center">
          <a class="pill" :href="links.docs"
            ><b>DEV CENTER</b><span>面向游戏开发者的一站式服务</span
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
            <p>在 TapTap，激发创意、连接玩家、积累口碑、扩大收益。</p>
          </div>
          <div class="hero__actions">
            <a class="btn btn--navy hero-btn" :href="links.console"
              ><svg
                class="hero-ico"
                viewBox="0 0 256 256"
                width="18"
                height="18"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  d="M227.85,46.89a20,20,0,0,0-18.74-18.74c-13.13-.77-46.65.42-74.48,28.24L131,60H74.36a19.83,19.83,0,0,0-14.14,5.86L25.87,100.19a20,20,0,0,0,11.35,33.95l37.14,5.18,42.32,42.32,5.19,37.18A19.88,19.88,0,0,0,135.34,235a20.13,20.13,0,0,0,6.37,1,19.9,19.9,0,0,0,14.1-5.87l34.34-34.35A19.85,19.85,0,0,0,196,181.64V125l3.6-3.59C227.43,93.54,228.62,60,227.85,46.89ZM76,84h31L75.75,115.28l-27.23-3.8ZM151.6,73.37A72.27,72.27,0,0,1,204,52a72.17,72.17,0,0,1-21.38,52.41L128,159,97,128ZM172,180l-27.49,27.49-3.8-27.23L172,149Zm-72,22c-8.71,11.85-26.19,26-60,26a12,12,0,0,1-12-12c0-33.84,14.12-51.32,26-60A12,12,0,1,1,68.18,175.3C62.3,179.63,55.51,187.8,53,203c15.21-2.51,23.37-9.3,27.7-15.18A12,12,0,1,1,100,202Z"
                /></svg
              >发布游戏<svg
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
        <div class="wrap cap-row">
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
        <div class="browser-band">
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
                  id="tab-enable"
                  data-pane="enable"
                  role="tab"
                  aria-selected="true"
                  aria-controls="view-enable"
                  tabindex="0"
                >
                  服务与赋能
                </button>
                <button
                  type="button"
                  id="tab-manage"
                  data-pane="manage"
                  role="tab"
                  aria-selected="false"
                  aria-controls="view-manage"
                  tabindex="-1"
                >
                  运维与监控
                </button>
              </div>
              <div class="browser" id="browserFrame">
                <div class="browser__bar" aria-hidden="true"><i></i><i></i><i></i></div>
                <div class="browser__stage">
                  <div
                    class="browser__view is-on"
                    id="view-enable"
                    data-pane="enable"
                    role="tabpanel"
                    aria-labelledby="tab-enable"
                  >
                    <div class="flow-fade" aria-hidden="true"></div>
                    <div class="flow">
                      <svg class="flow__wires" viewBox="0 0 1040 480" aria-hidden="true">
                        <defs>
                          <linearGradient
                            id="flow-beam-0"
                            gradientUnits="userSpaceOnUse"
                            x1="430"
                            x2="490"
                            y1="0"
                            y2="0"
                          >
                            <animate
                              attributeName="x1"
                              dur="5s"
                              values="430;980"
                              keyTimes="0;1"
                              keySplines="0.16 1 0.3 1"
                              calcMode="spline"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="x2"
                              dur="5s"
                              values="490;1040"
                              keyTimes="0;1"
                              keySplines="0.16 1 0.3 1"
                              calcMode="spline"
                              repeatCount="indefinite"
                            />
                            <stop offset="0%" stop-color="#3983ef" stop-opacity="0" />
                            <stop offset="5%" stop-color="#3983ef" />
                            <stop offset="32.5%" stop-color="#69b6ea" />
                            <stop offset="100%" stop-color="#69b6ea" stop-opacity="0" />
                          </linearGradient>
                          <linearGradient
                            id="flow-beam-1"
                            gradientUnits="userSpaceOnUse"
                            x1="430"
                            x2="490"
                            y1="0"
                            y2="0"
                          >
                            <animate
                              attributeName="x1"
                              dur="6.5s"
                              values="430;980"
                              keyTimes="0;1"
                              keySplines="0.16 1 0.3 1"
                              calcMode="spline"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="x2"
                              dur="6.5s"
                              values="490;1040"
                              keyTimes="0;1"
                              keySplines="0.16 1 0.3 1"
                              calcMode="spline"
                              repeatCount="indefinite"
                            />
                            <stop offset="0%" stop-color="#3983ef" stop-opacity="0" />
                            <stop offset="5%" stop-color="#3983ef" />
                            <stop offset="32.5%" stop-color="#69b6ea" />
                            <stop offset="100%" stop-color="#69b6ea" stop-opacity="0" />
                          </linearGradient>
                          <linearGradient
                            id="flow-beam-2"
                            gradientUnits="userSpaceOnUse"
                            x1="430"
                            x2="490"
                            y1="0"
                            y2="0"
                          >
                            <animate
                              attributeName="x1"
                              dur="4.5s"
                              values="430;980"
                              keyTimes="0;1"
                              keySplines="0.16 1 0.3 1"
                              calcMode="spline"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="x2"
                              dur="4.5s"
                              values="490;1040"
                              keyTimes="0;1"
                              keySplines="0.16 1 0.3 1"
                              calcMode="spline"
                              repeatCount="indefinite"
                            />
                            <stop offset="0%" stop-color="#3983ef" stop-opacity="0" />
                            <stop offset="5%" stop-color="#3983ef" />
                            <stop offset="32.5%" stop-color="#69b6ea" />
                            <stop offset="100%" stop-color="#69b6ea" stop-opacity="0" />
                          </linearGradient>
                          <linearGradient
                            id="flow-beam-3"
                            gradientUnits="userSpaceOnUse"
                            x1="430"
                            x2="490"
                            y1="0"
                            y2="0"
                          >
                            <animate
                              attributeName="x1"
                              dur="5.5s"
                              values="430;980"
                              keyTimes="0;1"
                              keySplines="0.16 1 0.3 1"
                              calcMode="spline"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="x2"
                              dur="5.5s"
                              values="490;1040"
                              keyTimes="0;1"
                              keySplines="0.16 1 0.3 1"
                              calcMode="spline"
                              repeatCount="indefinite"
                            />
                            <stop offset="0%" stop-color="#3983ef" stop-opacity="0" />
                            <stop offset="5%" stop-color="#3983ef" />
                            <stop offset="32.5%" stop-color="#69b6ea" />
                            <stop offset="100%" stop-color="#69b6ea" stop-opacity="0" />
                          </linearGradient>
                          <linearGradient
                            id="flow-beam-4"
                            gradientUnits="userSpaceOnUse"
                            x1="430"
                            x2="490"
                            y1="0"
                            y2="0"
                          >
                            <animate
                              attributeName="x1"
                              dur="4s"
                              values="430;980"
                              keyTimes="0;1"
                              keySplines="0.16 1 0.3 1"
                              calcMode="spline"
                              repeatCount="indefinite"
                            />
                            <animate
                              attributeName="x2"
                              dur="4s"
                              values="490;1040"
                              keyTimes="0;1"
                              keySplines="0.16 1 0.3 1"
                              calcMode="spline"
                              repeatCount="indefinite"
                            />
                            <stop offset="0%" stop-color="#3983ef" stop-opacity="0" />
                            <stop offset="5%" stop-color="#3983ef" />
                            <stop offset="32.5%" stop-color="#69b6ea" />
                            <stop offset="100%" stop-color="#69b6ea" stop-opacity="0" />
                          </linearGradient>
                        </defs>
                        <g>
                          <path
                            d="M 518 239 C 630 239, 678 62, 758 62"
                            fill="none"
                            stroke="rgba(24,24,27,0.10)"
                            stroke-linecap="round"
                            stroke-width="1.5"
                          ></path>
                          <path
                            d="M 518 239 C 630 239, 678 62, 758 62"
                            fill="none"
                            stroke="url(#flow-beam-0)"
                            stroke-linecap="round"
                            stroke-width="1.5"
                          ></path>
                        </g>
                        <g>
                          <path
                            d="M 518 239 C 650 239, 738 180, 806 180"
                            fill="none"
                            stroke="rgba(24,24,27,0.10)"
                            stroke-linecap="round"
                            stroke-width="1.5"
                          ></path>
                          <path
                            d="M 518 239 C 650 239, 738 180, 806 180"
                            fill="none"
                            stroke="url(#flow-beam-1)"
                            stroke-linecap="round"
                            stroke-width="1.5"
                          ></path>
                        </g>
                        <g>
                          <path
                            d="M 518 239 C 650 239, 738 298, 806 298"
                            fill="none"
                            stroke="rgba(24,24,27,0.10)"
                            stroke-linecap="round"
                            stroke-width="1.5"
                          ></path>
                          <path
                            d="M 518 239 C 650 239, 738 298, 806 298"
                            fill="none"
                            stroke="url(#flow-beam-2)"
                            stroke-linecap="round"
                            stroke-width="1.5"
                          ></path>
                        </g>
                        <g>
                          <path
                            d="M 518 239 C 630 239, 678 416, 758 416"
                            fill="none"
                            stroke="rgba(24,24,27,0.10)"
                            stroke-linecap="round"
                            stroke-width="1.5"
                          ></path>
                          <path
                            d="M 518 239 C 630 239, 678 416, 758 416"
                            fill="none"
                            stroke="url(#flow-beam-3)"
                            stroke-linecap="round"
                            stroke-width="1.5"
                          ></path>
                        </g>
                        <g>
                          <path
                            d="M 256 239 H 380"
                            fill="none"
                            stroke="rgba(24,24,27,0.10)"
                            stroke-linecap="round"
                            stroke-width="1.5"
                          ></path>
                          <path
                            d="M 256 239 H 380"
                            fill="none"
                            stroke="url(#flow-beam-4)"
                            stroke-linecap="round"
                            stroke-width="1.5"
                          ></path>
                        </g>
                        <g class="flow-particles">
                          <rect
                            class="flow-particle"
                            fill="#00C2A8"
                            width="9"
                            height="9"
                            rx="4.5"
                            x="317"
                            y="226"
                            style="animation-delay: 0s"
                          ></rect>
                          <rect
                            class="flow-particle"
                            fill="#14C9B0"
                            width="4"
                            height="4"
                            rx="2"
                            x="343"
                            y="243"
                            style="animation-delay: 0.3s"
                          ></rect>
                          <rect
                            class="flow-particle"
                            fill="#00D4C4"
                            width="9"
                            height="9"
                            rx="4.5"
                            x="365"
                            y="222"
                            style="animation-delay: 0.6s"
                          ></rect>
                          <rect
                            class="flow-particle"
                            fill="#0BB8A4"
                            width="4"
                            height="4"
                            rx="2"
                            x="335"
                            y="251"
                            style="animation-delay: 0.9s"
                          ></rect>
                          <rect
                            class="flow-particle"
                            fill="#00E0C8"
                            width="9"
                            height="9"
                            rx="4.5"
                            x="377"
                            y="234"
                            style="animation-delay: 1.2s"
                          ></rect>
                          <rect
                            class="flow-particle flow-particle--right"
                            fill="#00C2A8"
                            width="9"
                            height="9"
                            rx="4.5"
                            x="562"
                            y="226"
                            style="animation-delay: 0.15s"
                          ></rect>
                          <rect
                            class="flow-particle flow-particle--right"
                            fill="#2AD4B8"
                            width="4"
                            height="4"
                            rx="2"
                            x="542"
                            y="243"
                            style="animation-delay: 0.45s"
                          ></rect>
                          <rect
                            class="flow-particle flow-particle--right"
                            fill="#00B39A"
                            width="9"
                            height="9"
                            rx="4.5"
                            x="514"
                            y="222"
                            style="animation-delay: 0.75s"
                          ></rect>
                          <rect
                            class="flow-particle flow-particle--right"
                            fill="#1AD0B4"
                            width="4"
                            height="4"
                            rx="2"
                            x="550"
                            y="251"
                            style="animation-delay: 1.05s"
                          ></rect>
                          <rect
                            class="flow-particle flow-particle--right"
                            fill="#00D9C5"
                            width="9"
                            height="9"
                            rx="4.5"
                            x="502"
                            y="234"
                            style="animation-delay: 1.35s"
                          ></rect>
                        </g>
                      </svg>
                      <div class="flow-source" aria-hidden="true"></div>
                      <div class="flow-node flow-node--under" style="left: 100px; top: 95px">
                        <span class="flow-tile flow-tile--photo"
                          ><img :src="homeAssets['game-tile.png']" alt=""
                        /></span>
                        <span class="flow-label">你的游戏</span>
                      </div>
                      <span class="flow-plus" aria-hidden="true">+</span>
                      <div class="flow-node flow-node--under" style="left: 100px; top: 273px">
                        <span class="flow-tile flow-tile--agent"
                          ><svg viewBox="0 0 120 120" width="46" height="46" aria-hidden="true">
                            <path
                              d="M97.133 53.4287C101.985 53.4287 106.449 53.706 109.069 55.8438C111.688 57.9821 111.458 60.5589 111.458 63.334L111.552 91.7637C111.552 96.4923 107.912 100.44 103.153 100.899L91.7678 102.048C89.575 102.231 87.6615 100.532 87.6613 98.375V66.0254C87.6613 61.8477 87.1011 59.5061 85.8879 58.3125C85.7014 58.129 85.5608 57.9912 85.3742 57.8994C84.815 57.5321 84.722 56.7979 85.2346 56.3848C87.7075 54.4567 92.1405 53.4288 97.133 53.4287Z"
                              fill="#7B78FF"
                            />
                            <path
                              d="M44.8244 21.3565C51.4183 21.098 55.8724 24.3252 57.7082 29.5176L79.1262 90.1299C79.136 90.1532 79.7242 91.5518 80.2053 92.1328C80.6903 92.7184 81.1245 92.8512 81.5744 92.9756C82.6183 93.2643 82.5907 94.435 81.7375 95.3438C80.884 96.2528 77.8169 98.876 69.3254 99.1963C62.9047 99.587 57.411 95.4601 55.4572 89.4375L54.6213 86.8604L30.8362 88.4756L29.7981 91.7871C28.0644 97.3441 27.5133 100.596 21.4963 100.911L9.64572 101.822C6.73163 102.046 4.64272 99.2901 5.59885 96.4824L28.925 27.9912C28.9316 27.9744 29.2601 27.1222 28.674 26.1319C28.4177 25.6988 27.8861 25.0834 27.3654 24.5254C26.8015 23.9207 27.0891 22.9508 27.9055 22.8203C28.8492 22.6702 30.2041 22.4736 32.0901 22.2373C36.7229 21.6569 44.7528 21.3591 44.8244 21.3565ZM42.7844 54.3418C42.0368 54.3812 41.3735 54.8837 41.1526 55.5723L35.9719 72.0928L49.5197 71.1338L44.4162 55.4014C44.1952 54.7358 43.5322 54.3026 42.7844 54.3418Z"
                              fill-rule="evenodd"
                              clip-rule="evenodd"
                              fill="#7B78FF"
                            />
                            <path
                              d="M95.6604 10.1104C96.425 8.09214 99.2796 8.09209 100.044 10.1104L103.952 20.4278C104.403 21.6168 105.317 22.572 106.485 23.0742L115.112 26.7832C117.003 27.5962 117.003 30.2769 115.112 31.0899L106.485 34.7989C105.316 35.3011 104.403 36.2562 103.952 37.4453L100.044 47.7627C99.2795 49.7806 96.4251 49.7806 95.6604 47.7627L91.7522 37.4453C91.3018 36.2561 90.3872 35.3011 89.219 34.7989L80.592 31.0899C78.7013 30.2768 78.7014 27.5964 80.592 26.7832L89.219 23.0742C90.3872 22.5721 91.3017 21.6169 91.7522 20.4278L95.6604 10.1104Z"
                              fill="#7B78FF"
                            /></svg
                        ></span>
                        <span class="flow-label">AI Agent</span>
                      </div>
                      <div class="pane-tip pane-tip--tap" role="status">一站式游戏发布<br />完整的平台生态助力</div>
                      <div class="flow-node flow-node--mark" style="left: 388px; top: 183px">
                        <span class="flow-mark"
                          ><svg viewBox="-127 -313 1026 1026" width="112" height="112" aria-hidden="true">
                            <path
                              fill="#ffffff"
                              d="M667.397 64.2871C696.719 63.747 725.385 76.1704 744.174 97.5059C779.515 137.631 771.065 192.109 767.593 206.886C758.681 244.773 738.309 272.243 710.608 288.602C678.276 307.7 634.641 310.014 611.029 301.912V357.2C611.028 376.491 596.445 392.657 577.27 394.586L531.55 399.216C522.676 400.142 514.998 393.197 514.998 384.284V130.301C514.998 113.325 512.838 103.602 507.938 98.7793C507.282 98.162 506.626 97.6221 505.893 97.1592C503.694 95.7702 503.347 92.6448 505.392 91.0244C515.346 83.1538 533.749 76.4023 553.349 76.4023C572.948 76.4024 587.956 80.9936 598.45 91.835C610.218 80.1833 636.454 64.9049 667.397 64.3262V64.2871ZM26.3976 2.78809C28.211 0.897617 31.3749 1.43716 32.4553 3.8291C35.6961 11.1211 42.1775 15.8282 47.0002 17.9502C55.2953 21.5768 66.4451 21.2683 81.2219 20.2266C89.4887 19.6498 97.9476 18.8822 98.0051 18.877L260.859 2.51758C269.694 1.6302 277.372 8.5754 277.372 17.4492V58.1523H277.41C277.41 75.5142 264.293 90.0597 247.008 91.7959L200.208 96.5029C198.318 96.696 196.852 98.278 196.852 100.207V293.733C196.852 313.024 182.268 329.19 163.093 331.119L112.319 336.251C103.445 337.177 95.7668 330.232 95.7668 321.319V111.164C95.7666 108.965 93.877 107.229 91.6779 107.46C86.7781 107.962 78.2126 108.849 70.1105 109.659C35.9659 113.093 20.1089 103.679 11.0422 92.6836C-1.45824 77.5596 -0.339897 57.3042 3.71112 41.9873C7.41497 27.9435 16.8679 12.8194 26.3976 2.78809ZM388.063 81.3789C408.511 81.3789 427.107 84.3118 442.501 88.0156C466.576 93.8415 478.267 104.297 478.267 119.961V261.749C478.267 278.763 480.466 288.486 485.365 293.309V293.271C486.021 293.888 486.677 294.428 487.41 294.891C489.609 296.28 489.957 299.405 487.912 301.025C477.997 308.896 459.593 315.647 439.955 315.647C420.317 315.647 405.347 311.056 394.815 300.215C383.047 311.867 356.811 327.145 325.868 327.724C296.546 328.264 267.88 315.84 249.091 294.505C213.75 254.418 223.588 203.374 227.446 188.675C236.668 153.604 260.705 123.201 293.345 105.261C326.062 87.2819 358.934 81.3789 388.063 81.3789ZM375.678 145.309C363.563 144.691 347.745 154.26 336.981 168.612C318.963 192.649 319.966 219.231 321.239 229.571C322.898 243.036 328.261 251.486 338.177 256.154C340.608 257.273 345.005 258.547 350.175 258.547C354.419 258.547 359.165 257.698 363.756 255.229C372.205 250.676 382.237 240.838 382.237 219.579V152.177C382.237 148.589 379.305 145.502 375.678 145.309ZM643.09 133.58C638.846 133.58 634.1 134.429 629.509 136.898C621.06 141.451 611.029 151.29 611.029 172.548V239.988C611.029 243.576 613.96 246.663 617.587 246.856C629.702 247.474 645.521 237.867 656.285 223.553V223.515C674.303 199.478 673.3 172.895 672.027 162.555C670.367 149.09 665.004 140.64 655.089 135.972C652.658 134.853 648.26 133.58 643.09 133.58Z"
                            ></path></svg
                        ></span>
                      </div>
                      <a class="flow-node flow-node--side" style="left: 766px; top: 24px" href="#publish">
                        <span class="flow-tile flow-tile--sm"
                          ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
                            <path
                              d="M101.85,191.14C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Zm122-144a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.4,27.07h0L88,108.7A8,8,0,0,1,76.67,97.39l26.56-26.57A4,4,0,0,0,100.41,64H74.35A15.9,15.9,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A16,16,0,0,0,192,181.65V155.59a4,4,0,0,0-6.83-2.82l-26.57,26.56a8,8,0,0,1-11.71-.42,8.2,8.2,0,0,1,.6-11.1l49.27-49.27h0C223.45,91.86,224.6,59.71,223.85,47.12Z"
                            /></svg
                        ></span>
                        <span class="flow-label">游戏发布</span>
                      </a>
                      <a class="flow-node flow-node--side" style="left: 814px; top: 142px" href="#services">
                        <span class="flow-tile flow-tile--sm"
                          ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
                            <path
                              d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,120,47.65,76,128,32l80.35,44Zm8,99.64V133.83l80-43.78v85.76Z"
                            /></svg
                        ></span>
                        <span class="flow-label">技术服务</span>
                      </a>
                      <a class="flow-node flow-node--side" style="left: 814px; top: 260px" href="#system">
                        <span class="flow-tile flow-tile--sm"
                          ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
                            <path
                              d="M247.44,173.75a.68.68,0,0,0,0-.14L231.05,89.44c0-.06,0-.12,0-.18A60.08,60.08,0,0,0,172,40H83.89a59.88,59.88,0,0,0-59,49.52L8.58,173.61a.68.68,0,0,0,0,.14,36,36,0,0,0,60.9,31.71l.35-.37L109.52,160h37l39.71,45.09c.11.13.23.25.35.37A36.08,36.08,0,0,0,212,216a36,36,0,0,0,35.43-42.25ZM104,112H96v8a8,8,0,0,1-16,0v-8H72a8,8,0,0,1,0-16h8V88a8,8,0,0,1,16,0v8h8a8,8,0,0,1,0,16Zm40-8a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H152A8,8,0,0,1,144,104Zm84.37,87.47a19.84,19.84,0,0,1-12.9,8.23A20.09,20.09,0,0,1,198,194.31L167.8,160H172a60,60,0,0,0,51-28.38l8.74,45A19.82,19.82,0,0,1,228.37,191.47Z"
                            /></svg
                        ></span>
                        <span class="flow-label">商业化</span>
                      </a>
                      <a class="flow-node flow-node--side" style="left: 766px; top: 378px" href="#operate">
                        <span class="flow-tile flow-tile--sm"
                          ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
                            <path
                              d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,192H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v76.69l34.34-34.35a8,8,0,0,1,11.32,0L128,132.69,172.69,88H144a8,8,0,0,1,0-16h48a8,8,0,0,1,8,8v48a8,8,0,0,1-16,0V99.31l-50.34,50.35a8,8,0,0,1-11.32,0L104,131.31l-40,40V176H200a8,8,0,0,1,0,16Z"
                            /></svg
                        ></span>
                        <span class="flow-label">运营增长</span>
                      </a>
                    </div>
                  </div>
                  <div
                    class="browser__view"
                    id="view-manage"
                    data-pane="manage"
                    role="tabpanel"
                    aria-labelledby="tab-manage"
                    aria-hidden="true"
                  >
                    <div class="pane-tip pane-tip--data" role="status">
                      实时跟踪并监控数据<br />全方位运营维护和版本管理
                    </div>
                    <div class="console">
                      <section class="console__game" aria-label="游戏信息">
                        <div class="console__idcol">
                          <img class="console__face" :src="homeAssets['game-tile.png']" alt="" width="72" height="72" />
                          <div class="console__who">
                            <strong>我的游戏</strong>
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

      <section class="band" id="publish">
        <div class="wrap">
          <div class="split rhythm">
            <div class="copy">
              <h2>按你的<span>节奏，</span><br />把游戏带给玩家。</h2>
              <p>从预约、测试到正式上架，让 TapTap 玩家参与游戏的成长。资料、版本和后续更新都在开发者中心完成。</p>
              <a class="btn btn--navy" :href="links.console">进入控制台</a>
              <a class="btn btn--ghost" :href="links.docsTest">了解游戏测试</a>
            </div>
            <div class="rhythm__art">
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
          </div>
          <div class="rhythm__cols">
            <a class="rhythm__col is-on" :href="links.console">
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
                >进入控制台<svg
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
                >查看运营指南<svg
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
              <span class="feat__more">查看文档 ↗</span>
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
              <span class="feat__more">查看文档 ↗</span>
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
              <span class="feat__more">查看文档 ↗</span>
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
              <span class="feat__more">查看文档 ↗</span>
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
              <span class="feat__more">查看文档 ↗</span>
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
              <span class="feat__more">查看文档 ↗</span>
            </a>
          </div>
          <div class="feats__actions">
            <a class="btn btn--navy" :href="links.docsSdk"
              >全部服务文档
              <svg class="pico" viewBox="0 0 256 256" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path
                  d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,0,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"
                /></svg
            ></a>
            <a class="btn btn--ghost" :href="links.docs"
              >进入文档
              <svg class="pico" viewBox="0 0 256 256" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path
                  d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,0,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"
                /></svg
            ></a>
          </div>
        </div>
      </section>

      <section class="mod-money" id="system">
        <div class="wrap">
          <header class="mod-head mod-head--center">
            <p class="mod-kicker">MAKE IT SUSTAINABLE</p>
            <h2 class="mod-title">好游戏，也值得一份<span>回报。</span></h2>
            <p class="mod-lead">广告、内购与买断，按游戏形态选择适合的变现方式。</p>
          </header>
          <div class="money-grid">
            <article>
              <div class="money-top">
                <span>01 / ADS</span
                ><svg class="pico" viewBox="0 0 256 256" width="36" height="36" fill="currentColor" aria-hidden="true">
                  <path
                    d="M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm88,104a87.61,87.61,0,0,1-3.33,24H174.16a157.44,157.44,0,0,0,0-48h38.51A87.61,87.61,0,0,1,216,128ZM102,168H154a115.11,115.11,0,0,1-26,45A115.27,115.27,0,0,1,102,168Zm-3.9-16a140.84,140.84,0,0,1,0-48h59.88a140.84,140.84,0,0,1,0,48ZM40,128a87.61,87.61,0,0,1,3.33-24H81.84a157.44,157.44,0,0,0,0,48H43.33A87.61,87.61,0,0,1,40,128ZM154,88H102a115.11,115.11,0,0,1,26-45A115.27,115.27,0,0,1,154,88Zm52.33,0H170.71a135.28,135.28,0,0,0-22.3-45.6A88.29,88.29,0,0,1,206.37,88ZM107.59,42.4A135.28,135.28,0,0,0,85.29,88H49.63A88.29,88.29,0,0,1,107.59,42.4ZM49.63,168H85.29a135.28,135.28,0,0,0,22.3,45.6A88.29,88.29,0,0,1,49.63,168Zm98.78,45.6a135.28,135.28,0,0,0,22.3-45.6h35.66A88.29,88.29,0,0,1,148.41,213.6Z"
                  />
                </svg>
              </div>
              <h3>广告变现</h3>
              <p>在合适的场景接入广告，<br />兼顾体验与收益。</p>
              <div class="money-links">
                <span class="money-scope">按作品形态接入</span
                ><a :href="links.miniAd"
                  >Maker / H5 广告指南
                  <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path
                      d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                    /></svg></a
                ><a :href="links.dirichletDocs"
                  >APK / 小游戏广告联盟
                  <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path
                      d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                    /></svg
                ></a>
              </div>
            </article>
            <article>
              <div class="money-top">
                <span>02 / IAP</span
                ><svg class="pico" viewBox="0 0 256 256" width="36" height="36" fill="currentColor" aria-hidden="true">
                  <path
                    d="M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z"
                  />
                </svg>
              </div>
              <h3>游戏内购</h3>
              <p>销售游戏道具与商品，<br />管理支付、订单和结算。</p>
              <div class="money-links">
                <span class="money-scope">Android · TapTap IAP</span
                ><a :href="links.docsIap"
                  >查看内购服务
                  <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path
                      d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                    /></svg
                ></a>
              </div>
            </article>
            <article>
              <div class="money-top">
                <span>03 / PREMIUM</span
                ><svg class="pico" viewBox="0 0 256 256" width="36" height="36" fill="currentColor" aria-hidden="true">
                  <path
                    d="M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z"
                  />
                </svg>
              </div>
              <h3>买断与 DLC</h3>
              <p>付费购买或试玩后解锁，<br />也可以提供新的章节与内容。</p>
              <div class="money-links">
                <span class="money-scope">Android · PC</span
                ><a :href="links.docsBuyout"
                  >买断发行
                  <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path
                      d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                    /></svg></a
                ><a :href="links.docsDlc"
                  >DLC 商品指南
                  <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path
                      d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                    /></svg
                ></a>
              </div>
            </article>
          </div>
          <div class="money-foot">
            <p>开通条件与支持范围，详见对应文档。</p>
            <button type="button" class="money-ai" data-task="monetize">
              让 AI 帮我选择与接入
              <svg class="pico" viewBox="0 0 256 256" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path
                  d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section class="mod-growth" id="operate">
        <div class="wrap">
          <div class="growth-grid">
            <div>
              <p class="mod-kicker">MEET YOUR PLAYERS</p>
              <h2 class="mod-title"><span>倾听</span>玩家的声音，<br />找到下一步方向。</h2>
              <p class="growth-intro">把社区反馈与游戏数据结合起来，<br />为版本更新和持续运营提供依据。</p>
              <button type="button" class="mod-ai" data-task="operate">
                和 AI 一起安排下一步
                <svg class="pico" viewBox="0 0 256 256" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path
                    d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"
                  />
                </svg>
              </button>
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
                  ><small>04</small><span><strong>更新与社区</strong><em>发布更新、回应反馈，与玩家保持联系。</em></span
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
              <div class="growth-more">
                <a :href="links.adPlatform" target="_blank" rel="noopener">广告推广</a>
                <a :href="links.resExchange" target="_blank" rel="noopener">资源置换</a>
                <a :href="links.contentMarketing" target="_blank" rel="noopener">内容营销</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="mod-show" id="showcase" data-showcase-active="heartopia" aria-labelledby="showcase-heading">
        <div class="wrap">
          <div class="sc-pocket">
            <div class="sc-stack" id="scStack"></div>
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
            <div>
              <p class="mod-kicker">DEVELOPER RESOURCES</p>
              <h2 class="mod-title">开发者资源</h2>
            </div>
            <a class="docs-enter" :href="links.docs"
              >进入文档
              <svg class="pico" viewBox="0 0 256 256" width="16" height="16" fill="currentColor" aria-hidden="true">
                <path
                  d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"
                /></svg
            ></a>
          </header>
          <div class="res-rail">
            <a :href="links.cli"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M128,128a8,8,0,0,1-3,6.25l-40,32a8,8,0,1,1-10-12.5L107.19,128,75,102.25a8,8,0,1,1,10-12.5l40,32A8,8,0,0,1,128,128Zm48,24H136a8,8,0,0,0,0,16h40a8,8,0,0,0,0-16Zm56-96V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Z"
                />
              </svg>
              TapTap CLI · Agent 工具
              <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path
                  d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                /></svg
            ></a>
            <a :href="links.makerMcp"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"
                />
              </svg>
              Maker CLI 与 MCP
              <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path
                  d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                /></svg
            ></a>
            <a :href="links.docsSdk"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z"
                />
              </svg>
              TapSDK
              <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path
                  d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                /></svg
            ></a>
            <a :href="links.miniMcp"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M69.12,94.15,28.5,128l40.62,33.85a8,8,0,1,1-10.24,12.29l-48-40a8,8,0,0,1,0-12.29l48-40a8,8,0,0,1,10.24,12.3Zm176,27.7-48-40a8,8,0,1,0-10.24,12.3L227.5,128l-40.62,33.85a8,8,0,1,0,10.24,12.29l48-40a8,8,0,0,0,0-12.29ZM162.73,32.48a8,8,0,0,0-10.25,4.79l-64,176a8,8,0,0,0,4.79,10.26A8.14,8.14,0,0,0,96,224a8,8,0,0,0,7.52-5.27l64-176A8,8,0,0,0,162.73,32.48Z"
                />
              </svg>
              H5 MCP
              <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path
                  d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                /></svg
            ></a>
            <a :href="links.docsLlms" target="_blank" rel="noopener"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"
                />
              </svg>
              llms.txt
              <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path
                  d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                /></svg
            ></a>
            <a :href="links.forum" target="_blank" rel="noopener"
              ><svg class="pico" viewBox="0 0 256 256" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path
                  d="M168,112a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,112Zm-8,24H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm72-8A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z"
                />
              </svg>
              开发者论坛
              <svg class="pico" viewBox="0 0 256 256" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path
                  d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"
                /></svg
            ></a>
          </div>
        </div>
      </section>
      <div class="finale">
        <section class="end">
          <div class="wrap">
            <p class="end-kicker">YOUR NEXT GAME STARTS HERE</p>
            <h2>下一个好玩的想法，<br /><span>现在就开始。</span></h2>
            <button type="button" class="end-copy" id="copyIdea">
              <svg class="pico" viewBox="0 0 256 256" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path
                  d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"
                />
              </svg>
              复制指令给 AI Agent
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
  </div>
</template>
