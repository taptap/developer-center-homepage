<script setup lang="ts">
defineProps<{
  href?: string;
}>();
</script>

<template>
  <a v-if="href" class="navy-pill" :href="href">
    <slot />
    <svg class="navy-pill__arrow" viewBox="0 0 256 256" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path
        d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"
      />
    </svg>
  </a>
  <button v-else class="navy-pill" type="button">
    <slot />
    <svg class="navy-pill__arrow" viewBox="0 0 256 256" width="16" height="16" fill="currentColor" aria-hidden="true">
      <path
        d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"
      />
    </svg>
  </button>
</template>
