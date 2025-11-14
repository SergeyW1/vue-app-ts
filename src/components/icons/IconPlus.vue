<script setup lang="ts">
const { size, color } = defineProps({
  size: { type: Number, default: 16 },
  color: { type: String, default: '#fff' },
});
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 10 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M5 2V8" :stroke="color" stroke-width="2" />
    <path d="M2 5H8" :stroke="color" stroke-width="2" />
  </svg>
</template>
