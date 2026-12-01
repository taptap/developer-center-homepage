<script setup lang="ts">
import { homeAssets } from './media';

withDefaults(
  defineProps<{
    idPrefix?: string;
    compact?: boolean;
  }>(),
  { idPrefix: '', compact: false },
);
</script>

<template>
  <div class="flow">
    <svg class="flow__wires" viewBox="0 0 1040 480" aria-hidden="true">
      <defs>
        <linearGradient :id="idPrefix + 'flow-beam-0'" gradientUnits="userSpaceOnUse" x1="430" x2="490" y1="0" y2="0">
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
        <linearGradient :id="idPrefix + 'flow-beam-1'" gradientUnits="userSpaceOnUse" x1="430" x2="490" y1="0" y2="0">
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
        <linearGradient :id="idPrefix + 'flow-beam-2'" gradientUnits="userSpaceOnUse" x1="430" x2="490" y1="0" y2="0">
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
        <linearGradient :id="idPrefix + 'flow-beam-3'" gradientUnits="userSpaceOnUse" x1="430" x2="490" y1="0" y2="0">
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
        <linearGradient :id="idPrefix + 'flow-beam-4'" gradientUnits="userSpaceOnUse" x1="430" x2="490" y1="0" y2="0">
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
          :d="compact ? 'M 478 239 C 545 239, 574 62, 622 62' : 'M 518 239 C 630 239, 678 62, 758 62'"
          fill="none"
          stroke="rgba(24,24,27,0.10)"
          stroke-linecap="round"
          stroke-width="1.5"
        ></path>
        <path
          :d="compact ? 'M 478 239 C 545 239, 574 62, 622 62' : 'M 518 239 C 630 239, 678 62, 758 62'"
          fill="none"
          :stroke="'url(#' + idPrefix + 'flow-beam-0)'"
          stroke-linecap="round"
          stroke-width="1.5"
        ></path>
      </g>
      <g>
        <path
          :d="compact ? 'M 478 239 C 566 239, 625 180, 670 180' : 'M 518 239 C 650 239, 738 180, 806 180'"
          fill="none"
          stroke="rgba(24,24,27,0.10)"
          stroke-linecap="round"
          stroke-width="1.5"
        ></path>
        <path
          :d="compact ? 'M 478 239 C 566 239, 625 180, 670 180' : 'M 518 239 C 650 239, 738 180, 806 180'"
          fill="none"
          :stroke="'url(#' + idPrefix + 'flow-beam-1)'"
          stroke-linecap="round"
          stroke-width="1.5"
        ></path>
      </g>
      <g>
        <path
          :d="compact ? 'M 478 239 C 566 239, 625 298, 670 298' : 'M 518 239 C 650 239, 738 298, 806 298'"
          fill="none"
          stroke="rgba(24,24,27,0.10)"
          stroke-linecap="round"
          stroke-width="1.5"
        ></path>
        <path
          :d="compact ? 'M 478 239 C 566 239, 625 298, 670 298' : 'M 518 239 C 650 239, 738 298, 806 298'"
          fill="none"
          :stroke="'url(#' + idPrefix + 'flow-beam-2)'"
          stroke-linecap="round"
          stroke-width="1.5"
        ></path>
      </g>
      <g>
        <path
          :d="compact ? 'M 478 239 C 545 239, 574 416, 622 416' : 'M 518 239 C 630 239, 678 416, 758 416'"
          fill="none"
          stroke="rgba(24,24,27,0.10)"
          stroke-linecap="round"
          stroke-width="1.5"
        ></path>
        <path
          :d="compact ? 'M 478 239 C 545 239, 574 416, 622 416' : 'M 518 239 C 630 239, 678 416, 758 416'"
          fill="none"
          :stroke="'url(#' + idPrefix + 'flow-beam-3)'"
          stroke-linecap="round"
          stroke-width="1.5"
        ></path>
      </g>
      <g>
        <path
          :d="compact ? 'M 248 239 H 340' : 'M 256 239 H 380'"
          fill="none"
          stroke="rgba(24,24,27,0.10)"
          stroke-linecap="round"
          stroke-width="1.5"
        ></path>
        <path
          :d="compact ? 'M 248 239 H 340' : 'M 256 239 H 380'"
          fill="none"
          :stroke="'url(#' + idPrefix + 'flow-beam-4)'"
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
          :x="compact ? 279 : 317"
          y="226"
          style="animation-delay: 0s"
        ></rect>
        <rect
          class="flow-particle"
          fill="#14C9B0"
          width="4"
          height="4"
          rx="2"
          :x="compact ? 305 : 343"
          y="243"
          style="animation-delay: 0.3s"
        ></rect>
        <rect
          class="flow-particle"
          fill="#00D4C4"
          width="9"
          height="9"
          rx="4.5"
          :x="compact ? 327 : 365"
          y="222"
          style="animation-delay: 0.6s"
        ></rect>
        <rect
          class="flow-particle"
          fill="#0BB8A4"
          width="4"
          height="4"
          rx="2"
          :x="compact ? 297 : 335"
          y="251"
          style="animation-delay: 0.9s"
        ></rect>
        <rect
          class="flow-particle"
          fill="#00E0C8"
          width="9"
          height="9"
          rx="4.5"
          :x="compact ? 339 : 377"
          y="234"
          style="animation-delay: 1.2s"
        ></rect>
        <rect
          class="flow-particle flow-particle--right"
          fill="#00C2A8"
          width="9"
          height="9"
          rx="4.5"
          :x="compact ? 522 : 562"
          y="226"
          style="animation-delay: 0.15s"
        ></rect>
        <rect
          class="flow-particle flow-particle--right"
          fill="#2AD4B8"
          width="4"
          height="4"
          rx="2"
          :x="compact ? 502 : 542"
          y="243"
          style="animation-delay: 0.45s"
        ></rect>
        <rect
          class="flow-particle flow-particle--right"
          fill="#00B39A"
          width="9"
          height="9"
          rx="4.5"
          :x="compact ? 474 : 514"
          y="222"
          style="animation-delay: 0.75s"
        ></rect>
        <rect
          class="flow-particle flow-particle--right"
          fill="#1AD0B4"
          width="4"
          height="4"
          rx="2"
          :x="compact ? 510 : 550"
          y="251"
          style="animation-delay: 1.05s"
        ></rect>
        <rect
          class="flow-particle flow-particle--right"
          fill="#00D9C5"
          width="9"
          height="9"
          rx="4.5"
          :x="compact ? 462 : 502"
          y="234"
          style="animation-delay: 1.35s"
        ></rect>
      </g>
    </svg>
    <div class="flow-source" aria-hidden="true"></div>
    <div class="flow-node flow-node--under" style="left: 100px; top: 95px">
      <span class="flow-tile flow-tile--photo"><img :src="homeAssets['game-tile.png']" alt="" /></span>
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
    <div class="flow-node flow-node--mark" :style="{ left: compact ? '348px' : '388px', top: '183px' }">
      <span class="flow-mark"
        ><svg viewBox="-127 -313 1026 1026" width="112" height="112" aria-hidden="true">
          <path
            fill="#ffffff"
            d="M667.397 64.2871C696.719 63.747 725.385 76.1704 744.174 97.5059C779.515 137.631 771.065 192.109 767.593 206.886C758.681 244.773 738.309 272.243 710.608 288.602C678.276 307.7 634.641 310.014 611.029 301.912V357.2C611.028 376.491 596.445 392.657 577.27 394.586L531.55 399.216C522.676 400.142 514.998 393.197 514.998 384.284V130.301C514.998 113.325 512.838 103.602 507.938 98.7793C507.282 98.162 506.626 97.6221 505.893 97.1592C503.694 95.7702 503.347 92.6448 505.392 91.0244C515.346 83.1538 533.749 76.4023 553.349 76.4023C572.948 76.4024 587.956 80.9936 598.45 91.835C610.218 80.1833 636.454 64.9049 667.397 64.3262V64.2871ZM26.3976 2.78809C28.211 0.897617 31.3749 1.43716 32.4553 3.8291C35.6961 11.1211 42.1775 15.8282 47.0002 17.9502C55.2953 21.5768 66.4451 21.2683 81.2219 20.2266C89.4887 19.6498 97.9476 18.8822 98.0051 18.877L260.859 2.51758C269.694 1.6302 277.372 8.5754 277.372 17.4492V58.1523H277.41C277.41 75.5142 264.293 90.0597 247.008 91.7959L200.208 96.5029C198.318 96.696 196.852 98.278 196.852 100.207V293.733C196.852 313.024 182.268 329.19 163.093 331.119L112.319 336.251C103.445 337.177 95.7668 330.232 95.7668 321.319V111.164C95.7666 108.965 93.877 107.229 91.6779 107.46C86.7781 107.962 78.2126 108.849 70.1105 109.659C35.9659 113.093 20.1089 103.679 11.0422 92.6836C-1.45824 77.5596 -0.339897 57.3042 3.71112 41.9873C7.41497 27.9435 16.8679 12.8194 26.3976 2.78809ZM388.063 81.3789C408.511 81.3789 427.107 84.3118 442.501 88.0156C466.576 93.8415 478.267 104.297 478.267 119.961V261.749C478.267 278.763 480.466 288.486 485.365 293.309V293.271C486.021 293.888 486.677 294.428 487.41 294.891C489.609 296.28 489.957 299.405 487.912 301.025C477.997 308.896 459.593 315.647 439.955 315.647C420.317 315.647 405.347 311.056 394.815 300.215C383.047 311.867 356.811 327.145 325.868 327.724C296.546 328.264 267.88 315.84 249.091 294.505C213.75 254.418 223.588 203.374 227.446 188.675C236.668 153.604 260.705 123.201 293.345 105.261C326.062 87.2819 358.934 81.3789 388.063 81.3789ZM375.678 145.309C363.563 144.691 347.745 154.26 336.981 168.612C318.963 192.649 319.966 219.231 321.239 229.571C322.898 243.036 328.261 251.486 338.177 256.154C340.608 257.273 345.005 258.547 350.175 258.547C354.419 258.547 359.165 257.698 363.756 255.229C372.205 250.676 382.237 240.838 382.237 219.579V152.177C382.237 148.589 379.305 145.502 375.678 145.309ZM643.09 133.58C638.846 133.58 634.1 134.429 629.509 136.898C621.06 141.451 611.029 151.29 611.029 172.548V239.988C611.029 243.576 613.96 246.663 617.587 246.856C629.702 247.474 645.521 237.867 656.285 223.553V223.515C674.303 199.478 673.3 172.895 672.027 162.555C670.367 149.09 665.004 140.64 655.089 135.972C652.658 134.853 648.26 133.58 643.09 133.58Z"
          ></path></svg
      ></span>
    </div>
    <a class="flow-node flow-node--side" :style="{ left: compact ? '630px' : '766px', top: '24px' }" href="#publish">
      <span class="flow-tile flow-tile--sm"
        ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
          <path
            d="M101.85,191.14C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Zm122-144a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.4,27.07h0L88,108.7A8,8,0,0,1,76.67,97.39l26.56-26.57A4,4,0,0,0,100.41,64H74.35A15.9,15.9,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A16,16,0,0,0,192,181.65V155.59a4,4,0,0,0-6.83-2.82l-26.57,26.56a8,8,0,0,1-11.71-.42,8.2,8.2,0,0,1,.6-11.1l49.27-49.27h0C223.45,91.86,224.6,59.71,223.85,47.12Z"
          /></svg
      ></span>
      <span class="flow-label">游戏发布</span>
    </a>
    <a class="flow-node flow-node--side" :style="{ left: compact ? '678px' : '814px', top: '142px' }" href="#services">
      <span class="flow-tile flow-tile--sm"
        ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
          <path
            d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,120,47.65,76,128,32l80.35,44Zm8,99.64V133.83l80-43.78v85.76Z"
          /></svg
      ></span>
      <span class="flow-label">技术服务</span>
    </a>
    <a class="flow-node flow-node--side" :style="{ left: compact ? '678px' : '814px', top: '260px' }" href="#system">
      <span class="flow-tile flow-tile--sm"
        ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
          <path
            d="M247.44,173.75a.68.68,0,0,0,0-.14L231.05,89.44c0-.06,0-.12,0-.18A60.08,60.08,0,0,0,172,40H83.89a59.88,59.88,0,0,0-59,49.52L8.58,173.61a.68.68,0,0,0,0,.14,36,36,0,0,0,60.9,31.71l.35-.37L109.52,160h37l39.71,45.09c.11.13.23.25.35.37A36.08,36.08,0,0,0,212,216a36,36,0,0,0,35.43-42.25ZM104,112H96v8a8,8,0,0,1-16,0v-8H72a8,8,0,0,1,0-16h8V88a8,8,0,0,1,16,0v8h8a8,8,0,0,1,0,16Zm40-8a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H152A8,8,0,0,1,144,104Zm84.37,87.47a19.84,19.84,0,0,1-12.9,8.23A20.09,20.09,0,0,1,198,194.31L167.8,160H172a60,60,0,0,0,51-28.38l8.74,45A19.82,19.82,0,0,1,228.37,191.47Z"
          /></svg
      ></span>
      <span class="flow-label">商业化</span>
    </a>
    <a class="flow-node flow-node--side" :style="{ left: compact ? '630px' : '766px', top: '378px' }" href="#operate">
      <span class="flow-tile flow-tile--sm"
        ><svg viewBox="0 0 256 256" width="32" height="32" fill="currentColor" aria-hidden="true">
          <path
            d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,192H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v76.69l34.34-34.35a8,8,0,0,1,11.32,0L128,132.69,172.69,88H144a8,8,0,0,1,0-16h48a8,8,0,0,1,8,8v48a8,8,0,0,1-16,0V99.31l-50.34,50.35a8,8,0,0,1-11.32,0L104,131.31l-40,40V176H200a8,8,0,0,1,0,16Z"
          /></svg
      ></span>
      <span class="flow-label">运营增长</span>
    </a>
  </div>
</template>
