<template>
  <view class="bottom-nav" role="navigation">
    <NavItem label="Home" icon="home" :active="active === 'home'" @select="$emit('navigate', 'home')" />
    <ImportButton @import="$emit('import')" />
    <NavItem label="Your Space" icon="space" :active="active === 'space'" @select="$emit('navigate', 'space')" />
  </view>
</template>
<script setup>
import NavItem from './NavItem.vue'
import ImportButton from './ImportButton.vue'
defineProps({ active: { type: String, required: true } })
defineEmits(['navigate', 'import'])
</script>
<style scoped>
.bottom-nav { height: 64px; display: grid; grid-template-columns: 1fr 48px 1fr; align-items: center; margin-bottom: 10px; }
</style>
