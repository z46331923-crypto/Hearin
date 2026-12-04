<template>
  <button class="import-button" aria-label="Import" @click="$emit('import')">
    <image src="/static/home-preview/import.svg" />
  </button>
</template>
<script setup>
defineEmits(['import'])
</script>
<style scoped>
.import-button, .import-button image { display: block; width: 48px; height: 48px; }
.import-button { margin: 0; padding: 0; border: 0; background: transparent; }
.import-button::after { border: 0; }
</style>
