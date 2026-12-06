<template>
  <button class="nav-item" :class="{ active }" :aria-current="active ? 'page' : undefined" @click="$emit('select')">
    <image :src="'/static/home-preview/' + icon + (active ? '-active.svg' : '-default.svg')" class="nav-icon" mode="aspectFit" />
    <text>{{ label }}</text>
  </button>
</template>
<script setup>
defineProps({ label: String, icon: String, active: Boolean })
defineEmits(['select'])
</script>
<style scoped>
.nav-item { width: 100%; height: 64px; padding: 0; border: 0; border-radius: 0; background: transparent; color: var(--hearin-muted); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: var(--hearin-space-unit); font-family: 'Hearin Inter', 'Hearin Home Noto', sans-serif; font-weight: 500; font-size: 11px; line-height: 13px; }
.nav-item::after { border: 0; }
.nav-icon { width: 31px; height: 24px; }
/* The active SVG includes the glow. Keep the same 24px layout height. */
.active .nav-icon { width: 36px; height: 36px; flex: none; margin-block: -6px; }
.active { color: var(--hearin-accent); }
</style>
